/**
 * Hidden Objects' three looks, drawn from Spot the Difference's Funny Pages renderer (src/games/spotdiff/art/render.ts):
 *   sticker  Sticker Market: the bright ink cartoon as it is.
 *   curio    Curio Shop: the same picture toned down into a lamplit room (colours pulled toward walnut, warm light, a dark edge).
 *   pencil   Pencil Pictures: graphite lines on paper; each thing you find is coloured in.
 * Plus the little pictures of each thing for the find list (`iconSvg`). Nothing here touches the DOM.
 */
import { PROPS, makeItem } from "../spotdiff/art/props";
import { renderPicture, type El } from "../spotdiff/art/render";
import { sceneById } from "../spotdiff/art/scenes";
import type { Item } from "../spotdiff/art/types";
import type { Level } from "./engine";

export type HLook = "sticker" | "curio" | "pencil";
export const HLOOKS: HLook[] = ["sticker", "curio", "pencil"];
export const isHLook = (v: unknown): v is HLook => v === "sticker" || v === "curio" || v === "pencil";

const INK = "#1d1a16";
const PAPER = "#fbf6e8";
const GRAPHITE = "#47423c";
const CURIO_INK = "#2a1a10";

function mix(hex: string, to: string, k: number) {
  const a = parseInt(hex.slice(1), 16);
  const b = parseInt(to.slice(1), 16);
  const ch = (s: number) => Math.round(((a >> s) & 255) * (1 - k) + ((b >> s) & 255) * k);
  return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`;
}
const isHex = (v: unknown): v is string => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v);

/** A copy of an element tree with its colours passed through `f`. */
function recolour(el: El, f: (hex: string, attr: string) => string): El {
  const a: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(el.a)) a[k] = (k === "fill" || k === "stroke") && isHex(v) ? f(v.toLowerCase(), k) : v;
  return { t: el.t, a, c: el.c?.map((c) => recolour(c, f)) };
}
const curioColour = (h: string) => (h === INK ? CURIO_INK : mix(h, "#5a3e26", 0.32));
const pencilColour = (h: string, attr: string) => (attr === "fill" ? PAPER : GRAPHITE);
const thinner = (el: El): El => ({
  t: el.t,
  a: el.a["stroke-width"] === 2.1 ? { ...el.a, "stroke-width": 1.5 } : el.a,
  c: el.c?.map(thinner),
});

/**
 * The picture in a look. `found`: which finds are found (Pencil colours them in). The ink picture's children are
 * [defs, one element per background shape, one group per item, the dots]: so item i is child 1 + bg + i.
 */
export function renderHidden(level: Level, look: HLook, id: string, found: boolean[]): El {
  const ink = renderPicture(level.layout, "ink", id);
  if (look === "sticker") return ink;
  const kids = ink.c ?? [];
  const bgN = sceneById(level.scene).bg(level.layout.bg).length;
  const body = kids.slice(1, kids.length - 1); // no dots in these two
  if (look === "curio") {
    const lamp: El = {
      t: "radialGradient",
      a: { id: `${id}-lamp`, cx: 0.66, cy: 0.32, r: 0.9 },
      c: [
        { t: "stop", a: { offset: 0, "stop-color": "#ffd38a", "stop-opacity": 0.26 } },
        { t: "stop", a: { offset: 0.55, "stop-color": "#3a2414", "stop-opacity": 0 } },
        { t: "stop", a: { offset: 1, "stop-color": "#1a0f08", "stop-opacity": 0.55 } },
      ],
    };
    return {
      t: "svg",
      a: ink.a,
      c: [{ t: "defs", a: {}, c: [lamp] }, ...body.map((e) => recolour(e, curioColour)), { t: "rect", a: { width: 400, height: 280, fill: `url(#${id}-lamp)` } }],
    };
  }
  // pencil: everything in graphite on paper, found things in their colours
  const coloured = new Set(level.finds.filter((_, i) => found[i]).map((f) => f.item));
  const out = body.map((e, i) => {
    const item = i - bgN;
    if (item >= 0 && coloured.has(item)) return { ...e, a: { ...e.a, opacity: 0.92 } };
    return thinner(recolour(e, pencilColour));
  });
  return { t: "svg", a: ink.a, c: [{ t: "defs", a: {} }, ...out] };
}

/** One thing to find as a small picture: "sil" = a black silhouette, "colour" = as drawn, "pencil" = graphite outline. */
export function iconEl(k: string, look: HLook, style: "sil" | "colour" | "pencil", sample?: Item): El {
  const it: Item = sample ? { ...sample, x: 0, y: 0, s: 1, f: false } : makeItem(k, 0, 0, 1, () => 0.3);
  const ink = renderPicture({ scene: "kitchen", bg: 0, items: [it] }, "ink", `i-${k}`);
  const g = (ink.c ?? []).find((e) => e.t === "g")!;
  const group: El = { t: "g", a: {}, c: g.c };
  const [x0, y0, x1, y1] = PROPS[k].box;
  const pad = 3;
  const body =
    style === "sil"
      ? recolour(group, () => (look === "curio" ? CURIO_INK : INK))
      : style === "pencil"
        ? thinner(recolour(group, pencilColour))
        : look === "curio"
          ? recolour(group, curioColour)
          : group;
  return {
    t: "svg",
    a: { viewBox: `${x0 - pad} ${y0 - pad} ${x1 - x0 + pad * 2} ${y1 - y0 + pad * 2}`, width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet" },
    c: [body],
  };
}
