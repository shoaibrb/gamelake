"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

type P = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  color: string;
  kind: "drop" | "ring" | "confetti" | "spark";
  rot: number;
  vr: number;
};

export type ParticlesHandle = {
  splash: (x: number, y: number, strength?: number) => void;
  ripple: (x: number, y: number, size?: number, color?: string) => void;
  fireworks: () => void;
  burst: (x: number, y: number) => void;
};

const WATER = ["#8FE8FF", "#1FD1C1", "#EEF6EE", "#5FD8F0"];
const PARTY = [
  "#C8F53B",
  "#FF6B2C",
  "#1FD1C1",
  "#FFC93C",
  "#FF7AA8",
  "#8C7BFF",
  "#EEF6EE",
];

/** How much the canvas is scaled on screen (1 unless a full-screen game is scaled to fit). */
function scaleOf(c: HTMLCanvasElement): number {
  const w = c.offsetWidth;
  return w ? c.getBoundingClientRect().width / w : 1;
}

/** A point in the stage's on-screen pixels, as a point on this canvas. */
function toCanvas(c: HTMLCanvasElement | null, x: number, y: number): [number, number] {
  if (!c) return [x, y];
  const fit = c.closest("[data-gl-fit]");
  const k = fit && document.documentElement.classList.contains("gl-full") ? scaleOf(c) || 1 : 1;
  // the point is measured from the stage, but the canvas may sit lower in it (the card/board room frame puts it
  // in the table under its own bar), and in full screen it can cover the scaled game box instead
  const st = c.closest("[data-gl-stage]")?.getBoundingClientRect();
  if (st) {
    const cr = c.getBoundingClientRect();
    return [(x + st.left - cr.left) / k, (y + st.top - cr.top) / k];
  }
  return [x / k, y / k];
}

