"use client";

/**
 * One picture of a level, drawn by art/render.ts as an element tree and turned into React SVG here, plus the layer on top
 * with the circles (found differences), the wrong-tap crosses and Hops' hint, all in the look's own pen.
 */
import { createElement, memo, type ReactNode } from "react";
import { renderPicture, type El } from "./art/render";
import type { Layout, Look } from "./art/types";
import { H, W } from "./art/types";
import s from "./spotdiff.module.css";

/** SVG attribute names as React wants them (stroke-width → strokeWidth). */
const camel = (k: string) => (k.startsWith("data-") || k.startsWith("aria-") ? k : k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase()));

function toReact(el: El, key?: number): ReactNode {
  const props: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(el.a)) props[camel(k)] = v;
  if (key !== undefined) props.key = key;
  return createElement(el.t, props, ...(el.c ?? []).map((c, i) => toReact(c, i)));
}

/** The picture itself: only redrawn when the layout or the look changes. */
export const PictureArt = memo(function PictureArt({ layout, look, id }: { layout: Layout; look: Look; id: string }) {
  return <>{toReact(renderPicture(layout, look, id))}</>;
});

export type Ring = { box: [number, number, number, number]; key: number; tone?: string };
export type Cross = { x: number; y: number; key: number };

/** Circles, crosses and the hint over a picture (same 400 × 280 view as the picture). */
export function Overlay({ look, id, rings, crosses, hint }: { look: Look; id: string; rings: Ring[]; crosses: Cross[]; hint: { x: number; y: number; r: number } | null }) {
  return (
    <svg className={s.overlay} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {hint && (
        <g className={s.hint}>
          <circle cx={hint.x} cy={hint.y} r={hint.r} />
          <circle cx={hint.x} cy={hint.y} r={hint.r} className={s.hintPulse} />
        </g>
      )}
      {rings.map((r) => {
        const [x0, y0, x1, y1] = r.box;
        const cx = (x0 + x1) / 2;
        const cy = (y0 + y1) / 2;
        const rx = Math.max(10, (x1 - x0) / 2 + 5);
        const ry = Math.max(10, (y1 - y0) / 2 + 5);
        const common = { cx, cy, rx, ry, pathLength: 1 };
        if (look === "clay")
          return (
            <g key={r.key} className={s.ring}>
              <ellipse {...common} className={s.clayHalo} />
              <ellipse {...common} className={s.clayRing} style={r.tone ? { stroke: r.tone } : undefined} />
            </g>
          );
        return (
          <ellipse
            key={r.key}
            {...common}
            className={`${s.ring} ${look === "ink" ? s.inkRing : s.washRing}`}
            transform={look === "ink" ? `rotate(-6 ${cx} ${cy})` : undefined}
            filter={look === "wash" ? `url(#${id}-wc)` : undefined}
            style={r.tone ? { stroke: r.tone } : undefined}
          />
        );
      })}
      {crosses.map((c) => (
        <g key={c.key} className={s.cross} transform={`translate(${c.x} ${c.y})`}>
          <path d="M-8 -8L8 8M8 -8L-8 8" />
        </g>
      ))}
    </svg>
  );
}
