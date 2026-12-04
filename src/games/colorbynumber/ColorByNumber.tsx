"use client";

/**
 * Color by Number (塗り絵 / coloriage magique / Malen nach Zahlen), built to the "studio paper" mockup Shoaib approved on 23 Nov 2026:
 * warm paper, the numbered picture with a soft shadow, the colours as round swatches (a list beside the picture on wide
 * frames, a row of tiles under it on phones). Pick a colour, tap or drag over its numbers; pinch, scroll or the +/- keys
 * zoom. Pictures come in three sizes (20, 32 and 48 squares a side) and every picture keeps its progress. Modes: the gallery
 * (Easy / Normal / Hard), today's picture (the same for everyone) and painting one picture together online (2–4, a brush and
 * a cursor each: tables/src/plugins/colorbynumber.ts). Own frame (Cozy kit); phones play upright.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { dailyNumber, todayKey } from "../minesweeper/engine";
import { GameShell, type EndCard } from "../shared/GameShell";
import { CozyBar, CozyStart, cozyEnd, cz, COZY, Icon, ICONS, useBoxSize, useCozy, useMenuPeek, CozyPeek, type PeekProps } from "../shared/cozy/Cozy";
import { chrome } from "../shared/gameStrings";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { useLoadProgress } from "../shared/loadProgress";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { takeDailyLink } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { addFontCss } from "../shared/fontLink";
import { OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { peekPlayLink } from "../shared/playLink";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import type { CbnView } from "../../../tables/src/plugins/colorbynumber";
import { boardOf, dailyPic, DAILY_DIFF, hash, lineCells, nearestOpen, packBits, PIC_IDS, SIZE, sumLabel, SUMS, unpackBits, type Board, type Diff, type PicFile, type Sums } from "./engine";
import { cbnStrings } from "./strings";
import { cbnMath } from "./mathStrings";
import s from "./cbn.module.css";

type Mode = Diff | "daily" | "online";
type Phase = "menu" | "play";
type Save = { b: string; s: number };

const PICK = "gl-cbn-pick";
/** Which sums the maths page shows (plus / minus / times). */
const SUMS_KEY = "gl-cbn-sums";
/** On the maths page a square needs this many pixels before its sum can be read, and small screens start zoomed to MATH_CELL. */
const MATH_MIN = 24;
const MATH_CELL = 32;
const PAPER = "#fbf8f1";
const LINE = "#e5ddcc";
const SEAT_COLORS = ["#2b2520", "#4fd1c5", "#ff8fb1", "#8fb3ff"];
const SEAT_INK = ["#ffffff", "#0f2a2a", "#3a0c1c", "#0d1a3a"];
const HOPS = "#c8f53b";

const saveKey = (d: Diff, id: string) => `gl-cbn-${d}-${id}`;
const dailyKey = (day = todayKey()) => `gl-cbn-daily-${day}`;
const lastKey = (d: Diff) => `gl-cbn-last-${d}`;

function store<T>(k: string, v?: T | null): T | null {
  try {
    if (v === undefined) {
      const raw = localStorage.getItem(k);
      return raw ? (JSON.parse(raw) as T) : null;
    }
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
  return null;
}

let fileP: Promise<PicFile> | null = null;
// A failed download is forgotten and tried again (1 s, 2 s, 4 s …): a dropped connection used to keep the rejected promise for
// good, so Play filled for ever and no picture showed (player report, Polish tablet, 4 Dec 2026).
const loadFile = (): Promise<PicFile> =>
  (fileP ??= import("./pics.json").then(
    (m) => (m.default ?? m) as unknown as PicFile,
    (e: unknown) => {
      fileP = null;
      throw e;
    },
  ));
const loadFileRetry = async (): Promise<PicFile> => {
  for (let wait = 1000; ; wait = Math.min(wait * 2, 15000)) {
    try {
      return await loadFile();
    } catch {
      await new Promise((r) => setTimeout(r, wait));
    }
  }
};

/** A colour mixed toward the paper: the tint of the squares still waiting for the picked colour. */
function tint(hex: string, k: number): string {
  const n = parseInt(hex.slice(1), 16);
  const p = parseInt(PAPER.slice(1), 16);
  const mix = (sh: number) => Math.round(((n >> sh) & 255) * k + ((p >> sh) & 255) * (1 - k));
  return `rgb(${mix(16)},${mix(8)},${mix(0)})`;
}
function dark(hex: string): boolean {
  const n = parseInt(hex.slice(1), 16);
  return 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) < 150;
}
const initials = (name: string) => Array.from(name.trim()).slice(0, 2).join("").toUpperCase() || "?";
const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

