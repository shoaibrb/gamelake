import { createElement, type ReactNode } from "react";
import type { SpotDiffDiagram } from "@/content/articles/types";
import { buildLevel } from "@/games/spotdiff/art/build";
import { renderPicture, type El } from "@/games/spotdiff/art/render";
import { H, W } from "@/games/spotdiff/art/types";
import { Svg } from "./Diagram";

/*
 * Spot the Difference guide pictures: a real level (scene + seed + difficulty, built by the game's own builder) drawn in one of
 * the game's looks, both pictures side by side, some differences circled in the look's pen and an optional dashed hint ring.
 */
const camel = (k: string) => k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
function toReact(el: El, key?: number | string, over?: Record<string, string | number>): ReactNode {
  const props: Record<string, string | number> = {};
  for (const [k, v] of Object.entries({ ...el.a, ...over })) props[camel(k)] = v;
  if (key !== undefined) props.key = key;
  return createElement(el.t, props, ...(el.c ?? []).map((c, i) => toReact(c, i)));
}

export function SpotDiff({ d, alt }: { d: SpotDiffDiagram; alt: string }) {
  const lv = buildLevel(d.scene, d.seed, d.d ?? "easy");
  const look = d.look ?? "ink";
  const marks = (d.marks ?? []).map((i) => lv.diffs[i]?.box).filter(Boolean) as [number, number, number, number][];
  const gap = 20;
  const id = `sdd-${d.scene}-${d.seed}-${look}`;
  const frame = look === "ink" ? { stroke: "#1d1a16", w: 5, r: 6 } : look === "wash" ? { stroke: "#fbf7ef", w: 10, r: 3 } : { stroke: "#ffffff", w: 10, r: 18 };
  const hint = d.hint !== undefined ? lv.diffs[d.hint]?.box : undefined;
  return (
    <Svg alt={alt} viewBox={`0 0 ${W * 2 + gap} ${H}`} maxWidth={820}>
      {[lv.a, lv.b].map((layout, k) => {
        const x = k * (W + gap);
        return (
          <g key={k}>
            {toReact(renderPicture(layout, look, `${id}-${k}`, k === 1 ? marks : []), `p${k}`, { x, y: 0, width: W, height: H })}
            {hint && (
              <circle
                cx={x + (hint[0] + hint[2]) / 2 + 9}
                cy={(hint[1] + hint[3]) / 2 - 6}
                r={Math.max(hint[2] - hint[0], hint[3] - hint[1]) / 2 + 30}
                fill="rgba(255,214,102,0.16)"
                stroke="#f2b632"
                strokeWidth={2.5}
                strokeDasharray="6 5"
              />
            )}
            <rect x={x + frame.w / 2} y={frame.w / 2} width={W - frame.w} height={H - frame.w} rx={frame.r} fill="none" stroke={frame.stroke} strokeWidth={frame.w} />
          </g>
        );
      })}
    </Svg>
  );
}
