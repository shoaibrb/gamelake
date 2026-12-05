"use client";

import { memo } from "react";
import { BAUBLE_SPOTS, BOX_H, BOX_W, FILL_ORDER, GARLAND_AT, GEO, LIGHTS_AT, LIGHT_SPOTS, ORNAMENT_SPOTS, SLOTS, TIERS, tierBox } from "./tree";
import s from "./xmasquiz.module.css";

const BAUBLE = ["#b8284a", "#f7c75a", "#a8dcec", "#f4f8f7", "#e86a8a", "#3fa37a"];
const LIGHT = ["#fff4c9", "#ff6b7f", "#ffd35a", "#7fd6ff", "#7ef0a8"];
const pct = (x: number, y: number) => ({ left: `${(x / BOX_W) * 100}%`, top: `${(y / BOX_H) * 100}%` });

/** The star on the tip: five points split into light and dark facets. */
function Star({ lit }: { lit: boolean }) {
  const cx = GEO.cx;
  const sR = BOX_W * 0.085;
  const sr = sR * 0.42;
  const sy = GEO.top - sR * 0.62;
  const pts = Array.from({ length: 10 }, (_, k) => {
    const r = k % 2 === 0 ? sR : sr;
    return [cx + r * Math.sin((k * Math.PI) / 5), sy - r * Math.cos((k * Math.PI) / 5)];
  });
  return (
    <>
      <span className={`${s.halo} ${lit ? s.haloLit : ""}`} style={{ ...pct(cx, sy), width: `${sR * 4.4}%` }} aria-hidden="true" />
      <svg className={s.treeSvg} viewBox={`0 0 ${BOX_W} ${BOX_H}`} aria-hidden="true" style={{ zIndex: 5 }}>
        {pts.map((p1, k) => {
          const p2 = pts[(k + 1) % 10];
          const lightSide = k % 2 === 0;
          const low = k >= 3 && k <= 6;
          const fill = low ? (lightSide ? "#f2b744" : "#b9821c") : lightSide ? "#ffe7a0" : "#d99a2b";
          return <polygon key={k} points={`${cx},${sy} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`} fill={fill} />;
        })}
        <polygon points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="#fff3c9" strokeOpacity={0.7} strokeWidth={0.4} strokeLinejoin="round" />
      </svg>
    </>
  );
}

function Cane() {
  return (
    <svg viewBox="0 0 20 34" aria-hidden="true">
      <path d="M14 32V10a5 5 0 0 0-10 0" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M14 32V10a5 5 0 0 0-10 0" fill="none" stroke="#d6304f" strokeWidth="5" strokeLinecap="round" strokeDasharray="3 4" />
    </svg>
  );
}
function Bow() {
  return (
    <svg viewBox="0 0 28 22" aria-hidden="true">
      <path d="M14 9C8 1 2 3 3 9s7 4 11 0c4 4 10 6 11 0S20 1 14 9z" fill="#d6304f" />
      <path d="M12 10l-4 11 3-1 3 2 1-12zM16 10l4 11-3-1-3 2-1-12z" fill="#b8284a" />
      <circle cx="14" cy="9.5" r="2.6" fill="#ff8aa0" />
    </svg>
  );
}

/**
 * The tree, drawn in the tree's own units (100 wide) and scaled to its box: CSS only, no canvas, no 3D library.
 * `fresh` = how many of the newest baubles glow (the ones the round just won).
 */
export const Tree = memo(function Tree({ count, fresh = 0, label, className }: { count: number; fresh?: number; label: string; className?: string }) {
  const n = Math.max(0, Math.min(SLOTS, count));
  const lights = n >= LIGHTS_AT;
  const garland = n >= GARLAND_AT;
  return (
    <div className={`${s.tree} ${className ?? ""}`} role="img" aria-label={label}>
      <svg className={s.treeSvg} viewBox={`0 0 ${BOX_W} ${BOX_H}`} aria-hidden="true">
        <defs>
          <linearGradient id="xqCone" x1="0" x2="1">
            <stop offset="0" stopColor="#2f7a5f" />
            <stop offset=".45" stopColor="#1f5e4a" />
            <stop offset="1" stopColor="#103b33" />
          </linearGradient>
          <linearGradient id="xqBark" x1="0" x2="1">
            <stop offset="0" stopColor="#8a5c35" />
            <stop offset="1" stopColor="#4e341d" />
          </linearGradient>
        </defs>
        <ellipse cx={GEO.cx} cy={GEO.base + BOX_H * 0.08} rx={GEO.r * 1.05} ry={BOX_H * 0.025} fill="#000" opacity={0.28} />
        <rect x={GEO.cx - BOX_W * 0.045} y={GEO.base + BOX_H * 0.005} width={BOX_W * 0.09} height={BOX_H * 0.07} rx={BOX_W * 0.012} fill="url(#xqBark)" />
        {TIERS.map(([t0, t1], i) => {
          const { y0, y1, hw } = tierBox(t0, t1);
          const zig = Array.from({ length: 11 }, (_, k) => ` L${GEO.cx + hw - (k * hw) / 5} ${y1 + (k % 2 ? BOX_H * 0.018 : 0)}`).join("");
          return <path key={i} d={`M${GEO.cx} ${y0}${zig} Z`} fill="url(#xqCone)" />;
        })}
        {garland &&
          TIERS.map(([t0, t1], i) => {
            const { y0, y1, hw } = tierBox(t0, t1);
            const y = y0 + (y1 - y0) * 0.78;
            const half = (hw * (y - y0)) / (y1 - y0);
            return (
              <path
                key={`g${i}`}
                d={`M${GEO.cx - half} ${y - 1.5} Q ${GEO.cx} ${y + 6} ${GEO.cx + half} ${y - 0.5}`}
                fill="none"
                stroke="#f7c75a"
                strokeWidth={0.9}
                strokeDasharray="0.9 1.3"
                strokeLinecap="round"
              />
            );
          })}
      </svg>
      {FILL_ORDER.slice(0, n).map((slot, k) => {
        const p = BAUBLE_SPOTS[slot];
        const c = BAUBLE[slot % BAUBLE.length];
        const isNew = k >= n - fresh;
        return <i key={slot} className={`${s.bauble} ${isNew ? s.baubleNew : ""}`} style={{ ...pct(p.x, p.y), ["--c" as string]: c }} />;
      })}
      {lights &&
        LIGHT_SPOTS.map((p, j) => (
          <i key={`l${j}`} className={s.bulb} style={{ ...pct(p.x, p.y), ["--c" as string]: LIGHT[p.c], animationDelay: `${-((j * 0.12) % 2.4)}s` }} />
        ))}
      {ORNAMENT_SPOTS.map((p, j) => (
        <b key={`o${j}`} className={`${s.orn} ${p.kind === "cane" ? s.ornCane : ""}`} style={{ ...pct(p.x, p.y), animationDelay: `${-((j * 0.41) % 2.8)}s` }}>
          <i className={s.thread} />
          {p.kind === "cane" ? <Cane /> : <Bow />}
        </b>
      ))}
      <Star lit={n >= SLOTS} />
    </div>
  );
});
