"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { useClassic } from "../shared/Classic";
import type { BoardPile } from "./CardBoard";
import type { Card } from "./cards";
import { classicFaceSvg } from "./classicFace";

/* The felt of a classic table. The cascade repaints patches of it, so both use these stops. */
const FELT: [number, string][] = [
  [0, "#16954b"],
  [0.45, "#0b7a3b"],
  [1, "#065a2a"],
];
const FELT_CSS = `radial-gradient(circle farthest-corner at 50% 30%, ${FELT.map(([t, c]) => `${c} ${t * 100}%`).join(", ")})`;

/** Green felt under a classic card table; covers the lake scene of the stage it sits in. */
export function ClassicFelt() {
  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none", background: FELT_CSS }}
    />
  );
}

export type CascadePile = { x: number; y: number; cards: Card[]; slot: boolean };
export type CascadeResult = "done" | "skipped" | "cancelled" | "unavailable";
export type CascadeHandle = {
  /** Bounce every foundation card off the table, leaving trails. Resolves when they're all gone or the player taps. */
  run: (o: { board: HTMLElement | null; piles: CascadePile[]; cw: number; ch: number }) => Promise<CascadeResult>;
  /** Wipe the trails (new game, or back to the lake look). */
  clear: () => void;
};

type Flyer = { x: number; y: number; vx: number; vy: number; bmp: HTMLCanvasElement; rolling: boolean };

