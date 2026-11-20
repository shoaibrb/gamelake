/**
 * The jigsaw table: one canvas that draws the board, the loose pieces and the
 * tray, and handles dragging with mouse or touch. Each piece is painted once
 * into a small bitmap (picture clipped to its tab-and-blank outline, with a
 * bevel and a shadow), so a frame is just a few dozen drawImage calls, which
 * keeps phones smooth.
 */
import {
  TAB,
  colourName,
  flatSides,
  isEdgePiece,
  type ColourName,
  type Cut,
} from "./engine";
import { piecePath } from "./path";

export type Puzzle = { img: HTMLImageElement; aspect: number; cut: Cut };

/** What's saved between visits: positions in cell units relative to the board, so any screen size works. */
export type Snapshot = {
  locked: boolean[];
  group: number[];
  groups: Record<number, { x: number; y: number }>;
  tray: number[];
};

export type DropResult = { locked: number[]; joined: boolean; toTray: boolean };

type Callbacks = {
  onPickup: () => void;
  onDrop: (r: DropResult) => void;
  onEffect: (x: number, y: number, kind: "snap" | "join") => void;
};

type Group = { x: number; y: number; z: number };
type Layout = {
  W: number;
  H: number;
  bx: number;
  by: number;
  cw: number;
  ch: number;
  m: number;
  /** tray rectangle and the axis it scrolls along */
  tx: number;
  ty: number;
  tw: number;
  th: number;
  axis: "x" | "y";
  lines: number;
  slotW: number;
  slotH: number;
  /** scale of pieces in the tray */
  ts: number;
};

const TRAY_PAD = 8;
const GAP = 6;
const SHADOW = 5;
/** The Gallery (Shoaib picked it 20 Nov 2026): the board hangs in a gilded frame this thick (phone, computer). */
const FRAME_PHONE = 10;
const FRAME_WIDE = 16;

export class Table {
  private c: HTMLCanvasElement;
  private g: CanvasRenderingContext2D;
  private cb: Callbacks;
  private p: Puzzle | null = null;
  private L: Layout | null = null;
  private dpr = 1;
  private frameW = FRAME_WIDE;
  private n = 0;
  locked: boolean[] = [];
  private groupOf: number[] = [];
  private groups = new Map<number, Group>();
  tray: number[] = [];
  private nextGroup = 1;
  private topZ = 1;
  private scroll = 0;
  private ghost = false;
  private edgesOnly = false;
  private teach: number | null = null;
  private flashes = new Map<number, number>();
  private paths: Path2D[] = [];
  private bmpLoose: HTMLCanvasElement[] = [];
  private bmpLocked: HTMLCanvasElement[] = [];
  private ghostBmp: HTMLCanvasElement | null = null;
  colours: { name: ColourName; light: number }[] = [];
  private raf: number | null = null;
  private drag: { gid: number; dx: number; dy: number; id: number } | null =
    null;
  private pending: {
    id: number;
    x0: number;
    y0: number;
    pointer: number;
  } | null = null;
  private pan: { x0: number; y0: number; s0: number } | null = null;
  private pointer: number | null = null;
  private last = { x: 0, y: 0 };

  constructor(canvas: HTMLCanvasElement, cb: Callbacks) {
    this.c = canvas;
    this.g = canvas.getContext("2d")!;
    this.cb = cb;
    canvas.addEventListener("pointerdown", this.down);
    canvas.addEventListener("pointermove", this.move);
    canvas.addEventListener("pointerup", this.up);
    canvas.addEventListener("pointercancel", this.up);
    canvas.addEventListener("wheel", this.wheel, { passive: false });
    // iOS Safari: stop the page from scrolling or zooming while a finger is on the table
    canvas.addEventListener("touchstart", this.noTouch, { passive: false });
    canvas.addEventListener("touchmove", this.noTouch, { passive: false });
  }

  destroy() {
    const c = this.c;
    c.removeEventListener("pointerdown", this.down);
    c.removeEventListener("pointermove", this.move);
    c.removeEventListener("pointerup", this.up);
    c.removeEventListener("pointercancel", this.up);
    c.removeEventListener("wheel", this.wheel);
    c.removeEventListener("touchstart", this.noTouch);
    c.removeEventListener("touchmove", this.noTouch);
    if (this.raf) cancelAnimationFrame(this.raf);
  }

  private noTouch = (e: TouchEvent) => {
    if (e.cancelable) e.preventDefault();
  };

  get cols() {
    return this.p?.cut.cols ?? 0;
  }
  get rows() {
    return this.p?.cut.rows ?? 0;
  }
  get count() {
    return this.n;
  }
  get placed() {
    return this.locked.filter(Boolean).length;
  }
  colRow(id: number) {
    return { col: id % this.cols, row: Math.floor(id / this.cols) };
  }
  isEdge(id: number) {
    const { col, row } = this.colRow(id);
    return !!this.p && isEdgePiece(this.p.cut, col, row);
  }
  sides(id: number) {
    const { col, row } = this.colRow(id);
    return this.p ? flatSides(this.p.cut, col, row) : [];
  }

