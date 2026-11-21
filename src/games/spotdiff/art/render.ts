/**
 * Draws a picture in one of the three looks as a small element tree (`El`): the game turns it into React elements, the build
 * tools into SVG text (covers, previews). Nothing here touches the DOM.
 *   ink   Funny Pages: flat colours, ink outlines that keep their width at any size, newsprint dots.
 *   wash  Watercolour Atelier: soft colours with a darker edge of the same hue, wobbly edges, paper grain.
 *   clay  Clay Diorama: pastel colours, no outlines, soft highlight on round things, a soft shadow under every object.
 */
import { PROPS } from "./props";
import { sceneById } from "./scenes";
import type { Item, Layout, Look, Role, Shape } from "./types";
import { H, W } from "./types";

export type El = { t: string; a: Record<string, string | number>; c?: El[] };

type Pal = Record<Role, string>;
export const PALETTES: Record<Look, Pal> = {
  ink: {
    red: "#d9473a", orange: "#f0913a", yellow: "#f2c230", green: "#5fa04e", leaf: "#8cc152", teal: "#2aa198", blue: "#4a7fc8",
    sky: "#bfe0f0", navy: "#2c3e66", purple: "#8a5cc2", pink: "#f08aa8", brown: "#7a4a2a", wood: "#c8884a", tan: "#d9b27c",
    cream: "#f6edd3", white: "#ffffff", grey: "#9aa0a6", dark: "#1d1a16", gold: "#e2b23c", glass: "#cfe8f2", night: "#2e3a6e", water: "#5aa9c8",
  },
  wash: {
    red: "#c8553d", orange: "#e0954f", yellow: "#efc45e", green: "#6f9a5c", leaf: "#9cb98a", teal: "#4f9a8a", blue: "#4f7fa8",
    sky: "#a9cde0", navy: "#3b4f72", purple: "#8a6fa8", pink: "#e39aa6", brown: "#7d5a40", wood: "#b9875a", tan: "#d8b98c",
    cream: "#f7f0e3", white: "#fbf7ef", grey: "#a7a29a", dark: "#3b2f26", gold: "#d6a64e", glass: "#d4e8ee", night: "#3f4f80", water: "#6fa8bf",
  },
  clay: {
    red: "#ff8a73", orange: "#ffb26b", yellow: "#f5c451", green: "#6fbf8e", leaf: "#9ad8a8", teal: "#2bb39a", blue: "#7d8ae0",
    sky: "#bfe1f0", navy: "#5f6cc6", purple: "#b39ae8", pink: "#ffb5c8", brown: "#b08468", wood: "#d9a57e", tan: "#e8c39e",
    cream: "#fff3dd", white: "#ffffff", grey: "#b9b3c7", dark: "#4a3f5c", gold: "#f0c46a", glass: "#dff1f6", night: "#5f6cc6", water: "#8fd3e8",
  },
};
const INK = "#1d1a16";

