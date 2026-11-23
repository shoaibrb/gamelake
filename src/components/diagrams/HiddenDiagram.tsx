import { createElement, type ReactNode } from "react";
import type { HiddenDiagram } from "@/content/articles/types";
import { buildLevel } from "@/games/hidden/engine";
import { iconEl, renderHidden } from "@/games/hidden/render";
import type { El } from "@/games/spotdiff/art/render";
import { H, W } from "@/games/spotdiff/art/types";
import { Svg } from "./Diagram";

/*
 * Hidden Objects guide pictures: a real level (scene + seed + difficulty, built by the game's own builder) in one of its looks,
 * with the find list under it as the game shows it; `found` = things ticked off and ringed, `hint` = Hops' dashed ring.
 */
const camel = (k: string) => k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
function toReact(el: El, key?: number | string, over?: Record<string, string | number>): ReactNode {
  const props: Record<string, string | number> = {};
  for (const [k, v] of Object.entries({ ...el.a, ...over })) props[camel(k)] = v;
  if (key !== undefined) props.key = key;
  return createElement(el.t, props, ...(el.c ?? []).map((c, i) => toReact(c, i)));
}

export function Hidden({ d, alt }: { d: HiddenDiagram; alt: string }) {
  const lv = buildLevel(d.scene, d.seed, d.d ?? "easy");
  const look = d.look ?? "sticker";
  const found = lv.finds.map((_, i) => (d.found ?? []).includes(i));
  const id = `hod-${d.scene}-${d.seed}-${look}`;
  const n = lv.finds.length;
  const cell = W / n;
  const listH = 64;
  const ink = look === "curio" ? "#f1e3c4" : look === "pencil" ? "#fbf6e8" : "#fffaf0";
  const line = look === "curio" ? "#c9a46a" : look === "pencil" ? "#47423c" : "#1d1a16";
  const ring = look === "curio" ? "#f3d9a4" : "#d9473a";
  const hint = d.hint !== undefined ? lv.finds[d.hint]?.box : undefined;
  return (
    <Svg alt={alt} viewBox={`0 0 ${W} ${H + listH + 10}`} maxWidth={720}>
      {toReact(renderHidden(lv, look, id, found), "pic", { x: 0, y: 0, width: W, height: H })}
      {lv.finds.map((f, i) => {
        if (!found[i]) return null;
        const [x0, y0, x1, y1] = f.box;
        return <ellipse key={`r${i}`} cx={(x0 + x1) / 2} cy={(y0 + y1) / 2} rx={(x1 - x0) / 2 + 4} ry={(y1 - y0) / 2 + 4} fill="none" stroke={ring} strokeWidth={2.4} />;
      })}
      {hint && (
        <circle
          cx={(hint[0] + hint[2]) / 2 + 7}
          cy={(hint[1] + hint[3]) / 2 - 5}
          r={Math.max(hint[2] - hint[0], hint[3] - hint[1]) / 2 + 26}
          fill="rgba(255,214,102,0.16)"
          stroke="#f2b632"
          strokeWidth={2.2}
          strokeDasharray="6 5"
        />
      )}
      <rect x={1.5} y={1.5} width={W - 3} height={H - 3} rx={6} fill="none" stroke={line} strokeWidth={3} />
      {lv.finds.map((f, i) => {
        const x = i * cell + 3;
        const style = look === "pencil" ? (found[i] ? "colour" : "pencil") : look === "sticker" && !found[i] ? "sil" : "colour";
        return (
          <g key={`t${i}`}>
            <rect x={x} y={H + 10} width={cell - 6} height={listH - 4} rx={8} fill={found[i] && look !== "curio" ? (look === "pencil" ? "#fff6c8" : "#e8f6d8") : ink} stroke={line} strokeWidth={2} strokeDasharray={look === "pencil" && !found[i] ? "4 3" : undefined} />
            {toReact(iconEl(f.k, look, style, lv.layout.items[f.item] ?? undefined), `i${i}`, { x: x + 6, y: H + 16, width: cell - 18, height: listH - 16 })}
            {found[i] && look === "curio" && <line x1={x + 4} y1={H + 8 + listH / 2} x2={x + cell - 10} y2={H + 8 + listH / 2} stroke="#8b2c1c" strokeWidth={2.5} />}
          </g>
        );
      })}
    </Svg>
  );
}