  /** Starts a puzzle: every piece in the tray (in the given order), or as saved. */
  load(p: Puzzle, order: number[], saved?: Snapshot | null) {
    this.p = p;
    this.n = p.cut.cols * p.cut.rows;
    this.groups.clear();
    this.flashes.clear();
    this.teach = null;
    this.drag = null;
    this.pending = null;
    this.pan = null;
    this.scroll = 0;
    this.topZ = 1;
    if (saved && saved.locked.length === this.n) {
      this.locked = saved.locked.slice();
      this.groupOf = saved.group.slice();
      this.tray = saved.tray.slice();
      let mx = 0;
      for (const [k, v] of Object.entries(saved.groups)) {
        const id = Number(k);
        this.groups.set(id, { x: v.x, y: v.y, z: this.topZ++ });
        mx = Math.max(mx, id);
      }
      this.nextGroup = mx + 1;
    } else {
      this.locked = new Array(this.n).fill(false);
      this.groupOf = new Array(this.n).fill(0);
      this.tray = order.slice();
      this.nextGroup = 1;
    }
    this.measureColours();
    this.bmpLoose = [];
    this.bmpLocked = [];
    if (this.L) this.build();
    this.draw();
  }

  snapshot(): Snapshot {
    const groups: Snapshot["groups"] = {};
    for (const [k, v] of this.groups)
      groups[k] = { x: +v.x.toFixed(3), y: +v.y.toFixed(3) };
    return {
      locked: this.locked.slice(),
      group: this.groupOf.slice(),
      groups,
      tray: this.tray.slice(),
    };
  }

  setGhost(on: boolean) {
    this.ghost = on;
    this.draw();
  }
  setEdgesOnly(on: boolean) {
    this.edgesOnly = on;
    this.scroll = 0;
    this.draw();
  }
  /** Highlights one piece and its spot ("Teach me"); scrolls the tray to it. */
  setTeach(id: number | null) {
    this.teach = id;
    if (id !== null) this.reveal(id);
    this.kick();
  }
  get teaching() {
    return this.teach;
  }
  /** Scrolls the tray so a piece is in view (switching the edge filter off if it hides it). */
  reveal(id: number) {
    if (this.L) {
      const vis = this.visibleTray();
      const i = vis.indexOf(id);
      if (i < 0 && this.tray.includes(id)) {
        this.edgesOnly = false;
      }
      const j = this.visibleTray().indexOf(id);
      if (j >= 0) {
        const L = this.L;
        const along = Math.floor(j / L.lines);
        const view = L.axis === "x" ? L.tw : L.th;
        const step = L.axis === "x" ? L.slotW : L.slotH;
        this.scroll = along * step + step / 2 - view / 2;
        this.clampScroll();
      }
    }
    this.draw();
  }
  get edgesFilter() {
    return this.edgesOnly;
  }

  /** Sizes the table to the space available. Picks a tray below the board or beside it, whichever lets pieces be bigger. */
  resize(W: number, Hmax: number, phone: boolean) {
    if (!this.p) return;
    const FR = phone ? FRAME_PHONE : FRAME_WIDE;
    this.frameW = FR;
    const { cols, rows } = this.p.cut;
    const ra = (this.p.aspect * rows) / cols; // cell width / height
    const fit = (ch: number, side: boolean, want: number) => {
      const cw = ch * ra;
      const k = Math.min(cw, ch);
      const m = TAB * k;
      // pieces wait in the tray at a handy size (big enough to grab); a tray beside a big board grows with it
      const trayPiece = phone ? 80 : !side ? 92 : Math.min(120, Math.max(92, 0.55 * (Math.max(cw, ch) + 2 * m)));
      const ts = Math.min(1, trayPiece / Math.max(cw + 2 * m, ch + 2 * m));
      const slotW = (cw + 2 * m) * ts + GAP;
      const slotH = (ch + 2 * m) * ts + GAP;
      const bw = cols * cw;
      const bh = rows * ch;
      if (!side) {
        const lines = want;
        // the board's outer edges are flat, so it needs no margin for tabs above it either
        const H = bh + 2 * FR + 14 + lines * slotH + 2 * TRAY_PAD;
        // the board's outer edges are flat, so it may run almost to the sides (tabs only stick out inside); its frame goes round it
        const ok = bw + 2 * FR + 8 <= W && H <= Hmax;
        return { ok, H, lines, slotW, slotH, bw, bh, m, cw, ts };
      }
      const trayW = W - bw - 2 * FR - 26;
      const lines = Math.floor((trayW - 2 * TRAY_PAD) / slotW);
      const H = bh + 2 * FR + 12;
      const ok = lines >= 2 && H <= Hmax;
      return { ok, H, lines, slotW, slotH, bw, bh, m, cw, ts };
    };
    const best = (side: boolean, want: number) => {
      let lo = 8;
      // no fixed cap: on a big screen (or full screen) the board takes all the room it's given
      let hi = 1200;
      if (!fit(lo, side, want).ok) return 0;
      for (let k = 0; k < 24; k++) {
        const mid = (lo + hi) / 2;
        if (fit(mid, side, want).ok) lo = mid;
        else hi = mid;
      }
      return lo;
    };
    const one = best(false, 1);
    const two = best(false, 2);
    // two rows of tray show more pieces; one row only if it makes the board much bigger;
    // a third row when there's height to spare anyway (an upright phone in full screen)
    let want = two >= one * 0.85 ? 2 : 1;
    if (want === 2 && best(false, 3) >= two * 0.98) want = 3;
    const below = want === 1 ? one : want === 2 ? two : best(false, 3);
    const beside = phone ? 0 : best(true, 0);
    const side = beside > below * 1.08;
    const ch = Math.max(8, Math.floor(side ? beside : below || 20));
    const f = fit(ch, side, want);
    let L: Layout;
    if (!side) {
      const H = Math.ceil(f.H);
      const bx = Math.round((W - f.bw) / 2);
      const by = FR + 4;
      const ty = Math.round(by + f.bh + FR + 10);
      L = {
        W,
        H,
        bx,
        by,
        cw: f.cw,
        ch,
        m: f.m,
        tx: 0,
        ty,
        tw: W,
        th: H - ty,
        axis: "x",
        lines: f.lines,
        slotW: f.slotW,
        slotH: f.slotH,
        ts: f.ts,
      };
    } else {
      const H = Math.ceil(f.H);
      const bx = FR + 6;
      const by = Math.round((H - f.bh) / 2);
      const tx = Math.round(bx + f.bw + FR + 14);
      L = {
        W,
        H,
        bx,
        by,
        cw: f.cw,
        ch,
        m: f.m,
        tx,
        ty: 0,
        tw: W - tx,
        th: H,
        axis: "y",
        lines: f.lines,
        slotW: f.slotW,
        slotH: f.slotH,
        ts: f.ts,
      };
    }
    const same =
      this.L &&
      this.L.W === L.W &&
      this.L.H === L.H &&
      this.L.cw === L.cw &&
      this.L.ts === L.ts &&
      this.L.axis === L.axis;
    this.L = L;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.c.style.width = `${W}px`;
    this.c.style.height = `${L.H}px`;
    this.c.width = Math.round(W * this.dpr);
    this.c.height = Math.round(L.H * this.dpr);
    if (!same || !this.bmpLoose.length) this.build();
    for (const gid of this.groups.keys()) this.clampGroup(gid);
    this.clampScroll();
    this.draw();
  }