/** A small picture: painted squares in colour, the rest in paper (the gallery and the start card). */
function Thumb({ b, bits, size = 72 }: { b: Board; bits?: Uint8Array | null; size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    c.width = b.n;
    c.height = b.n;
    const g = c.getContext("2d")!;
    const img = g.createImageData(b.n, b.n);
    const rgb = b.colors.map((h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]);
    for (let i = 0; i < b.cells.length; i++) {
      const on = !bits || bits[i];
      const [r, gg, bb] = rgb[b.cells[i]];
      const k = on ? 1 : 0.16;
      img.data[i * 4] = Math.round(r * k + 251 * (1 - k));
      img.data[i * 4 + 1] = Math.round(gg * k + 248 * (1 - k));
      img.data[i * 4 + 2] = Math.round(bb * k + 241 * (1 - k));
      img.data[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }, [b, bits]);
  return <canvas ref={ref} className={s.thumb} style={{ width: size, height: size }} aria-hidden="true" />;
}

export function ColorByNumber({ locale, math = false }: { locale: Locale; math?: boolean }) {
  const c = chrome(locale);
  const t = cbnStrings[locale];
  const m = math ? cbnMath[locale] : null;
  const [sums, setSums] = useState<Sums>("plus");
  const z = COZY[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [file, setFile] = useState<PicFile | null>(null);
  const [phase, setPhase] = useState<Phase>("menu");
  const [mode, setMode] = useState<Mode>("medium");
  const [pick, setPick] = useState<Diff>("medium");
  const [pic, setPic] = useState<string>(PIC_IDS[0]);
  const [diff, setDiff] = useState<Diff>("medium");
  const [sel, setSel] = useState(0);
  const [ver, setVer] = useState(0);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.hop.start);
  const [lesson, setLesson] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const [galleryVer, setGalleryVer] = useState(0);
  const ctl = useCozy();
  const stage = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const particles = useRef<ParticlesHandle>(null);
  const painted = useRef<Uint8Array>(new Uint8Array(0));
  const own = useRef<Uint8Array>(new Uint8Array(0));
  const secs = useRef(0);
  const taught = useRef(false);
  const recorded = useRef(false);
  const online = mode === "online";
  const box = useBoxSize(body, phase === "play");

  const say = useCallback((m: Mood, q: string) => {
    setMood(m);
    setQuip(q);
  }, []);

  // ---- online --------------------------------------------------------------------------------
  const onSnap = useRef<(d: unknown) => void>(() => undefined);
  const table = useTable({ game: "colorbynumber", locale, onLive: (d) => onSnap.current(d) });
  const round = useOnlineRound({
    table,
    locale,
    game: "colorbynumber",
    active: online,
    profile,
    setProfile,
    setEnd: () => undefined,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
    together: true,
  });
  const ov = online ? (round.view?.g as CbnView | undefined) : undefined;
  const me = online ? (round.view?.you ?? 0) : 0;

  useEffect(() => {
    addFontCss("/fonts/cardroom.css");
    setProfile(loadProfile());
    setDailyDone(!!store<Save>(dailyKey())?.b && !!store(`${dailyKey()}-done`));
    const saved = store<Diff>(PICK);
    if (saved && saved in SIZE) setPick(saved);
    if (math) {
      const k = store<Sums>(SUMS_KEY);
      if (k && SUMS.includes(k)) setSums(k);
    }
    void loadFileRetry().then(setFile);
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setPhase("play");
      setMode("online");
      void table.join(code.toUpperCase());
    } else if (takeDailyLink()) {
      setPhase("play");
      setMode("daily");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase !== "menu" || !table.available || embedded) return;
    if (peekPlayLink()) play("online");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.available]);

  // ---- the picture on screen -----------------------------------------------------------------
  const playPic = online ? (ov?.pic ?? null) : pic;
  const playDiff: Diff = online ? (ov?.d ?? "medium") : mode === "daily" ? DAILY_DIFF : diff;
  const board = useMemo(() => (file && playPic ? boardOf(file, playPic, playDiff) : null), [file, playPic, playDiff]);
  // the maths page: one sum per square, the same for everyone on this picture and size
  const labels = useMemo(() => {
    if (!math || !board) return null;
    const seed = hash(`${board.id}:${board.n}:${sums}`);
    return Array.from(board.cells, (k, i) => sumLabel(k + 1, sums, seed, i));
  }, [math, board, sums]);
  const minCell = math ? MATH_MIN : 12;

  const left = useMemo(() => {
    void ver;
    if (!board) return [] as number[];
    const l = new Array<number>(board.colors.length).fill(0);
    for (let i = 0; i < board.cells.length; i++) if (!painted.current[i]) l[board.cells[i]]++;
    return l;
  }, [board, ver]);
  const totalLeft = left.reduce((a, b) => a + b, 0);
  const pct = board ? Math.floor(((board.cells.length - totalLeft) / board.cells.length) * 100) : 0;

  // load (or start) the picture's progress whenever it changes
  const loadedFor = useRef("");
  useEffect(() => {
    if (!board) return;
    const key = online ? `online:${ov?.gen}` : `${mode}:${board.id}:${playDiff}:${mode === "daily" ? todayKey() : ""}`;
    if (loadedFor.current === key) return;
    loadedFor.current = key;
    const n = board.cells.length;
    own.current = new Uint8Array(n);
    if (online) {
      painted.current = new Uint8Array(n);
      secs.current = 0;
    } else {
      const sv = store<Save>(mode === "daily" ? dailyKey() : saveKey(playDiff, board.id));
      painted.current = sv ? unpackBits(sv.b, n) : new Uint8Array(n);
      secs.current = sv?.s ?? 0;
      // a finished picture opened again from the gallery starts over (today's picture stays finished)
      if (mode !== "daily" && painted.current.every(Boolean)) {
        painted.current = new Uint8Array(n);
        secs.current = 0;
      }
      if (mode !== "daily") store(lastKey(playDiff), board.id);
    }
    recorded.current = false;
    taught.current = false;
    prevLeft.current = [];
    view.current = { z: 1, x: 0, y: 0, fitted: false };
    touched.current = false;
    let first = 0;
    for (let i = 0; i < n; i++)
      if (!painted.current[i]) {
        first = board.cells[i];
        break;
      }
    setSel(first);
    setEnd(null);
    setVer((v) => v + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board, online, ov?.gen, mode]);

  // the table's picture: take every square it says is painted
  useEffect(() => {
    if (!online || !ov || !board || ov.own.length !== board.cells.length) return;
    let changed = false;
    for (let i = 0; i < ov.own.length; i++) {
      const v = ov.own.charCodeAt(i) - 48;
      if (v > 0 && !painted.current[i]) {
        painted.current[i] = 1;
        own.current[i] = v;
        changed = true;
      }
    }
    if (changed) {
      setVer((x) => x + 1);
      dirty.current = true;
    }
    // squares painted here that the table still has open (a lost message): send them again, each under its own colour
    const again = new Map<number, number[]>();
    for (let i = 0; i < ov.own.length; i++)
      if (ov.own.charCodeAt(i) === 48 && painted.current[i] && own.current[i] === me + 1) {
        const k = board.cells[i];
        again.set(k, [...(again.get(k) ?? []), i]);
      }
    again.forEach((list, k) => {
      for (let j = 0; j < list.length; j += 240) table.send({ t: "live", d: { p: list.slice(j, j + 240), k } });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, ov, board]);
  // online, the picture is finished when the table says so
  useEffect(() => {
    if (online && ov?.done && board && phase === "play") finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, ov?.done, ov?.gen, board, phase]);

  // ---- saving and the clock ------------------------------------------------------------------
  const persist = useCallback(() => {
    if (online || !board) return;
    store<Save>(mode === "daily" ? dailyKey() : saveKey(playDiff, board.id), { b: packBits(painted.current), s: Math.round(secs.current) });
  }, [online, board, mode, playDiff]);
  const playing = phase === "play" && !!board && !end && totalLeft > 0;
  const lastInput = useRef(0);
  useEffect(() => {
    if (!playing) return;
    let prev = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      // the clock only runs while someone is painting (a tab left open overnight doesn't count)
      if (!document.hidden && now - lastInput.current < 30000) secs.current += (now - prev) / 1000;
      prev = now;
    }, 1000);
    return () => clearInterval(id);
  }, [playing]);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(persist, 4000);
    const bye = () => persist();
    window.addEventListener("pagehide", bye);
    return () => {
      clearInterval(id);
      window.removeEventListener("pagehide", bye);
      persist();
    };
  }, [playing, persist]);

  // ---- drawing ---------------------------------------------------------------------------------
  type ViewT = { z: number; x: number; y: number; fitted: boolean };
  const view = useRef<ViewT>({ z: 1, x: 0, y: 0, fitted: false });
  const dirty = useRef(true);
  const flash = useRef<{ i: number; until: number } | null>(null);
  const pulse = useRef<{ i: number; until: number } | null>(null);
  const cursors = useRef<Map<number, { x: number; y: number; at: number }>>(new Map());

  // layout: the picture's square and where the colours go
  const wide = box.w >= 760 && box.w > box.h;
  const swCols = board ? Math.min(board.colors.length, 9) : 9;
  const swRows = board ? Math.ceil(board.colors.length / swCols) : 1;
  // on narrow frames the picture gets the height the tray (colours, the table's seats) and the friend line leave
  const tray = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLParagraphElement>(null);
  const [extra, setExtra] = useState(0);
  useEffect(() => {
    if (wide || phase !== "play") return;
    const measure = () => setExtra((tray.current?.offsetHeight ?? 0) + (line.current ? line.current.offsetHeight + 16 : 0));
    measure();
    const ro = new ResizeObserver(measure);
    if (tray.current) ro.observe(tray.current);
    if (line.current) ro.observe(line.current);
    return () => ro.disconnect();
  }, [wide, phase, online, board]);
  const side = useMemo(() => {
    if (!box.w || !box.h) return 0;
    if (wide) return Math.max(160, Math.min(box.h - 8, box.w - 260 - 56 - 8, 980));
    const below = (extra || 26 + swRows * 50 + (swRows - 1) * 6) + 16 + 14;
    return Math.max(160, Math.min(box.w, box.h - below, 640));
  }, [box.w, box.h, wide, swRows, extra]);

  const geom = useCallback(() => {
    const n = board?.n ?? 20;
    const v = view.current;
    const cell = (side / n) * v.z;
    return { n, cell, x0: v.x, y0: v.y };
  }, [board, side]);

  const clampView = useCallback(() => {
    const v = view.current;
    v.z = Math.max(1, Math.min(v.z, board ? board.n / 6 : 6));
    const size = side * v.z;
    v.x = Math.min(0, Math.max(side - size, v.x));
    v.y = Math.min(0, Math.max(side - size, v.y));
  }, [board, side]);

  // small screens start zoomed in far enough to read the numbers; until the player zooms, a new size fits again
  const touched = useRef(false);
  useEffect(() => {
    if (!board || !side || (view.current.fitted && touched.current)) return;
    view.current.fitted = true;
    view.current = { z: 1, x: 0, y: 0, fitted: true };
    const cell = side / board.n;
    if (cell < minCell) {
      view.current.z = Math.min(board.n / 6, (math ? MATH_CELL : 15) / cell);
      const size = side * view.current.z;
      view.current.x = (side - size) / 2;
      view.current.y = (side - size) / 2;
    }
    clampView();
    dirty.current = true;
  }, [board, side, clampView, minCell, math]);

  useEffect(() => {
    dirty.current = true;
  }, [ver, sel, side, board, labels]);

  useEffect(() => {
    if (phase !== "play" || !board) return;
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const cv = canvas.current;
      if (!cv || !side) return;
      const now = performance.now();
      const anim = (flash.current && flash.current.until > now) || (pulse.current && pulse.current.until > now) || cursors.current.size > 0;
      if (!dirty.current && !anim) return;
      dirty.current = false;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const px = Math.round(side * dpr);
      if (cv.width !== px) {
        cv.width = px;
        cv.height = px;
      }
      const g = cv.getContext("2d")!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.fillStyle = PAPER;
      g.fillRect(0, 0, side, side);
      const { n, cell, x0, y0 } = geom();
      const c0 = Math.max(0, Math.floor(-x0 / cell));
      const r0 = Math.max(0, Math.floor(-y0 / cell));
      const c1 = Math.min(n - 1, Math.floor((side - x0) / cell));
      const r1 = Math.min(n - 1, Math.floor((side - y0) / cell));
      const selTint = tint(board.colors[sel] ?? "#cccccc", 0.32);
      const numbers = cell >= minCell;
      const lines = cell >= 5;
      // painted squares a hair bigger so no seam shows between them
      for (let r = r0; r <= r1; r++)
        for (let q = c0; q <= c1; q++) {
          const i = r * n + q;
          const k = board.cells[i];
          const x = x0 + q * cell;
          const y = y0 + r * cell;
          if (painted.current[i]) {
            g.fillStyle = board.colors[k];
            g.fillRect(Math.floor(x), Math.floor(y), Math.ceil(cell) + 1, Math.ceil(cell) + 1);
          } else if (k === sel) {
            g.fillStyle = selTint;
            g.fillRect(x, y, cell, cell);
          }
        }
      if (lines) {
        g.strokeStyle = LINE;
        g.lineWidth = cell >= 14 ? 1 : 0.5;
        g.beginPath();
        for (let r = r0; r <= r1; r++)
          for (let q = c0; q <= c1; q++) {
            const i = r * n + q;
            if (painted.current[i]) continue;
            g.rect(x0 + q * cell + 0.25, y0 + r * cell + 0.25, cell - 0.5, cell - 0.5);
          }
        g.stroke();
      }
      if (numbers) {
        g.font = labels ? `700 ${Math.round(Math.min(cell * 0.36, 17))}px Figtree, system-ui, sans-serif` : `700 ${Math.round(Math.min(cell * 0.5, 20))}px Figtree, system-ui, sans-serif`;
        g.textAlign = "center";
        g.textBaseline = "middle";
        for (let r = r0; r <= r1; r++)
          for (let q = c0; q <= c1; q++) {
            const i = r * n + q;
            if (painted.current[i]) continue;
            const k = board.cells[i];
            g.fillStyle = k === sel ? "#1f3b2a" : "#8c8273";
            g.fillText(labels ? labels[i] : String(k + 1), x0 + (q + 0.5) * cell, y0 + (r + 0.52) * cell);
          }
      }
      const ring = (i: number, color: string, w: number) => {
        const q = i % n;
        const r = Math.floor(i / n);
        g.strokeStyle = color;
        g.lineWidth = w;
        g.strokeRect(x0 + q * cell + w / 2, y0 + r * cell + w / 2, cell - w, cell - w);
      };
      if (flash.current && flash.current.until > now) ring(flash.current.i, "#e8504a", Math.max(2, cell * 0.12));
      if (pulse.current && pulse.current.until > now) {
        const k = 0.5 + 0.5 * Math.sin(now / 120);
        const i = pulse.current.i;
        const q = i % n;
        const r = Math.floor(i / n);
        g.strokeStyle = "#2b2520";
        g.lineWidth = 3;
        g.beginPath();
        g.arc(x0 + (q + 0.5) * cell, y0 + (r + 0.5) * cell, cell * (0.8 + 0.5 * k) + 6, 0, Math.PI * 2);
        g.stroke();
      }
      // friends' cursors (online)
      cursors.current.forEach((cu, seat) => {
        if (now - cu.at > 8000) {
          cursors.current.delete(seat);
          return;
        }
        const x = x0 + cu.x * cell;
        const y = y0 + cu.y * cell;
        const bot = !!round.view?.seats?.[seat]?.bot;
        const col = bot ? HOPS : SEAT_COLORS[seat % 4];
        g.save();
        g.translate(x, y);
        g.fillStyle = col;
        g.strokeStyle = "#0f2a2a";
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(6, 17);
        g.lineTo(9, 10);
        g.lineTo(17, 7);
        g.closePath();
        g.fill();
        g.stroke();
        const name = bot ? o.hop : (round.view?.seats?.[seat]?.name ?? "");
        if (name) {
          g.font = "800 12px Figtree, system-ui, sans-serif";
          const w = g.measureText(name).width + 16;
          g.fillStyle = col;
          g.beginPath();
          g.roundRect(8, 16, w, 20, 10);
          g.fill();
          g.fillStyle = bot ? "#0d1420" : SEAT_INK[seat % 4];
          g.textAlign = "left";
          g.textBaseline = "middle";
          g.fillText(name, 16, 26.5);
        }
        g.restore();
      });
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [phase, board, side, sel, geom, round.view?.seats, o.hop, labels, minCell]);

  // ---- painting --------------------------------------------------------------------------------
  /** Squares waiting to go to the table, per colour (the table checks each against its colour). */
  const outbox = useRef<Map<number, number[]>>(new Map());
  const outTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tableRef = useRef(table);
  tableRef.current = table;
  const flushOut = useCallback(() => {
    outbox.current.forEach((list, k) => {
      while (list.length) tableRef.current.send({ t: "live", d: { p: list.splice(0, 240), k } });
    });
    outbox.current.clear();
  }, []);
  const lastPop = useRef(0);

  const finish = useCallback(() => {
    if (recorded.current || !board) return;
    recorded.current = true;
    persist();
    particles.current?.fireworks();
    sfx.win();
    haptic([30, 60, 30]);
    say("win", t.hop.done);
    const name = t.pics[board.id] ?? board.id;
    if (online) {
      painted.current.fill(1);
      setVer((v) => v + 1);
      setTimeout(
        () =>
          setEnd({
            result: "won",
            title: t.endTitle,
            body: t.endBody(name),
            cells: [
              { label: t.cells, value: String(board.cells.length) },
              { label: t.colours, value: String(board.colors.length) },
              { label: t.time, value: "–" },
            ],
            xp: 0,
            hats: [],
            leveled: false,
            primary: { label: t.nextPic, onClick: () => tableRef.current.send({ t: "live", d: { go: 1 } }) },
          }),
        900,
      );
      return;
    }
    const daily = mode === "daily";
    if (daily) {
      store(`${dailyKey()}-done`, 1);
      setDailyDone(true);
    }
    const sec = Math.max(1, Math.round(secs.current));
    const p = profile ?? loadProfile();
    const res = recordGame(p, {
      won: true,
      score: board.cells.length,
      difficulty: `colorbynumber-${daily ? "daily" : playDiff}`,
      daily: daily ? todayKey() : null,
      // the maths page's pictures take longer: they stay off the time boards (the Daily still counts)
      ...(taught.current || (math && !daily) ? { practice: true } : { board: sec }),
    });
    setProfile({ ...p });
    setGalleryVer((v) => v + 1);
    setTimeout(
      () =>
        setEnd({
          result: "won",
          title: t.endTitle,
          body: t.endBody(name),
          cells: [
            { label: t.time, value: clock(sec) },
            { label: t.cells, value: String(board.cells.length) },
            { label: t.colours, value: String(board.colors.length) },
          ],
          xp: res.xpGained,
          hats: res.newHats,
          leveled: res.leveledUp,
          newBest: res.newBestScore,
          primary: daily ? { label: t.allPics, onClick: () => toMenu() } : { label: t.nextPic, onClick: () => nextPicture() },
          secondary: daily ? undefined : { label: t.allPics, onClick: () => toMenu() },
        }),
      1000,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board, online, mode, playDiff, profile, persist, say, t]);

  /** Paints what's right in `cells` with the picked colour. `tap` = one square pressed on its own (a wrong one says so). */
  const paintCells = useCallback(
    (cells: number[], tap: boolean) => {
      if (!board || end || totalLeftRef.current === 0) return;
      lastInput.current = performance.now();
      let n = 0;
      for (const i of cells) {
        if (i < 0 || i >= board.cells.length || painted.current[i]) continue;
        if (board.cells[i] !== sel) {
          if (tap && cells.length === 1) {
            flash.current = { i, until: performance.now() + 450 };
            dirty.current = true;
            say("think", labels && m ? m.wrong(labels[i], board.cells[i] + 1) : t.hop.wrong(board.cells[i] + 1));
            sfx.unflag();
          }
          continue;
        }
        painted.current[i] = 1;
        own.current[i] = me + 1;
        n++;
        if (online) {
          const q = outbox.current.get(sel) ?? [];
          q.push(i);
          outbox.current.set(sel, q);
        }
      }
      if (!n) return;
      pulse.current = null;
      dirty.current = true;
      const now = performance.now();
      if (now - lastPop.current > 70) {
        lastPop.current = now;
        sfx.pop(2);
      }
      if (online && !outTimer.current)
        outTimer.current = setTimeout(() => {
          outTimer.current = null;
          flushOut();
        }, 90);
      setVer((v) => v + 1);
    },
    [board, end, sel, me, online, say, t, flushOut],
  );
  const totalLeftRef = useRef(totalLeft);
  totalLeftRef.current = totalLeft;

  // a colour finished: say so and move to the next one with squares left; the last square finishes the picture
  const prevLeft = useRef<number[]>([]);
  useEffect(() => {
    if (!board || phase !== "play") return;
    const before = prevLeft.current;
    prevLeft.current = left;
    if (totalLeft === 0 && before.length && before.some((x) => x > 0)) {
      if (!online) finish();
      return;
    }
    if (before.length === left.length && before[sel] > 0 && left[sel] === 0 && totalLeft > 0) {
      say("happy", t.hop.colourDone(t.colors[board.names[sel]] ?? ""));
      sfx.flag();
      const next = left.findIndex((x, k) => x > 0 && k > sel);
      setSel(next >= 0 ? next : left.findIndex((x) => x > 0));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);

  // online snaps: friends' strokes and cursors
  onSnap.current = (d) => {
    const m = d as { g?: number; p?: number[]; c?: [number, number, number][] };
    if (!board || !ov || m.g !== ov.gen) return;
    if (m.p?.length) {
      for (let j = 0; j + 1 < m.p.length; j += 2) {
        const i = m.p[j];
        if (i >= 0 && i < painted.current.length && !painted.current[i]) {
          painted.current[i] = 1;
          own.current[i] = m.p[j + 1] + 1;
        }
      }
      setVer((v) => v + 1);
    }
    m.c?.forEach(([seat, x, y]) => cursors.current.set(seat, { x, y, at: performance.now() }));
    dirty.current = true;
  };

  // ---- pointers: paint with one, pan and pinch with two (or the right mouse button / wheel) ------------------------------
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ kind: "none" | "wait" | "paint" | "pan" | "pinch"; last: number; sx: number; sy: number; timer: ReturnType<typeof setTimeout> | null; dist: number; mx: number; my: number }>({ kind: "none", last: -1, sx: 0, sy: 0, timer: null, dist: 0, mx: 0, my: 0 });
  const lastCur = useRef(0);

  const cellAt = useCallback(
    (cx: number, cy: number) => {
      const cv = canvas.current;
      if (!cv) return -1;
      const r = cv.getBoundingClientRect();
      const { n, cell, x0, y0 } = geom();
      const q = Math.floor((cx - r.left - x0) / cell);
      const w = Math.floor((cy - r.top - y0) / cell);
      return q < 0 || w < 0 || q >= n || w >= n ? -1 : w * n + q;
    },
    [geom],
  );
  const sendCursor = useCallback(
    (cx: number, cy: number) => {
      if (!online) return;
      const now = performance.now();
      if (now - lastCur.current < 160) return;
      lastCur.current = now;
      const cv = canvas.current;
      if (!cv) return;
      const r = cv.getBoundingClientRect();
      const { cell, x0, y0 } = geom();
      table.send({ t: "live", d: { c: [(cx - r.left - x0) / cell, (cy - r.top - y0) / cell] } });
    },
    [online, geom, table],
  );

  const startPaint = (x: number, y: number) => {
    const gs = gesture.current;
    gs.kind = "paint";
    const i = cellAt(x, y);
    gs.last = i;
    if (i >= 0) paintCells([i], true);
  };

  const onDown = (e: RPointerEvent<HTMLCanvasElement>) => {
    unlock();
    e.currentTarget.setPointerCapture(e.pointerId);
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const gs = gesture.current;
    if (ptrs.current.size === 2) {
      if (gs.timer) clearTimeout(gs.timer);
      gs.timer = null;
      const [a, b] = [...ptrs.current.values()];
      gs.kind = "pinch";
      gs.dist = Math.hypot(a.x - b.x, a.y - b.y);
      gs.mx = (a.x + b.x) / 2;
      gs.my = (a.y + b.y) / 2;
      return;
    }
    if (ptrs.current.size > 2) return;
    if (e.pointerType === "mouse" && e.button !== 0) {
      gs.kind = "pan";
      gs.sx = e.clientX;
      gs.sy = e.clientY;
      return;
    }
    if (e.pointerType === "mouse") {
      startPaint(e.clientX, e.clientY);
      return;
    }
    // a finger waits a moment: a second one arriving makes it a pinch, not a paint
    gs.kind = "wait";
    gs.sx = e.clientX;
    gs.sy = e.clientY;
    gs.timer = setTimeout(() => {
      gs.timer = null;
      if (gesture.current.kind === "wait") startPaint(gs.sx, gs.sy);
    }, 70);
  };

  const onMove = (e: RPointerEvent<HTMLCanvasElement>) => {
    sendCursor(e.clientX, e.clientY);
    if (!ptrs.current.has(e.pointerId)) return;
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const gs = gesture.current;
    const v = view.current;
    if ((gs.kind === "pinch" && ptrs.current.size >= 2) || gs.kind === "pan") touched.current = true;
    if (gs.kind === "pinch" && ptrs.current.size >= 2) {
      const [a, b] = [...ptrs.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const r = canvas.current!.getBoundingClientRect();
      const k = dist / Math.max(1, gs.dist);
      const z0 = v.z;
      v.z = v.z * k;
      clampView();
      const kk = v.z / z0;
      v.x = mx - r.left - (gs.mx - r.left - v.x) * kk;
      v.y = my - r.top - (gs.my - r.top - v.y) * kk;
      gs.dist = dist;
      gs.mx = mx;
      gs.my = my;
      clampView();
      dirty.current = true;
      return;
    }
    if (gs.kind === "pan") {
      v.x += e.clientX - gs.sx;
      v.y += e.clientY - gs.sy;
      gs.sx = e.clientX;
      gs.sy = e.clientY;
      clampView();
      dirty.current = true;
      return;
    }
    if (gs.kind === "wait" && Math.hypot(e.clientX - gs.sx, e.clientY - gs.sy) > 6) {
      if (gs.timer) clearTimeout(gs.timer);
      gs.timer = null;
      startPaint(gs.sx, gs.sy);
    }
    if (gs.kind === "paint") {
      const i = cellAt(e.clientX, e.clientY);
      if (i < 0 || i === gs.last) return;
      const path = gs.last >= 0 && board ? lineCells(board.n, gs.last, i) : [i];
      gs.last = i;
      paintCells(path, false);
    }
  };

  const onUp = (e: RPointerEvent<HTMLCanvasElement>) => {
    ptrs.current.delete(e.pointerId);
    const gs = gesture.current;
    if (gs.kind === "wait") {
      if (gs.timer) clearTimeout(gs.timer);
      gs.timer = null;
      startPaint(gs.sx, gs.sy);
    }
    if (ptrs.current.size === 0) gs.kind = "none";
    else if (gs.kind === "pinch") gs.kind = "pan";
    const rest = [...ptrs.current.values()][0];
    if (rest) {
      gs.sx = rest.x;
      gs.sy = rest.y;
    }
  };

  const zoomBy = useCallback(
    (k: number, cx?: number, cy?: number) => {
      touched.current = true;
      const v = view.current;
      const px = cx ?? side / 2;
      const py = cy ?? side / 2;
      const z0 = v.z;
      v.z *= k;
      clampView();
      const kk = v.z / z0;
      v.x = px - (px - v.x) * kk;
      v.y = py - (py - v.y) * kk;
      clampView();
      dirty.current = true;
    },
    [side, clampView],
  );
  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = cv.getBoundingClientRect();
      if (e.ctrlKey || Math.abs(e.deltaY) > Math.abs(e.deltaX)) zoomBy(Math.exp(-e.deltaY * 0.0022), e.clientX - r.left, e.clientY - r.top);
      else {
        view.current.x -= e.deltaX;
        clampView();
        dirty.current = true;
      }
    };
    cv.addEventListener("wheel", wheel, { passive: false });
    return () => cv.removeEventListener("wheel", wheel);
  }, [zoomBy, clampView, phase, board]);

  // keys: number keys pick a colour, + / - zoom
  useEffect(() => {
    if (phase !== "play" || !board) return;
    const key = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^[1-9]$/.test(e.key)) {
        const k = Number(e.key) - 1;
        if (k < board.colors.length) setSel(k);
      } else if (e.key === "+" || e.key === "=") zoomBy(1.25);
      else if (e.key === "-" || e.key === "_") zoomBy(0.8);
      else if (e.key === "0") fitAll();
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [phase, board, zoomBy]);

  // ---- Teach me: Hops points at the nearest square of the picked colour, and brings it into view -----------------------
  const teach = () => {
    if (!board) return;
    unlock();
    const { cell, x0, y0 } = geom();
    const cx = (side / 2 - x0) / cell;
    const cy = (side / 2 - y0) / cell;
    const i = nearestOpen(board, painted.current, sel, cx, cy);
    if (i < 0) return;
    const k = board.cells[i];
    if (k !== sel) setSel(k);
    // make sure it can be seen and read: zoom so a square is at least 18 px, centred on it
    const v = view.current;
    touched.current = true;
    const need = math ? MATH_MIN + 4 : 18;
    if ((side / board.n) * v.z < need) v.z = Math.min(board.n / 6, need / (side / board.n));
    const c2 = (side / board.n) * v.z;
    v.x = side / 2 - ((i % board.n) + 0.5) * c2;
    v.y = side / 2 - (Math.floor(i / board.n) + 0.5) * c2;
    clampView();
    pulse.current = { i, until: performance.now() + 2600 };
    dirty.current = true;
    if (!online) taught.current = true;
    const line = t.hop.hint(t.colors[board.names[k]] ?? "", k + 1);
    setLesson(line);
    say("think", line);
    sfx.flag();
  };

  // ---- menus -------------------------------------------------------------------------------------
  const nextPicture = () => {
    const d = diff;
    const done = (id: string) => {
      const sv = store<Save>(saveKey(d, id));
      if (!sv || !file) return false;
      const b = boardOf(file, id, d);
      return !!b && unpackBits(sv.b, b.cells.length).every(Boolean);
    };
    const at = PIC_IDS.indexOf(pic as (typeof PIC_IDS)[number]);
    const list = PIC_IDS.map((_, k) => PIC_IDS[(at + 1 + k) % PIC_IDS.length]);
    startPic(list.find((id) => !done(id)) ?? list[0], d);
  };
  const startPic = (id: string, d: Diff) => {
    unlock();
    if (online) table.leave();
    setMode(d);
    setDiff(d);
    setPic(id);
    setPhase("play");
    setEnd(null);
    say("happy", t.hop.start);
    loadedFor.current = "";
  };
  // a press before the pictures are in is kept and plays as soon as they are
  const queued = useRef<Mode | null>(null);
  const play = (m: Mode) => {
    unlock();
    if (!file) {
      queued.current = m;
      return;
    }
    if (online && m !== "online") table.leave();
    setPhase("play");
    setEnd(null);
    loadedFor.current = "";
    if (m === "online") {
      table.setProblem(null);
      setMode("online");
      say("happy", t.hop.online);
      return;
    }
    if (m === "daily") {
      setMode("daily");
      setPic(dailyPic(todayKey()));
      say("happy", dailyDone ? t.dailyDone : t.hop.daily);
      return;
    }
    const last = store<string>(lastKey(m));
    startPic(last && (PIC_IDS as readonly string[]).includes(last) ? last : PIC_IDS[0], m);
  };
  useEffect(() => {
    if (file && queued.current) {
      const m = queued.current;
      queued.current = null;
      play(m);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file]);
  const picsLoad = useLoadProgress({ game: "colorbynumber", on: !file });
  // a #daily link: today's picture
  useEffect(() => {
    if (mode === "daily" && phase === "play") setPic(dailyPic(todayKey()));
  }, [mode, phase]);
  const choose = (d: Diff) => {
    setPick(d);
    store(PICK, d);
    sfx.tap();
  };
  const toMenu = () => {
    persist();
    if (online) table.leave();
    setEnd(null);
    setPhase("menu");
    setGalleryVer((v) => v + 1);
  };
  useOnlineClose(toMenu);
  const peek = useMenuPeek(phase === "play", toMenu);

  // the gallery: every picture at the picked size, with how far it is painted
  const gallery = useMemo(() => {
    void galleryVer;
    if (!file) return [];
    return PIC_IDS.map((id) => {
      const b = boardOf(file, id, pick);
      if (!b) return null;
      const sv = typeof window === "undefined" ? null : store<Save>(saveKey(pick, id));
      const bits = sv ? unpackBits(sv.b, b.cells.length) : null;
      const done = bits ? bits.reduce((a, x) => a + x, 0) : 0;
      return { id, b, bits, pct: Math.floor((done / b.cells.length) * 100) };
    }).filter(Boolean) as { id: string; b: Board; bits: Uint8Array | null; pct: number }[];
  }, [file, pick, galleryVer]);
  const lastPick = typeof window === "undefined" ? null : store<string>(lastKey(pick));
  const lastStarted = gallery.find((g) => g.id === lastPick && g.pct > 0 && g.pct < 100);

  const startCard = (pk: PeekProps = {}) => (
    <CozyStart
      {...pk}
      locale={locale}
      kicker={t[pick]}
      title={m ? m.title : t.title}
      blurb={m ? m.help : t.help}
      hero={
        file ? (
          <div className={s.hero} aria-hidden="true">
            {(() => {
              const b = boardOf(file, "balloon", "easy");
              return b ? <Thumb b={b} size={92} /> : null;
            })()}
          </div>
        ) : (
          <div className={s.hero} aria-hidden="true">
            <span className={`${s.heroWait} gl-shimmer`} />
          </div>
        )
      }
      diffs={(["easy", "medium", "hard"] as Diff[]).map((d) => ({ id: d, label: t[d], sub: t.sizeSub(SIZE[d]) }))}
      diff={pick}
      onDiff={(id) => choose(id as Diff)}
      extra={
        <>
          {m && (
            <div className={s.galleryWrap}>
              <span className={s.galleryLabel}>{m.sums}</span>
              <div className={s.sums} role="radiogroup" aria-label={m.sums}>
                {SUMS.map((k) => (
                  <button
                    key={k}
                    type="button"
                    role="radio"
                    aria-checked={sums === k}
                    className={s.sumBtn}
                    onClick={() => {
                      setSums(k);
                      store(SUMS_KEY, k);
                    }}
                  >
                    <b>{m[k]}</b>
                    <span>{k === "plus" ? "3+4" : k === "minus" ? "9−2" : "3×4 · 12÷2"}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {gallery.length ? (
          <div className={s.galleryWrap}>
            <span className={s.galleryLabel}>{t.pictures}</span>
            <div className={s.gallery} role="list">
              {gallery.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  role="listitem"
                  className={s.tile}
                  data-done={g.pct >= 100 || undefined}
                  onClick={() => {
                    pk.onLeave?.();
                    startPic(g.id, pick);
                  }}
                  aria-label={`${t.pics[g.id] ?? g.id}, ${t.pctPainted(g.pct)}`}
                >
                  <Thumb b={g.b} bits={g.bits} size={64} />
                  <span className={s.tileName}>{t.pics[g.id] ?? g.id}</span>
                  {g.pct > 0 && <span className={s.tilePct}>{g.pct >= 100 ? "✓" : `${g.pct}%`}</span>}
                </button>
              ))}
            </div>
          </div>
        ) : !file ? (
          <div className={s.galleryWrap} aria-hidden="true">
            <span className={s.galleryLabel}>{t.pictures}</span>
            <div className={s.gallery}>
              {Array.from({ length: 8 }, (_, i) => (
                <span key={i} className={`${s.tile} ${s.tileWait} gl-shimmer`} />
              ))}
            </div>
          </div>
        ) : null}
        </>
      }
      cards={[
        { id: "daily", icon: <Icon d={ICONS.cal} />, title: z.daily, sub: t.dailySub, badge: dailyDone ? z.dailyDone : `#${dailyNumber()}`, onClick: () => play("daily") },
        ...(onlineMode(table, embedded, "online", o.online).length
          ? [{ id: "online", icon: <Icon d={ICONS.play} />, title: t.onlineTitle, sub: t.onlineSub, badge: "2–4", onClick: () => play("online") }]
          : []),
      ]}
      playLabel={lastStarted ? t.continueOne : t.startOne}
      onPlay={() => play(pick)}
      loading={file ? null : (picsLoad ?? 0.06)}
    />
  );

  const modeLabel = online ? t.onlineTitle : mode === "daily" ? c.dailyTitle(dailyNumber()) : t[playDiff];
  const endSkin = useMemo(() => cozyEnd({ kicker: modeLabel }), [modeLabel]);
  const picName = board ? (t.pics[board.id] ?? board.id) : t.title;

  // who's painting with you (online)
  const friends = online ? (round.view?.seats ?? []).map((p, i) => ({ p, i })).filter(({ p, i }) => p && i !== me) : [];
  const friendLine = friends.length === 1 ? t.together(friends[0].p?.bot ? o.hop : friends[0].p?.name || o.hop) : friends.length > 1 ? t.togetherMany(friends.length) : null;

  const palette = board?.colors.map((col, k) => ({ k, col, name: t.colors[board.names[k]] ?? board.names[k], left: left[k] ?? 0 })) ?? [];
  const selName = palette[sel]?.name ?? "";
  const fitAll = () => {
    view.current = { z: 1, x: 0, y: 0, fitted: true };
    dirty.current = true;
  };
  const zoomKeys = (
    <div className={s.zoom}>
      <button type="button" onClick={() => zoomBy(1 / 1.4)} aria-label={t.zoomOut} title={t.zoomOut}>
        −
      </button>
      <button type="button" onClick={fitAll} aria-label={t.fit} title={t.fit}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        </svg>
      </button>
      <button type="button" onClick={() => zoomBy(1.4)} aria-label={t.zoomIn} title={t.zoomIn}>
        +
      </button>
    </div>
  );
  const swatchStyle = (col: string): CSSProperties => ({ background: col, color: dark(col) ? "#ffffff" : "#2b2520" });

  return (
    <GameShell
      locale={locale}
      scene="colorbynumber"
      modes={[{ id: String(mode), label: modeLabel }]}
      mode={String(mode)}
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
      stageRef={stage}
      end={end}
      endSkin={endSkin}
      help={m ? m.help : t.help}
      lesson={lesson}
      teach={phase === "play" && board && totalLeft > 0 ? { onClick: teach, disabled: false } : null}
      overlay={online && phase === "play" && table.phase !== "live" ? <OnlineOverlay table={table} locale={locale} game="colorbynumber" look={cz.online} /> : undefined}
    >
      <div {...ctl.rootProps} className={cz.root}>
        <CozyBar
          locale={locale}
          title={phase === "play" ? picName : m ? m.title : t.title}
          mode={phase === "play" && board ? t.progress(board.cells.length, pct) : undefined}
          onMenu={phase === "play" ? peek.open : undefined}
          ctl={ctl}
          stats={
            phase === "play" && friendLine && wide ? (
              <span className={s.friend}>
                <i style={{ background: friends[0].p?.bot ? HOPS : SEAT_COLORS[friends[0].i % 4], color: friends[0].p?.bot ? "#0d1420" : SEAT_INK[friends[0].i % 4] }}>
                  {initials(friends[0].p?.bot ? o.hop : friends[0].p?.name || "?")}
                </i>
                {friendLine}
              </span>
            ) : undefined
          }
        />
        {peek.on && <CozyPeek>{startCard(peek.props)}</CozyPeek>}
        {phase === "menu" ? (
          <div className={cz.body}>{startCard()}</div>
        ) : (
          <div ref={body} className={`${cz.body} ${s.body}`}>
            <div className={s.stage} data-wide={wide || undefined} style={{ "--side": `${side}px` } as CSSProperties}>
              {!wide && friendLine && (
                <p ref={line} className={s.withYou}>
                  <i style={{ background: friends[0].p?.bot ? HOPS : SEAT_COLORS[friends[0].i % 4], color: friends[0].p?.bot ? "#0d1420" : SEAT_INK[friends[0].i % 4] }}>
                    {initials(friends[0].p?.bot ? o.hop : friends[0].p?.name || "?")}
                  </i>
                  {friendLine} · {t.pinch}
                </p>
              )}
              <div className={s.picture}>
                <canvas
                  ref={canvas}
                  className={s.canvas}
                  style={{ width: side, height: side }}
                  onPointerDown={onDown}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={onUp}
                  onContextMenu={(e) => e.preventDefault()}
                  role="img"
                  aria-label={`${picName}: ${t.pctPainted(pct)}`}
                />
              </div>
              {wide ? (
                <div className={s.list} role="radiogroup" aria-label={t.pickColour}>
                  <span className={s.kicker}>{t.pickColour}</span>
                  {palette.map((p) => (
                    <button key={p.k} type="button" role="radio" aria-checked={sel === p.k} className={s.row} data-on={sel === p.k || undefined} data-done={p.left === 0 || undefined} onClick={() => setSel(p.k)}>
                      <span className={s.swatch} style={swatchStyle(p.col)}>
                        {p.left === 0 ? "✓" : p.k + 1}
                      </span>
                      <span className={s.rowName}>{p.name}</span>
                      <span className={s.rowLeft}>{p.left === 0 ? t.done : t.left(p.left)}</span>
                    </button>
                  ))}
                  {zoomKeys}
                  {online && <OnlineBar table={table} locale={locale} coop />}
                </div>
              ) : (
                <div ref={tray} className={s.tray}>
                  <div className={s.selLine}>
                    <b>
                      {selName} · {sel + 1}
                    </b>
                    <span>{t.cellsLeft(left[sel] ?? 0)}</span>
                    {zoomKeys}
                  </div>
                  <div className={s.swatches} role="radiogroup" aria-label={t.pickColour} style={{ "--cols": swCols } as CSSProperties}>
                    {palette.map((p) => (
                      <button key={p.k} type="button" role="radio" aria-checked={sel === p.k} aria-label={`${p.name} ${p.k + 1}`} className={s.tileSwatch} style={swatchStyle(p.col)} data-on={sel === p.k || undefined} data-done={p.left === 0 || undefined} onClick={() => setSel(p.k)}>
                        {p.left === 0 ? "✓" : p.k + 1}
                      </button>
                    ))}
                  </div>
                  {online && <OnlineBar table={table} locale={locale} coop />}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