/** `hex` mixed toward `to` by `k` (0–1). */
function mix(hex: string, to: string, k: number) {
  const a = parseInt(hex.slice(1), 16);
  const b = parseInt(to.slice(1), 16);
  const ch = (s: number) => Math.round(((a >> s) & 255) * (1 - k) + ((b >> s) & 255) * k);
  return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`;
}

/** One shape as an element, in a look. */
function shapeEl(s: Shape, look: Look, id: string): El[] {
  const pal = PALETTES[look];
  const col = pal[s.fill];
  const geom: El = s.r
    ? { t: "rect", a: { x: s.r[0], y: s.r[1], width: s.r[2], height: s.r[3], rx: s.r[4] ?? 0 } }
    : s.e
      ? { t: "ellipse", a: { cx: s.e[0], cy: s.e[1], rx: s.e[2], ry: s.e[3] } }
      : { t: "path", a: { d: s.p ?? "" } };
  if (s.line) {
    const w = look === "ink" && !s.flat ? s.line + 0.4 : s.line;
    return [{ ...geom, a: { ...geom.a, fill: "none", stroke: s.fill === "dark" && look === "ink" ? INK : col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" } }];
  }
  const a: Record<string, string | number> = { ...geom.a, fill: col };
  if (s.o !== undefined) a["fill-opacity"] = s.o;
  if (look === "ink" && !s.flat) Object.assign(a, { stroke: INK, "stroke-width": 2.1, "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" });
  if (look === "wash" && !s.flat) Object.assign(a, { stroke: mix(col, "#3b2f26", 0.35), "stroke-width": 0.9, "stroke-opacity": 0.7, "vector-effect": "non-scaling-stroke", "fill-opacity": s.o ?? 0.9 });
  const out: El[] = [{ ...geom, a }];
  if (look === "clay" && s.shine) out.push({ ...geom, a: { ...geom.a, fill: `url(#${id}-shine)` } });
  return out;
}

const tf = (it: Item) => `translate(${it.x} ${it.y}) scale(${(it.f ? -1 : 1) * it.s} ${it.s})`;

/** The defs one picture needs (ids are prefixed so two pictures on a page never clash). */
function defs(look: Look, id: string): El {
  const c: El[] = [];
  if (look === "ink")
    c.push({ t: "pattern", a: { id: `${id}-dots`, width: 6, height: 6, patternUnits: "userSpaceOnUse" }, c: [{ t: "circle", a: { cx: 3, cy: 3, r: 1.05, fill: INK, "fill-opacity": 0.12 } }] });
  if (look === "wash") {
    c.push({
      t: "filter",
      a: { id: `${id}-wc`, x: "-3%", y: "-3%", width: "106%", height: "106%" },
      c: [
        { t: "feTurbulence", a: { type: "fractalNoise", baseFrequency: 0.04, numOctaves: 2, seed: 4, result: "n" } },
        { t: "feDisplacementMap", a: { in: "SourceGraphic", in2: "n", scale: 3.5, xChannelSelector: "R", yChannelSelector: "G" } },
      ],
    });
    c.push({
      t: "filter",
      a: { id: `${id}-paper` },
      c: [
        { t: "feTurbulence", a: { type: "fractalNoise", baseFrequency: 0.85, numOctaves: 2, seed: 9, result: "g" } },
        { t: "feColorMatrix", a: { in: "g", type: "matrix", values: "0 0 0 0 0.45  0 0 0 0 0.36  0 0 0 0 0.25  0 0 0 0.14 0" } },
      ],
    });
  }
  if (look === "clay") {
    c.push({ t: "filter", a: { id: `${id}-sh`, x: "-30%", y: "-30%", width: "160%", height: "170%" }, c: [{ t: "feDropShadow", a: { dx: 0, dy: 3, stdDeviation: 2.6, "flood-color": "#6b4f7a", "flood-opacity": 0.3 } }] });
    c.push({
      t: "radialGradient",
      a: { id: `${id}-shine`, cx: 0.35, cy: 0.28, r: 0.75 },
      c: [{ t: "stop", a: { offset: 0, "stop-color": "#ffffff", "stop-opacity": 0.55 } }, { t: "stop", a: { offset: 0.55, "stop-color": "#ffffff", "stop-opacity": 0 } }],
    });
  }
  return { t: "defs", a: {}, c };
}

/** Where a difference is marked: an ellipse round its box, in the look's own pen. */
function markEl(box: [number, number, number, number], look: Look, id: string): El[] {
  const cx = (box[0] + box[2]) / 2;
  const cy = (box[1] + box[3]) / 2;
  const rx = Math.max(10, (box[2] - box[0]) / 2 + 5);
  const ry = Math.max(10, (box[3] - box[1]) / 2 + 5);
  const e = (a: Record<string, string | number>): El => ({ t: "ellipse", a: { cx, cy, rx, ry, fill: "none", ...a } });
  if (look === "ink") return [e({ stroke: "#d23a2a", "stroke-width": 3.4, transform: `rotate(-6 ${cx} ${cy})` })];
  if (look === "wash") return [e({ stroke: "#b4532a", "stroke-width": 4, "stroke-opacity": 0.85, filter: `url(#${id}-wc)` })];
  return [e({ stroke: "#ffffff", "stroke-width": 8, "stroke-opacity": 0.8 }), e({ stroke: "#2bb39a", "stroke-width": 3.5 })];
}

/** The whole picture. `marks`: boxes of differences found so far. */
export function renderPicture(layout: Layout, look: Look, id: string, marks: [number, number, number, number][] = []): El {
  const scene = sceneById(layout.scene);
  const bg: El[] = scene.bg(layout.bg).flatMap((s) => shapeEl(s, look, id));
  const items: El[] = [];
  for (const it of layout.items) {
    if (!it) continue;
    const def = PROPS[it.k];
    const shapes = def.draw(it).flatMap((s) => shapeEl(s, look, id));
    items.push({ t: "g", a: { transform: tf(it), ...(look === "clay" ? { filter: `url(#${id}-sh)` } : {}) }, c: shapes });
  }
  const body: El[] = look === "wash" ? [{ t: "g", a: { filter: `url(#${id}-wc)` }, c: [...bg, ...items] }] : [...bg, ...items];
  if (look === "ink") body.push({ t: "rect", a: { width: W, height: H, fill: `url(#${id}-dots)` } });
  if (look === "wash") body.push({ t: "rect", a: { width: W, height: H, filter: `url(#${id}-paper)` } });
  for (const m of marks) body.push(...markEl(m, look, id));
  return {
    t: "svg",
    a: { viewBox: `0 0 ${W} ${H}`, width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet" },
    c: [defs(look, id), ...body],
  };
}

/** SVG text of an element (tools: covers, previews). */
export function toSvg(el: El): string {
  const attrs = Object.entries(el.a)
    .map(([k, v]) => ` ${k}="${String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`)
    .join("");
  const kids = el.c?.map(toSvg).join("") ?? "";
  return `<${el.t}${el.t === "svg" ? ' xmlns="http://www.w3.org/2000/svg"' : ""}${attrs}>${kids}</${el.t}>`;
}