  // ---------- painting ----------

  private crop() {
    const img = this.p!.img;
    const a = this.p!.aspect;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    let sw = iw;
    let sh = iw / a;
    if (sh > ih) {
      sh = ih;
      sw = ih * a;
    }
    return { sx: (iw - sw) / 2, sy: (ih - sh) / 2, sw, sh };
  }

  /** Average colour of every piece, for Hops' "match colours" tip. */
  private measureColours() {
    const p = this.p!;
    const { cols, rows } = p.cut;
    const S = 6;
    const cv = document.createElement("canvas");
    cv.width = cols * S;
    cv.height = rows * S;
    const g = cv.getContext("2d", { willReadFrequently: true });
    this.colours = [];
    if (!g) return;
    const { sx, sy, sw, sh } = this.crop();
    try {
      g.drawImage(p.img, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
      const d = g.getImageData(0, 0, cv.width, cv.height).data;
      for (let id = 0; id < cols * rows; id++) {
        const c0 = (id % cols) * S;
        const r0 = Math.floor(id / cols) * S;
        let R = 0;
        let G = 0;
        let B = 0;
        for (let y = 0; y < S; y++)
          for (let x = 0; x < S; x++) {
            const o = ((r0 + y) * cv.width + c0 + x) * 4;
            R += d[o];
            G += d[o + 1];
            B += d[o + 2];
          }
        const k = S * S;
        this.colours.push({
          name: colourName(R / k, G / k, B / k),
          light: (R + G + B) / (3 * k * 255),
        });
      }
    } catch {
      for (let id = 0; id < cols * rows; id++)
        this.colours.push({ name: "blue", light: 0.5 });
    }
  }

  /** Paints every piece into its own small bitmap at the current size. */
  private build() {
    const p = this.p;
    const L = this.L;
    if (!p || !L) return;
    const { cut } = p;
    const { cw, ch, m } = L;
    const dpr = this.dpr;
    const bw = cut.cols * cw;
    const bh = cut.rows * ch;
    const { sx, sy, sw, sh } = this.crop();
    // the picture at board size, used for the ghost and for painting pieces
    const pic = document.createElement("canvas");
    pic.width = Math.max(1, Math.round(bw * dpr));
    pic.height = Math.max(1, Math.round(bh * dpr));
    const pg = pic.getContext("2d")!;
    pg.imageSmoothingQuality = "high";
    pg.drawImage(p.img, sx, sy, sw, sh, 0, 0, pic.width, pic.height);
    this.ghostBmp = pic;
    this.paths = [];
    this.bmpLoose = [];
    this.bmpLocked = [];
    const pw = cw + 2 * m;
    const ph = ch + 2 * m;
    for (let id = 0; id < this.n; id++) {
      const col = id % cut.cols;
      const row = Math.floor(id / cut.cols);
      // outline in bitmap space: cell's top-left at (m + SHADOW, m + SHADOW)
      const o = m + SHADOW;
      const path = piecePath(cut, col, row, cw, ch, o - col * cw, o - row * ch);
      this.paths.push(
        piecePath(cut, col, row, cw, ch, m - col * cw, m - row * ch),
      );
      const make = (shadow: boolean) => {
        const cv = document.createElement("canvas");
        cv.width = Math.ceil((pw + 2 * SHADOW) * dpr);
        cv.height = Math.ceil((ph + 2 * SHADOW) * dpr);
        const g = cv.getContext("2d")!;
        g.scale(dpr, dpr);
        if (shadow) {
          g.save();
          g.shadowColor = "rgba(2, 14, 20, 0.55)";
          g.shadowBlur = 5 * dpr;
          g.shadowOffsetY = 2 * dpr;
          g.fillStyle = "#0b2b38";
          g.fill(path);
          g.restore();
        }
        g.save();
        g.clip(path);
        g.drawImage(
          pic,
          0,
          0,
          pic.width,
          pic.height,
          o - col * cw,
          o - row * ch,
          bw,
          bh,
        );
        // bevel: light from the top left, a soft dark rim on the bottom right
        g.lineWidth = Math.max(1.5, Math.min(cw, ch) * 0.05);
        g.translate(1, 1);
        g.strokeStyle = shadow
          ? "rgba(255, 255, 255, 0.45)"
          : "rgba(255, 255, 255, 0.22)";
        g.stroke(path);
        g.translate(-2, -2);
        g.strokeStyle = shadow ? "rgba(0, 0, 0, 0.32)" : "rgba(0, 0, 0, 0.16)";
        g.stroke(path);
        g.restore();
        g.lineWidth = 0.8;
        g.strokeStyle = shadow
          ? "rgba(10, 31, 43, 0.55)"
          : "rgba(10, 31, 43, 0.22)";
        g.stroke(path);
        return cv;
      };
      this.bmpLoose.push(make(true));
      this.bmpLocked.push(make(false));
    }
  }

  private visibleTray() {
    if (!this.edgesOnly) return this.tray;
    const e = this.tray.filter((id) => this.isEdge(id));
    return e.length ? e : this.tray;
  }

  /** Top-left of the piece bitmap (cell top-left minus the tab margin) for a tray slot. */
  private slotPos(i: number) {
    const L = this.L!;
    const across = i % L.lines;
    const along = Math.floor(i / L.lines);
    if (L.axis === "x")
      return {
        x: L.tx + TRAY_PAD + along * L.slotW - this.scroll,
        y: L.ty + TRAY_PAD + across * L.slotH,
      };
    return {
      x: L.tx + TRAY_PAD + across * L.slotW,
      y: L.ty + TRAY_PAD + along * L.slotH - this.scroll,
    };
  }

  private trayLength() {
    const L = this.L!;
    const n = this.visibleTray().length;
    const along = Math.ceil(n / L.lines);
    return L.axis === "x"
      ? along * L.slotW + 2 * TRAY_PAD
      : along * L.slotH + 2 * TRAY_PAD;
  }

  private clampScroll() {
    if (!this.L) return;
    const view = this.L.axis === "x" ? this.L.tw : this.L.th;
    this.scroll = Math.max(0, Math.min(this.scroll, this.trayLength() - view));
  }

  /** Cell top-left of a piece on screen, wherever it is. */
  private cellPos(id: number): { x: number; y: number } {
    const L = this.L!;
    const { col, row } = this.colRow(id);
    if (this.locked[id]) return { x: L.bx + col * L.cw, y: L.by + row * L.ch };
    const ti = this.visibleTray().indexOf(id);
    if (ti >= 0) {
      const s = this.slotPos(ti);
      return { x: s.x + L.m * L.ts, y: s.y + L.m * L.ts };
    }
    const g = this.groups.get(this.groupOf[id]);
    if (!g) return { x: -9999, y: -9999 };
    return { x: L.bx + (g.x + col) * L.cw, y: L.by + (g.y + row) * L.ch };
  }

  /** Centre of a piece on screen, wherever it is (tray pieces are drawn smaller). */
  private center(id: number) {
    const L = this.L!;
    const q = this.cellPos(id);
    const k = !this.locked[id] && this.groupOf[id] === 0 ? L.ts : 1;
    return { x: q.x + (L.cw * k) / 2, y: q.y + (L.ch * k) / 2 };
  }

  private kick() {
    if (!this.raf) this.raf = requestAnimationFrame(this.frame);
  }
  draw() {
    this.kick();
  }

  private frame = (now: number) => {
    this.raf = null;
    const g = this.g;
    const L = this.L;
    const p = this.p;
    if (!L || !p || !this.bmpLoose.length) return;
    const dpr = this.dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, L.W, L.H);
    const { cols, rows } = p.cut;
    const bw = cols * L.cw;
    const bh = rows * L.ch;

    // the board hangs in a gilded frame on the gallery wall: gold with a dark lip, a deep green matte inside
    const F = this.frameW;
    g.save();
    g.shadowColor = "rgba(0, 0, 0, 0.5)";
    g.shadowBlur = 18;
    g.shadowOffsetY = 8;
    const gold = g.createLinearGradient(L.bx - F, L.by - F, L.bx + bw + F, L.by + bh + F);
    gold.addColorStop(0, "#f3dc9a");
    gold.addColorStop(0.22, "#c99a45");
    gold.addColorStop(0.42, "#f6e2a7");
    gold.addColorStop(0.64, "#a8782f");
    gold.addColorStop(0.84, "#e9cd83");
    gold.addColorStop(1, "#9c6e2b");
    g.fillStyle = gold;
    g.fillRect(L.bx - F, L.by - F, bw + 2 * F, bh + 2 * F);
    g.restore();
    g.strokeStyle = "rgba(80, 50, 10, 0.55)";
    g.lineWidth = 1.5;
    g.strokeRect(L.bx - F + 0.75, L.by - F + 0.75, bw + 2 * F - 1.5, bh + 2 * F - 1.5);
    g.strokeStyle = "rgba(255, 240, 200, 0.55)";
    g.lineWidth = 1;
    g.strokeRect(L.bx - F * 0.55, L.by - F * 0.55, bw + F * 1.1, bh + F * 1.1);
    g.fillStyle = "#0f1d1a";
    g.fillRect(L.bx - 2, L.by - 2, bw + 4, bh + 4);
    g.strokeStyle = "rgba(60, 35, 5, 0.7)";
    g.lineWidth = 2;
    g.strokeRect(L.bx - 2, L.by - 2, bw + 4, bh + 4);
    // the frame's shadow falling on the top of the matte
    const lip = g.createLinearGradient(0, L.by, 0, L.by + 12);
    lip.addColorStop(0, "rgba(0, 0, 0, 0.45)");
    lip.addColorStop(1, "rgba(0, 0, 0, 0)");
    g.fillStyle = lip;
    g.fillRect(L.bx, L.by, bw, 12);
    if (this.ghost && this.ghostBmp) {
      g.globalAlpha = 0.26;
      g.drawImage(this.ghostBmp, L.bx, L.by, bw, bh);
      g.globalAlpha = 1;
    }

    const S = SHADOW;
    const m = L.m;
    // pieces already in place
    for (let id = 0; id < this.n; id++) {
      if (!this.locked[id]) continue;
      const q = this.cellPos(id);
      g.drawImage(
        this.bmpLocked[id],
        q.x - m - S,
        q.y - m - S,
        L.cw + 2 * m + 2 * S,
        L.ch + 2 * m + 2 * S,
      );
    }
    // a white glow fading over pieces that just clicked in
    let anim = false;
    for (const [id, t0] of this.flashes) {
      const t = (now - t0) / 500;
      if (t >= 1) {
        this.flashes.delete(id);
        continue;
      }
      anim = true;
      const q = this.cellPos(id);
      g.save();
      g.translate(q.x - m, q.y - m);
      g.globalAlpha = 1 - t;
      g.strokeStyle = "#ffffff";
      g.lineWidth = 3;
      g.shadowColor = "#ecd08a";
      g.shadowBlur = 12;
      g.stroke(this.paths[id]);
      g.restore();
    }

    // "Teach me": a pulsing outline where the highlighted piece belongs
    const pulse = 0.55 + 0.45 * Math.sin(now / 180);
    if (this.teach !== null && !this.locked[this.teach]) {
      anim = true;
      const { col, row } = this.colRow(this.teach);
      g.save();
      g.translate(L.bx + col * L.cw - m, L.by + row * L.ch - m);
      g.fillStyle = `rgba(236, 208, 138, ${0.18 * pulse})`;
      g.fill(this.paths[this.teach]);
      g.setLineDash([6, 4]);
      g.lineWidth = 2.5;
      g.strokeStyle = `rgba(236, 208, 138, ${0.6 + 0.4 * pulse})`;
      g.stroke(this.paths[this.teach]);
      g.restore();
    }

    // the tray: the gallery's velvet bench
    g.save();
    const velvet = L.axis === "x" ? g.createLinearGradient(0, L.ty, 0, L.ty + L.th) : g.createLinearGradient(L.tx, 0, L.tx + L.tw, 0);
    velvet.addColorStop(0, "#8e2f3b");
    velvet.addColorStop(0.6, "#6e1f2a");
    velvet.addColorStop(1, "#561722");
    g.fillStyle = velvet;
    g.shadowColor = "rgba(0, 0, 0, 0.4)";
    g.shadowBlur = 14;
    g.shadowOffsetY = 6;
    g.beginPath();
    if (L.axis === "x") g.roundRect(L.tx + 2, L.ty, L.tw - 4, L.th - 2, 16);
    else g.roundRect(L.tx, L.ty + 2, L.tw - 2, L.th - 4, 16);
    g.fill();
    g.shadowColor = "transparent";
    g.strokeStyle = "rgba(255, 255, 255, 0.12)";
    g.lineWidth = 1;
    g.stroke();
    g.clip();
    const vis = this.visibleTray();
    for (let i = 0; i < vis.length; i++) {
      const id = vis[i];
      if (this.drag?.id === id) continue;
      const s = this.slotPos(i);
      if (s.x > L.W || s.y > L.H || s.x + L.slotW < 0 || s.y + L.slotH < 0)
        continue;
      g.drawImage(
        this.bmpLoose[id],
        s.x - S * L.ts,
        s.y - S * L.ts,
        (L.cw + 2 * m + 2 * S) * L.ts,
        (L.ch + 2 * m + 2 * S) * L.ts,
      );
      if (id === this.teach) this.outline(id, s.x, s.y, pulse, L.ts);
    }
    g.restore();
    // a scroll hint when there are more pieces than fit
    const view = L.axis === "x" ? L.tw : L.th;
    const len = this.trayLength();
    if (len > view + 1) {
      const frac = view / len;
      const pos = this.scroll / (len - view);
      g.fillStyle = "rgba(243, 236, 223, 0.5)";
      g.beginPath();
      if (L.axis === "x") {
        const w = Math.max(30, (L.tw - 28) * frac);
        g.roundRect(14 + (L.tw - 28 - w) * pos, L.H - 6, w, 3, 2);
      } else {
        const h = Math.max(30, (L.th - 28) * frac);
        g.roundRect(L.W - 6, 14 + (L.th - 28 - h) * pos, 3, h, 2);
      }
      g.fill();
    }

    // loose pieces and groups, the one being dragged on top
    const order = [...this.groups.entries()].sort((a, b) => a[1].z - b[1].z);
    const members = new Map<number, number[]>();
    for (let id = 0; id < this.n; id++) {
      if (this.locked[id] || this.groupOf[id] === 0) continue;
      const k = this.groupOf[id];
      if (!members.has(k)) members.set(k, []);
      members.get(k)!.push(id);
    }
    for (const [gid] of order) {
      for (const id of members.get(gid) ?? []) {
        const q = this.cellPos(id);
        g.drawImage(
          this.bmpLoose[id],
          q.x - m - S,
          q.y - m - S,
          L.cw + 2 * m + 2 * S,
          L.ch + 2 * m + 2 * S,
        );
        if (id === this.teach) this.outline(id, q.x - m, q.y - m, pulse);
      }
    }
    if (anim) this.kick();
  };