/** A full-size canvas over the board that draws splashes, ripples and fireworks. */
export const Particles = forwardRef<ParticlesHandle>(
  function Particles(_, ref) {
    const canvas = useRef<HTMLCanvasElement>(null);
    const parts = useRef<P[]>([]);
    const raf = useRef<number | null>(null);
    const reduced = useRef(false);

    useEffect(() => {
      reduced.current = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const c = canvas.current!;
      const resize = () => {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        // sized in layout pixels (a full-screen game may be scaled), drawn sharp at the scaled size
        const k = scaleOf(c);
        c.width = c.offsetWidth * dpr * k;
        c.height = c.offsetHeight * dpr * k;
        c.getContext("2d")!.setTransform(dpr * k, 0, 0, dpr * k, 0, 0);
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(c);
      return () => {
        ro.disconnect();
        if (raf.current) cancelAnimationFrame(raf.current);
      };
    }, []);

    const loop = () => {
      const c = canvas.current;
      if (!c) return;
      const g = c.getContext("2d")!;
      g.clearRect(0, 0, c.offsetWidth, c.offsetHeight);
      parts.current = parts.current.filter((p) => p.life < p.max);
      for (const p of parts.current) {
        p.life++;
        const t = p.life / p.max;
        if (p.kind === "ring") {
          g.strokeStyle = p.color;
          g.globalAlpha = (1 - t) * 0.8;
          g.lineWidth = 3 * (1 - t) + 0.5;
          g.beginPath();
          g.ellipse(p.x, p.y, p.size * t, p.size * t * 0.55, 0, 0, Math.PI * 2);
          g.stroke();
          continue;
        }
        p.vy += p.kind === "confetti" ? 0.06 : 0.28;
        p.vx *= p.kind === "confetti" ? 0.985 : 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        g.globalAlpha = 1 - t * t;
        g.fillStyle = p.color;
        if (p.kind === "confetti") {
          g.save();
          g.translate(p.x, p.y);
          g.rotate(p.rot);
          g.fillRect(
            -p.size / 2,
            -p.size / 4,
            p.size,
            p.size / 2 + Math.abs(Math.sin(p.rot * 2)) * p.size * 0.4,
          );
          g.restore();
        } else {
          g.beginPath();
          g.arc(p.x, p.y, p.size * (1 - t * 0.5), 0, Math.PI * 2);
          g.fill();
        }
      }
      g.globalAlpha = 1;
      raf.current = parts.current.length ? requestAnimationFrame(loop) : null;
    };

    const kick = () => {
      if (!raf.current) raf.current = requestAnimationFrame(loop);
    };

    // callers give points in the stage's on-screen pixels; in full screen the game may be scaled inside the stage
    const add = (p: Partial<P> & Pick<P, "x" | "y" | "kind">) => {
      const [x, y] = toCanvas(canvas.current, p.x, p.y);
      addRaw({ ...p, x, y });
    };
    const addRaw = (p: Partial<P> & Pick<P, "x" | "y" | "kind">) => {
      parts.current.push({
        vx: 0,
        vy: 0,
        life: 0,
        max: 40,
        size: 3,
        color: WATER[0],
        rot: 0,
        vr: 0,
        ...p,
      });
    };

    useImperativeHandle(ref, () => ({
      splash(x, y, strength = 1) {
        if (reduced.current) return;
        const n = Math.round(6 + 8 * strength);
        for (let k = 0; k < n; k++) {
          const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
          const sp = (2 + Math.random() * 3) * strength;
          add({
            x,
            y,
            kind: "drop",
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            max: 28 + Math.random() * 14,
            size: 1.5 + Math.random() * 2.5,
            color: WATER[k % WATER.length],
          });
        }
        kick();
      },
      ripple(x, y, size = 40, color = "#8FE8FF") {
        if (reduced.current) return;
        add({ x, y, kind: "ring", size, max: 34, color });
        kick();
      },
      burst(x, y) {
        if (reduced.current) return;
        for (let k = 0; k < 40; k++) {
          const a = Math.random() * Math.PI * 2;
          const sp = 2 + Math.random() * 7;
          add({
            x,
            y,
            kind: "drop",
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp - 3,
            max: 50 + Math.random() * 30,
            size: 2 + Math.random() * 4,
            color: WATER[k % WATER.length],
          });
        }
        for (let k = 0; k < 4; k++)
          add({
            x,
            y,
            kind: "ring",
            size: 80 + k * 70,
            max: 40 + k * 10,
            color: "#8FE8FF",
          });
        kick();
      },
      fireworks() {
        if (reduced.current) return;
        const cv = canvas.current!;
        const c = { width: cv.offsetWidth, height: cv.offsetHeight };
        for (let b = 0; b < 5; b++) {
          const cx = c.width * (0.2 + Math.random() * 0.6);
          const cy = c.height * (0.15 + Math.random() * 0.4);
          setTimeout(() => {
            for (let k = 0; k < 46; k++) {
              const a = (k / 46) * Math.PI * 2;
              const sp = 3 + Math.random() * 3;
              addRaw({
                x: cx,
                y: cy,
                kind: "spark",
                vx: Math.cos(a) * sp,
                vy: Math.sin(a) * sp,
                max: 55,
                size: 2.4,
                color: PARTY[(b + k) % PARTY.length],
              });
            }
            kick();
          }, b * 260);
        }
        for (let k = 0; k < 120; k++) {
          add({
            x: Math.random() * c.width,
            y: -10 - Math.random() * c.height * 0.5,
            kind: "confetti",
            vx: (Math.random() - 0.5) * 2,
            vy: 1 + Math.random() * 2,
            max: 160 + Math.random() * 60,
            size: 6 + Math.random() * 5,
            color: PARTY[k % PARTY.length],
            rot: Math.random() * 6,
            vr: (Math.random() - 0.5) * 0.3,
          });
        }
        kick();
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
          pointerEvents: "none",
          zIndex: 5,
        }}
      />
    );
  },
);