/** One card face as a bitmap of exactly the size it is drawn at, so each trail step is a single cheap blit. */
async function bitmap(card: Card, w: number, h: number): Promise<HTMLCanvasElement> {
  const img = new Image(w, h);
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(classicFaceSvg(card % 52, { w, h }))}`;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  c.getContext("2d")!.drawImage(img, 0, 0, w, h);
  return c;
}

function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

/**
 * The classic "bouncing cards" win: cards leave the foundations one after another, fly sideways
 * under gravity, bounce off the bottom of the table losing a little energy each time, and leave a
 * trail of card images (the canvas is never cleared while it runs) until they're off the side.
 * Our own simple physics, stepped at a fixed 60 Hz so the trails look the same on any screen.
 */
export const Cascade = forwardRef<CascadeHandle>(function Cascade(_, ref) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stop = useRef<((r: CascadeResult) => void) | null>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => () => stop.current?.("cancelled"), []);

  useImperativeHandle(ref, () => ({
    clear() {
      stop.current?.("cancelled");
      const c = canvas.current;
      c?.getContext("2d")?.clearRect(0, 0, c.width, c.height);
    },
    async run({ board, piles, cw, ch }) {
      stop.current?.("cancelled");
      const c = canvas.current;
      const g = c?.getContext("2d");
      if (!c || !g || !board || !piles.some((p) => p.cards.length)) return "unavailable";
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "unavailable";

      let cancelled = false;
      stop.current = () => {
        cancelled = true;
      };
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const rect = c.getBoundingClientRect();
      const W = Math.round(rect.width * dpr);
      const H = Math.round(rect.height * dpr);
      c.width = W;
      c.height = H;
      const b = board.getBoundingClientRect();
      const bw = Math.round(cw * dpr);
      const bh = Math.round(ch * dpr);
      const stacks = piles.map((p) => ({
        x: Math.round((b.left - rect.left + p.x) * dpr),
        y: Math.round((b.top - rect.top + p.y) * dpr),
        cards: p.cards.slice(),
        slot: p.slot,
      }));

      // pre-render every face we'll need (Spider repeats suits: one bitmap per face)
      const faces = new Map<number, HTMLCanvasElement>();
      try {
        const need = [...new Set(stacks.flatMap((s) => s.cards.map((k) => k % 52)))];
        const made = await Promise.all(need.map((k) => bitmap(k, bw, bh)));
        need.forEach((k, i) => faces.set(k, made[i]));
      } catch {
        return "unavailable";
      }
      if (cancelled) return "cancelled";

      // felt, exactly as the CSS paints it, for repainting a pile once its top card has flown
      const cx = W * 0.5;
      const cy = H * 0.3;
      const felt = g.createRadialGradient(cx, cy, 0, cx, cy, Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)));
      FELT.forEach(([t, col]) => felt.addColorStop(t, col));
      const radius = bw * 0.07;
      const overlaps = (a: (typeof stacks)[number], b: (typeof stacks)[number]) =>
        Math.abs(a.x - b.x) < bw && Math.abs(a.y - b.y) < bh;
      const top = (o: (typeof stacks)[number]) => {
        if (o.cards.length) g.drawImage(faces.get(o.cards[o.cards.length - 1] % 52)!, o.x, o.y);
      };
      // a card just left pile i: show what's now on top there (Spider's finished runs overlap)
      const repaint = (i: number) => {
        const s = stacks[i];
        if (s.cards.length) {
          top(s);
          stacks.forEach((o, j) => j > i && overlaps(o, s) && top(o));
          return;
        }
        // emptied: bare felt (and the spot's outline), with any overlapping piles back on it
        g.save();
        g.beginPath();
        g.rect(s.x, s.y, bw, bh);
        g.clip();
        g.fillStyle = felt;
        g.fillRect(s.x, s.y, bw, bh);
        if (s.slot) {
          g.strokeStyle = "rgba(255,255,255,0.4)";
          g.lineWidth = 1.5 * dpr;
          roundRect(g, s.x + g.lineWidth / 2, s.y + g.lineWidth / 2, bw - g.lineWidth, bh - g.lineWidth, radius);
          g.stroke();
        }
        stacks.forEach((o) => o !== s && overlaps(o, s) && top(o));
        g.restore();
      };

      // launch order: the top card of each pile in turn (all the Kings, then the Queens…)
      const order: { i: number; card: Card }[] = [];
      const left = stacks.map((s) => s.cards.slice());
      while (left.some((l) => l.length))
        left.forEach((l, i) => {
          if (l.length) order.push({ i, card: l.pop()! });
        });

      const DT = 1 / 60;
      const every = Math.min(0.34, 11 / order.length); // seconds between launches
      const grav = H * 2.3; // px / s²
      const floor = H - bh;
      const flying: Flyer[] = [];
      let next = 0;
      let clock = every; // first card goes right away
      let last = performance.now();
      let acc = 0;
      let raf = 0;

      const launch = () => {
        const { i, card } = order[next++];
        const s = stacks[i];
        s.cards.pop();
        repaint(i);
        // mostly towards the side with more table to cross
        const toRight = Math.min(0.85, Math.max(0.15, 1 - (s.x + bw / 2) / W));
        const dir = Math.random() < toRight ? 1 : -1;
        flying.push({
          x: s.x,
          y: s.y,
          vx: dir * W * (0.24 + Math.random() * 0.3),
          vy: -H * Math.random() * 0.75,
          bmp: faces.get(card % 52)!,
          rolling: false,
        });
      };

      const step = () => {
        clock += DT;
        if (next < order.length && clock >= every) {
          clock = 0;
          launch();
        }
        for (let k = flying.length - 1; k >= 0; k--) {
          const f = flying[k];
          f.x += f.vx * DT;
          if (!f.rolling) {
            f.vy += grav * DT;
            f.y += f.vy * DT;
            if (f.y > floor) {
              f.y = floor;
              f.vy = -f.vy * (0.7 + Math.random() * 0.12);
              // too little bounce left: it slides along the bottom
              if (Math.abs(f.vy) < H * 0.12) f.rolling = true;
            }
          }
          if (f.x > W || f.x < -bw) flying.splice(k, 1);
          else g.drawImage(f.bmp, Math.round(f.x), Math.round(f.y));
        }
      };

      setRunning(true);
      return new Promise<CascadeResult>((resolve) => {
        const end = (r: CascadeResult) => {
          cancelAnimationFrame(raf);
          window.removeEventListener("pointerdown", skip, true);
          window.removeEventListener("keydown", skip, true);
          stop.current = null;
          setRunning(false);
          resolve(r);
        };
        const skip = () => end("skipped");
        stop.current = end;
        window.addEventListener("pointerdown", skip, true);
        window.addEventListener("keydown", skip, true);
        const frame = (now: number) => {
          acc += Math.min(0.1, (now - last) / 1000);
          last = now;
          while (acc >= DT) {
            acc -= DT;
            step();
          }
          if (next >= order.length && !flying.length) return end("done");
          raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);
      });
    },
  }));

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 5,
        pointerEvents: running ? "auto" : "none",
        cursor: running ? "pointer" : undefined,
      }}
    />
  );
});

/** The foundations (or Spider's finished runs) a won table launches its cards from. */
export const winPiles = (piles: BoardPile[]): CascadePile[] =>
  piles
    .filter((p) => /^(found|done)/.test(p.key))
    .map((p) => ({ x: p.x, y: p.y, cards: p.cards.map((c) => c.id), slot: p.slot === "foundation" }));

/** Everything a solitaire game needs for the classic look: the switch, the cascade and a live flag for callbacks. */
export function useClassicCards(gameId: string) {
  const [classic, toggle] = useClassic(gameId);
  const cascade = useRef<CascadeHandle>(null);
  const live = useRef(classic);
  useEffect(() => {
    live.current = classic;
    if (!classic) cascade.current?.clear();
  }, [classic]);
  return { classic, toggle, cascade, live };
}

/**
 * Celebrate a win. Lake look: the game's own fireworks, then the end card. Classic look: the
 * bouncing-cards cascade, then the end card (straight to the end card when motion is reduced).
 */
export function celebrate(o: {
  classic: boolean;
  cascade: CascadeHandle | null;
  table: () => { board: HTMLElement | null; piles: BoardPile[]; cw: number; ch: number };
  cheer: () => void;
  lake: () => void;
  show: () => void;
}) {
  if (!o.classic || !o.cascade) {
    setTimeout(() => {
      o.cheer();
      o.lake();
    }, 250);
    setTimeout(o.show, 1300);
    return;
  }
  const cascade = o.cascade;
  // let the last card slide home first
  setTimeout(() => {
    o.cheer();
    const t = o.table();
    void cascade.run({ board: t.board, piles: winPiles(t.piles), cw: t.cw, ch: t.ch }).then((r) => {
      if (r === "done" || r === "skipped") o.show();
      else if (r === "unavailable") setTimeout(o.show, 700);
    });
  }, 380);
}