  private outline(id: number, x: number, y: number, pulse: number, scale = 1) {
    const g = this.g;
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);
    g.lineWidth = 3;
    g.strokeStyle = `rgba(236, 208, 138, ${0.6 + 0.4 * pulse})`;
    g.shadowColor = "#ecd08a";
    g.shadowBlur = 10;
    g.stroke(this.paths[id]);
    g.restore();
  }

  // ---------- input ----------

  private local(e: PointerEvent | WheelEvent) {
    const r = this.c.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  private inTray(x: number, y: number) {
    const L = this.L!;
    return x >= L.tx && x <= L.tx + L.tw && y >= L.ty && y <= L.ty + L.th;
  }
  private hitPath(id: number, x: number, y: number, bx: number, by: number) {
    const g = this.g;
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    const hit = g.isPointInPath(this.paths[id], x - bx, y - by);
    g.restore();
    return hit;
  }

  /** The loose piece under a point: an exact hit on the outline first, then a little slack for fingers. */
  private hitLoose(x: number, y: number, fuzz: number): number | null {
    const L = this.L!;
    const order = [...this.groups.entries()]
      .sort((a, b) => b[1].z - a[1].z)
      .map(([k]) => k);
    const byGroup = new Map<number, number[]>();
    for (let id = 0; id < this.n; id++) {
      if (this.locked[id] || !this.groupOf[id]) continue;
      const k = this.groupOf[id];
      if (!byGroup.has(k)) byGroup.set(k, []);
      byGroup.get(k)!.push(id);
    }
    for (const gid of order)
      for (const id of byGroup.get(gid) ?? []) {
        const q = this.cellPos(id);
        if (this.hitPath(id, x, y, q.x - L.m, q.y - L.m)) return id;
      }
    if (fuzz > 0)
      for (const gid of order)
        for (const id of byGroup.get(gid) ?? []) {
          const q = this.cellPos(id);
          if (
            x >= q.x - fuzz &&
            x <= q.x + L.cw + fuzz &&
            y >= q.y - fuzz &&
            y <= q.y + L.ch + fuzz
          )
            return id;
        }
    return null;
  }

  private hitTray(x: number, y: number): number | null {
    const L = this.L!;
    const vis = this.visibleTray();
    for (let i = 0; i < vis.length; i++) {
      const s = this.slotPos(i);
      // the whole slot counts, so even a small piece is a big target
      if (
        x >= s.x - GAP / 2 &&
        x <= s.x + L.slotW - GAP / 2 &&
        y >= s.y - GAP / 2 &&
        y <= s.y + L.slotH - GAP / 2
      )
        return vis[i];
    }
    return null;
  }

  private down = (e: PointerEvent) => {
    if (!this.L || !this.p || this.pointer !== null) return;
    if (e.button !== undefined && e.button > 0) return;
    const { x, y } = this.local(e);
    const touch = e.pointerType !== "mouse";
    const loose = this.hitLoose(x, y, touch ? this.L.m * 0.7 : 0);
    if (loose !== null && !(this.inTray(x, y) && this.hitTray(x, y) !== null)) {
      this.capture(e);
      this.startDrag(loose, x, y);
      return;
    }
    if (this.inTray(x, y)) {
      this.capture(e);
      const id = this.hitTray(x, y);
      if (id !== null && !touch) this.pickFromTray(id, x, y);
      else if (id !== null)
        this.pending = { id, x0: x, y0: y, pointer: e.pointerId };
      else this.pan = { x0: x, y0: y, s0: this.scroll };
      return;
    }
    if (loose !== null) {
      this.capture(e);
      this.startDrag(loose, x, y);
    }
  };

  private capture(e: PointerEvent) {
    this.pointer = e.pointerId;
    try {
      this.c.setPointerCapture(e.pointerId);
    } catch {
      /* synthetic pointer */
    }
    e.preventDefault();
  }

  private startDrag(id: number, x: number, y: number) {
    const L = this.L!;
    const gid = this.groupOf[id];
    const gr = this.groups.get(gid)!;
    gr.z = ++this.topZ;
    this.drag = {
      gid,
      id,
      dx: x - (L.bx + gr.x * L.cw),
      dy: y - (L.by + gr.y * L.ch),
    };
    this.last = { x, y };
    this.cb.onPickup();
    this.draw();
  }

  private pickFromTray(id: number, x: number, y: number) {
    const L = this.L!;
    // the piece grows to full size around the finger, keeping the same spot of it under the finger
    const c = this.center(id);
    const cx = x - (x - c.x) / L.ts;
    const cy = y - (y - c.y) / L.ts;
    const cell = { x: cx - L.cw / 2, y: cy - L.ch / 2 };
    const { col, row } = this.colRow(id);
    this.tray = this.tray.filter((t) => t !== id);
    const gid = this.nextGroup++;
    this.groupOf[id] = gid;
    this.groups.set(gid, {
      x: (cell.x - L.bx) / L.cw - col,
      y: (cell.y - L.by) / L.ch - row,
      z: ++this.topZ,
    });
    this.clampScroll();
    this.startDrag(id, x, y);
  }

  private move = (e: PointerEvent) => {
    if (e.pointerId !== this.pointer || !this.L) return;
    const { x, y } = this.local(e);
    const L = this.L;
    if (this.pending) {
      const dx = x - this.pending.x0;
      const dy = y - this.pending.y0;
      if (Math.hypot(dx, dy) < 8) return;
      // a swipe along the tray scrolls it; any other direction picks the piece up
      const along = L.axis === "x" ? Math.abs(dx) : Math.abs(dy);
      const across = L.axis === "x" ? Math.abs(dy) : Math.abs(dx);
      const p = this.pending;
      this.pending = null;
      if (along > across * 1.3)
        this.pan = { x0: p.x0, y0: p.y0, s0: this.scroll };
      else {
        this.pickFromTray(p.id, p.x0, p.y0);
      }
    }
    if (this.pan) {
      this.scroll =
        this.pan.s0 - (L.axis === "x" ? x - this.pan.x0 : y - this.pan.y0);
      this.clampScroll();
      this.draw();
      return;
    }
    if (this.drag) {
      const gr = this.groups.get(this.drag.gid)!;
      gr.x = (x - this.drag.dx - L.bx) / L.cw;
      gr.y = (y - this.drag.dy - L.by) / L.ch;
      this.last = { x, y };
      this.draw();
    }
  };

  private up = (e: PointerEvent) => {
    if (e.pointerId !== this.pointer) return;
    this.pointer = null;
    try {
      this.c.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
    // a tap on a tray piece without moving does nothing: pieces are dragged out
    this.pending = null;
    this.pan = null;
    if (!this.drag) return;
    const { x, y } = this.local(e);
    this.drop(x, y);
  };

  private wheel = (e: WheelEvent) => {
    if (!this.L) return;
    const { x, y } = this.local(e);
    if (!this.inTray(x, y)) return;
    const d =
      this.L.axis === "x"
        ? Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.deltaY
        : e.deltaY;
    const before = this.scroll;
    this.scroll += d;
    this.clampScroll();
    if (this.scroll !== before) {
      e.preventDefault();
      this.draw();
    }
  };

  /** Scrolls the tray by a share of its width (arrow keys). */
  scrollTray(dir: 1 | -1) {
    if (!this.L) return;
    this.scroll += dir * (this.L.axis === "x" ? this.L.tw : this.L.th) * 0.6;
    this.clampScroll();
    this.draw();
  }

  private members(gid: number) {
    const out: number[] = [];
    for (let id = 0; id < this.n; id++)
      if (!this.locked[id] && this.groupOf[id] === gid) out.push(id);
    return out;
  }

  private clampGroup(gid: number) {
    const L = this.L;
    const gr = this.groups.get(gid);
    if (!L || !gr) return;
    const ids = this.members(gid);
    if (!ids.length) return;
    let minC = Infinity;
    let maxC = -Infinity;
    let minR = Infinity;
    let maxR = -Infinity;
    for (const id of ids) {
      const { col, row } = this.colRow(id);
      minC = Math.min(minC, col);
      maxC = Math.max(maxC, col);
      minR = Math.min(minR, row);
      maxR = Math.max(maxR, row);
    }
    const right = L.axis === "y" ? L.tx : L.W;
    const bottom = L.axis === "x" ? L.ty : L.H;
    const left = L.bx + (gr.x + minC) * L.cw;
    const top = L.by + (gr.y + minR) * L.ch;
    const w = (maxC - minC + 1) * L.cw;
    const h = (maxR - minR + 1) * L.ch;
    const nl = Math.max(L.m * 0.3, Math.min(left, right - w - L.m * 0.3));
    const nt = Math.max(L.m * 0.3, Math.min(top, bottom - h - L.m * 0.3));
    gr.x += (nl - left) / L.cw;
    gr.y += (nt - top) / L.ch;
  }

  private drop(x: number, y: number) {
    const L = this.L!;
    const drag = this.drag!;
    this.drag = null;
    const gid = drag.gid;
    const gr = this.groups.get(gid)!;
    const ids = this.members(gid);
    const res: DropResult = { locked: [], joined: false, toTray: false };
    const tol = Math.max(16, Math.min(L.cw, L.ch) * 0.34);

    // a single piece let go over the tray goes back into it
    if (ids.length === 1 && this.inTray(x, y)) {
      const vis = this.visibleTray();
      const along =
        L.axis === "x"
          ? x + this.scroll - L.tx - TRAY_PAD
          : y + this.scroll - L.ty - TRAY_PAD;
      const across = L.axis === "x" ? y - L.ty - TRAY_PAD : x - L.tx - TRAY_PAD;
      const step = L.axis === "x" ? L.slotW : L.slotH;
      const astep = L.axis === "x" ? L.slotH : L.slotW;
      const vi = Math.max(
        0,
        Math.min(
          vis.length,
          Math.floor(along / step) * L.lines +
            Math.max(0, Math.min(L.lines - 1, Math.floor(across / astep))),
        ),
      );
      const before = vis[vi];
      const at =
        before === undefined ? this.tray.length : this.tray.indexOf(before);
      this.tray.splice(at, 0, ids[0]);
      this.groups.delete(gid);
      this.groupOf[ids[0]] = 0;
      res.toTray = true;
      this.cb.onDrop(res);
      this.draw();
      return;
    }

    // close to its spot on the board: click it in
    if (Math.hypot(gr.x * L.cw, gr.y * L.ch) < tol) {
      for (const id of ids) {
        this.locked[id] = true;
        this.groupOf[id] = 0;
        this.flashes.set(id, performance.now());
      }
      this.groups.delete(gid);
      res.locked = ids;
      const c = this.centerOf(ids);
      this.cb.onEffect(c.x, c.y, "snap");
      this.cb.onDrop(res);
      this.draw();
      return;
    }

    // next to a piece it belongs beside: join them into one group
    let merged = true;
    let target = gid;
    while (merged) {
      merged = false;
      const tg = this.groups.get(target)!;
      for (const id of this.members(target)) {
        const { col, row } = this.colRow(id);
        const nb = [
          col > 0 ? id - 1 : -1,
          col < this.cols - 1 ? id + 1 : -1,
          row > 0 ? id - this.cols : -1,
          row < this.rows - 1 ? id + this.cols : -1,
        ];
        for (const q of nb) {
          if (
            q < 0 ||
            this.locked[q] ||
            !this.groupOf[q] ||
            this.groupOf[q] === target
          )
            continue;
          const og = this.groups.get(this.groupOf[q])!;
          if (Math.hypot((og.x - tg.x) * L.cw, (og.y - tg.y) * L.ch) < tol) {
            // the bigger group stays put; the one we dropped slides onto it
            const from = target;
            const into = this.groupOf[q];
            for (let k = 0; k < this.n; k++)
              if (this.groupOf[k] === from) this.groupOf[k] = into;
            og.z = ++this.topZ;
            this.groups.delete(from);
            target = into;
            merged = true;
            res.joined = true;
            break;
          }
        }
        if (merged) break;
      }
    }
    if (res.joined) {
      const tg = this.groups.get(target)!;
      // a joined group may now be close enough to the board to click in
      if (Math.hypot(tg.x * L.cw, tg.y * L.ch) < tol) {
        const all = this.members(target);
        for (const id of all) {
          this.locked[id] = true;
          this.groupOf[id] = 0;
          this.flashes.set(id, performance.now());
        }
        this.groups.delete(target);
        res.locked = all;
        const c = this.centerOf(all);
        this.cb.onEffect(c.x, c.y, "snap");
      } else {
        this.clampGroup(target);
        const c = this.centerOf(this.members(target));
        this.cb.onEffect(c.x, c.y, "join");
      }
    } else this.clampGroup(gid);
    this.cb.onDrop(res);
    this.draw();
  }

  private centerOf(ids: number[]) {
    const L = this.L!;
    let sx = 0;
    let sy = 0;
    for (const id of ids) {
      const q = this.cellPos(id);
      sx += q.x + L.cw / 2;
      sy += q.y + L.ch / 2;
    }
    return { x: sx / ids.length, y: sy / ids.length };
  }

  /** Test-only: where each piece is now and where it belongs, in page coordinates. */
  debug() {
    const L = this.L;
    if (!L) return [];
    const r = this.c.getBoundingClientRect();
    const vis = this.visibleTray();
    return Array.from({ length: this.n }, (_, id) => {
      const q = this.center(id);
      const { col, row } = this.colRow(id);
      const inTray = this.tray.includes(id);
      return {
        id,
        locked: this.locked[id],
        inTray,
        visible: !inTray || vis.includes(id),
        x: r.left + q.x,
        y: r.top + q.y,
        tx: r.left + L.bx + (col + 0.5) * L.cw,
        ty: r.top + L.by + (row + 0.5) * L.ch,
      };
    });
  }
  /** Test-only: the tray rectangle in page coordinates. */
  debugTray() {
    const L = this.L!;
    const r = this.c.getBoundingClientRect();
    return {
      x: r.left + L.tx,
      y: r.top + L.ty,
      w: L.tw,
      h: L.th,
      axis: L.axis,
      cell: Math.min(L.cw, L.ch),
      piece: Math.min(L.cw, L.ch) + 2 * L.m,
      trayPiece: (Math.min(L.cw, L.ch) + 2 * L.m) * L.ts,
    };
  }
}
