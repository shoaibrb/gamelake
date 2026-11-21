/* GameLake covers: one flat scene per game on the shared teal tile with the lime sun.
 * Each scene draws into a 400×400 viewBox. Shared style rules:
 *  - soft two-tone shading (a darker copy offset down), no heavy outlines
 *  - shadows are soft dark ellipses
 *  - cream (#FFF8EA) for cards/tiles, ink (#14303A) for marks
 *  - no text except what's part of the game (ranks, letters, numbers)
 */
"use strict";
const INK = "#14303A", CREAM = "#FFF8EA", CREAM_D = "#D9C9A3", LIME = "#C8F53B";
let uid = 0;
const U = (p) => p + ++uid;
const f = (n) => +n.toFixed(2);

/* ---------- shared helpers ---------- */
const sh = (cx, cy, rx, ry, o = 0.35) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#03161d" opacity="${o}"/>`;
const T = (x, y, s, size, fill, extra = "") =>
  `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" font-family="Bric" font-weight="800" font-size="${size}" fill="${fill}" ${extra}>${s}</text>`;
/** A slab: darker copy offset down for depth, then the face. */
const slab = (x, y, w, h, r, face, side, d = 6) =>
  `<rect x="${f(x)}" y="${f(y + d)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${side}"/>` +
  `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${face}"/>`;
const rng = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};

function tile(inner) {
  const r = U("r"), l = U("l");
  return `<svg class="cv" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs>
<radialGradient id="${r}" cx="45%" cy="38%" r="75%"><stop offset="0" stop-color="#127A8F"/><stop offset="1" stop-color="#0A3442"/></radialGradient>
<radialGradient id="${l}"><stop offset=".7" stop-color="${LIME}"/><stop offset=".71" stop-color="${LIME}" stop-opacity=".22"/><stop offset="1" stop-color="${LIME}" stop-opacity="0"/></radialGradient></defs>
<rect width="400" height="400" fill="url(#${r})"/><circle cx="200" cy="190" r="170" fill="url(#${l})"/>
<path d="M0 360 C70 342 130 374 200 358 S330 340 400 358 V400 H0Z" fill="#0B4656"/>${inner}</svg>`;
}

/* suits drawn as paths in a 20×20 box, so they never depend on a system font */
const SUIT = {
  h: "M10 18.5 C3 13 0 9.5 0 6 A5 5 0 0 1 10 3.6 A5 5 0 0 1 20 6 C20 9.5 17 13 10 18.5Z",
  d: "M10 0 L18 10 L10 20 L2 10Z",
  s: "M10 0.5 C17 7 20 10 20 13 A4.6 4.6 0 0 1 11.6 15.6 L13.2 19.6 H6.8 L8.4 15.6 A4.6 4.6 0 0 1 0 13 C0 10 3 7 10 0.5Z",
  c: "M10 1 A4.7 4.7 0 0 1 13.6 8.8 A4.7 4.7 0 1 1 11.6 15.4 L13.2 19.6 H6.8 L8.4 15.4 A4.7 4.7 0 1 1 6.4 8.8 A4.7 4.7 0 0 1 10 1Z",
};
const RED = "#D7263D";
/* ---------- rich materials (lit felt, wood rims, soft shadows, glow) ---------- */
/** A soft, blurred contact shadow. */
const ssh = (cx, cy, rx, ry, o = 0.45, blur = 6) => {
  const id = U("ss");
  return `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${blur}"/></filter>` +
    `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="#02121a" opacity="${o}" filter="url(#${id})"/>`;
};
/** A blurred glow. */
const glowAt = (cx, cy, r, color, o = 0.6, blur = 14) => {
  const id = U("gw");
  return `<filter id="${id}" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="${blur}"/></filter>` +
    `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${color}" opacity="${o}" filter="url(#${id})"/>`;
};
/** A four-point sparkle. */
const sparkle = (x, y, r, color = "#FFF6C8", o = 1) =>
  `<path d="M${f(x)} ${f(y - r)} Q${f(x + r * 0.16)} ${f(y - r * 0.16)} ${f(x + r)} ${f(y)} Q${f(x + r * 0.16)} ${f(y + r * 0.16)} ${f(x)} ${f(y + r)} Q${f(x - r * 0.16)} ${f(y + r * 0.16)} ${f(x - r)} ${f(y)} Q${f(x - r * 0.16)} ${f(y - r * 0.16)} ${f(x)} ${f(y - r)}Z" fill="${color}" opacity="${o}"/>`;
/** Felt texture + lighting for a shape given as SVG markup (`shape` must be a single element without fill). */
function felt(shape, { light = "#2FA572", mid = "#1B7A54", dark = "#0B4A37", spotX = 50, spotY = 30 } = {}) {
  const g = U("fg"), n = U("fn"), c = U("fc"), v = U("fv");
  return `<defs><radialGradient id="${g}" cx="${spotX}%" cy="${spotY}%" r="80%"><stop offset="0" stop-color="${light}"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></radialGradient>` +
    `<filter id="${n}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .09 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>` +
    `<clipPath id="${c}">${shape}</clipPath>` +
    `<radialGradient id="${v}" cx="50%" cy="45%" r="62%"><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></radialGradient></defs>` +
    shape.replace("/>", ` fill="url(#${g})"/>`) +
    `<g clip-path="url(#${c})"><rect width="400" height="400" fill="#fff" filter="url(#${n})"/>${shape.replace("/>", ` fill="url(#${v})"/>`)}</g>`;
}
/** Polished wood: vertical gradient, grain lines and a top highlight, for a shape given as markup. */
function wood(shape, { top = "#B07A45", bot = "#6B4220", grain = 7 } = {}) {
  const g = U("wg"), c = U("wc");
  let lines = "";
  const r = rng(grain);
  for (let i = 0; i < 26; i++) {
    const y = 20 + i * 15 + r() * 8, a = 3 + r() * 5;
    lines += `<path d="M0 ${f(y)} C100 ${f(y - a)} 200 ${f(y + a)} 400 ${f(y - a * 0.5)}" stroke="#3B220F" stroke-width="${f(0.8 + r() * 1.2)}" opacity="${f(0.12 + r() * 0.12)}" fill="none"/>`;
  }
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient><clipPath id="${c}">${shape}</clipPath></defs>` +
    shape.replace("/>", ` fill="url(#${g})"/>`) + `<g clip-path="url(#${c})">${lines}</g>`;
}
/** An overhead spotlight pool. */
const spot = (cx, cy, rx, ry, o = 0.16) => {
  const id = U("sp");
  return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#FFF6D6" stop-opacity="${o}"/><stop offset="1" stop-color="#FFF6D6" stop-opacity="0"/></radialGradient></defs><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;
};
/** A small heart shape (for little floating hearts). */
const heartAt = (x, y, s, color = RED, o = 1) => `<path d="${SUIT.h}" transform="translate(${f(x - s / 2)} ${f(y - s / 2)}) scale(${f(s / 20)})" fill="${color}" opacity="${o}"/>`;

const suitAt = (s, x, y, size) =>
  `<path d="${SUIT[s]}" transform="translate(${f(x)} ${f(y)}) scale(${f(size / 20)})" fill="${s === "h" || s === "d" ? RED : INK}"/>`;

/* The lake card faces (same design as the games): classic double-ended court portraits and the lotus back. */
const COURT_ART = {"11r": "<defs><clipPath id=\"gljr\"><rect x=\"0\" y=\"0\" width=\"100\" height=\"60\"/></clipPath></defs><rect x=\"23\" width=\"54\" height=\"120\" fill=\"#FBF3E1\"/><g clip-path=\"url(#gljr)\"><path d=\"M8 60 C10 46 22 39 50 39 C78 39 90 46 92 60 Z\" fill=\"#D7263D\"/><path d=\"M30 42 L50 60 L70 42\" fill=\"none\" stroke=\"#F2B705\" stroke-width=\"2.4\"/><circle cx=\"18\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"30\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"70\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"82\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><rect x=\"45\" y=\"30\" width=\"10\" height=\"10\" fill=\"#D9A77E\"/><ellipse cx=\"50\" cy=\"24\" rx=\"11\" ry=\"13\" fill=\"#F3CDA6\"/><path d=\"M38 22 C38 14 44 11 50 11 C56 11 62 14 62 22 C60 18 56 17 50 17 C44 17 40 18 38 22 Z\" fill=\"#B5652E\"/><path d=\"M38 22 C36 26 37 31 39 33 M62 22 C64 26 63 31 61 33\" stroke=\"#B5652E\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"45.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><circle cx=\"54.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><path d=\"M50 24 L49 28 H51\" stroke=\"#D9A77E\" stroke-width=\"1.2\" fill=\"none\" stroke-linejoin=\"round\"/><path d=\"M47 31 Q50 33 53 31\" stroke=\"#C0505F\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"42.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><circle cx=\"57.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><path d=\"M35 18 C35 9 43 5 51 5 C60 5 66 10 66 17 Z\" fill=\"#D7263D\" stroke=\"#0B2A33\" stroke-width=\"1\"/><rect x=\"33\" y=\"15.5\" width=\"35\" height=\"4\" rx=\"2\" fill=\"#F2B705\"/><path d=\"M58 9 C62 4 68 2 74 3 C70 6 66 10 62 14\" fill=\"#C8F53B\" stroke=\"#6F9A10\" stroke-width=\"1\"/><path d=\"M72 60 L72 16\" stroke=\"#8A5A2A\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M72 16 L68 22 H76 Z\" fill=\"#B9C3C8\"/></g><g transform=\"rotate(180 50 60)\"><g clip-path=\"url(#gljr)\"><path d=\"M8 60 C10 46 22 39 50 39 C78 39 90 46 92 60 Z\" fill=\"#D7263D\"/><path d=\"M30 42 L50 60 L70 42\" fill=\"none\" stroke=\"#F2B705\" stroke-width=\"2.4\"/><circle cx=\"18\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"30\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"70\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"82\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><rect x=\"45\" y=\"30\" width=\"10\" height=\"10\" fill=\"#D9A77E\"/><ellipse cx=\"50\" cy=\"24\" rx=\"11\" ry=\"13\" fill=\"#F3CDA6\"/><path d=\"M38 22 C38 14 44 11 50 11 C56 11 62 14 62 22 C60 18 56 17 50 17 C44 17 40 18 38 22 Z\" fill=\"#B5652E\"/><path d=\"M38 22 C36 26 37 31 39 33 M62 22 C64 26 63 31 61 33\" stroke=\"#B5652E\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"45.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><circle cx=\"54.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><path d=\"M50 24 L49 28 H51\" stroke=\"#D9A77E\" stroke-width=\"1.2\" fill=\"none\" stroke-linejoin=\"round\"/><path d=\"M47 31 Q50 33 53 31\" stroke=\"#C0505F\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"42.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><circle cx=\"57.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><path d=\"M35 18 C35 9 43 5 51 5 C60 5 66 10 66 17 Z\" fill=\"#D7263D\" stroke=\"#0B2A33\" stroke-width=\"1\"/><rect x=\"33\" y=\"15.5\" width=\"35\" height=\"4\" rx=\"2\" fill=\"#F2B705\"/><path d=\"M58 9 C62 4 68 2 74 3 C70 6 66 10 62 14\" fill=\"#C8F53B\" stroke=\"#6F9A10\" stroke-width=\"1\"/><path d=\"M72 60 L72 16\" stroke=\"#8A5A2A\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M72 16 L68 22 H76 Z\" fill=\"#B9C3C8\"/></g></g><path d=\"M25 60 H75\" stroke=\"#B8860B\" stroke-width=\"1.2\"/>", "11b": "<defs><clipPath id=\"gljb\"><rect x=\"0\" y=\"0\" width=\"100\" height=\"60\"/></clipPath></defs><rect x=\"23\" width=\"54\" height=\"120\" fill=\"#FBF3E1\"/><g clip-path=\"url(#gljb)\"><path d=\"M8 60 C10 46 22 39 50 39 C78 39 90 46 92 60 Z\" fill=\"#1D3557\"/><path d=\"M30 42 L50 60 L70 42\" fill=\"none\" stroke=\"#F2B705\" stroke-width=\"2.4\"/><circle cx=\"18\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"30\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"70\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"82\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><rect x=\"45\" y=\"30\" width=\"10\" height=\"10\" fill=\"#D9A77E\"/><ellipse cx=\"50\" cy=\"24\" rx=\"11\" ry=\"13\" fill=\"#F3CDA6\"/><path d=\"M38 22 C38 14 44 11 50 11 C56 11 62 14 62 22 C60 18 56 17 50 17 C44 17 40 18 38 22 Z\" fill=\"#B5652E\"/><path d=\"M38 22 C36 26 37 31 39 33 M62 22 C64 26 63 31 61 33\" stroke=\"#B5652E\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"45.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><circle cx=\"54.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><path d=\"M50 24 L49 28 H51\" stroke=\"#D9A77E\" stroke-width=\"1.2\" fill=\"none\" stroke-linejoin=\"round\"/><path d=\"M47 31 Q50 33 53 31\" stroke=\"#C0505F\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"42.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><circle cx=\"57.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><path d=\"M35 18 C35 9 43 5 51 5 C60 5 66 10 66 17 Z\" fill=\"#1D3557\" stroke=\"#0B2A33\" stroke-width=\"1\"/><rect x=\"33\" y=\"15.5\" width=\"35\" height=\"4\" rx=\"2\" fill=\"#F2B705\"/><path d=\"M58 9 C62 4 68 2 74 3 C70 6 66 10 62 14\" fill=\"#C8F53B\" stroke=\"#6F9A10\" stroke-width=\"1\"/><path d=\"M72 60 L72 16\" stroke=\"#8A5A2A\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M72 16 L68 22 H76 Z\" fill=\"#B9C3C8\"/></g><g transform=\"rotate(180 50 60)\"><g clip-path=\"url(#gljb)\"><path d=\"M8 60 C10 46 22 39 50 39 C78 39 90 46 92 60 Z\" fill=\"#1D3557\"/><path d=\"M30 42 L50 60 L70 42\" fill=\"none\" stroke=\"#F2B705\" stroke-width=\"2.4\"/><circle cx=\"18\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"30\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"70\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"82\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><rect x=\"45\" y=\"30\" width=\"10\" height=\"10\" fill=\"#D9A77E\"/><ellipse cx=\"50\" cy=\"24\" rx=\"11\" ry=\"13\" fill=\"#F3CDA6\"/><path d=\"M38 22 C38 14 44 11 50 11 C56 11 62 14 62 22 C60 18 56 17 50 17 C44 17 40 18 38 22 Z\" fill=\"#B5652E\"/><path d=\"M38 22 C36 26 37 31 39 33 M62 22 C64 26 63 31 61 33\" stroke=\"#B5652E\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"45.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><circle cx=\"54.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><path d=\"M50 24 L49 28 H51\" stroke=\"#D9A77E\" stroke-width=\"1.2\" fill=\"none\" stroke-linejoin=\"round\"/><path d=\"M47 31 Q50 33 53 31\" stroke=\"#C0505F\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"42.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><circle cx=\"57.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><path d=\"M35 18 C35 9 43 5 51 5 C60 5 66 10 66 17 Z\" fill=\"#1D3557\" stroke=\"#0B2A33\" stroke-width=\"1\"/><rect x=\"33\" y=\"15.5\" width=\"35\" height=\"4\" rx=\"2\" fill=\"#F2B705\"/><path d=\"M58 9 C62 4 68 2 74 3 C70 6 66 10 62 14\" fill=\"#C8F53B\" stroke=\"#6F9A10\" stroke-width=\"1\"/><path d=\"M72 60 L72 16\" stroke=\"#8A5A2A\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M72 16 L68 22 H76 Z\" fill=\"#B9C3C8\"/></g></g><path d=\"M25 60 H75\" stroke=\"#B8860B\" stroke-width=\"1.2\"/>", "12r": "<defs><clipPath id=\"glqr\"><rect x=\"0\" y=\"0\" width=\"100\" height=\"60\"/></clipPath></defs><rect x=\"23\" width=\"54\" height=\"120\" fill=\"#FBF3E1\"/><g clip-path=\"url(#glqr)\"><path d=\"M8 60 C10 46 22 39 50 39 C78 39 90 46 92 60 Z\" fill=\"#D7263D\"/><path d=\"M30 42 L50 60 L70 42\" fill=\"none\" stroke=\"#F2B705\" stroke-width=\"2.4\"/><circle cx=\"18\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"30\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"70\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"82\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><rect x=\"45\" y=\"30\" width=\"10\" height=\"10\" fill=\"#D9A77E\"/><ellipse cx=\"50\" cy=\"24\" rx=\"11\" ry=\"13\" fill=\"#F3CDA6\"/><path d=\"M37 26 C35 12 44 7 50 7 C56 7 65 12 63 26 C64 34 66 40 70 44 C60 44 58 36 59 28 C56 18 44 18 41 28 C42 36 40 44 30 44 C34 40 36 34 37 26 Z\" fill=\"#4E3221\"/><circle cx=\"45.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><circle cx=\"54.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><path d=\"M50 24 L49 28 H51\" stroke=\"#D9A77E\" stroke-width=\"1.2\" fill=\"none\" stroke-linejoin=\"round\"/><path d=\"M47 31 Q50 33 53 31\" stroke=\"#C0505F\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"42.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><circle cx=\"57.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><path d=\"M41 12 L43 5 L47 9 L50 4 L53 9 L57 5 L59 12 Z\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"7.5\" r=\"1.5\" fill=\"#D7263D\"/><path d=\"M26 42 C26 34 30 30 33 28 C36 30 40 34 40 42 Z\" fill=\"#FF8FB5\"/><path d=\"M33 28 C31 33 31 38 33 42 C35 38 35 33 33 28 Z\" fill=\"#FFC4D9\"/><path d=\"M33 42 V58\" stroke=\"#3E8E2E\" stroke-width=\"2\"/></g><g transform=\"rotate(180 50 60)\"><g clip-path=\"url(#glqr)\"><path d=\"M8 60 C10 46 22 39 50 39 C78 39 90 46 92 60 Z\" fill=\"#D7263D\"/><path d=\"M30 42 L50 60 L70 42\" fill=\"none\" stroke=\"#F2B705\" stroke-width=\"2.4\"/><circle cx=\"18\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"30\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"70\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"82\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><rect x=\"45\" y=\"30\" width=\"10\" height=\"10\" fill=\"#D9A77E\"/><ellipse cx=\"50\" cy=\"24\" rx=\"11\" ry=\"13\" fill=\"#F3CDA6\"/><path d=\"M37 26 C35 12 44 7 50 7 C56 7 65 12 63 26 C64 34 66 40 70 44 C60 44 58 36 59 28 C56 18 44 18 41 28 C42 36 40 44 30 44 C34 40 36 34 37 26 Z\" fill=\"#4E3221\"/><circle cx=\"45.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><circle cx=\"54.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><path d=\"M50 24 L49 28 H51\" stroke=\"#D9A77E\" stroke-width=\"1.2\" fill=\"none\" stroke-linejoin=\"round\"/><path d=\"M47 31 Q50 33 53 31\" stroke=\"#C0505F\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"42.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><circle cx=\"57.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><path d=\"M41 12 L43 5 L47 9 L50 4 L53 9 L57 5 L59 12 Z\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"7.5\" r=\"1.5\" fill=\"#D7263D\"/><path d=\"M26 42 C26 34 30 30 33 28 C36 30 40 34 40 42 Z\" fill=\"#FF8FB5\"/><path d=\"M33 28 C31 33 31 38 33 42 C35 38 35 33 33 28 Z\" fill=\"#FFC4D9\"/><path d=\"M33 42 V58\" stroke=\"#3E8E2E\" stroke-width=\"2\"/></g></g><path d=\"M25 60 H75\" stroke=\"#B8860B\" stroke-width=\"1.2\"/>", "12b": "<defs><clipPath id=\"glqb\"><rect x=\"0\" y=\"0\" width=\"100\" height=\"60\"/></clipPath></defs><rect x=\"23\" width=\"54\" height=\"120\" fill=\"#FBF3E1\"/><g clip-path=\"url(#glqb)\"><path d=\"M8 60 C10 46 22 39 50 39 C78 39 90 46 92 60 Z\" fill=\"#1D3557\"/><path d=\"M30 42 L50 60 L70 42\" fill=\"none\" stroke=\"#F2B705\" stroke-width=\"2.4\"/><circle cx=\"18\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"30\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"70\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"82\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><rect x=\"45\" y=\"30\" width=\"10\" height=\"10\" fill=\"#D9A77E\"/><ellipse cx=\"50\" cy=\"24\" rx=\"11\" ry=\"13\" fill=\"#F3CDA6\"/><path d=\"M37 26 C35 12 44 7 50 7 C56 7 65 12 63 26 C64 34 66 40 70 44 C60 44 58 36 59 28 C56 18 44 18 41 28 C42 36 40 44 30 44 C34 40 36 34 37 26 Z\" fill=\"#4E3221\"/><circle cx=\"45.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><circle cx=\"54.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><path d=\"M50 24 L49 28 H51\" stroke=\"#D9A77E\" stroke-width=\"1.2\" fill=\"none\" stroke-linejoin=\"round\"/><path d=\"M47 31 Q50 33 53 31\" stroke=\"#C0505F\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"42.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><circle cx=\"57.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><path d=\"M41 12 L43 5 L47 9 L50 4 L53 9 L57 5 L59 12 Z\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"7.5\" r=\"1.5\" fill=\"#1D3557\"/><path d=\"M26 42 C26 34 30 30 33 28 C36 30 40 34 40 42 Z\" fill=\"#FF8FB5\"/><path d=\"M33 28 C31 33 31 38 33 42 C35 38 35 33 33 28 Z\" fill=\"#FFC4D9\"/><path d=\"M33 42 V58\" stroke=\"#3E8E2E\" stroke-width=\"2\"/></g><g transform=\"rotate(180 50 60)\"><g clip-path=\"url(#glqb)\"><path d=\"M8 60 C10 46 22 39 50 39 C78 39 90 46 92 60 Z\" fill=\"#1D3557\"/><path d=\"M30 42 L50 60 L70 42\" fill=\"none\" stroke=\"#F2B705\" stroke-width=\"2.4\"/><circle cx=\"18\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"30\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"70\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"82\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><rect x=\"45\" y=\"30\" width=\"10\" height=\"10\" fill=\"#D9A77E\"/><ellipse cx=\"50\" cy=\"24\" rx=\"11\" ry=\"13\" fill=\"#F3CDA6\"/><path d=\"M37 26 C35 12 44 7 50 7 C56 7 65 12 63 26 C64 34 66 40 70 44 C60 44 58 36 59 28 C56 18 44 18 41 28 C42 36 40 44 30 44 C34 40 36 34 37 26 Z\" fill=\"#4E3221\"/><circle cx=\"45.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><circle cx=\"54.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><path d=\"M50 24 L49 28 H51\" stroke=\"#D9A77E\" stroke-width=\"1.2\" fill=\"none\" stroke-linejoin=\"round\"/><path d=\"M47 31 Q50 33 53 31\" stroke=\"#C0505F\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"42.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><circle cx=\"57.5\" cy=\"28\" r=\"2\" fill=\"#F29BA6\" opacity=\".6\"/><path d=\"M41 12 L43 5 L47 9 L50 4 L53 9 L57 5 L59 12 Z\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"7.5\" r=\"1.5\" fill=\"#1D3557\"/><path d=\"M26 42 C26 34 30 30 33 28 C36 30 40 34 40 42 Z\" fill=\"#FF8FB5\"/><path d=\"M33 28 C31 33 31 38 33 42 C35 38 35 33 33 28 Z\" fill=\"#FFC4D9\"/><path d=\"M33 42 V58\" stroke=\"#3E8E2E\" stroke-width=\"2\"/></g></g><path d=\"M25 60 H75\" stroke=\"#B8860B\" stroke-width=\"1.2\"/>", "13r": "<defs><clipPath id=\"glkr\"><rect x=\"0\" y=\"0\" width=\"100\" height=\"60\"/></clipPath></defs><rect x=\"23\" width=\"54\" height=\"120\" fill=\"#FBF3E1\"/><g clip-path=\"url(#glkr)\"><path d=\"M8 60 C10 46 22 39 50 39 C78 39 90 46 92 60 Z\" fill=\"#D7263D\"/><path d=\"M30 42 L50 60 L70 42\" fill=\"none\" stroke=\"#F2B705\" stroke-width=\"2.4\"/><circle cx=\"18\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"30\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"70\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"82\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><path d=\"M24 41 C34 37 66 37 76 41 L72 47 C62 44 38 44 28 47 Z\" fill=\"#FFFDF6\" stroke=\"#C9B88F\" stroke-width=\"1\"/><path d=\"M32 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M41 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M50 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M59 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M68 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><rect x=\"45\" y=\"30\" width=\"10\" height=\"10\" fill=\"#D9A77E\"/><ellipse cx=\"50\" cy=\"24\" rx=\"11\" ry=\"13\" fill=\"#F3CDA6\"/><path d=\"M39 20 C39 14 44 12 50 12 C56 12 61 14 61 20 Z\" fill=\"#7A4E2D\"/><circle cx=\"45.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><circle cx=\"54.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><path d=\"M50 24 L49 28 H51\" stroke=\"#D9A77E\" stroke-width=\"1.2\" fill=\"none\" stroke-linejoin=\"round\"/><path d=\"M39 25 C39 38 44 42 50 42 C56 42 61 38 61 25 C58 30 54 31 50 31 C46 31 42 30 39 25 Z\" fill=\"#7A4E2D\"/><path d=\"M44 29.5 C47 28 53 28 56 29.5\" stroke=\"#7A4E2D\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M37 15 L39 4 L44 10 L50 2 L56 10 L61 4 L63 15 Z\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><rect x=\"36.5\" y=\"13.5\" width=\"27\" height=\"4\" rx=\"1.5\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1\"/><circle cx=\"50\" cy=\"8.5\" r=\"1.8\" fill=\"#D7263D\"/><circle cx=\"43\" cy=\"15.5\" r=\"1.2\" fill=\"#1FD1C1\"/><circle cx=\"57\" cy=\"15.5\" r=\"1.2\" fill=\"#1FD1C1\"/><path d=\"M70 60 L73 22\" stroke=\"#B8860B\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"73.3\" cy=\"20\" r=\"3.4\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1\"/></g><g transform=\"rotate(180 50 60)\"><g clip-path=\"url(#glkr)\"><path d=\"M8 60 C10 46 22 39 50 39 C78 39 90 46 92 60 Z\" fill=\"#D7263D\"/><path d=\"M30 42 L50 60 L70 42\" fill=\"none\" stroke=\"#F2B705\" stroke-width=\"2.4\"/><circle cx=\"18\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"30\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"70\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><circle cx=\"82\" cy=\"53\" r=\"2\" fill=\"#FFD6DC\"/><path d=\"M24 41 C34 37 66 37 76 41 L72 47 C62 44 38 44 28 47 Z\" fill=\"#FFFDF6\" stroke=\"#C9B88F\" stroke-width=\"1\"/><path d=\"M32 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M41 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M50 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M59 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M68 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><rect x=\"45\" y=\"30\" width=\"10\" height=\"10\" fill=\"#D9A77E\"/><ellipse cx=\"50\" cy=\"24\" rx=\"11\" ry=\"13\" fill=\"#F3CDA6\"/><path d=\"M39 20 C39 14 44 12 50 12 C56 12 61 14 61 20 Z\" fill=\"#7A4E2D\"/><circle cx=\"45.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><circle cx=\"54.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><path d=\"M50 24 L49 28 H51\" stroke=\"#D9A77E\" stroke-width=\"1.2\" fill=\"none\" stroke-linejoin=\"round\"/><path d=\"M39 25 C39 38 44 42 50 42 C56 42 61 38 61 25 C58 30 54 31 50 31 C46 31 42 30 39 25 Z\" fill=\"#7A4E2D\"/><path d=\"M44 29.5 C47 28 53 28 56 29.5\" stroke=\"#7A4E2D\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M37 15 L39 4 L44 10 L50 2 L56 10 L61 4 L63 15 Z\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><rect x=\"36.5\" y=\"13.5\" width=\"27\" height=\"4\" rx=\"1.5\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1\"/><circle cx=\"50\" cy=\"8.5\" r=\"1.8\" fill=\"#D7263D\"/><circle cx=\"43\" cy=\"15.5\" r=\"1.2\" fill=\"#1FD1C1\"/><circle cx=\"57\" cy=\"15.5\" r=\"1.2\" fill=\"#1FD1C1\"/><path d=\"M70 60 L73 22\" stroke=\"#B8860B\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"73.3\" cy=\"20\" r=\"3.4\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1\"/></g></g><path d=\"M25 60 H75\" stroke=\"#B8860B\" stroke-width=\"1.2\"/>", "13b": "<defs><clipPath id=\"glkb\"><rect x=\"0\" y=\"0\" width=\"100\" height=\"60\"/></clipPath></defs><rect x=\"23\" width=\"54\" height=\"120\" fill=\"#FBF3E1\"/><g clip-path=\"url(#glkb)\"><path d=\"M8 60 C10 46 22 39 50 39 C78 39 90 46 92 60 Z\" fill=\"#1D3557\"/><path d=\"M30 42 L50 60 L70 42\" fill=\"none\" stroke=\"#F2B705\" stroke-width=\"2.4\"/><circle cx=\"18\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"30\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"70\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"82\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><path d=\"M24 41 C34 37 66 37 76 41 L72 47 C62 44 38 44 28 47 Z\" fill=\"#FFFDF6\" stroke=\"#C9B88F\" stroke-width=\"1\"/><path d=\"M32 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M41 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M50 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M59 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M68 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><rect x=\"45\" y=\"30\" width=\"10\" height=\"10\" fill=\"#D9A77E\"/><ellipse cx=\"50\" cy=\"24\" rx=\"11\" ry=\"13\" fill=\"#F3CDA6\"/><path d=\"M39 20 C39 14 44 12 50 12 C56 12 61 14 61 20 Z\" fill=\"#7A4E2D\"/><circle cx=\"45.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><circle cx=\"54.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><path d=\"M50 24 L49 28 H51\" stroke=\"#D9A77E\" stroke-width=\"1.2\" fill=\"none\" stroke-linejoin=\"round\"/><path d=\"M39 25 C39 38 44 42 50 42 C56 42 61 38 61 25 C58 30 54 31 50 31 C46 31 42 30 39 25 Z\" fill=\"#7A4E2D\"/><path d=\"M44 29.5 C47 28 53 28 56 29.5\" stroke=\"#7A4E2D\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M37 15 L39 4 L44 10 L50 2 L56 10 L61 4 L63 15 Z\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><rect x=\"36.5\" y=\"13.5\" width=\"27\" height=\"4\" rx=\"1.5\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1\"/><circle cx=\"50\" cy=\"8.5\" r=\"1.8\" fill=\"#1D3557\"/><circle cx=\"43\" cy=\"15.5\" r=\"1.2\" fill=\"#1FD1C1\"/><circle cx=\"57\" cy=\"15.5\" r=\"1.2\" fill=\"#1FD1C1\"/><path d=\"M70 60 L73 22\" stroke=\"#B8860B\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"73.3\" cy=\"20\" r=\"3.4\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1\"/></g><g transform=\"rotate(180 50 60)\"><g clip-path=\"url(#glkb)\"><path d=\"M8 60 C10 46 22 39 50 39 C78 39 90 46 92 60 Z\" fill=\"#1D3557\"/><path d=\"M30 42 L50 60 L70 42\" fill=\"none\" stroke=\"#F2B705\" stroke-width=\"2.4\"/><circle cx=\"18\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"30\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"70\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><circle cx=\"82\" cy=\"53\" r=\"2\" fill=\"#9FC2E6\"/><path d=\"M24 41 C34 37 66 37 76 41 L72 47 C62 44 38 44 28 47 Z\" fill=\"#FFFDF6\" stroke=\"#C9B88F\" stroke-width=\"1\"/><path d=\"M32 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M41 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M50 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M59 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M68 41.5 v2.6\" stroke=\"#14303A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><rect x=\"45\" y=\"30\" width=\"10\" height=\"10\" fill=\"#D9A77E\"/><ellipse cx=\"50\" cy=\"24\" rx=\"11\" ry=\"13\" fill=\"#F3CDA6\"/><path d=\"M39 20 C39 14 44 12 50 12 C56 12 61 14 61 20 Z\" fill=\"#7A4E2D\"/><circle cx=\"45.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><circle cx=\"54.5\" cy=\"23\" r=\"1.4\" fill=\"#14303A\"/><path d=\"M50 24 L49 28 H51\" stroke=\"#D9A77E\" stroke-width=\"1.2\" fill=\"none\" stroke-linejoin=\"round\"/><path d=\"M39 25 C39 38 44 42 50 42 C56 42 61 38 61 25 C58 30 54 31 50 31 C46 31 42 30 39 25 Z\" fill=\"#7A4E2D\"/><path d=\"M44 29.5 C47 28 53 28 56 29.5\" stroke=\"#7A4E2D\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M37 15 L39 4 L44 10 L50 2 L56 10 L61 4 L63 15 Z\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><rect x=\"36.5\" y=\"13.5\" width=\"27\" height=\"4\" rx=\"1.5\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1\"/><circle cx=\"50\" cy=\"8.5\" r=\"1.8\" fill=\"#1D3557\"/><circle cx=\"43\" cy=\"15.5\" r=\"1.2\" fill=\"#1FD1C1\"/><circle cx=\"57\" cy=\"15.5\" r=\"1.2\" fill=\"#1FD1C1\"/><path d=\"M70 60 L73 22\" stroke=\"#B8860B\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"73.3\" cy=\"20\" r=\"3.4\" fill=\"#F2B705\" stroke=\"#B8860B\" stroke-width=\"1\"/></g></g><path d=\"M25 60 H75\" stroke=\"#B8860B\" stroke-width=\"1.2\"/>"};
const BACK_ART = "<defs><linearGradient id=\"w\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1FA59A\"/><stop offset=\"1\" stop-color=\"#0B4E57\"/></linearGradient><radialGradient id=\"glow\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#C8F53B\" stop-opacity=\".35\"/><stop offset=\"1\" stop-color=\"#C8F53B\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"c\"><rect x=\"7\" y=\"7\" width=\"86\" height=\"126\" rx=\"6\"/></clipPath></defs><rect width=\"100\" height=\"140\" rx=\"9\" fill=\"#FFF8EA\"/><rect x=\"7\" y=\"7\" width=\"86\" height=\"126\" rx=\"6\" fill=\"url(#w)\"/><g clip-path=\"url(#c)\"><path d=\"M-120 7 L6 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M6 7 L-120 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M-110 7 L16 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M16 7 L-110 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M-100 7 L26 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M26 7 L-100 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M-90 7 L36 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M36 7 L-90 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M-80 7 L46 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M46 7 L-80 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M-70 7 L56 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M56 7 L-70 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M-60 7 L66 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M66 7 L-60 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M-50 7 L76 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M76 7 L-50 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M-40 7 L86 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M86 7 L-40 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M-30 7 L96 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M96 7 L-30 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M-20 7 L106 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M106 7 L-20 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M-10 7 L116 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M116 7 L-10 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M0 7 L126 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M126 7 L0 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M10 7 L136 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M136 7 L10 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M20 7 L146 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M146 7 L20 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M30 7 L156 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M156 7 L30 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M40 7 L166 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M166 7 L40 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M50 7 L176 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M176 7 L50 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M60 7 L186 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M186 7 L60 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M70 7 L196 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M196 7 L70 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M80 7 L206 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M206 7 L80 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M90 7 L216 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><path d=\"M216 7 L90 133\" stroke=\"#fff\" stroke-opacity=\".07\" stroke-width=\"1\"/><g transform=\"translate(22 26) rotate(20)\"><path d=\"M0 0 L9 0 A9 9 0 1 0 7.37 5.16 Z\" fill=\"#6CC24A\" opacity=\"0.6\"/><path d=\"M0 0 L-6.3 -2.7\" stroke=\"#ffffff\" stroke-opacity=\".18\" stroke-width=\"0.8\"/></g><g transform=\"translate(76 30) rotate(140)\"><path d=\"M0 0 L7 0 A7 7 0 1 0 5.73 4.02 Z\" fill=\"#6CC24A\" opacity=\"0.6\"/><path d=\"M0 0 L-4.9 -2.1\" stroke=\"#ffffff\" stroke-opacity=\".18\" stroke-width=\"0.8\"/></g><g transform=\"translate(30 110) rotate(250)\"><path d=\"M0 0 L8 0 A8 8 0 1 0 6.55 4.59 Z\" fill=\"#6CC24A\" opacity=\"0.6\"/><path d=\"M0 0 L-5.6 -2.4\" stroke=\"#ffffff\" stroke-opacity=\".18\" stroke-width=\"0.8\"/></g><g transform=\"translate(78 112) rotate(320)\"><path d=\"M0 0 L10 0 A10 10 0 1 0 8.19 5.74 Z\" fill=\"#6CC24A\" opacity=\"0.6\"/><path d=\"M0 0 L-7.0 -3.0\" stroke=\"#ffffff\" stroke-opacity=\".18\" stroke-width=\"0.8\"/></g><g transform=\"translate(18 72) rotate(90)\"><path d=\"M0 0 L6 0 A6 6 0 1 0 4.91 3.44 Z\" fill=\"#6CC24A\" opacity=\"0.6\"/><path d=\"M0 0 L-4.2 -1.8\" stroke=\"#ffffff\" stroke-opacity=\".18\" stroke-width=\"0.8\"/></g><g transform=\"translate(84 72) rotate(200)\"><path d=\"M0 0 L6 0 A6 6 0 1 0 4.91 3.44 Z\" fill=\"#6CC24A\" opacity=\"0.6\"/><path d=\"M0 0 L-4.2 -1.8\" stroke=\"#ffffff\" stroke-opacity=\".18\" stroke-width=\"0.8\"/></g><circle cx=\"50\" cy=\"70\" r=\"30\" fill=\"url(#glow)\"/></g><rect x=\"11\" y=\"11\" width=\"78\" height=\"118\" rx=\"4\" fill=\"none\" stroke=\"#FFC93C\" stroke-opacity=\".8\" stroke-width=\"1.2\"/><g transform=\"translate(50 70)\"><circle r=\"17\" fill=\"#0B2A33\" opacity=\".35\"/><path d=\"M0 -13 C-5 -6 -5 2 0 8 C5 2 5 -6 0 -13 Z\" fill=\"#FFB3CF\"/><path d=\"M0 8 C-8 6 -13 0 -13 -7 C-6 -6 -2 -1 0 8 Z\" fill=\"#FF8FB5\"/><path d=\"M0 8 C8 6 13 0 13 -7 C6 -6 2 -1 0 8 Z\" fill=\"#FF8FB5\"/><path d=\"M-15 9 C-8 13 8 13 15 9\" stroke=\"#C8F53B\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><circle cy=\"2\" r=\"2.2\" fill=\"#FFD84A\"/></g>";
const CARD_PIPS = {
  2: [[50, 0], [50, 100]], 3: [[50, 0], [50, 50], [50, 100]], 4: [[0, 0], [100, 0], [0, 100], [100, 100]],
  5: [[0, 0], [100, 0], [50, 50], [0, 100], [100, 100]], 6: [[0, 0], [100, 0], [0, 50], [100, 50], [0, 100], [100, 100]],
  7: [[0, 0], [100, 0], [50, 25], [0, 50], [100, 50], [0, 100], [100, 100]],
  8: [[0, 0], [100, 0], [50, 25], [0, 50], [100, 50], [50, 75], [0, 100], [100, 100]],
  9: [[0, 0], [100, 0], [0, 33.3], [100, 33.3], [50, 50], [0, 66.7], [100, 66.7], [0, 100], [100, 100]],
  10: [[0, 0], [100, 0], [50, 16.7], [0, 33.3], [100, 33.3], [0, 66.7], [100, 66.7], [50, 83.3], [0, 100], [100, 100]],
};
/** Rank over suit, in the top-left corner of a card at (x, y) of width w. */
function cardIndex(x, y, w, rank, s, col) {
  const rs = w * (rank === "10" ? 0.23 : 0.3);
  return `<text x="${f(x + w * 0.155)}" y="${f(y + w * 0.05 + rs * 0.78)}" text-anchor="middle" font-family="Bric" font-weight="800" font-size="${f(rs)}" fill="${col}" letter-spacing="${rank === "10" ? -1.2 : -0.4}">${rank}</text>` +
    suitAt(s, x + w * 0.075, y + w * 0.37, w * 0.16);
}
/**
 * A playing card in the games' lake look: ivory with a gold hairline, rank over suit in the corners, a suit in
 * the top-right corner, and (`big`) the middle drawn: pips, a big Ace or a court portrait. No `c`: the lotus back.
 */
function card(x, y, w, h, c, big = false) {
  if (!c) return `<svg x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" viewBox="0 0 100 140" preserveAspectRatio="none">${BACK_ART}</svg>`;
  const rank = c.slice(0, -1), s = c.slice(-1);
  const red = s === "h" || s === "d";
  const col = red ? RED : INK;
  let o = `<rect x="${f(x)}" y="${f(y)}" width="${w}" height="${h}" rx="${f(w * 0.11)}" fill="#FFFAF0" stroke="#DCCCA4" stroke-width="1.2"/>`;
  o += `<rect x="${f(x + w * 0.035)}" y="${f(y + w * 0.035)}" width="${f(w * 0.93)}" height="${f(h - w * 0.07)}" rx="${f(w * 0.075)}" fill="none" stroke="#E2C56D" stroke-opacity=".6" stroke-width="1"/>`;
  o += cardIndex(x, y, w, rank, s, col);
  o += suitAt(s, x + w - w * 0.245, y + w * 0.065, w * 0.18);
  o += `<g transform="rotate(180 ${f(x + w / 2)} ${f(y + h / 2)})">${cardIndex(x, y, w, rank, s, col)}</g>`;
  if (!big) return o;
  const n = { A: 1, J: 11, Q: 12, K: 13 }[rank] ?? Number(rank);
  if (n === 1) {
    o += `<circle cx="${f(x + w / 2)}" cy="${f(y + h / 2)}" r="${f(w * 0.3)}" fill="#1FD1C1" opacity=".14"/>`;
    o += suitAt(s, x + w * 0.27, y + h / 2 - w * 0.23, w * 0.46);
  } else if (n > 10) {
    const px = x + w * 0.275, py = y + h * 0.07, pw = w * 0.45, ph = h * 0.86;
    o += `<svg x="${f(px)}" y="${f(py)}" width="${f(pw)}" height="${f(ph)}" viewBox="23 0 54 120" preserveAspectRatio="none">${COURT_ART[`${n}${red ? "r" : "b"}`]}</svg>`;
    o += `<rect x="${f(px)}" y="${f(py)}" width="${f(pw)}" height="${f(ph)}" rx="${f(w * 0.05)}" fill="none" stroke="#E2C56D" stroke-width="${f(Math.max(1, w * 0.014))}"/>`;
  } else if (w >= 46) {
    const ax = x + w * 0.36, aw = w * 0.28, ay = y + h * 0.21, ah = h * 0.58, ps = w * 0.19;
    for (const [px, py] of CARD_PIPS[n]) {
      const cx = ax + (aw * px) / 100, cy = ay + (ah * py) / 100;
      const pip = suitAt(s, cx - ps / 2, cy - ps / 2, ps);
      o += py > 55 ? `<g transform="rotate(180 ${f(cx)} ${f(cy)})">${pip}</g>` : pip;
    }
  } else {
    o += suitAt(s, x + w - w * 0.62, y + h - w * 0.6, w * 0.5);
  }
  return o;
}

/** A lily pad with its notch, used by several lake games. */
function pad(cx, cy, r, fill = "#6FC653", dark = "#3E9A3A", notch = -0.8) {
  const a1 = notch - 0.35, a2 = notch + 0.35;
  const d = (ox, oy) =>
    `M${f(cx + ox)} ${f(cy + oy)} L${f(cx + ox + Math.cos(a2) * r)} ${f(cy + oy + Math.sin(a2) * r)} A${r} ${r} 0 1 1 ${f(cx + ox + Math.cos(a1) * r)} ${f(cy + oy + Math.sin(a1) * r)}Z`;
  return `<path d="${d(0, r * 0.12)}" fill="${dark}"/><path d="${d(0, 0)}" fill="${fill}"/>` +
    `<path d="M${f(cx)} ${f(cy)} L${f(cx - Math.cos(notch) * r * 0.7)} ${f(cy - Math.sin(notch) * r * 0.7)}" stroke="${dark}" stroke-width="${f(r * 0.1)}" stroke-linecap="round" opacity=".55"/>`;
}

/* Minesweeper pieces, drawn like the game's Still water squares */
const MS_NUM = { 1: "#5FE3D6", 2: "#C8F53B", 3: "#FFB35C", 4: "#FF8FB4" };
function msStone(x, y, s, r = 9) {
  const g = U("st");
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#36B9AF"/><stop offset="1" stop-color="#1D8A84"/></linearGradient></defs>` +
    `<rect x="${f(x)}" y="${f(y + s * 0.08)}" width="${f(s)}" height="${f(s)}" rx="${r}" fill="#0F5F5B"/>` +
    `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" rx="${r}" fill="url(#${g})"/>` +
    `<rect x="${f(x + s * 0.14)}" y="${f(y + s * 0.12)}" width="${f(s * 0.34)}" height="${f(s * 0.15)}" rx="${f(s * 0.075)}" fill="#fff" opacity=".34"/>`;
}
function msOpen(x, y, s, n, r = 8, glow = false) {
  let o = `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" rx="${r}" fill="#103845" stroke="#1A4E5F" stroke-width="1.5"/>`;
  if (n) {
    if (glow) o += glowAt(x + s / 2, y + s / 2, s * 0.32, MS_NUM[n], 0.55, 7);
    o += T(x + s / 2, y + s / 2 + 1, n, s * 0.62, MS_NUM[n]);
  }
  return o;
}
function msBuoy(cx, cy, s) {
  const k = s / 24;
  return `<g transform="translate(${f(cx - 12 * k)} ${f(cy - 12 * k)}) scale(${f(k)})">` +
    `<ellipse cx="12" cy="19.4" rx="7.6" ry="2.4" fill="#06151e" opacity=".35"/><path d="M7 18.6 Q12 3.6 17 18.6 Z" fill="#FF6B2C"/>` +
    `<path d="M12 4.5 Q14.6 11 17 18.6 L14.6 18.6 Q13.4 11 12 4.5Z" fill="#C4481A" opacity=".55"/>` +
    `<path d="M8.7 13.2 H15.3" stroke="#FFFDF2" stroke-width="2.2"/><circle cx="12" cy="5.4" r="1.8" fill="#FFFDF2"/></g>`;
}
function msPuffer(cx, cy, s) {
  const k = s / 64, id = U("pf");
  let sp = "";
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; sp += `<path d="M${f(32 + Math.cos(a) * 18)} ${f(33 + Math.sin(a) * 18)} L${f(32 + Math.cos(a) * 28)} ${f(33 + Math.sin(a) * 28)}" stroke="#8A4B0E" stroke-width="3" stroke-linecap="round"/>`; }
  return `<g transform="translate(${f(cx - 32 * k)} ${f(cy - 33 * k)}) scale(${f(k)})"><defs><radialGradient id="${id}" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#FFF1C4"/><stop offset=".6" stop-color="#FFC93C"/><stop offset="1" stop-color="#C9861A"/></radialGradient></defs>${sp}` +
    `<path d="M52 33 l9 -7 v14 z" fill="#E08A1F"/><circle cx="32" cy="33" r="20" fill="url(#${id})" stroke="#8A4B0E" stroke-width="1.5"/><ellipse cx="30" cy="42" rx="11" ry="6" fill="#FFF6DA" opacity=".8"/>` +
    `<circle cx="24" cy="27" r="6" fill="#fff" stroke="#8A4B0E" stroke-width="1.2"/><circle cx="38" cy="27" r="6" fill="#fff" stroke="#8A4B0E" stroke-width="1.2"/><circle cx="25" cy="28" r="3" fill="#06151E"/><circle cx="37" cy="28" r="3" fill="#06151E"/>` +
    `<path d="M18 19 l10 4 M44 19 l-10 4" stroke="#5E3B1A" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="31" cy="37" rx="4" ry="3" fill="#B8323C"/><circle cx="22" cy="24" r="1.4" fill="#fff"/></g>`;
}
/* ---------- 1. Minesweeper (Still water): a corner of the board up close, one square lifting off to show a
   glowing 3, the pufferfish in the next square, a buoy marking a found one ---------- */
function minesweeper() {
  const s = 82, gap = 9, x0 = 46, y0 = 58, W = 4 * s + 3 * gap;
  let o = ssh(220, 386, 190, 18, 0.5, 10);
  // ripples where the board sits in the water, behind it
  o += `<ellipse cx="236" cy="384" rx="196" ry="14" fill="none" stroke="#9AEAEC" stroke-width="2.5" opacity=".2"/>`;
  o += `<g transform="rotate(-8 200 200)">`;
  // the board: dark lake panel with a lit rim
  o += slab(x0 - 22, y0 - 22, W + 44, W + 44, 34, "#0F3341", "#082430", 10);
  o += `<rect x="${x0 - 22}" y="${y0 - 22}" width="${W + 44}" height="${W + 44}" rx="34" fill="none" stroke="#2F7487" stroke-width="2.5" opacity=".75"/>`;
  o += `<path d="M${x0 + 10} ${y0 - 20.5} H${x0 + W - 10}" stroke="#9AEAEC" stroke-width="2" stroke-linecap="round" opacity=".35"/>`;
  o += spot(x0 + s * 1.5, y0 + s * 1.4, 220, 170, 0.09);
  const cell = (c, r) => [x0 + c * (s + gap), y0 + r * (s + gap)];
  // an opened square: lake bed with a soft sheen on top
  const open = (x, y, n, glow) => {
    let t = msOpen(x, y, s, 0, 14);
    if (n) {
      if (glow) t += glowAt(x + s / 2, y + s / 2, s * 0.44, MS_NUM[n], 0.5, 11);
      t += T(x + s / 2, y + s / 2 + 2, n, s * 0.62, glow ? "#FFC46B" : MS_NUM[n]);
    }
    return t;
  };
  const layout = { "0,0": 1, "1,0": 1, "2,0": "S", "3,0": "S", "0,1": 2, "1,1": "lift", "2,1": "S", "3,1": "buoy", "0,2": "S", "1,2": "puff", "2,2": "S", "3,2": "S", "0,3": "S", "1,3": "S", "2,3": "S", "3,3": "S" };
  let lifted = "";
  for (const [k, v] of Object.entries(layout)) {
    const [c, r] = k.split(",").map(Number), [x, y] = cell(c, r);
    if (v === "S") o += msStone(x, y, s, 16);
    else if (typeof v === "number") o += open(x, y, v, false);
    else if (v === "buoy") o += msStone(x, y, s, 16) + msBuoy(x + s / 2, y + s / 2 - 2, s * 0.7);
    else if (v === "puff") {
      o += open(x, y, 0, false) + glowAt(x + s / 2, y + s / 2, s * 0.3, "#FFC93C", 0.25, 9);
      o += `<clipPath id="mspfc"><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="14"/></clipPath><g clip-path="url(#mspfc)">${msPuffer(x + s / 2 - 2, y + s / 2 + 1, s * 0.66)}</g>`;
    } else if (v === "lift") {
      o += open(x, y, 3, true);
      // light spilling up out of the opened square
      o += `<path d="M${x + 8} ${y + 6} L${x + s * 0.9} ${y - s * 0.62} L${x + s * 1.5} ${y - s * 0.2} L${x + s - 6} ${y + 14}Z" fill="#FFD9A0" opacity=".08"/>`;
      // the square itself, lifted and tipped back as it comes off: underside first, then the face
      const lx = x + s * 0.86, ly = y - s * 0.78;
      lifted = ssh(x + s * 1.02, y + s * 0.08, s * 0.44, s * 0.1, 0.42, 7) +
        `<g transform="translate(${lx} ${ly}) rotate(20) scale(.84)">` +
        `<rect x="0" y="${s * 0.16}" width="${s}" height="${s}" rx="16" fill="#0A4A47"/>` + msStone(0, 0, s, 16) + `</g>` +
        // drips falling from it
        `<path d="M${x + s * 0.74} ${y + s * 0.2} q3.4 7 0 10 q-3.4 -3 0 -10Z" fill="#BFF4F0" opacity=".85"/><path d="M${x + s * 0.9} ${y + s * 0.36} q2.6 5 0 7.5 q-2.6 -2.5 0 -7.5Z" fill="#BFF4F0" opacity=".6"/>` +
        sparkle(x + s * 0.12, y + s * 0.14, 9) + sparkle(x + s * 0.9, y + s * 0.82, 6, "#FFF6C8", 0.85) + sparkle(x + s * 1.62, y - s * 0.62, 5, "#FFF6C8", 0.7);
    }
  }
  return o + lifted + `</g>`;
}

/* ---------- 2. Sudoku: a 9×9 grid partly filled, one cell selected ---------- */
function sudoku() {
  const sol = "534678912672195348198342567859761423426853791713924856961537284287419635345286179";
  const giv = "530070000600195000098000060800060003400803001700020006060000280000419005000080079";
  const mine = new Set([2, 3, 12, 13, 21, 22, 30, 37, 39, 41]);
  const s = 30, x0 = 65, y0 = 52, sel = 40, sr = 4, sc = 4;
  let o = sh(200, 346, 150, 16) + slab(x0 - 10, y0 - 10, 9 * s + 20, 9 * s + 20, 20, CREAM, CREAM_D, 7);
  for (let i = 0; i < 81; i++) {
    const r = Math.floor(i / 9), c = i % 9, x = x0 + c * s, y = y0 + r * s;
    const same = r === sr || c === sc || (Math.floor(r / 3) === Math.floor(sr / 3) && Math.floor(c / 3) === Math.floor(sc / 3));
    if (i === sel) o += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${LIME}"/>`;
    else if (same) o += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#E4F3D2"/>`;
  }
  for (let k = 0; k <= 9; k++) {
    const w = k % 3 === 0 ? 2.6 : 1.1, col = k % 3 === 0 ? INK : "#C9BC9A";
    o += `<path d="M${x0 + k * s} ${y0} V${y0 + 9 * s} M${x0} ${y0 + k * s} H${x0 + 9 * s}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  }
  for (let i = 0; i < 81; i++) {
    const r = Math.floor(i / 9), c = i % 9, x = x0 + c * s + s / 2, y = y0 + r * s + s / 2 + 1;
    if (giv[i] !== "0") o += T(x, y, giv[i], 21, INK);
    else if (mine.has(i)) o += T(x, y, sol[i], 21, "#12917F");
  }
  return o;
}

/* ---------- 3. Word Search: a letter grid with found words circled ---------- */
function wordsearch() {
  const N = 8, s = 35, x0 = 60, y0 = 54;
  const g = Array.from({ length: N }, () => Array(N).fill(""));
  const place = (w, r, c, dr, dc) => [...w].forEach((ch, k) => (g[r + dr * k][c + dc * k] = ch));
  place("LAKE", 1, 1, 0, 1);
  place("FROG", 2, 6, 1, 0);
  place("LILY", 3, 0, 1, 1);
  place("SWIM", 7, 3, 0, 1);
  place("PAD", 0, 7, 1, -1);
  const R = rng(7), AB = "ABCDEGHILMNOPRSTUW";
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!g[r][c]) g[r][c] = AB[Math.floor(R() * AB.length)];
  const cen = (r, c) => [x0 + c * s + s / 2, y0 + r * s + s / 2];
  const cap = (r1, c1, r2, c2, col, op = 1) => {
    const [a, b] = cen(r1, c1), [p, q] = cen(r2, c2);
    return `<path d="M${a} ${b} L${p} ${q}" stroke="${col}" stroke-width="29" stroke-linecap="round" opacity="${op}"/>`;
  };
  let o = sh(200, 346, 150, 16) + slab(x0 - 12, y0 - 12, N * s + 24, N * s + 24, 22, CREAM, CREAM_D, 7);
  o += cap(1, 1, 1, 4, "#FFC59A") + cap(2, 6, 5, 6, "#9CE8DE") + cap(3, 0, 6, 3, "#FFB8CC") + cap(7, 3, 7, 6, LIME, 0.95);
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const [x, y] = cen(r, c);
    o += T(x, y + 1, g[r][c], 22, INK);
  }
  return o;
}

/* ---------- 4. Crossword: a mini grid, the current word highlighted ---------- */
function crossword() {
  const G = ["#FROG", "RADIO", "?I??L", "?T??D", "?H??#"];
  const N = 5, s = 54, x0 = 65, y0 = 52, cur = [2, 2];
  let o = sh(200, 346, 150, 16) + slab(x0 - 10, y0 - 10, N * s + 20, N * s + 20, 18, INK, "#081E26", 7);
  let n = 0;
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const ch = G[r][c], x = x0 + c * s, y = y0 + r * s;
    if (ch === "#") continue;
    const word = r === cur[0];
    const fill = r === cur[0] && c === cur[1] ? LIME : word ? "#DDF5A0" : CREAM;
    o += `<rect x="${x + 1.5}" y="${y + 1.5}" width="${s - 3}" height="${s - 3}" rx="4" fill="${fill}"/>`;
    const black = (rr, cc) => rr < 0 || cc < 0 || rr >= N || cc >= N || G[rr][cc] === "#";
    if ((black(r, c - 1) && !black(r, c + 1)) || (black(r - 1, c) && !black(r + 1, c)))
      o += `<text x="${x + 6}" y="${y + 15}" font-family="Bric" font-weight="800" font-size="12" fill="#5B7884">${++n}</text>`;
    if (ch !== "?") o += T(x + s / 2, y + s / 2 + 4, ch, 30, INK);
  }
  return o;
}

/* ---------- 5. Tic-Tac-Toe: bamboo X against orange rings, with the winning line ---------- */
function bamboo(x1, y1, x2, y2, w, pal = ["#4D7A14", "#9BDC3F", "#E8FFB0"]) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  const deg = (a * 180) / Math.PI;
  let o = `<g transform="translate(${f(x1)} ${f(y1)}) rotate(${f(deg)})">`;
  o += `<rect x="0" y="${-w / 2 + 3}" width="${f(L)}" height="${w}" rx="${w / 2}" fill="${pal[0]}"/>`;
  o += `<rect x="0" y="${-w / 2}" width="${f(L)}" height="${w}" rx="${w / 2}" fill="${pal[1]}"/>`;
  o += `<rect x="${w * 0.4}" y="${-w / 2 + w * 0.18}" width="${f(L - w * 0.8)}" height="${f(w * 0.2)}" rx="${w * 0.1}" fill="${pal[2]}" opacity=".75"/>`;
  for (let t = L / 3; t < L - 4; t += L / 3) o += `<rect x="${f(t - 1.5)}" y="${-w / 2}" width="3.5" height="${w}" fill="${pal[0]}"/>`;
  return o + `</g>`;
}
function ring(cx, cy, r, w) {
  return `<circle cx="${cx}" cy="${cy + 4}" r="${r}" fill="none" stroke="#C2410C" stroke-width="${w}"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#FF7A33" stroke-width="${w}"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#FFF6E8" stroke-width="${w}" stroke-dasharray="${f(r * 0.5)} ${f(r * 1.07)}" stroke-dashoffset="${f(r * 0.25)}"/>`;
}
function tictactoe() {
  const s = 86, x0 = 71, y0 = 48;
  let o = sh(200, 346, 150, 16) + slab(x0 - 14, y0 - 14, 3 * s + 28, 3 * s + 28, 28, "#1B6F86", "#0C3F52", 8);
  const G = ["#2F4F0A", "#5E8A1E", "#8CC53A"];
  o += bamboo(x0 + s, y0 + 4, x0 + s, y0 + 3 * s - 4, 11, G) + bamboo(x0 + 2 * s, y0 + 4, x0 + 2 * s, y0 + 3 * s - 4, 11, G);
  o += bamboo(x0 + 4, y0 + s, x0 + 3 * s - 4, y0 + s, 11, G) + bamboo(x0 + 4, y0 + 2 * s, x0 + 3 * s - 4, y0 + 2 * s, 11, G);
  const X = [[0, 0], [1, 1], [2, 2], [0, 1]], O = [[0, 2], [1, 0], [2, 0]];
  const cxy = (r, c) => [x0 + c * s + s / 2, y0 + r * s + s / 2];
  O.forEach(([r, c]) => { const [x, y] = cxy(r, c); o += ring(x, y, 23, 13); });
  X.forEach(([r, c]) => {
    const [x, y] = cxy(r, c), d = 24;
    o += bamboo(x - d, y - d, x + d, y + d, 15) + bamboo(x + d, y - d, x - d, y + d, 15);
  });
  const [a, b] = cxy(0, 0), [p, q] = cxy(2, 2);
  o += `<path d="M${a - 26} ${b - 26} L${p + 26} ${q + 26}" stroke="${LIME}" stroke-width="16" stroke-linecap="round" opacity=".45"/>`;
  o += `<path d="M${a - 26} ${b - 26} L${p + 26} ${q + 26}" stroke="${LIME}" stroke-width="7" stroke-linecap="round"/>`;
  return o;
}

/* ---------- 6. 4 in a Row: the teal frame with lime and orange discs ---------- */
function disc(cx, cy, r, kind) {
  const [a, b, hi] = kind === "L" ? ["#6FA80F", LIME, "#F4FFC2"] : ["#B8380A", "#FF7A33", "#FFD9A8"];
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${a}"/><circle cx="${cx}" cy="${cy - 2}" r="${r - 1.5}" fill="${b}"/>` +
    `<circle cx="${cx}" cy="${cy - 2}" r="${f(r * 0.55)}" fill="none" stroke="${a}" stroke-width="2" opacity=".35"/>` +
    `<ellipse cx="${f(cx - r * 0.35)}" cy="${f(cy - r * 0.45)}" rx="${f(r * 0.28)}" ry="${f(r * 0.17)}" fill="${hi}" opacity=".8" transform="rotate(-30 ${f(cx - r * 0.35)} ${f(cy - r * 0.45)})"/>`;
}
function connect4() {
  const cols = ["O", "LO", "OLL", "LOLO", "OL", "L", ""];
  const s = 39, x0 = 200 - 3.5 * s, y0 = 108;
  let o = sh(200, 346, 160, 16);
  o += slab(x0 - 12, y0 - 12, 7 * s + 24, 6 * s + 24, 22, "#1F8C82", "#0C4A45", 9);
  for (let c = 0; c < 7; c++) for (let r = 0; r < 6; r++) {
    const cx = x0 + c * s + s / 2, cy = y0 + (5 - r) * s + s / 2, k = cols[c][r];
    o += `<circle cx="${cx}" cy="${cy}" r="${s / 2 - 3.5}" fill="#0A2E33"/>`;
    if (k) o += disc(cx, cy, s / 2 - 4, k);
  }
  // the lime player is about to drop into column 4 and make four on the diagonal
  const cx = x0 + 4 * s + s / 2;
  o += `<path d="M${cx} ${y0 - 26} l-7 -8 h14Z" fill="${CREAM}" opacity=".9"/>`;
  o += disc(cx, y0 - 52, s / 2 - 3, "L");
  return o;
}

/* ---------- 7. Snake: a green snake winding toward a berry on the water ---------- */
function snake() {
  const N = 8, s = 35, x0 = 60, y0 = 52;
  let o = sh(200, 346, 150, 16) + slab(x0 - 10, y0 - 10, N * s + 20, N * s + 20, 22, "#2FA9B5", "#126B78", 8);
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++)
    if ((r + c) % 2) o += `<rect x="${x0 + c * s}" y="${y0 + r * s}" width="${s}" height="${s}" fill="#3FC4CF" opacity=".55"/>`;
  o += pad(x0 + 0.8 * s, y0 + 2.9 * s, 16, "#7FD05A", "#3F8C1E", 2.2) + pad(x0 + 7.2 * s, y0 + 7.2 * s, 18, "#7FD05A", "#3F8C1E", 0.6);
  const path = [[1, 1], [4, 1], [4, 4], [2, 4], [2, 6], [6, 6], [6, 3]];
  const pts = path.map(([c, r]) => `${x0 + c * s + s / 2} ${y0 + r * s + s / 2}`).join(" L");
  o += `<path d="M${pts}" fill="none" stroke="#3A8A14" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 3)"/>`;
  o += `<path d="M${pts}" fill="none" stroke="#6FD23A" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>`;
  o += `<path d="M${pts}" fill="none" stroke="#B5EB7A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 12" opacity=".9"/>`;
  // head at (6,4), facing up
  const hx = x0 + 6 * s + s / 2, hy = y0 + 3 * s + s / 2 - 4;
  o += `<path d="M${hx} ${hy - 18} v-6 l-4 -5 M${hx} ${hy - 24} l4 -5" stroke="#E5263F" stroke-width="3" stroke-linecap="round" fill="none"/>`;
  o += `<ellipse cx="${hx}" cy="${hy + 3}" rx="18" ry="19" fill="#3A8A14"/><ellipse cx="${hx}" cy="${hy}" rx="18" ry="19" fill="#7EDB45"/>`;
  o += `<circle cx="${hx - 7}" cy="${hy - 5}" r="6" fill="#fff"/><circle cx="${hx + 7}" cy="${hy - 5}" r="6" fill="#fff"/>`;
  o += `<circle cx="${hx - 7}" cy="${hy - 6}" r="3.2" fill="#06151E"/><circle cx="${hx + 7}" cy="${hy - 6}" r="3.2" fill="#06151E"/>`;
  // berry two squares ahead
  const bx = x0 + 6 * s + s / 2, by = y0 + 1 * s + s / 2 - 4;
  o += sh(bx, by + 15, 13, 4, 0.3) + `<circle cx="${bx}" cy="${by + 2}" r="14" fill="#8F0C16"/><circle cx="${bx}" cy="${by}" r="14" fill="#E5262F"/>` +
    `<circle cx="${bx - 5}" cy="${by - 5}" r="4" fill="#FF9A9A"/><path d="M${bx} ${by - 13} q7 -10 15 -7 q-6 8 -15 7Z" fill="#5FB32A"/>`;
  return o;
}

/* ---------- 8. Chess: a middlegame on the cream/teal board ---------- */
/* Staunton-style silhouettes in a 40×40 box, base along y = 31…37 */
const BASE = `<rect x="9.5" y="31" width="21" height="6" rx="3"/>`;
const PIECE = {
  p: `<circle cx="20" cy="11.5" r="6"/><ellipse cx="20" cy="19.5" rx="7" ry="2.3"/><path d="M14 32 C15 27 17 23 17.5 20 H22.5 C23 23 25 27 26 32Z"/>${BASE}`,
  r: `<path d="M11.5 6.5 H16 V9.5 H18 V6.5 H22 V9.5 H24 V6.5 H28.5 V13.5 Q28.5 16 26 16 H14 Q11.5 16 11.5 13.5Z"/><path d="M13 32 L14.8 15 H25.2 L27 32Z"/>${BASE}`,
  n: `<path d="M12 32 C12 25 15 21.5 19 19 L17.2 18.2 C14.6 20.4 11.6 20.8 10 18.8 C8.8 16.8 10.8 13.6 13.8 11 C15.4 8.4 17 6.2 19.6 5.2 L20.6 2.4 L22.8 5 C28.4 6.6 31 13 30 22 L29 32Z"/>${BASE}`,
  b: `<circle cx="20" cy="4.6" r="2.7"/><path d="M20 7.2 C26.2 11 27.2 17 24.2 22 H15.8 C12.8 17 13.8 11 20 7.2Z"/><ellipse cx="20" cy="23.4" rx="6.4" ry="2.1"/><path d="M15.2 32 C16.4 28.5 17.4 26.2 17.6 24.5 H22.4 C22.6 26.2 23.6 28.5 24.8 32Z"/>${BASE}`,
  q: `<path d="M9.5 11 L14 22.5 L16.6 9 L20 21 L23.4 9 L26 22.5 L30.5 11 L27.4 26.5 H12.6Z"/><circle cx="9.5" cy="10" r="2.6"/><circle cx="16.6" cy="7.6" r="2.6"/><circle cx="23.4" cy="7.6" r="2.6"/><circle cx="30.5" cy="10" r="2.6"/><ellipse cx="20" cy="26.8" rx="8" ry="2.1"/><path d="M14.4 32 C15.6 30.2 16.2 29 16.2 28 H23.8 C23.8 29 24.4 30.2 25.6 32Z"/>${BASE}`,
  k: `<rect x="18.6" y="0.8" width="2.8" height="9" rx="1.3"/><rect x="16" y="3.4" width="8" height="2.8" rx="1.3"/><path d="M11.6 14 C11.6 10.4 16 9.4 20 11.6 C24 9.4 28.4 10.4 28.4 14 C28.4 18 25.4 20.6 24.6 23 H15.4 C14.6 20.6 11.6 18 11.6 14Z"/><ellipse cx="20" cy="24.2" rx="6.8" ry="2.1"/><path d="M15 32 C16.2 29 17.2 27 17.4 25.4 H22.6 C22.8 27 23.8 29 25 32Z"/>${BASE}`,
};
const DETAIL = {
  b: `<path d="M23.2 11.4 L18.8 17" stroke-width="2.2" stroke-linecap="round"/>`,
  n: `<circle cx="21.6" cy="10.6" r="1.7" stroke="none"/><path d="M25.6 8.6 Q29.6 14.6 27.6 24" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".55"/>`,
};
function piece(t, x, y, size, white) {
  const k = size / 40;
  const [face, side, hi] = white ? [CREAM, "#B39A68", "#FFFFFF"] : ["#2C4D66", "#0E1F2A", "#4D7491"];
  const det = DETAIL[t] ? `<g stroke="${side}" fill="${side}">${DETAIL[t]}</g>` : "";
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)})">` +
    `<g fill="${side}" stroke="${side}" stroke-width="2.4" stroke-linejoin="round" transform="translate(0 1.6)">${PIECE[t]}</g>` +
    `<g fill="${face}">${PIECE[t]}</g>` +
    // a soft highlight down the left side, for a little roundness
    `<rect x="11.5" y="32.2" width="6" height="1.8" rx=".9" fill="${hi}" opacity=".45"/>${det}</g>`;
}
function chess() {
  const fen = "r4rk1/pp3ppp/2nb1n2/3q4/3P4/2NB1N2/PP1Q1PPP/R4RK1";
  const s = 34, x0 = 64, y0 = 54;
  let o = sh(200, 346, 150, 16) + slab(x0 - 10, y0 - 10, 8 * s + 20, 8 * s + 20, 18, "#8A6234", "#4A3118", 8);
  // last move: the black queen d8–d5
  const last = new Set(["0,3", "3,3"]);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const light = (r + c) % 2 === 0;
    let fill = light ? "#EFE6CF" : "#3C8A8F";
    if (last.has(`${r},${c}`)) fill = light ? "#E9F7A0" : "#9CC94A";
    o += `<rect x="${x0 + c * s}" y="${y0 + r * s}" width="${s}" height="${s}" fill="${fill}"/>`;
  }
  fen.split("/").forEach((row, r) => {
    let c = 0;
    for (const ch of row) {
      if (/\d/.test(ch)) { c += +ch; continue; }
      const k = 1.1;
      o += piece(ch.toLowerCase(), x0 + c * s + s / 2 - 20 * k, y0 + (r + 1) * s - 2.5 - 37 * k, 40 * k, ch === ch.toUpperCase());
      c++;
    }
  });
  return o;
}

/* ---------- 9. Solitaire (Klondike): stock, waste, foundations and 7 columns ---------- */
function solitaire() {
  const w = 40, h = 57, gap = 6, x0 = 200 - (7 * w + 6 * gap) / 2, yT = 70;
  const X = (i) => x0 + i * (w + gap);
  let o = sh(200, 346, 160, 16) + slab(x0 - 14, yT - 16, 7 * w + 6 * gap + 28, 278, 22, "#1D7A55", "#0E5A47", 7);
  o += card(X(0), yT, w, h, null) + card(X(1), yT, w, h, "9c");
  ["Ah", "2s", "Ad", "3c"].forEach((c, k) => (o += card(X(3 + k), yT, w, h, c, true)));
  const cols = [[0, ["Ks", "Qh", "Jc"]], [0, ["7d"]], [1, ["10d", "9s", "8h"]], [2, ["6h"]], [3, ["Qs", "Jd"]], [4, ["5c", "4h"]], [5, ["9h"]]];
  cols.forEach(([down, up], i) => {
    let y = yT + h + 14;
    for (let d = 0; d < down; d++) { o += card(X(i), y, w, h, null); y += 10; }
    up.forEach((c, k) => { o += card(X(i), y, w, h, c, k === up.length - 1); y += 21; });
  });
  return o;
}

/* ---------- 10. Spider Solitaire: a close view of the ten-column table, one suit ---------- */
function spider() {
  // six of the ten columns, large enough to read
  const w = 56, h = 78, gap = 7, x0 = 200 - (6 * w + 5 * gap) / 2, yT = 54;
  const X = (i) => x0 + i * (w + gap);
  let o = sh(200, 346, 175, 16) + slab(6, yT - 18, 388, 300, 24, "#1D7A55", "#0E5A47", 7);
  const down = [2, 4, 1, 3, 2, 3];
  const up = [["K", "Q", "J"], ["7", "6"], ["Q", "J", "10", "9", "8"], ["5", "4", "3"], ["10"], ["9"]];
  down.forEach((d, i) => {
    let y = yT;
    for (let k = 0; k < d; k++) { o += card(X(i), y, w, h, null); y += 10; }
    up[i].forEach((r, k) => { o += card(X(i), y, w, h, r + "s", k === up[i].length - 1); y += 31; });
  });
  // a finished K→A run sent home (bottom left) and the stock (bottom right)
  const yb = yT + 196;
  for (const dy of [-10, -5]) o += `<rect x="${X(0)}" y="${yb + dy}" width="${w}" height="${h}" rx="${f(w * 0.15)}" fill="${CREAM}" stroke="#C9B88F" stroke-width="1.5"/>`;
  o += card(X(0), yb, w, h, "Ks", true);
  for (let k = 0; k < 4; k++) o += card(X(5) - k * 7, yb, w, h, null);
  return o;
}

/* ---------- 11. FreeCell: free cells and foundations on top, open columns below ---------- */
function freecell() {
  // seven of the eight columns, large enough to read
  const w = 48, h = 68, gap = 5, x0 = 200 - (7 * w + 6 * gap) / 2, yT = 46;
  const X = (i) => x0 + i * (w + gap);
  let o = sh(200, 346, 175, 16) + slab(6, yT - 14, 388, 300, 24, "#1D7A55", "#0E5A47", 7);
  const slot = (x, y) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#0E5A47" opacity=".35"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="none" stroke="#9FD8B9" stroke-width="2" stroke-dasharray="5 5" opacity=".8"/>`;
  // four free cells (two in use), then the foundations
  o += card(X(0), yT, w, h, "Kh", true) + slot(X(1), yT) + card(X(2), yT, w, h, "8c", true) + slot(X(3), yT);
  o += `<rect x="${X(3) + w + 1}" y="${yT + 8}" width="3" height="${h - 16}" rx="1.5" fill="#9FD8B9" opacity=".5"/>`;
  o += card(X(4), yT, w, h, "2s", true) + card(X(5), yT, w, h, "Ah", true) + card(X(6), yT, w, h, "3d", true);
  const cols = [["5c", "Qc", "5d", "10s", "9h"], ["4c", "Jd", "6c", "7s"], ["Ks", "2c", "Qd", "Js", "10h"], ["6d", "10c", "5s"], ["Jh", "8d", "7c", "6h"], ["3h", "Qs", "9d", "4s"], ["Kc", "Jc", "8s", "7h"]];
  cols.forEach((col, i) => {
    let y = yT + h + 14;
    col.forEach((c, k) => { o += card(X(i), y, w, h, c, k === col.length - 1); y += 27; });
  });
  return o;
}

/* ---------- 12. Mahjong Solitaire: a small "turtle" with raised layers and a matched pair ---------- */
function mjFace(x, y, w, h, t) {
  const cx = x + w / 2;
  const icons = {
    lotus: (cy) => [0, 1, 2, 3, 4].map((k) => `<ellipse cx="${cx}" cy="${cy - 4.5}" rx="3" ry="5.6" fill="#F05A8C" transform="rotate(${k * 36 - 72} ${cx} ${cy + 2})"/>`).join(""),
    leaf: (cy) => `<path d="M${cx - 7} ${cy + 6} C${cx - 8} ${cy - 6} ${cx} ${cy - 8} ${cx + 8} ${cy - 7} C${cx + 7} ${cy + 2} ${cx} ${cy + 8} ${cx - 7} ${cy + 6}Z" fill="#2E9E4F"/>`,
    fish: (cy) => `<ellipse cx="${cx - 2}" cy="${cy}" rx="7" ry="4.6" fill="#FF8A2B"/><path d="M${cx + 4} ${cy} l6 -5 v10Z" fill="#FF8A2B"/>`,
  };
  const numCol = { lotus: "#C2275F", leaf: "#2E8B3E", fish: "#C4531A" };
  if (t.wind)
    return `<circle cx="${cx}" cy="${y + h / 2}" r="${w * 0.33}" fill="#1D3566"/><path d="M${cx + 6} ${y + h / 2} h-12 m5 -6 l-6 6 l6 6" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (t.flake)
    return [0, 60, 120].map((a) => `<path d="M${cx} ${y + h / 2 - 13} V${y + h / 2 + 13}" stroke="#3D8BFF" stroke-width="3.4" stroke-linecap="round" transform="rotate(${a} ${cx} ${y + h / 2})"/>`).join("");
  return T(cx, y + h * 0.3, t.n, 21, numCol[t.i]) + icons[t.i](y + h * 0.7);
}
function mahjong() {
  const w = 40, h = 52, d = 9, gx = 1.5, U = w + gx, V = h + gx;
  const bx = 200 - 3 * U, by = 96;
  // [layer, col, row] in tile units: a turtle-shaped base, two raised layers and a cap
  const tiles = [];
  [[1, 4], [0, 6], [0, 6], [1, 4]].forEach(([c0, n], r) => { for (let c = 0; c < n; c++) tiles.push([0, c0 + c, r]); });
  tiles.push([0, -1, 1.5], [0, 6, 1.5]); // the head and tail
  for (let r = 1; r <= 2; r++) for (let c = 1; c <= 4; c++) tiles.push([1, c, r]);
  for (let r = 1; r <= 2; r++) for (let c = 2; c <= 3; c++) tiles.push([2, c, r]);
  tiles.push([3, 2.5, 1.5]);
  const covered = ([l, c, r]) => tiles.some(([l2, c2, r2]) => l2 === l + 1 && Math.abs(c2 - c) < 1 && Math.abs(r2 - r) < 1);
  // the free matched pair: the cap and the tail
  const isPair = ([l, c, r]) => (l === 3) || (l === 0 && c === 6 && r === 1.5);
  const R = rng(4), kinds = ["lotus", "leaf", "fish"];
  const randTile = () => {
    const v = R();
    if (v < 0.12) return { wind: true };
    if (v < 0.2) return { flake: true };
    return { n: 1 + Math.floor(R() * 9), i: kinds[Math.floor(R() * 3)] };
  };
  tiles.sort((a, b) => a[0] - b[0] || a[2] - b[2] || a[1] - b[1]);
  let o = sh(200, 346, 165, 16);
  for (const tl of tiles) {
    const [l, c, r] = tl;
    const x = bx + c * U - l * 5, y = by + r * V - l * d;
    let t = randTile();
    const glow = isPair(tl);
    if (glow) t = { n: 3, i: "lotus" };
    else if (covered(tl)) t = null;
    // raised tiles cast a soft shadow on the layer below
    if (l) o += `<rect x="${x + 4}" y="${y + d + 4}" width="${w}" height="${h}" rx="8" fill="#03161d" opacity=".32"/>`;
    o += `<rect x="${x}" y="${y + d}" width="${w}" height="${h}" rx="7" fill="#1F6E5A"/>`;
    o += `<rect x="${x}" y="${y + d - 3}" width="${w}" height="${h}" rx="7" fill="#2F9C7F"/>`;
    o += `<rect x="${x}" y="${y + 3}" width="${w}" height="${h - 2}" rx="7" fill="#E4D6B0"/>`;
    o += `<rect x="${x}" y="${y}" width="${w}" height="${h - 2}" rx="7" fill="${glow ? "#F4FFCF" : "#FFFDF4"}"/>`;
    if (glow) o += `<rect x="${x - 1.5}" y="${y - 1.5}" width="${w + 3}" height="${h + d}" rx="8.5" fill="none" stroke="${LIME}" stroke-width="4"/>`;
    if (t) o += mjFace(x, y, w, h - 2, t);
  }
  return o;
}

/* ---------- 13. 2048: the 4×4 basin with tiles ---------- */
function g2048() {
  const C = { 2: ["#D7F4EF", INK], 4: ["#A9ECE3", INK], 8: ["#5FD8C8", INK], 16: ["#2FBFA9", "#fff"], 32: ["#9BDC3F", INK], 64: [LIME, INK], 128: ["#FFD23C", INK], 256: ["#FFB02E", INK], 512: ["#FF8A3D", "#fff"], 1024: ["#FF6B6B", "#fff"] };
  const B = [[2, 4, 16, 128], [0, 8, 32, 256], [0, 2, 64, 512], [0, 0, 4, 1024]];
  const s = 66, g = 8, x0 = 200 - (4 * s + 5 * g) / 2, y0 = 44;
  let o = sh(200, 346, 150, 16) + slab(x0, y0, 4 * s + 5 * g, 4 * s + 5 * g, 22, "#0E5566", "#062E39", 8);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const x = x0 + g + c * (s + g), y = y0 + g + r * (s + g), v = B[r][c];
    if (!v) { o += `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="12" fill="#0A4352"/>`; continue; }
    const [bg, fg] = C[v], dark = "rgba(0,0,0,.22)";
    o += `<rect x="${x}" y="${y + 4}" width="${s}" height="${s - 2}" rx="12" fill="${bg}"/><rect x="${x}" y="${y + 4}" width="${s}" height="${s - 2}" rx="12" fill="${dark}"/>`;
    o += `<rect x="${x}" y="${y}" width="${s}" height="${s - 2}" rx="12" fill="${bg}"/>`;
    const n = String(v).length;
    o += T(x + s / 2, y + s / 2, v, n <= 2 ? 34 : n === 3 ? 27 : 21, fg);
  }
  return o;
}

/* ---------- 14. Sea Battle: one lake grid, wooden boats, orange buoys for hits and white ripples for misses ---------- */
function boat(x, y, len, s, vertical) {
  const L = len * s - 10, W = s - 14;
  let o = `<g transform="translate(${x + 5} ${y + 7}) ${vertical ? `rotate(90 ${W / 2} ${W / 2})` : ""}">`;
  const hull = `M0 ${W * 0.22} Q0 0 ${W * 0.3} 0 H${L - W * 0.75} Q${L - 2} 0 ${L} ${W / 2} Q${L - 2} ${W} ${L - W * 0.75} ${W} H${W * 0.3} Q0 ${W} 0 ${W * 0.78}Z`;
  o += `<path d="${hull}" fill="#6B3F1C" transform="translate(0 4)"/><path d="${hull}" fill="#C9924A"/>`;
  o += `<rect x="${W * 0.3}" y="${W * 0.26}" width="${L - W * 1.3}" height="${W * 0.48}" rx="${W * 0.24}" fill="#F3D7A6"/>`;
  for (let k = 0; k < len; k++) o += `<circle cx="${f(W * 0.62 + k * ((L - W * 1.6) / Math.max(1, len - 1)))}" cy="${W / 2}" r="${f(W * 0.12)}" fill="#8A5A2A"/>`;
  return o + `</g>`;
}
const miss = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fff" stroke-width="${f(r * 0.28)}" opacity=".95"/><circle cx="${cx}" cy="${cy}" r="${f(r * 0.32)}" fill="#fff"/>`;
const hit = (cx, cy, r) => `<circle cx="${cx}" cy="${cy + 3}" r="${r}" fill="#B23A06"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#FF6B2C"/>` +
  `<path d="M${f(cx - r * 0.95)} ${cy} h${f(1.9 * r)}" stroke="#fff" stroke-width="${f(r * 0.38)}"/>` +
  `<circle cx="${f(cx - r * 0.38)}" cy="${f(cy - r * 0.5)}" r="${f(r * 0.2)}" fill="#FFD2B0"/>`;
function battleship() {
  const n = 6, s = 46, x0 = 200 - (n * s) / 2, y0 = 46;
  let o = sh(200, 346, 165, 16) + slab(x0 - 10, y0 - 10, n * s + 20, n * s + 20, 20, "#1B6F86", "#0C3F52", 8);
  for (let k = 1; k < n; k++) o += `<path d="M${x0 + k * s} ${y0} V${y0 + n * s} M${x0} ${y0 + k * s} H${x0 + n * s}" stroke="#4FA7BC" stroke-width="1.6" opacity=".5"/>`;
  const cxy = (c, r) => [x0 + c * s + s / 2, y0 + r * s + s / 2];
  // the fleet: a 4-boat, a 3-boat and a 2-boat (sunk)
  o += boat(x0 + 1 * s, y0 + 1 * s, 4, s, false) + boat(x0, y0 + 3 * s, 3, s, true) + boat(x0 + 3 * s, y0 + 5 * s, 2, s, false);
  [[2, 1], [3, 1], [0, 4], [3, 5], [4, 5]].forEach(([c, r]) => (o += hit(...cxy(c, r), 13)));
  [[0, 0], [4, 0], [2, 3], [4, 3], [5, 2], [1, 5], [3, 2]].forEach(([c, r]) => (o += miss(...cxy(c, r), 11)));
  // the next shot being aimed
  const [ax, ay] = cxy(5, 4);
  o += `<circle cx="${ax}" cy="${ay}" r="14" fill="none" stroke="${LIME}" stroke-width="4"/><path d="M${ax} ${ay - 21} v9 M${ax} ${ay + 12} v9 M${ax - 21} ${ay} h9 M${ax + 12} ${ay} h9" stroke="${LIME}" stroke-width="4" stroke-linecap="round"/>`;
  return o;
}

/* ---------- 15. Word Guess: rows scored with the real rules against the answer ---------- */
function score(guess, ans) {
  const m = Array(5).fill("x"), left = {};
  for (let i = 0; i < 5; i++) if (guess[i] === ans[i]) m[i] = "c"; else left[ans[i]] = (left[ans[i]] || 0) + 1;
  for (let i = 0; i < 5; i++) if (m[i] !== "c" && left[guess[i]]) { m[i] = "p"; left[guess[i]]--; }
  return m;
}
function wordguess() {
  const ans = "PLANT", rows = ["CRANE", "SLAIN", "PLANK", "PLANT"];
  const s = 52, g = 8, x0 = 200 - (5 * s + 4 * g) / 2, y0 = 50;
  const F = { c: ["#FF8A3D", "#C4531A"], p: ["#1FD1C1", "#12917F"], x: ["#5B7884", "#2B4757"] };
  let o = sh(200, 346, 160, 16);
  rows.forEach((w, r) => {
    const m = score(w, ans);
    for (let i = 0; i < 5; i++) {
      const [fc, d] = F[m[i]], x = x0 + i * (s + g), y = y0 + r * (s + g);
      o += slab(x, y, s, s, 11, fc, d, 5) + T(x + s / 2, y + s / 2 + 1, w[i], 31, "#fff");
    }
  });
  for (let i = 0; i < 5; i++) {
    const x = x0 + i * (s + g), y = y0 + 4 * (s + g);
    o += `<rect x="${x + 1.5}" y="${y + 1.5}" width="${s - 3}" height="${s - 3}" rx="11" fill="#0A3442" fill-opacity=".35" stroke="${LIME}" stroke-opacity=".6" stroke-width="3"/>`;
  }
  return o;
}

/* ---------- 16. Block Puzzle: 9×9 board, a nearly full row, and the tray ---------- */
function blockpuzzle() {
  const COL = { o: "#FF8A3D", y: "#FFC93C", p: "#FF7AA8", g: "#9BD43A", v: "#8C7BFF", t: "#1FC2B1" };
  const B = [
    ".........",
    ".........",
    "......vv.",
    "y.....vv.",
    "yy..pp...",
    "yt..pp.gg",
    "ttt.oooog",
    "tt.oo.ggg",
    "vvv.oo.g.",
  ];
  const s = 26, x0 = 200 - 4.5 * s, y0 = 40;
  const blk = (x, y, z, col) =>
    `<rect x="${x + 1}" y="${y + 1}" width="${z - 2}" height="${z - 2}" rx="${z * 0.22}" fill="${col}"/><rect x="${x + 1}" y="${y + 1}" width="${z - 2}" height="${z - 2}" rx="${z * 0.22}" fill="#000" opacity=".18"/>` +
    `<rect x="${x + 1}" y="${y + 1}" width="${z - 2}" height="${z - 4.5}" rx="${z * 0.22}" fill="${col}"/><rect x="${x + z * 0.22}" y="${y + z * 0.18}" width="${z * 0.3}" height="${z * 0.12}" rx="${z * 0.06}" fill="#fff" opacity=".5"/>`;
  let o = sh(200, 346, 150, 16) + slab(x0 - 10, y0 - 10, 9 * s + 20, 9 * s + 20, 18, "#0E5566", "#062E39", 7);
  for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
    const x = x0 + c * s, y = y0 + r * s, ch = B[r][c];
    const box = (Math.floor(r / 3) + Math.floor(c / 3)) % 2;
    if (ch === ".") o += `<rect x="${x + 1.5}" y="${y + 1.5}" width="${s - 3}" height="${s - 3}" rx="5" fill="${box ? "#0A4352" : "#0C4A5A"}"/>`;
    else o += blk(x, y, s, COL[ch]);
  }
  // the dragged L piece shows where it lands: it fills row 6
  o += `<rect x="${x0 + 3 * s + 2}" y="${y0 + 6 * s + 2}" width="${s - 4}" height="${s - 4}" rx="5" fill="${LIME}" opacity=".9"/>`;
  o += `<rect x="${x0 - 3}" y="${y0 + 6 * s - 3}" width="${9 * s + 6}" height="${s + 6}" rx="8" fill="none" stroke="${LIME}" stroke-width="3"/>`;
  // tray with three pieces
  const ty = y0 + 9 * s + 20, z = 19;
  const tray = (shape, col, cx) => {
    const w = Math.max(...shape.map((l) => l.length)) * z, x = cx - w / 2;
    let p = "";
    shape.forEach((l, r) => [...l].forEach((ch, c) => { if (ch === "#") p += blk(x + c * z, ty + r * z, z, col); }));
    return p;
  };
  o += tray(["##", "#."], COL.v, 105) + tray(["###"], COL.p, 200) + tray(["#.", "##"], COL.o, 295);
  return o;
}

/* ---------- 17. Checkers: wooden discs against lily pads, one crowned ---------- */
function checkers() {
  const s = 34, x0 = 64, y0 = 52;
  let o = sh(200, 346, 150, 16) + slab(x0 - 10, y0 - 10, 8 * s + 20, 8 * s + 20, 18, "#8A6234", "#4A3118", 8);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++)
    o += `<rect x="${x0 + c * s}" y="${y0 + r * s}" width="${s}" height="${s}" fill="${(r + c) % 2 ? "#17707F" : "#D2A46B"}"/>`;
  const wood = [[0, 1], [0, 5], [1, 2], [1, 6], [2, 1], [2, 3], [2, 7], [1, 4]];
  const pads = [[3, 4], [5, 0], [5, 4], [5, 6], [6, 1], [6, 5], [7, 2], [7, 6], [4, 7]];
  const king = [3, 0];
  const cxy = (r, c) => [x0 + c * s + s / 2, y0 + r * s + s / 2];
  const woodDisc = (cx, cy) => `<circle cx="${cx}" cy="${cy + 3}" r="13" fill="#4A2A10"/><circle cx="${cx}" cy="${cy}" r="13" fill="#8A5A2A"/><circle cx="${cx}" cy="${cy}" r="8.5" fill="none" stroke="#6B4220" stroke-width="2"/><circle cx="${cx - 4}" cy="${cy - 5}" r="3" fill="#C89A62" opacity=".7"/>`;
  wood.forEach(([r, c]) => (o += woodDisc(...cxy(r, c))));
  pads.forEach(([r, c]) => { const [x, y] = cxy(r, c); o += pad(x, y, 13, "#6CC24A", "#2F7A1E", -0.8 + c); });
  const [kx, ky] = cxy(...king);
  o += pad(kx, ky, 13, "#6CC24A", "#2F7A1E", 2.2) + `<path d="M${kx - 9} ${ky + 5} L${kx - 10} ${ky - 6} L${kx - 4.5} ${ky - 1} L${kx} ${ky - 9} L${kx + 4.5} ${ky - 1} L${kx + 10} ${ky - 6} L${kx + 9} ${ky + 5}Z" fill="#FFC93C" stroke="#B9820C" stroke-width="1.5" stroke-linejoin="round"/>`;
  // the wooden piece can jump the lily pad: its landing square is marked
  const [ax, ay] = cxy(2, 3), [mx, my] = cxy(3, 4), [bx2, by2] = cxy(4, 5);
  o += `<circle cx="${bx2}" cy="${by2}" r="6" fill="${LIME}"/><path d="M${ax} ${ay} Q${mx + 8} ${my - 10} ${bx2} ${by2}" fill="none" stroke="${LIME}" stroke-width="3" stroke-dasharray="5 5" opacity=".9"/>`;
  return o;
}

/* ---------- 18. Bubble Shooter: hex-packed bubbles and the launcher ---------- */
const BUB = [
  ["#FF7AA8", "#C2275F", "heart"], ["#FFC93C", "#C98A00", "star"], ["#86D94A", "#3E8A17", "leaf"],
  ["#3D8BFF", "#1546A8", "drop"], ["#A673FF", "#5A2DB0", "moon"], ["#FF6B2C", "#B23A06", "flower"],
];
function bubble(cx, cy, r, k) {
  const [fl, dk] = BUB[k], z = r * 0.5;
  const sym = {
    heart: `<path d="${SUIT.h}" transform="translate(${f(cx - z)} ${f(cy - z * 0.9)}) scale(${f(z / 10)})" fill="#fff" opacity=".9"/>`,
    star: `<path d="${star(cx, cy, z * 1.05)}" fill="#fff" opacity=".9"/>`,
    leaf: `<path d="M${f(cx - z)} ${f(cy + z * 0.8)} C${f(cx - z)} ${f(cy - z)} ${f(cx)} ${f(cy - z)} ${f(cx + z)} ${f(cy - z)} C${f(cx + z)} ${f(cy)} ${f(cx)} ${f(cy + z)} ${f(cx - z)} ${f(cy + z * 0.8)}Z" fill="#fff" opacity=".9"/>`,
    drop: `<path d="M${f(cx)} ${f(cy - z)} C${f(cx + z)} ${f(cy)} ${f(cx + z * 0.8)} ${f(cy + z)} ${f(cx)} ${f(cy + z)} C${f(cx - z * 0.8)} ${f(cy + z)} ${f(cx - z)} ${f(cy)} ${f(cx)} ${f(cy - z)}Z" fill="#fff" opacity=".9"/>`,
    moon: `<path d="M${f(cx + z * 0.3)} ${f(cy - z)} A${f(z)} ${f(z)} 0 1 0 ${f(cx + z * 0.3)} ${f(cy + z)} A${f(z * 0.75)} ${f(z * 0.75)} 0 1 1 ${f(cx + z * 0.3)} ${f(cy - z)}Z" fill="#fff" opacity=".9"/>`,
    flower: [0, 1, 2, 3, 4].map((i) => `<circle cx="${f(cx + Math.cos(i * 1.2566 - 1.57) * z * 0.55)}" cy="${f(cy + Math.sin(i * 1.2566 - 1.57) * z * 0.55)}" r="${f(z * 0.42)}" fill="#fff" opacity=".9"/>`).join(""),
  }[BUB[k][2]];
  return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${r}" fill="${dk}"/><circle cx="${f(cx)}" cy="${f(cy - 1.5)}" r="${r - 1.5}" fill="${fl}"/>` + sym +
    `<ellipse cx="${f(cx - r * 0.42)}" cy="${f(cy - r * 0.5)}" rx="${f(r * 0.22)}" ry="${f(r * 0.13)}" fill="#fff" opacity=".7" transform="rotate(-35 ${f(cx - r * 0.42)} ${f(cy - r * 0.5)})"/>`;
}
function star(cx, cy, r) {
  const p = [];
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? r * 0.45 : r;
    p.push(`${f(cx + Math.cos(a) * rr)} ${f(cy + Math.sin(a) * rr)}`);
  }
  return `M${p.join(" L")}Z`;
}
function bubbleshooter() {
  const r = 17, x0 = 52, y0 = 60, dy = r * 1.74;
  const rows = ["00113322", "0113322", "40553324", "4455224", "1455.00", "11...."];
  let o = sh(200, 346, 160, 16) + slab(x0 - 16, y0 - 22, 8 * 2 * r + r + 32, 296, 24, "#3FC4CF", "#1A8C99", 8);
  o += `<rect x="${x0 - 16}" y="${y0 - 22}" width="${8 * 2 * r + r + 32}" height="296" rx="24" fill="#7FE0E6" opacity=".25"/>`;
  rows.forEach((row, ri) => [...row].forEach((ch, ci) => {
    if (ch === ".") return;
    o += bubble(x0 + ci * 2 * r + (ri % 2 ? 2 * r : r), y0 + ri * dy, r, +ch);
  }));
  // launcher at the bottom with the aim line toward the pink gap
  const lx = 200, ly = 312;
  // aimed at the pink pair on the right: the shot lands next to them
  o += `<path d="M${lx} ${ly - 30} L${x0 + 5 * 2 * r + 2 * r} ${y0 + 5 * dy}" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 12" opacity=".95"/>`;
  o += `<ellipse cx="${lx}" cy="${ly + 8}" rx="40" ry="14" fill="#2F7A1E"/><ellipse cx="${lx}" cy="${ly + 4}" rx="40" ry="14" fill="#6CC24A"/>`;
  o += bubble(lx, ly - 10, r + 1, 0) + bubble(lx + 58, ly + 6, 11, 1);
  return o;
}

/* ---------- 19. Jigsaw: a lake picture half assembled, with loose pieces ---------- */
function jigsawPicture(x, y, w, h) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#9FE3E6"/>` +
    `<circle cx="${x + w * 0.72}" cy="${y + h * 0.26}" r="${w * 0.12}" fill="#FFC93C"/>` +
    `<path d="M${x} ${y + h * 0.5} Q${x + w * 0.25} ${y + h * 0.24} ${x + w * 0.5} ${y + h * 0.46} T${x + w} ${y + h * 0.4} V${y + h * 0.62} H${x}Z" fill="#4FAA44"/>` +
    `<path d="M${x} ${y + h * 0.56} Q${x + w * 0.4} ${y + h * 0.42} ${x + w} ${y + h * 0.58} V${y + h * 0.64} H${x}Z" fill="#2E8B3E"/>` +
    `<rect x="${x}" y="${y + h * 0.62}" width="${w}" height="${h * 0.38}" fill="#1FA5C0"/>` +
    `<path d="M${x + w * 0.1} ${y + h * 0.74} h${w * 0.25} M${x + w * 0.55} ${y + h * 0.7} h${w * 0.3} M${x + w * 0.3} ${y + h * 0.9} h${w * 0.35}" stroke="#7FD3EE" stroke-width="5" stroke-linecap="round"/>` +
    pad(x + w * 0.22, y + h * 0.84, w * 0.08, "#6FC653", "#3E9A3A", -1) +
    `<g>${[0, 1, 2, 3, 4].map((k) => `<ellipse cx="${x + w * 0.22}" cy="${y + h * 0.8 - 6}" rx="5" ry="10" fill="#FF7AA8" transform="rotate(${k * 30 - 60} ${x + w * 0.22} ${y + h * 0.8 + 4})"/>`).join("")}</g>`;
}
function jigsaw() {
  const C = 4, R = 4, s = 58, x0 = 36, y0 = 62, k = 0.24 * s;
  const rn = rng(5);
  const hT = Array.from({ length: R + 1 }, (_, r) => Array.from({ length: C }, () => (r === 0 || r === R ? 0 : rn() < 0.5 ? 1 : -1)));
  const vT = Array.from({ length: R }, () => Array.from({ length: C + 1 }, (_, c) => (c === 0 || c === C ? 0 : rn() < 0.5 ? 1 : -1)));
  // edge from (ax,ay) to (bx,by), bulging along normal (nx,ny) by sign
  const edge = (ax, ay, bx, by, sg) => {
    if (!sg) return ` L${f(bx)} ${f(by)}`;
    const dx = bx - ax, dy = by - ay, nx = -dy / s, ny = dx / s;
    const P = (t, n) => `${f(ax + dx * t + nx * n * k * sg)} ${f(ay + dy * t + ny * n * k * sg)}`;
    return ` L${P(0.37, 0)} C${P(0.42, 0.35)} ${P(0.26, 1.05)} ${P(0.5, 1.05)} C${P(0.74, 1.05)} ${P(0.58, 0.35)} ${P(0.63, 0)} L${f(bx)} ${f(by)}`;
  };
  const piecePath = (r, c) => {
    const x = x0 + c * s, y = y0 + r * s;
    // clockwise: top (normal points up = outward when sign -), right, bottom, left
    return `M${x} ${y}` + edge(x, y, x + s, y, -hT[r][c]) + edge(x + s, y, x + s, y + s, -vT[r][c + 1]) +
      edge(x + s, y + s, x, y + s, hT[r + 1][c]) + edge(x, y + s, x, y, vT[r][c]) + "Z";
  };
  const pic = jigsawPicture(x0, y0, C * s, R * s);
  const at = (r, c, tx, ty, rot) => [tx - (x0 + c * s), ty - (y0 + r * s), rot];
  const loose = { "0,3": at(0, 3, 306, 52, 10), "2,1": at(2, 1, 312, 156, -12), "3,3": at(3, 3, 300, 258, 7), "1,2": null };
  let o = sh(200, 346, 165, 16) + slab(x0 - 10, y0 - 10, C * s + 20, R * s + 20, 16, "#0E5566", "#062E39", 7);
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const d = piecePath(r, c);
    if (`${r},${c}` in loose) { o += `<path d="${d}" fill="#0A4352" stroke="#4FA7BC" stroke-width="1.6" stroke-dasharray="4 4"/>`; continue; }
    const id = U("pc");
    o += `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${pic}</g><path d="${d}" fill="none" stroke="#0A3442" stroke-opacity=".35" stroke-width="1.4"/>`;
  }
  Object.entries(loose).filter(([, v]) => v).forEach(([key, [dx, dy, rot]]) => {
    const [r, c] = key.split(",").map(Number), d = piecePath(r, c), id = U("pc");
    const cx = x0 + c * s + s / 2, cy = y0 + r * s + s / 2;
    o += `<g transform="translate(${dx} ${dy}) rotate(${rot} ${cx} ${cy})"><path d="${d}" fill="#03161d" opacity=".35" transform="translate(3 6)"/>` +
      `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${pic}</g><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"/></g>`;
  });
  return o;
}

/* ---------- 20. Ludo: the game's real board layout, tokens on the track and a die ---------- */
function ludo() {
  const COLS = ["#FF5E7E", "#B6EE2E", "#FFC93C", "#3FB2F5"], DARK = ["#B8264A", "#4E8A12", "#B9820C", "#14709F"];
  const BASE = [[0, 9], [0, 0], [9, 0], [9, 9]], START = [39, 0, 13, 26];
  const LOOPC = [];
  for (let x = 1; x <= 5; x++) LOOPC.push([x, 6]);
  for (let y = 5; y >= 0; y--) LOOPC.push([6, y]);
  LOOPC.push([7, 0]);
  for (let y = 0; y <= 5; y++) LOOPC.push([8, y]);
  for (let x = 9; x <= 14; x++) LOOPC.push([x, 6]);
  LOOPC.push([14, 7]);
  for (let x = 14; x >= 9; x--) LOOPC.push([x, 8]);
  for (let y = 9; y <= 14; y++) LOOPC.push([8, y]);
  LOOPC.push([7, 14]);
  for (let y = 14; y >= 9; y--) LOOPC.push([6, y]);
  for (let x = 5; x >= 0; x--) LOOPC.push([x, 8]);
  LOOPC.push([0, 7], [0, 6]);
  const LANE = [[[7, 13], [7, 12], [7, 11], [7, 10], [7, 9]], [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7]], [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5]], [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7]]];
  const STARS = new Set(START.map((s) => (s + 8) % 52));
  const k = 17.6, x0 = 200 - 7.5 * k, y0 = 48;
  const X = (c) => x0 + c * k, Y = (r) => y0 + r * k;
  let o = sh(200, 346, 150, 16) + slab(x0 - 8, y0 - 8, 15 * k + 16, 15 * k + 16, 18, "#0E5566", "#062E39", 7);
  o += `<rect x="${x0}" y="${y0}" width="${15 * k}" height="${15 * k}" rx="10" fill="#F6F1E3"/>`;
  BASE.forEach(([c, r], i) => {
    o += `<rect x="${X(c) + 1}" y="${Y(r) + 1}" width="${6 * k - 2}" height="${6 * k - 2}" rx="9" fill="${COLS[i]}"/>`;
    o += `<rect x="${X(c + 0.9)}" y="${Y(r + 0.9)}" width="${4.2 * k}" height="${4.2 * k}" rx="10" fill="#fff"/>`;
    [[1.9, 1.9], [4.1, 1.9], [1.9, 4.1], [4.1, 4.1]].forEach(([u, v]) => (o += `<circle cx="${X(c + u)}" cy="${Y(r + v)}" r="${0.62 * k}" fill="${COLS[i]}" opacity=".3"/>`));
  });
  const startSeat = new Map(START.map((a, s) => [a, s]));
  LOOPC.forEach(([c, r], i) => {
    const seat = startSeat.get(i);
    o += `<rect x="${X(c) + 0.8}" y="${Y(r) + 0.8}" width="${k - 1.6}" height="${k - 1.6}" rx="2.5" fill="${seat !== undefined ? COLS[seat] : "#fff"}" stroke="${seat !== undefined ? DARK[seat] : "#D8CFB8"}" stroke-width="1"/>`;
    if (STARS.has(i)) o += `<path d="${star(X(c + 0.5), Y(r + 0.5), k * 0.34)}" fill="none" stroke="#8C8470" stroke-width="1.3" stroke-linejoin="round"/>`;
    if (seat !== undefined) o += `<path d="${star(X(c + 0.5), Y(r + 0.5), k * 0.32)}" fill="#fff" opacity=".9"/>`;
  });
  LANE.forEach((cells, s) => cells.forEach(([c, r]) => (o += `<rect x="${X(c) + 0.8}" y="${Y(r) + 0.8}" width="${k - 1.6}" height="${k - 1.6}" rx="2.5" fill="${COLS[s]}" stroke="${DARK[s]}" stroke-width="1"/>`)));
  const cx = X(7.5), cy = Y(7.5);
  o += `<path d="M${X(6)} ${Y(9)} L${X(9)} ${Y(9)} L${cx} ${cy}Z" fill="${COLS[0]}"/><path d="M${X(6)} ${Y(6)} L${X(6)} ${Y(9)} L${cx} ${cy}Z" fill="${COLS[1]}"/>`;
  o += `<path d="M${X(6)} ${Y(6)} L${X(9)} ${Y(6)} L${cx} ${cy}Z" fill="${COLS[2]}"/><path d="M${X(9)} ${Y(6)} L${X(9)} ${Y(9)} L${cx} ${cy}Z" fill="${COLS[3]}"/>`;
  const tok = (c, r, s, z = 0.42) => {
    const tx = X(c + 0.5), ty = Y(r + 0.5), rr = k * z;
    return `<circle cx="${tx}" cy="${ty + 2.5}" r="${rr}" fill="${DARK[s]}"/><circle cx="${tx}" cy="${ty}" r="${rr}" fill="${COLS[s]}"/><circle cx="${f(tx - rr * 0.3)}" cy="${f(ty - rr * 0.35)}" r="${f(rr * 0.3)}" fill="#fff" opacity=".65"/>`;
  };
  // tokens still at home in their ponds
  const pond = (s, n) => [[1.9, 1.9], [4.1, 1.9], [1.9, 4.1], [4.1, 4.1]].slice(0, n).map(([u, v]) => tok(BASE[s][0] + u - 0.5, BASE[s][1] + v - 0.5, s, 0.62)).join("");
  o += pond(0, 2) + pond(1, 3) + pond(2, 2) + pond(3, 3);
  // tokens out on the track (loop squares) and one in its home lane
  const at = (i, s) => tok(LOOPC[i][0], LOOPC[i][1], s);
  o += at(44, 0) + at(5, 1) + at(18, 2) + at(30, 3) + at(23, 0) + tok(7, 3, 2);
  // the die
  o += `<g transform="translate(316 306) rotate(-14)">${sh(4, 44, 44, 10)}<rect x="-36" y="-34" width="72" height="72" rx="17" fill="#D2C09B"/><rect x="-36" y="-40" width="72" height="72" rx="17" fill="${CREAM}"/>` +
    [[-16, -21], [16, -21], [0, -4], [-16, 13], [16, 13]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${INK}"/>`).join("") + `</g>`;
  return o;
}

/* ---------- 21. Reversi: lily pads against lotus flowers, from real legal moves ---------- */
function reversiBoard() {
  const b = Array.from({ length: 8 }, () => Array(8).fill(0));
  b[3][3] = b[4][4] = 2; b[3][4] = b[4][3] = 1;
  const D = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  const flips = (r, c, p) => {
    if (b[r][c]) return [];
    const out = [];
    for (const [dr, dc] of D) {
      const run = [];
      let y = r + dr, x = c + dc;
      while (y >= 0 && x >= 0 && y < 8 && x < 8 && b[y][x] === 3 - p) { run.push([y, x]); y += dr; x += dc; }
      if (run.length && y >= 0 && x >= 0 && y < 8 && x < 8 && b[y][x] === p) out.push(...run);
    }
    return out;
  };
  const R = rng(3);
  let p = 1;
  for (let m = 0; m < 16; m++) {
    const moves = [];
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const fl = flips(r, c, p); if (fl.length) moves.push([r, c, fl]); }
    if (!moves.length) break;
    const [r, c, fl] = moves[Math.floor(R() * moves.length)];
    b[r][c] = p; fl.forEach(([y, x]) => (b[y][x] = p));
    p = 3 - p;
  }
  const hints = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (flips(r, c, p).length) hints.push([r, c]);
  return { b, hints, p };
}
function lotus(cx, cy, r) {
  let o = `<circle cx="${cx}" cy="${cy + 3}" r="${r}" fill="#C2275F"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFB3CF"/>`;
  for (let k = 0; k < 6; k++) o += `<ellipse cx="${cx}" cy="${f(cy - r * 0.45)}" rx="${f(r * 0.3)}" ry="${f(r * 0.5)}" fill="#FF7AA8" transform="rotate(${k * 60} ${cx} ${cy})"/>`;
  return o + `<circle cx="${cx}" cy="${cy}" r="${f(r * 0.28)}" fill="#FFD84A"/>`;
}
function reversi() {
  const { b, hints } = reversiBoard();
  const s = 34, x0 = 64, y0 = 52;
  let o = sh(200, 346, 150, 16) + slab(x0 - 10, y0 - 10, 8 * s + 20, 8 * s + 20, 18, "#8A6234", "#4A3118", 8);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++)
    o += `<rect x="${x0 + c * s + 1.5}" y="${y0 + r * s + 1.5}" width="${s - 3}" height="${s - 3}" rx="6" fill="${(r + c) % 2 ? "#18798A" : "#2394A3"}"/>`;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const cx = x0 + c * s + s / 2, cy = y0 + r * s + s / 2;
    if (b[r][c] === 1) o += pad(cx, cy, 13, "#6CC24A", "#2F7A1E", -0.8 + ((r + c) % 4));
    else if (b[r][c] === 2) o += lotus(cx, cy, 13);
  }
  hints.forEach(([r, c]) => (o += `<circle cx="${x0 + c * s + s / 2}" cy="${y0 + r * s + s / 2}" r="4.5" fill="${LIME}" opacity=".95"/>`));
  return o;
}

/* ---------- 22. Water Sort: glass jars with coloured layers ---------- */
function watersort() {
  const P = { r: ["#EF4A5A", "heart"], y: ["#FFD23F", "star"], b: ["#3D6BFF", "drop"], g: ["#2FAE5A", "leaf"] };
  // four of each colour across the jars, one jar empty
  const jars = ["rbyr", "gyb", "ygrb", "gg", "byr", ""];
  const w = 44, unit = 40, gap = 14, n = jars.length, x0 = 200 - (n * w + (n - 1) * gap) / 2, top = 104, H = unit * 4 + 18;
  let o = sh(200, 346, 170, 16);
  jars.forEach((j, i) => {
    const x = x0 + i * (w + gap), lift = i === 1 ? -22 : 0, y = top + lift;
    const id = U("jar");
    const shape = `M${x} ${y} H${x + w} V${y + H - w / 2} A${w / 2} ${w / 2} 0 0 1 ${x} ${y + H - w / 2}Z`;
    o += `<clipPath id="${id}"><path d="${shape}"/></clipPath>`;
    o += `<path d="${shape}" fill="#0A3442" opacity=".85"/>`;
    o += `<g clip-path="url(#${id})">`;
    [...j].forEach((ch, k) => {
      const yy = y + H - (k + 1) * unit, [col] = P[ch];
      o += `<rect x="${x}" y="${yy}" width="${w}" height="${unit + 1}" fill="${col}"/><rect x="${x + w - 9}" y="${yy}" width="9" height="${unit + 1}" fill="#000" opacity=".12"/>`;
      const cx = x + w / 2, cy = yy + unit / 2 + (k === 0 ? -4 : 0);
      const icon = { heart: `<path d="${SUIT.h}" transform="translate(${cx - 8} ${cy - 7}) scale(.8)" fill="#fff" opacity=".85"/>`, star: `<path d="${star(cx, cy, 9)}" fill="#fff" opacity=".85"/>`, drop: `<path d="M${cx} ${cy - 9} C${cx + 8} ${cy} ${cx + 7} ${cy + 8} ${cx} ${cy + 8} C${cx - 7} ${cy + 8} ${cx - 8} ${cy} ${cx} ${cy - 9}Z" fill="#fff" opacity=".85"/>`, leaf: `<path d="M${cx - 8} ${cy + 7} C${cx - 8} ${cy - 7} ${cx} ${cy - 8} ${cx + 8} ${cy - 8} C${cx + 8} ${cy} ${cx} ${cy + 8} ${cx - 8} ${cy + 7}Z" fill="#fff" opacity=".85"/>`, moon: `<path d="M${cx + 3} ${cy - 9} A9 9 0 1 0 ${cx + 3} ${cy + 9} A7 7 0 1 1 ${cx + 3} ${cy - 9}Z" fill="#fff" opacity=".85"/>`, flower: [0, 1, 2, 3, 4].map((q) => `<circle cx="${f(cx + Math.cos(q * 1.2566 - 1.57) * 5)}" cy="${f(cy + Math.sin(q * 1.2566 - 1.57) * 5)}" r="3.8" fill="#fff" opacity=".85"/>`).join("") }[P[ch][1]];
      o += icon;
    });
    o += `</g>`;
    o += `<path d="${shape}" fill="none" stroke="#DFF6F7" stroke-width="3.5" opacity=".9"/>`;
    o += `<rect x="${x - 5}" y="${y - 6}" width="${w + 10}" height="9" rx="4.5" fill="#DFF6F7"/>`;
    o += `<rect x="${x + 6}" y="${y + 10}" width="5" height="${H - 40}" rx="2.5" fill="#fff" opacity=".45"/>`;
    if (i === 1) o += `<path d="M${x + w / 2} ${y - 18} l-7 -9 h14Z" fill="${LIME}"/>`;
  });
  return o;
}

/* ---------- 23. Nonograms: clues around the grid, a heart appearing ---------- */
function nonograms() {
  const pic = [".##.##.", "#######", "#######", "#######", ".#####.", "..###..", "...#..."];
  const state = [".##.##.", "#######", "#######", "##?????", "x#???#x", "xx???xx", "xxx?xxx"];
  const N = 7, s = 32, cw = 46, chh = 46;
  const x0 = 200 - (N * s + cw) / 2 + cw, y0 = 48 + chh;
  const runs = (line) => { const out = []; let n = 0; for (const ch of line + ".") { if (ch === "#") n++; else if (n) { out.push(n); n = 0; } } return out.length ? out : [0]; };
  const rowC = pic.map(runs), colC = Array.from({ length: N }, (_, c) => runs(pic.map((l) => l[c]).join("")));
  let o = sh(200, 346, 150, 16) + slab(x0 - cw - 10, y0 - chh - 10, N * s + cw + 20, N * s + chh + 20, 18, "#FFFAF0", CREAM_D, 7);
  o += `<rect x="${x0 - cw}" y="${y0 + 3 * s}" width="${cw + N * s}" height="${s}" fill="#E6F9B0"/>`;
  o += `<rect x="${x0 + 3 * s}" y="${y0 - chh}" width="${s}" height="${chh + N * s}" fill="#E6F9B0"/>`;
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const x = x0 + c * s, y = y0 + r * s, ch = state[r][c];
    if (ch === "#") o += `<rect x="${x + 2}" y="${y + 2}" width="${s - 4}" height="${s - 4}" rx="4" fill="#17485A"/>`;
    if (ch === "x") o += `<path d="M${x + 10} ${y + 10} L${x + s - 10} ${y + s - 10} M${x + s - 10} ${y + 10} L${x + 10} ${y + s - 10}" stroke="#9BB3BD" stroke-width="3" stroke-linecap="round"/>`;
  }
  for (let k = 0; k <= N; k++) {
    const thick = k === 0 || k === N, col = thick ? INK : "#BCD3D9";
    o += `<path d="M${x0 + k * s} ${y0 - (thick ? 0 : 0)} V${y0 + N * s} M${x0} ${y0 + k * s} H${x0 + N * s}" stroke="${col}" stroke-width="${thick ? 2.4 : 1.2}"/>`;
  }
  const done = (r) => state[r] === pic[r];
  rowC.forEach((cl, r) => cl.forEach((n, i) => (o += T(x0 - 12 - (cl.length - 1 - i) * 17, y0 + r * s + s / 2 + 1, n, 17, done(r) ? "#9BB3BD" : "#0A1F2B"))));
  colC.forEach((cl, c) => cl.forEach((n, i) => (o += T(x0 + c * s + s / 2, y0 - 13 - (cl.length - 1 - i) * 18, n, 17, "#0A1F2B"))));
  return o;
}

/* ---------- 24. Dominoes: a line of play with a double across it, and your hand ---------- */
const PIPS = { 0: [], 1: [[0.5, 0.5]], 2: [[0.27, 0.27], [0.73, 0.73]], 3: [[0.25, 0.25], [0.5, 0.5], [0.75, 0.75]], 4: [[0.27, 0.27], [0.73, 0.27], [0.27, 0.73], [0.73, 0.73]], 5: [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]], 6: [[0.27, 0.22], [0.73, 0.22], [0.27, 0.5], [0.73, 0.5], [0.27, 0.78], [0.73, 0.78]] };
function domino(x, y, a, b, u, vertical, glow = false) {
  const w = vertical ? u : 2 * u, h = vertical ? 2 * u : u;
  let o = `<rect x="${x}" y="${y + 3}" width="${w}" height="${h}" rx="${u * 0.2}" fill="#C9B58A"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${u * 0.2}" fill="${CREAM}"/>`;
  if (glow) o += `<rect x="${x - 2}" y="${y - 2}" width="${w + 4}" height="${h + 7}" rx="${u * 0.24}" fill="none" stroke="${LIME}" stroke-width="3.5"/>`;
  o += vertical ? `<path d="M${x + u * 0.18} ${y + u} H${x + u * 0.82}" stroke="#C9B58A" stroke-width="2"/>` : `<path d="M${x + u} ${y + u * 0.18} V${y + u * 0.82}" stroke="#C9B58A" stroke-width="2"/>`;
  const half = (v, hx, hy) => PIPS[v].map(([px, py]) => `<circle cx="${f(hx + px * u)}" cy="${f(hy + py * u)}" r="${f(u * 0.085)}" fill="${INK}"/>`).join("");
  return o + half(a, x, y) + (vertical ? half(b, x, y + u) : half(b, x + u, y));
}
function dominoes() {
  const u = 34;
  let o = sh(200, 346, 170, 16) + slab(22, 64, 356, 250, 22, "#1F6E5A", "#0E4A3C", 7);
  // line of play, every touching end matches: 3|5 5|5 5|2 2|6 6|1
  let x = 37;
  const y = 112;
  o += domino(x, y, 3, 5, u, false); x += 2 * u + 4;
  o += domino(x, y - u / 2, 5, 5, u, true); x += u + 4;
  o += domino(x, y, 5, 2, u, false); x += 2 * u + 4;
  o += domino(x, y, 2, 6, u, false); x += 2 * u + 4;
  o += domino(x, y, 6, 1, u, false);
  // your hand: the 1|4 can go on the open 1
  const hand = [[1, 4, true], [0, 2], [6, 6], [4, 3]];
  hand.forEach(([a, b, g], i) => {
    const hx = 105 + i * (u + 18), hy = 212 - (g ? 14 : 0);
    o += domino(hx, hy, a, b, u, true, g);
  });
  return o;
}

/* ---------- 25. Space Rocks: Hops' lily-pad ship firing at a big rock in the night sky, a saucer above ---------- */
function rockShape(cx, cy, R, seed, face, dark, light) {
  const rnd = rng(seed), n = 11, pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, k = 0.8 + rnd() * 0.28;
    pts.push([Math.cos(a) * R * k, Math.sin(a) * R * k]);
  }
  const d = (ox, oy) => {
    const mid = (i) => [(pts[i % n][0] + pts[(i + 1) % n][0]) / 2, (pts[i % n][1] + pts[(i + 1) % n][1]) / 2];
    let s = `M${f(cx + ox + mid(0)[0])} ${f(cy + oy + mid(0)[1])}`;
    for (let i = 1; i <= n; i++) s += ` Q${f(cx + ox + pts[i % n][0])} ${f(cy + oy + pts[i % n][1])} ${f(cx + ox + mid(i)[0])} ${f(cy + oy + mid(i)[1])}`;
    return s + "Z";
  };
  const id = U("rk");
  let o = `<path d="${d(R * 0.06, R * 0.12)}" fill="${dark}"/><path d="${d(0, 0)}" fill="${face}"/>`;
  o += `<clipPath id="${id}"><path d="${d(0, 0)}"/></clipPath><g clip-path="url(#${id})">` +
    `<ellipse cx="${f(cx - R * 0.28)}" cy="${f(cy - R * 0.36)}" rx="${f(R * 0.62)}" ry="${f(R * 0.4)}" fill="${light}" opacity=".55" transform="rotate(-28 ${f(cx - R * 0.28)} ${f(cy - R * 0.36)})"/>`;
  for (const [x, y, r] of R > 30 ? [[0.25, 0.2, 0.22], [-0.35, 0.28, 0.15], [0.05, -0.38, 0.12]] : [[0.2, 0.15, 0.26]])
    o += `<circle cx="${f(cx + x * R)}" cy="${f(cy + y * R)}" r="${f(r * R)}" fill="${dark}" opacity=".6"/>`;
  return o + `</g>`;
}
function spacerocks() {
  let o = sh(200, 346, 160, 16) + slab(30, 44, 340, 290, 26, "#17305C", "#0B1734", 8);
  const id = U("sky");
  o += `<clipPath id="${id}"><rect x="30" y="44" width="340" height="290" rx="26"/></clipPath><g clip-path="url(#${id})">`;
  o += `<rect x="30" y="250" width="340" height="84" fill="#1A4A6A" opacity=".55"/>`;
  o += glowAt(110, 150, 80, "#7B4FD6", 0.35, 34) + glowAt(300, 250, 90, "#1FD1C1", 0.22, 36) + glowAt(250, 90, 60, "#FF6B9E", 0.18, 30);
  const r = rng(77);
  for (let i = 0; i < 40; i++) o += `<circle cx="${f(36 + r() * 330)}" cy="${f(50 + r() * 270)}" r="${f(0.8 + r() * r() * 2.6)}" fill="${CREAM}" opacity="${f(0.45 + r() * 0.5)}"/>`;
  // crescent moon
  o += `<circle cx="318" cy="92" r="22" fill="#FFF3C4"/><circle cx="329" cy="85" r="19" fill="#17305C"/>`;
  // rocks: a big one breaking, medium and small ones drifting
  o += rockShape(282, 168, 46, 5, "#9C8FC4", "#6D5F9C", "#C2B8E6");
  o += rockShape(96, 102, 26, 9, "#B49A86", "#7F6656", "#D8C2AF");
  o += rockShape(300, 278, 24, 13, "#B49A86", "#7F6656", "#D8C2AF");
  o += rockShape(78, 270, 13, 21, "#E2B866", "#A97F2C", "#F7DA98");
  o += rockShape(214, 86, 12, 3, "#E2B866", "#A97F2C", "#F7DA98");
  // chips flying off where the shot lands
  for (const [x, y, a] of [[236, 150, 20], [244, 186, -30], [228, 170, 60]])
    o += `<path d="M${x - 6} ${y - 4} L${x + 6} ${y - 3} L${x + 2} ${y + 6}Z" fill="#C2B8E6" transform="rotate(${a} ${x} ${y})"/>`;
  o += glowAt(240, 168, 26, "#FFE6A0", 0.7, 10) + `<circle cx="240" cy="168" r="10" fill="none" stroke="#FFF3C4" stroke-width="3" opacity=".8"/>` + sparkle(240, 168, 12, "#FFF6C8");
  // the shots: lime seeds with a glow trail, from the ship to the rock
  for (const [x, y] of [[214, 182], [184, 198]])
    o += `<path d="M${x} ${y} L${x - 16} ${y + 9}" stroke="${LIME}" stroke-width="8" stroke-linecap="round" opacity=".35"/><circle cx="${x}" cy="${y}" r="5.5" fill="${LIME}"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="2" fill="#fff"/>`;
  // a happy saucer
  const sx = 150, sy = 70;
  o += `<path d="M${sx - 15} ${sy - 4} A15 15 0 0 1 ${sx + 15} ${sy - 4}Z" fill="#8FE8FF" opacity=".9"/>` +
    `<circle cx="${sx - 5}" cy="${sy - 10}" r="2" fill="#06151E"/><circle cx="${sx + 5}" cy="${sy - 10}" r="2" fill="#06151E"/>` +
    `<ellipse cx="${sx}" cy="${sy + 5}" rx="30" ry="10" fill="#5A2DB0"/><ellipse cx="${sx}" cy="${sy + 1}" rx="30" ry="10" fill="#A673FF"/>` +
    [-16, -5, 6, 17].map((dx) => `<circle cx="${sx + dx}" cy="${sy + 2}" r="2.6" fill="#FFE36B"/>`).join("");
  o += `</g>`;
  // the ship, pointing up and to the right: cream hull, lime nose, teal fins, a glowing window, flame behind
  const cx = 140, cy = 228, a = -28;
  o += glowAt(cx - 46, cy + 22, 26, "#FFB52E", 0.6, 10);
  o += `<g transform="translate(${cx} ${cy}) rotate(${a}) scale(1.3)">` +
    `<path d="M-30 -9 Q-66 0 -30 9Z" fill="#FFB52E"/><path d="M-30 -5 Q-50 0 -30 5Z" fill="#FFF3C4"/>` +
    `<path d="M-14 -12 L-30 -26 L-26 -8Z M-14 12 L-30 26 L-26 8Z" fill="#1FD1C1"/><path d="M-14 12 L-30 26 L-26 8Z" fill="#14A89B"/>` +
    `<path d="M-28 -12 H14 Q40 -10 46 0 Q40 10 14 12 H-28 Q-34 0 -28 -12Z" fill="#14303A" opacity=".35" transform="translate(0 3)"/>` +
    `<path d="M-28 -12 H14 Q40 -10 46 0 Q40 10 14 12 H-28 Q-34 0 -28 -12Z" fill="${CREAM}"/>` +
    `<path d="M22 -10.4 Q40 -9 46 0 Q40 9 22 10.4Z" fill="${LIME}"/>` +
    `<path d="M-22 -8 H12" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>` +
    `<circle cx="2" cy="0" r="6.5" fill="#0B4E66"/><circle cx="2" cy="0" r="5" fill="#8FE8FF"/><circle cx="0.4" cy="-1.6" r="1.6" fill="#fff"/>` +
    `</g>`;
  return o;
}
/* ---------- 25. Mini Golf: a lily-pad green with a windmill, a log, a pond and a bank shot to the flag ---------- */
function minigolf() {
  const GR = "#7FD15A", GR_D = "#3F8A2A", STONE = "#9FB0B5", STONE_D = "#4F5D63";
  let o = sh(200, 346, 160, 16) + `<g transform="rotate(-4 200 200)">`;
  // stone rim, then the green
  o += slab(58, 46, 284, 288, 34, STONE, STONE_D, 9);
  o += slab(74, 62, 252, 256, 24, GR, GR_D, 5);
  for (let k = 0; k < 8; k++) o += `<rect x="74" y="${62 + k * 32}" width="252" height="16" fill="#74C650" opacity="${k ? 0.9 : 0}"/>`;
  o += `<rect x="74" y="62" width="252" height="256" rx="24" fill="none" stroke="${GR}" stroke-width="2"/>`;
  // pond hazard on the left with a ripple
  o += `<path d="M74 196 C74 168 92 158 112 160 C138 162 146 186 140 208 C134 232 104 240 86 232 C78 228 74 220 74 210Z" fill="#1A8C99"/>`;
  o += `<path d="M74 192 C74 166 92 154 112 156 C136 158 144 182 138 204 C132 226 104 234 86 226 C78 222 74 214 74 204Z" fill="#3FC4CF"/>`;
  o += `<path d="M92 190 q12 -6 24 0 M100 208 q10 -5 20 0" stroke="#EEF6EE" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>`;
  // sand trap bottom right
  o += `<ellipse cx="286" cy="292" rx="34" ry="16" fill="#D9B05A"/><ellipse cx="286" cy="289" rx="34" ry="16" fill="#F2D690"/>`;
  // the log, gliding across the middle
  o += sh(232, 214, 50, 7, 0.3) + `<rect x="184" y="194" width="96" height="22" rx="11" fill="#7A4A22"/><rect x="184" y="192" width="96" height="16" rx="8" fill="#A8692F"/>`;
  o += `<path d="M206 194 l4 18 M230 194 l4 18 M254 194 l4 18" stroke="#6B3D17" stroke-width="2.4" opacity=".6"/>`;
  o += `<circle cx="195" cy="203" r="9" fill="#E9C48A"/><circle cx="195" cy="203" r="4.5" fill="none" stroke="#B07A3A" stroke-width="1.6"/>`;
  // windmill tower on the top-left with spinning sails
  const wx = 132, wy = 112;
  o += sh(wx + 4, wy + 30, 30, 8, 0.3);
  [0.35, 0.35 + Math.PI / 2, 0.35 + Math.PI, 0.35 + Math.PI * 1.5].forEach((a) => {
    o += `<g transform="translate(${wx} ${wy}) rotate(${f((a * 180) / Math.PI)})"><rect x="0" y="-3" width="58" height="6" rx="2" fill="#7A4A22"/><rect x="16" y="-14" width="42" height="13" rx="2" fill="${CREAM}"/>` +
      `<path d="M26 -14 v13 M36 -14 v13 M46 -14 v13" stroke="#B07A3A" stroke-width="1.6"/></g>`;
  });
  o += `<circle cx="${wx}" cy="${wy + 2}" r="15" fill="#B23A06"/><circle cx="${wx}" cy="${wy}" r="15" fill="#FF6B2C"/><circle cx="${wx}" cy="${wy}" r="5" fill="#B23A06"/>`;
  // cup and flag
  const cx = 262, cy = 108;
  o += `<ellipse cx="${cx}" cy="${cy}" rx="17" ry="13" fill="#EEF6EE" opacity=".8"/><ellipse cx="${cx}" cy="${cy}" rx="14" ry="10" fill="#0D2A24"/>`;
  o += `<rect x="${cx - 2}" y="${cy - 66}" width="4" height="66" rx="2" fill="${CREAM}"/>`;
  o += `<path d="M${cx + 2} ${cy - 66} C${cx + 22} ${cy - 64} ${cx + 30} ${cy - 56} ${cx + 44} ${cy - 54} L${cx + 2} ${cy - 40}Z" fill="${LIME}"/>`;
  // a bank shot: ball → right rail → past the log → cup
  const bx = 176, by = 278, kx = 318, ky = 236;
  o += `<path d="M${bx} ${by} L${kx} ${ky} L${cx + 6} ${cy + 14}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 13" opacity=".95"/>`;
  o += sh(bx + 3, by + 12, 13, 4, 0.35) + `<circle cx="${bx}" cy="${by}" r="13" fill="#D7DDD9"/><circle cx="${bx}" cy="${by - 1.5}" r="12" fill="#fff"/>` +
    `<circle cx="${bx - 4}" cy="${by - 5}" r="3.5" fill="#fff"/><circle cx="${bx + 3}" cy="${by + 2}" r="1.6" fill="#C9D1CC"/><circle cx="${bx - 3}" cy="${by + 3}" r="1.6" fill="#C9D1CC"/>`;
  return o + `</g>`;
}
/* ---------- 25. Brick Breaker: shell bricks over the water, a pearl bouncing off a log ---------- */
/* the earlier lake cover, kept for reference */
function brickbreakerLake() {
  const x0 = 58, y0 = 46, W = 284, Hh = 290, cols = 7, bw = (W - 20) / cols, bh = 25;
  let o = sh(200, 346, 160, 16) + slab(x0, y0, W, Hh, 24, "#3FC4CF", "#1A8C99", 8);
  o += `<rect x="${x0}" y="${y0}" width="${W}" height="${Hh}" rx="24" fill="#9AEAEC" opacity=".35"/>`;
  // deep water strip at the bottom of the field
  o += `<path d="M${x0} ${y0 + Hh - 34} q 35 -7 71 0 t 71 0 t 71 0 t 71 0 V${y0 + Hh - 24} q0 24 -24 24 H${x0 + 24} q-24 0 -24 -24Z" fill="#1786A3"/>`;
  const SH = [["#FF9DBE", "#E0457B", "#A82A5A"], ["#FFE08A", "#F5B523", "#B67A0C"], ["#C8F07A", "#7CC63C", "#3F7F1C"], ["#9BEBFA", "#33B9DD", "#17708F"], ["#D6C6FF", "#9A7BF0", "#5E43B3"]];
  // rows: s = stone, i = ice, g = golden shell, 0-4 shells, . = broken
  const rows = ["sssssss", "00g0000", "1111.11", "222..22", "3.3...4"];
  const shell = (x, y, c) => {
    const [l, m, d] = c;
    let s = `<rect x="${f(x)}" y="${f(y + 3)}" width="${f(bw - 4)}" height="${bh - 3}" rx="7" fill="${d}"/>` +
      `<rect x="${f(x)}" y="${f(y)}" width="${f(bw - 4)}" height="${bh - 3}" rx="7" fill="${m}"/>` +
      `<rect x="${f(x)}" y="${f(y)}" width="${f(bw - 4)}" height="${f((bh - 3) * 0.5)}" rx="6" fill="${l}" opacity=".75"/>`;
    const cx = x + (bw - 4) / 2;
    for (let k = -2; k <= 2; k++) s += `<path d="M${f(cx + k * 2.4)} ${f(y + bh - 6)} L${f(cx + k * 7)} ${f(y + 3)}" stroke="${d}" stroke-width="1.6" opacity=".5" stroke-linecap="round"/>`;
    return s;
  };
  rows.forEach((row, r) => [...row].forEach((ch, c) => {
    if (ch === ".") return;
    const x = x0 + 12 + c * bw, y = y0 + 22 + r * (bh + 3);
    if (ch === "s") {
      o += `<rect x="${f(x)}" y="${f(y + 3)}" width="${f(bw - 4)}" height="${bh - 3}" rx="8" fill="#5F6F75"/><rect x="${f(x)}" y="${f(y)}" width="${f(bw - 4)}" height="${bh - 3}" rx="8" fill="#B9C6CA"/>`;
      o += `<circle cx="${f(x + 9)}" cy="${f(y + 7)}" r="1.6" fill="#7D8C92"/><circle cx="${f(x + 20)}" cy="${f(y + 10)}" r="1.4" fill="#7D8C92"/>`;
    } else if (ch === "i") {
      o += `<rect x="${f(x)}" y="${f(y + 3)}" width="${f(bw - 4)}" height="${bh - 3}" rx="4" fill="#7FCBE0"/><rect x="${f(x)}" y="${f(y)}" width="${f(bw - 4)}" height="${bh - 3}" rx="4" fill="#E6FAFF"/>`;
      o += `<path d="M${f(x + 6)} ${f(y + 13)} L${f(x + 13)} ${f(y + 4)} M${f(x + 12)} ${f(y + 14)} L${f(x + 17)} ${f(y + 7)}" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`;
    } else if (ch === "g") {
      o += shell(x, y, ["#FFF3B0", "#FFCC3A", "#C98A10"]) + `<circle cx="${f(x + (bw - 4) / 2)}" cy="${f(y + 8)}" r="5" fill="#fff"/>`;
    } else o += shell(x, y, SH[+ch]);
  }));
  // shards flying from the brick just broken
  const bx = x0 + 12 + 4 * bw + 16, by = y0 + 22 + 2 * (bh + 3) + 10;
  [[-16, -6, "#FFE08A"], [14, -10, "#F5B523"], [-8, 14, "#FFE08A"], [18, 10, "#B67A0C"]].forEach(([dx, dy, col], i) =>
    (o += `<rect x="${bx + dx}" y="${by + dy}" width="7" height="5" rx="1.5" fill="${col}" transform="rotate(${i * 37} ${bx + dx} ${by + dy})"/>`));
  // the pearl's path: up from the log, off the bricks
  const lx = 188, ly = 300, px = 232, py = 214;
  o += `<path d="M${lx + 8} ${ly - 12} L${px} ${py} L${bx - 2} ${by + 22}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="1 11" stroke-linecap="round" opacity=".9"/>`;
  o += `<circle cx="${px + 2}" cy="${py + 3}" r="11" fill="#0B4E66" opacity=".25"/><circle cx="${px}" cy="${py}" r="11" fill="#E9DDF7"/><circle cx="${px - 1}" cy="${py - 1}" r="9" fill="#FFFFFF"/><circle cx="${px - 4}" cy="${py - 4}" r="3" fill="#fff"/><path d="M${px + 5} ${py + 6} a 9 9 0 0 0 5 -8" stroke="#C3B2E2" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  // a power-up bubble drifting down
  const ux = 110, uy = 246;
  o += `<circle cx="${ux}" cy="${uy}" r="14" fill="#FF7AA8"/><circle cx="${ux}" cy="${uy - 1.5}" r="12.5" fill="#FFC1D6"/>` +
    [[-4.5, 2.5], [4.5, 2.5], [0, -4]].map(([dx, dy]) => `<circle cx="${ux + dx}" cy="${uy + dy}" r="3" fill="${INK}"/>`).join("") +
    `<ellipse cx="${ux - 6}" cy="${uy - 7}" rx="3.5" ry="2" fill="#fff" opacity=".8" transform="rotate(-35 ${ux - 6} ${uy - 7})"/>`;
  // the log paddle with a little lily pad
  o += sh(lx + 4, ly + 16, 44, 6, 0.3);
  o += `<rect x="${lx - 44}" y="${ly + 3}" width="96" height="20" rx="10" fill="#6B3F18"/><rect x="${lx - 44}" y="${ly}" width="96" height="20" rx="10" fill="#A86A33"/>`;
  o += `<path d="M${lx - 26} ${ly + 7} H${lx + 20} M${lx - 18} ${ly + 13} H${lx + 30}" stroke="#7A4A22" stroke-width="2" stroke-linecap="round"/>`;
  o += `<ellipse cx="${lx - 36}" cy="${ly + 10}" rx="6" ry="8.5" fill="#E8B97E"/><ellipse cx="${lx - 36}" cy="${ly + 10}" rx="3" ry="4.5" fill="none" stroke="#B07A40" stroke-width="1.5"/>`;
  o += `<ellipse cx="${lx + 44}" cy="${ly + 10}" rx="6" ry="8.5" fill="#E8B97E"/><ellipse cx="${lx + 44}" cy="${ly + 10}" rx="3" ry="4.5" fill="none" stroke="#B07A40" stroke-width="1.5"/>`;
  o += pad(lx + 18, ly - 2, 8, "#7FD05A", "#3F8C1E", -0.9);
  return o;
}

/* ---------- 25. Pinball: a lake table from above, lotus bumpers, lime flippers, the ball in flight ---------- */
function pinball() {
  // Midnight Lake, up close and tilted: the flipper has just fired, the ball is rocketing off a lantern bumper
  // with the lighthouse beam sweeping across the night table
  const bg = U("pb"), gl = U("pg"), beam = U("pm"), clip = U("pc"), lan = U("pl");
  let o = `<defs><linearGradient id="${bg}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#071433"/><stop offset=".55" stop-color="#123E6E"/><stop offset="1" stop-color="#168A82"/></linearGradient>` +
    `<radialGradient id="${gl}"><stop offset="0" stop-color="#FFE9A0" stop-opacity=".95"/><stop offset="1" stop-color="#FFE9A0" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="${beam}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3C8" stop-opacity=".55"/><stop offset="1" stop-color="#FFF3C8" stop-opacity="0"/></linearGradient>` +
    `<radialGradient id="${lan}" cx="40%" cy="38%"><stop offset="0" stop-color="#FFF6D0"/><stop offset=".45" stop-color="#FFC93C"/><stop offset="1" stop-color="#F08A1C"/></radialGradient>` +
    `<clipPath id="${clip}"><rect x="34" y="26" width="332" height="338" rx="30"/></clipPath></defs>`;
  o += sh(200, 372, 150, 12, 0.45);
  // the tilted table: two-tone cream rail, then the night playfield
  o += `<g transform="rotate(-9 200 200)">`;
  o += `<rect x="26" y="26" width="348" height="354" rx="38" fill="#B9A77C"/><rect x="26" y="18" width="348" height="354" rx="38" fill="${CREAM}"/>`;
  o += `<g clip-path="url(#${clip})"><rect x="34" y="26" width="332" height="338" fill="url(#${bg})"/>`;
  const rr = rng(7);
  for (let i = 0; i < 26; i++) o += `<circle cx="${f(40 + rr() * 320)}" cy="${f(30 + rr() * 150)}" r="${f(0.8 + rr() * 1.5)}" fill="#fff" opacity="${f(0.35 + rr() * 0.55)}"/>`;
  // moon and the lighthouse with its beam sweeping across the table
  o += `<circle cx="96" cy="70" r="40" fill="url(#${gl})"/><circle cx="96" cy="70" r="17" fill="#FFF3C8"/><circle cx="90" cy="65" r="3" fill="#F2DFA0"/><circle cx="102" cy="76" r="2.2" fill="#F2DFA0"/>`;
  o += `<path d="M336 78 L40 196 L40 300 Z" fill="url(#${beam})"/>`;
  o += `<path d="M326 112 L331 64 H345 L350 112Z" fill="${CREAM}"/><rect x="329" y="78" width="18" height="8" fill="#FF6B2C"/><rect x="329" y="94" width="18" height="7" fill="#FF6B2C"/>` +
    `<rect x="327" y="50" width="22" height="15" rx="3" fill="#FFE27A"/><path d="M324 51 L338 36 L352 51Z" fill="#FF6B2C"/>`;
  // the lighthouse ramp sweeping up to the right, chevrons lit
  o += `<path d="M150 380 C190 300 250 210 330 120" fill="none" stroke="#BFF6EE" stroke-width="40" stroke-linecap="round" opacity=".22"/>`;
  o += `<path d="M150 380 C190 300 250 210 330 120" fill="none" stroke="#BFF6EE" stroke-width="3" opacity=".55" transform="translate(-20 0)"/><path d="M150 380 C190 300 250 210 330 120" fill="none" stroke="#BFF6EE" stroke-width="3" opacity=".55" transform="translate(20 0)"/>`;
  [[205, 290], [240, 240], [278, 190]].forEach(([x, y], i) => (o += `<path d="M${x - 10} ${y + 8} L${x} ${y - 4} L${x + 10} ${y + 8}" fill="none" stroke="${i === 2 ? LIME : "#FFB347"}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(38 ${x} ${y})"/>`));
  // the Whirlpool, half in view on the left
  o += `<circle cx="70" cy="250" r="44" fill="#0A2E4A"/>`;
  [36, 26, 16].forEach((r, i) => (o += `<path d="M${70 - r} 250 a${r} ${r} 0 0 1 ${r * 1.6} ${-r * 0.8}" fill="none" stroke="#7FE7D6" stroke-width="${3.5 - i * 0.6}" stroke-linecap="round" opacity="${0.9 - i * 0.15}"/>`));
  o += `<circle cx="70" cy="250" r="7" fill="#020B14"/>`;
  // M-O-O-N lamps along the right
  [196, 220, 244, 268].forEach((y, i) => (o += `<rect x="344" y="${y - 8}" width="8" height="16" rx="3" fill="${i < 3 ? "#FF6B2C" : "#5A3A2A"}"/>`));
  // the lantern bumper the ball just hit, with an impact burst
  o += `<path d="${star(228, 112, 74)}" fill="#FFD84A" opacity=".95"/>`;
  o += `<circle cx="228" cy="118" r="46" fill="#04121C"/><circle cx="228" cy="112" r="46" fill="#0A1A2A"/><circle cx="228" cy="112" r="46" fill="none" stroke="#2BB5B0" stroke-width="7"/>` +
    `<circle cx="228" cy="112" r="30" fill="url(#${lan})"/><circle cx="218" cy="102" r="8" fill="#fff" opacity=".85"/>`;
  [[0, 62], [40, 58], [-40, 60], [80, 56]].forEach(([a, d]) => { const t = (a - 90) * Math.PI / 180; o += `<path d="M${f(228 + Math.cos(t + 1.9) * d)} ${f(112 + Math.sin(t + 1.9) * d)} l${f(Math.cos(t + 1.9) * 14)} ${f(Math.sin(t + 1.9) * 14)}" stroke="#FFE36B" stroke-width="5" stroke-linecap="round"/>`; });
  // a second lantern cut off at the top left
  o += `<circle cx="140" cy="38" r="30" fill="#0A1A2A" stroke="#2BB5B0" stroke-width="6"/><circle cx="140" cy="38" r="18" fill="url(#${lan})"/>`;
  // drop targets
  [120, 146, 172].forEach((x, i) => (o += `<rect x="${x - 10}" y="${300 + i * 4}" width="20" height="12" rx="3" fill="${CREAM}" transform="rotate(9 ${x} ${306 + i * 4})"/><rect x="${x - 10}" y="${300 + i * 4}" width="20" height="4" rx="2" fill="#FF6B2C" transform="rotate(9 ${x} ${306 + i * 4})"/>`));
  o += `</g></g>`;
  // the flipper, big in the foreground, just fired, with swing lines
  o += `<path d="M58 352 A150 150 0 0 1 120 250" fill="none" stroke="${LIME}" stroke-width="5" stroke-linecap="round" opacity=".35"/><path d="M78 362 A130 130 0 0 1 132 274" fill="none" stroke="${LIME}" stroke-width="4" stroke-linecap="round" opacity=".25"/>`;
  o += `<g transform="translate(70 352) rotate(-34)"><path d="M0 -24 L150 -11 A11 11 0 0 1 150 11 L0 24 A24 24 0 0 1 0 -24Z" fill="#7FA61F" transform="translate(0 8)"/>` +
    `<path d="M0 -24 L150 -11 A11 11 0 0 1 150 11 L0 24 A24 24 0 0 1 0 -24Z" fill="${LIME}"/><path d="M4 -16 L138 -6" stroke="#E6FF9A" stroke-width="5" stroke-linecap="round" opacity=".7"/><circle r="8" fill="${INK}"/><circle r="3" fill="${LIME}"/></g>`;
  // the ball rocketing up, with a trail back towards the flipper tip
  [[150, 268, 9, 0.14], [162, 246, 11, 0.22], [174, 224, 13, 0.32], [186, 203, 15, 0.45]].forEach(([x, y, r, a]) => (o += `<circle cx="${x}" cy="${y}" r="${r}" fill="#DFF7FF" opacity="${a}"/>`));
  o += `<path d="M150 236 L184 176 M168 252 L204 188 M130 244 L160 192" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;
  o += `<circle cx="202" cy="180" r="21" fill="#5F7A85"/><circle cx="200" cy="176" r="20" fill="#EEF4F5"/><circle cx="193" cy="168" r="7" fill="#fff"/><path d="M186 186 A16 16 0 0 0 212 190" stroke="#B9CBD2" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  // sparkles and the score pop
  [[262, 56, 9, "#FFE36B"], [290, 150, 7, "#fff"], [176, 128, 6, LIME]].forEach(([x, y, r, c]) => (o += `<path d="${star(x, y, r)}" fill="${c}"/>`));
  o += `<g transform="rotate(-9 300 300)">` + T(300, 303, "7,500", 34, "#06202B") + T(300, 300, "7,500", 34, LIME) + `</g>`;
  return o;
}

/* ---------- 25. Whack-a-Mole: a meadow with mud holes, a mole being bonked, gold and the sleepy turtle ---------- */
function moleHole(cx, cy, s, inner = "") {
  // back of the hole, what's in it (clipped to above the front lip), then the lip
  const id = U("mh");
  return `<ellipse cx="${cx}" cy="${cy + 3 * s}" rx="${46 * s}" ry="${19 * s}" fill="#A2683C"/>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${44 * s}" ry="${17 * s}" fill="#B97B48"/>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${36 * s}" ry="${13 * s}" fill="#2A170C"/>` +
    `<clipPath id="${id}"><path d="M${cx - 60 * s} ${cy - 120 * s} H${cx + 60 * s} V${cy} A${36 * s} ${13 * s} 0 0 1 ${cx - 36 * s} ${cy} H${cx - 60 * s}Z"/></clipPath>` +
    `<g clip-path="url(#${id})">${inner}</g>` +
    `<path d="M${cx - 44 * s} ${cy} A${44 * s} ${17 * s} 0 0 0 ${cx + 44 * s} ${cy} L${cx + 36 * s} ${cy} A${36 * s} ${13 * s} 0 0 1 ${cx - 36 * s} ${cy}Z" fill="#B97B48"/>`;
}
function moleFigure(cx, cy, s, gold = false, dizzy = false, squash = 1) {
  const body = gold ? "#FFC52E" : "#8E5B3B", shade = gold ? "#E39A12" : "#6B402A", face = gold ? "#FFF1BA" : "#F3CDA4";
  let o = `<g transform="translate(${cx} ${cy}) scale(${f(s * (2 - squash))} ${f(s * squash)})">`;
  o += `<path d="M-20 14 V-28 C-20 -58 20 -58 20 -28 V14Z" fill="${body}"/>`;
  o += `<path d="M10 14 V-28 C10 -44 6 -52 2 -55 C14 -53 20 -42 20 -28 V14Z" fill="${shade}"/>`;
  o += `<ellipse cx="0" cy="-20" rx="13" ry="11" fill="${face}"/>`;
  o += `<ellipse cx="-13" cy="-25" rx="3.6" ry="2.4" fill="#FF7896" opacity=".5"/><ellipse cx="13" cy="-25" rx="3.6" ry="2.4" fill="#FF7896" opacity=".5"/>`;
  if (dizzy) o += `<path d="M-10 -38 l5 5 m0 -5 l-5 5 M5 -38 l5 5 m0 -5 l-5 5" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`;
  else o += `<circle cx="-7" cy="-34" r="3.4" fill="${INK}"/><circle cx="7" cy="-34" r="3.4" fill="${INK}"/><circle cx="-6" cy="-35.4" r="1.2" fill="#fff"/><circle cx="8" cy="-35.4" r="1.2" fill="#fff"/>`;
  o += `<ellipse cx="0" cy="-27" rx="5" ry="3.4" fill="#FF7AA8"/><rect x="-3.4" y="-22.5" width="3" height="4.4" rx="1" fill="#fff"/><rect x="0.4" y="-22.5" width="3" height="4.4" rx="1" fill="#fff"/>`;
  if (gold) o += `<path d="M-9 -47 L-10 -58 L-5 -53 L0 -61 L5 -53 L10 -58 L9 -47Z" fill="#FFF3B0" stroke="#C98600" stroke-width="1.4"/>`;
  return o + `</g>`;
}
function whackamole() {
  let o = sh(200, 348, 168, 16) + slab(28, 92, 344, 236, 30, "#7ED957", "#3E9A3A", 9);
  o += `<path d="M28 132 V122 Q28 92 58 92 H342 Q372 92 372 122 V132 Q290 118 200 128 Q110 138 28 132Z" fill="#4FC3D8"/>`;
  o += `<path d="M28 134 Q110 140 200 130 Q290 120 372 134 V142 Q290 128 200 138 Q110 148 28 142Z" fill="#F4DFA6"/>`;
  o += pad(80, 112, 14, "#6FC653", "#3E9A3A", -0.6) + pad(318, 110, 11, "#6FC653", "#3E9A3A", 2.4);
  // back row: two empty holes and the sleepy turtle
  o += moleHole(100, 188, 0.9);
  o += moleHole(200, 188, 0.9);
  const turtle = `<g transform="translate(300 192) scale(.9)"><path d="M-30 12 V-12 C-30 -48 30 -48 30 -12 V12Z" fill="#4FB35C"/>` +
    `<path d="M-10 -34 l10 -6 10 6 0 10 -10 6 -10 -6Z M-28 -10 l10 -6 8 6 0 10 M28 -10 l-10 -6 -8 6 0 10" fill="none" stroke="#2F8040" stroke-width="2.6"/>` +
    `<rect x="-32" y="-6" width="64" height="7" rx="3.5" fill="#E8D27A"/>` +
    `<ellipse cx="0" cy="-4" rx="15" ry="13" fill="#A6E07A"/>` +
    `<path d="M-9 -7 q3.4 3 6.8 0 M2.2 -7 q3.4 3 6.8 0" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round"/>` +
    `<path d="M-13 -12 Q-2 -32 17 -26 Q11 -20 13 -12Z" fill="#5B8CFF"/><rect x="-14" y="-15" width="28" height="5" rx="2.5" fill="#fff"/><circle cx="18" cy="-26" r="4" fill="#fff"/></g>`;
  o += moleHole(300, 188, 0.9, turtle);
  o += T(334, 140, "z", 18, "#EAF6FF");
  // impact burst behind the bonked mole
  o += `<path d="${star(200, 230, 40)}" fill="#FFF3B0"/>`;
  // front row: the golden mole, a mole getting bonked, an empty hole
  o += moleHole(96, 272, 1, moleFigure(96, 276, 1.05, true));
  o += moleHole(200, 272, 1, moleFigure(200, 276, 1.05, false, true, 0.84));
  o += moleHole(304, 272, 1);
  [[146, 222, 10, "#FFE36B"], [256, 222, 12, "#FFE36B"], [248, 196, 7, "#fff"], [150, 196, 8, "#C8F53B"]].forEach(([x, y, r, c]) => (o += `<path d="${star(x, y, r)}" fill="${c}"/>`));
  // the toy mallet, just landed on the mole's head; the handle runs up to the right
  o += `<path d="M216 186 L322 116" stroke="#B9773A" stroke-width="15" stroke-linecap="round" transform="translate(0 3)"/><path d="M216 186 L322 116" stroke="#E9A866" stroke-width="15" stroke-linecap="round"/>` +
    `<g transform="translate(202 198) rotate(-30)"><rect x="-27" y="-40" width="54" height="80" rx="14" fill="#C42B40" transform="translate(0 4)"/><rect x="-27" y="-40" width="54" height="80" rx="14" fill="#FF5A5F"/>` +
    `<rect x="-27" y="-28" width="54" height="10" fill="#FFD23F"/><rect x="-27" y="18" width="54" height="10" fill="#FFD23F"/>` +
    `<rect x="-19" y="-12" width="8" height="26" rx="4" fill="#fff" opacity=".35"/></g>`;
  return o;
}

/* ---------- Air Hockey: a lake table mid-rally, Hops' pad up top, yours below, the pearl banking ---------- */
/* ---------- Air Hockey (Midnight Arena, 8 Nov 2026): tilted close-up of the far goal, a power shot from your lime mallet
 * dropping into the lit slot, with the game's effects: amber trail, goal splash, rail lights, maxed speed meter. ---------- */
const AH_PINK = ["#FF6FB4", "#E23C8C", "#9C1F5C"], AH_LIME = ["#E2FF7A", "#B4E02A", "#6F9612"];
/** A mallet seen from 3/4: a short cylinder with a knob. k = how flat the ellipses look (0..1). */
function ahMallet(x, y, r, c, k = 0.5) {
  const h = r * 0.34, kr = r * 0.42, kh = r * 0.62;
  const [tg, tu] = rg(c[0], c[1], 40, 30, 75), [sg, su] = lg(c[1], c[2], 1, 0);
  let o = tg + sg + ssh(x + r * 0.08, y + h + r * k * 0.25, r * 1.05, r * k * 0.9, 0.45, 8);
  // base: side then top
  o += `<path d="M${f(x - r)} ${f(y)} V${f(y + h)} A${f(r)} ${f(r * k)} 0 0 0 ${f(x + r)} ${f(y + h)} V${f(y)}Z" fill="${c[2]}"/>`;
  o += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f(r * k)}" fill="${tu}"/>`;
  o += `<ellipse cx="${x}" cy="${y}" rx="${f(r * 0.74)}" ry="${f(r * k * 0.74)}" fill="none" stroke="${c[2]}" stroke-width="${f(r * 0.05)}" opacity=".35"/>`;
  // knob
  const ky = y - kh;
  o += `<path d="M${f(x - kr)} ${f(ky)} V${f(y)} A${f(kr)} ${f(kr * k)} 0 0 0 ${f(x + kr)} ${f(y)} V${f(ky)}Z" fill="${su}"/>`;
  o += `<ellipse cx="${x}" cy="${f(ky)}" rx="${f(kr)}" ry="${f(kr * k)}" fill="${tu}"/>`;
  // shine
  o += `<rect x="${f(x - kr * 0.62)}" y="${f(ky + kr * k * 0.2)}" width="${f(kr * 0.26)}" height="${f(kh * 0.72)}" rx="${f(kr * 0.13)}" fill="#fff" opacity=".4"/>`;
  o += `<ellipse cx="${f(x - r * 0.48)}" cy="${f(y - r * k * 0.28)}" rx="${f(r * 0.22)}" ry="${f(r * k * 0.12)}" fill="#fff" opacity=".5"/>`;
  return o;
}
/** The pearl puck from 3/4. */
function ahPuck(x, y, r, k = 0.5) {
  const [tg, tu] = rg("#FFFFFF", "#DCE3EC", 38, 30, 75);
  return tg + ssh(x + r * 0.1, y + r * 0.42, r * 1.0, r * k * 0.7, 0.4, 5) +
    `<path d="M${f(x - r)} ${y} V${f(y + r * 0.3)} A${r} ${f(r * k)} 0 0 0 ${f(x + r)} ${f(y + r * 0.3)} V${y}Z" fill="#9AA6B6"/>` +
    `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f(r * k)}" fill="${tu}"/>` +
    `<ellipse cx="${f(x - r * 0.35)}" cy="${f(y - r * k * 0.3)}" rx="${f(r * 0.28)}" ry="${f(r * k * 0.16)}" fill="#fff"/>`;
}
function airhockey() {
  const AMB = "#FFB020";
  let o = ssh(220, 386, 190, 18, 0.5, 10);
  o += `<g transform="rotate(-8 200 200)">`;
  o += slab(10, 40, 384, 420, 40, "#1FB8AE", "#0E6F6A", 12);
  // rail lights: the scorer's (lime) glow running along the rail
  o += `<rect x="18" y="46" width="368" height="408" rx="36" fill="none" stroke="${LIME}" stroke-width="10" opacity=".35" filter="url(#ahblur)"/>`;
  for (let x = 64; x <= 330; x += 26) o += `<circle cx="${x}" cy="52" r="3.4" fill="${LIME}"/><circle cx="${x}" cy="52" r="7" fill="${LIME}" opacity=".25"/>`;
  for (let y = 120; y <= 420; y += 26) o += `<circle cx="24" cy="${y}" r="3.4" fill="${LIME}"/><circle cx="24" cy="${y}" r="7" fill="${LIME}" opacity=".25"/>`;
  const [sg, su] = lg("#1A4C7E", "#0B2747");
  o += sg + `<rect x="40" y="96" width="314" height="360" rx="26" fill="${su}"/>`;
  for (let y = 112; y < 440; y += 22) for (let x = 56; x < 346; x += 22) o += `<circle cx="${x}" cy="${y}" r="2" fill="#7FD3FF" opacity=".16"/>`;
  o += `<path d="M120 96 A90 90 0 0 0 300 96" fill="none" stroke="#FF6FB4" stroke-width="5" opacity=".8"/>`;
  // speed meter on the right rail: maxed out
  const bars = ["#3EE6E0", "#3EE6E0", "#3EE6E0", LIME, LIME, LIME, AMB, AMB, "#FF7A3D", "#FF4F4F"];
  bars.forEach((c, i) => (o += `<rect x="362" y="${400 - i * 24}" width="16" height="16" rx="4" fill="${c}"/><rect x="359" y="${397 - i * 24}" width="22" height="22" rx="6" fill="${c}" opacity=".25"/>`));
  // the goal slot, lit
  o += glowAt(210, 74, 80, "#FF6FB4", 0.85, 18);
  o += `<rect x="140" y="58" width="140" height="34" rx="17" fill="#2A0718"/><rect x="146" y="64" width="128" height="22" rx="11" fill="#5C1238"/>`;
  // the power-shot trail: amber, from the lime mallet up to the slot
  const tr = "M282 290 Q300 190 216 92";
  o += `<path d="${tr}" fill="none" stroke="${AMB}" stroke-width="44" stroke-linecap="round" opacity=".22" filter="url(#ahblur)"/>`;
  o += `<path d="${tr}" fill="none" stroke="url(#ahtrail)" stroke-width="26" stroke-linecap="round"/>`;
  o += `<path d="${tr}" fill="none" stroke="#FFF1C2" stroke-width="7" stroke-linecap="round" opacity=".9"/>`;
  // goal splash: rings and drops thrown up around the slot
  o += `<ellipse cx="214" cy="84" rx="62" ry="26" fill="none" stroke="#FFD3EA" stroke-width="4" opacity=".7"/>`;
  o += `<ellipse cx="214" cy="84" rx="92" ry="40" fill="none" stroke="#FFD3EA" stroke-width="3" opacity=".35"/>`;
  [[150, 40, 7], [128, 70, 5], [176, 18, 5], [262, 22, 6], [292, 54, 7], [306, 88, 4.5], [118, 104, 4], [240, 8, 4]].forEach(([x, y, r]) => (o += `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFE1F0"/>`));
  // the pearl, white hot, half in the slot
  o += glowAt(214, 82, 46, AMB, 0.75, 12);
  o += ahPuck(214, 80, 30, 0.55);
  o += `<ellipse cx="214" cy="80" rx="30" ry="16.5" fill="none" stroke="#FFE7A0" stroke-width="3"/>`;
  o += sparkle(166, 54, 12) + sparkle(270, 118, 8, "#FFF6C8", 0.9) + sparkle(104, 156, 6, "#FFD3EA", 0.85) + sparkle(312, 170, 6, "#FFE7A0", 0.9);
  // impact sparks where it was struck
  [[-0.9, -0.5], [-0.3, -1], [0.5, -0.9], [-1, 0.1]].forEach(([dx, dy]) => (o += `<path d="M${f(276 + dx * 34)} ${f(296 + dy * 34)} L${f(276 + dx * 54)} ${f(296 + dy * 54)}" stroke="#FFF6D6" stroke-width="5" stroke-linecap="round" opacity=".85"/>`));
  o += ahMallet(118, 222, 50, AH_PINK, 0.55);
  o += ahMallet(290, 330, 82, AH_LIME, 0.55);
  return `<defs><filter id="ahblur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>` +
    `<linearGradient id="ahtrail" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${AMB}" stop-opacity="0"/><stop offset=".5" stop-color="${AMB}" stop-opacity=".7"/><stop offset="1" stop-color="#FFD46B"/></linearGradient></defs>` + o + `</g>`;
}

/* the earlier lake-table cover, kept for reference */
function airhockeyLake() {
  const x0 = 96, y0 = 30, W = 208, Hh = 318, rim = 14, gw = 76;
  let o = ssh(200, 352, 160, 16, 0.55, 8);
  o += `<rect x="${x0 - rim}" y="${y0 - rim + 8}" width="${W + 2 * rim}" height="${Hh + 2 * rim}" rx="30" fill="#4A2A12"/>` + wood(`<rect x="${x0 - rim}" y="${y0 - rim}" width="${W + 2 * rim}" height="${Hh + 2 * rim}" rx="30"/>`, { top: "#C68748", bot: "#7A4520", grain: 17 });
  o += `<path d="M${x0 - rim + 6} ${y0 + 20} V${y0 + Hh - 20} M${x0 + W + rim - 6} ${y0 + 20} V${y0 + Hh - 20}" stroke="#7A4A22" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`;
  // goal mouths
  o += `<rect x="${200 - gw / 2}" y="${y0 - rim - 2}" width="${gw}" height="${rim + 4}" rx="6" fill="#06303C"/>`;
  o += `<rect x="${200 - gw / 2}" y="${y0 + Hh - 2}" width="${gw}" height="${rim + 4}" rx="6" fill="#06303C"/>`;
  // glassy ice surface
  o += felt(`<rect x="${x0}" y="${y0}" width="${W}" height="${Hh}" rx="18"/>`, { light: "#E6FFFB", mid: "#BDEFEA", dark: "#86CFCB", spotX: 40, spotY: 35 });
  o += `<path d="M${x0} ${y0 + 18} q0 -18 18 -18 H${x0 + 120} L${x0} ${y0 + 150}Z" fill="#fff" opacity=".28"/>`;
  o += `<path d="M${x0 + W} ${y0 + Hh - 90} L${x0 + W - 110} ${y0 + Hh} H${x0 + W - 18} q18 0 18 -18Z" fill="#fff" opacity=".2"/>`;
  // markings
  const cy = y0 + Hh / 2;
  o += `<path d="M${x0} ${cy} H${x0 + W}" stroke="#2B8C96" stroke-width="3" stroke-dasharray="9 7" opacity=".55"/>`;
  o += `<circle cx="200" cy="${cy}" r="30" fill="none" stroke="#2B8C96" stroke-width="3" opacity=".5"/>`;
  o += `<path d="M${200 - 46} ${y0} A46 46 0 0 0 ${200 + 46} ${y0}" fill="none" stroke="#FF8A57" stroke-width="3.5" opacity=".7"/>`;
  o += `<path d="M${200 - 46} ${y0 + Hh} A46 46 0 0 1 ${200 + 46} ${y0 + Hh}" fill="none" stroke="#7CC63C" stroke-width="3.5" opacity=".8"/>`;
  // the bank shot: from your pad, off the right rail, into Hops' goal
  const px = 236, py = 212, bx = x0 + W - 11, by = 136;
  o += `<path d="M172 286 L${px} ${py} L${bx} ${by} L214 ${y0 + 4}" fill="none" stroke="${LIME}" stroke-width="4" stroke-dasharray="1 10" stroke-linecap="round"/>`;
  o += `<circle cx="${bx}" cy="${by}" r="5" fill="${LIME}"/>`;
  // the far mallet: a lily pad with a coral ring
  const hx = 170, hy = 78;
  o += sh(hx + 3, hy + 7, 30, 27, 0.25) + pad(hx, hy, 30, "#7ED06A", "#2F7F45", -1.57);
  o += `<circle cx="${hx}" cy="${hy}" r="31" fill="none" stroke="#FF8A57" stroke-width="3.5"/>`;
  o += glowAt(px, py, 30, "#FFF6C8", 0.6, 12) + glowAt(bx, by, 14, LIME, 0.7, 6);
  // the pearl, flying, with a streak
  o += `<path d="M${px - 30} ${py + 35} L${px - 4} ${py + 5}" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".35"/>`;
  o += `<circle cx="${px + 2}" cy="${py + 4}" r="13" fill="#0B4E66" opacity=".22"/><circle cx="${px}" cy="${py}" r="13" fill="#D9CFC0"/><circle cx="${px - 1}" cy="${py - 1}" r="11" fill="${CREAM}"/><circle cx="${px - 4.5}" cy="${py - 4.5}" r="3.5" fill="#fff"/><path d="M${px + 5} ${py + 7} a 10 10 0 0 0 6 -9" stroke="#FFAFC8" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  // splash where it was struck
  [[-14, 22, 4], [-2, 30, 3], [-24, 12, 3.5], [8, 26, 2.5]].forEach(([dx, dy, r]) => (o += `<circle cx="${px + dx - 18}" cy="${py + dy + 14}" r="${r}" fill="#fff" opacity=".9"/>`));
  // your lily pad with a pink lotus, mid-swing
  const mx = 168, my = 290;
  o += sh(mx + 3, my + 8, 32, 29, 0.25) + pad(mx, my, 32, "#B6EF5A", "#4F9E2C", 1.57);
  o += `<circle cx="${mx}" cy="${my}" r="33" fill="none" stroke="${LIME}" stroke-width="3.5"/>`;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2, ex = mx + Math.cos(a) * 7, ey = my + Math.sin(a) * 7;
    o += `<ellipse cx="${f(ex)}" cy="${f(ey)}" rx="7.5" ry="4.4" fill="#FF8FB4" transform="rotate(${f((a * 180) / Math.PI)} ${f(ex)} ${f(ey)})"/>`;
  }
  o += `<circle cx="${mx}" cy="${my}" r="5" fill="#FFE36B"/>`;
  o += `<path d="M${mx - 40} ${my + 26} l-12 10 M${mx - 26} ${my + 36} l-10 10" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
  o += sparkle(px + 22, py - 18, 7) + sparkle(bx - 4, by - 18, 5, "#FFF6C8", 0.85);
  return o;
}
/* ---------- Dino Run: the coral dino mid-jump over a reed, a dragonfly ahead, berries up high ---------- */
/** The game's dino (feet at 0,0, facing right), as flat shapes in one colour set. */
function dinoShapes(body, belly, spike, leg) {
  return `<path d="M8 -26 Q-6 -22 -10 -12 Q-1 -15 10 -13Z" fill="${body}"/>` +
    `<rect x="9" y="-10" width="8" height="10" rx="3" fill="${leg}" transform="rotate(-18 13 -5)"/>` +
    `<rect x="22" y="-10" width="8" height="10" rx="3" fill="${leg}" transform="rotate(14 26 -5)"/>` +
    [[6, -28], [12, -34], [20, -36]].map(([x, y]) => `<path d="M${x - 4} ${y + 3} L${x} ${y - 4} L${x + 4} ${y + 2}Z" fill="${spike}"/>`).join("") +
    `<ellipse cx="19" cy="-22" rx="15" ry="13" fill="${body}"/>` +
    (belly ? `<ellipse cx="22" cy="-17" rx="9" ry="6.5" fill="${belly}"/>` : "") +
    `<rect x="27" y="-22" width="8" height="5" rx="2.5" fill="${body}"/>` +
    `<ellipse cx="33" cy="-38" rx="13.5" ry="12" fill="${body}"/>`;
}
function dinorun() {
  const X0 = 36, Y0 = 72, W = 328, H = 252, G = 276;
  const cp = U("c");
  let o = sh(200, 346, 160, 16) + slab(X0, Y0, W, H, 26, "#BDEFE6", "#1A8C99", 8);
  o += `<defs><clipPath id="${cp}"><rect x="${X0}" y="${Y0}" width="${W}" height="${H}" rx="26"/></clipPath></defs><g clip-path="url(#${cp})">`;
  // hills, the lake with lily pads, the bank and the sandy path
  o += `<path d="M${X0} 214 Q90 168 150 206 Q210 160 270 204 Q320 172 ${X0 + W} 200 V230 H${X0}Z" fill="#7FD6BE"/>`;
  o += `<rect x="${X0}" y="208" width="${W}" height="34" fill="#38BFC1"/><rect x="${X0}" y="208" width="${W}" height="6" fill="#5ED3D2"/>`;
  o += `<ellipse cx="82" cy="226" rx="16" ry="5" fill="#57B947"/><ellipse cx="300" cy="222" rx="13" ry="4.5" fill="#57B947"/><circle cx="302" cy="219" r="3.5" fill="#FF9EC4"/>`;
  o += `<path d="M${X0} 246 Q60 234 84 242 T132 240 T180 242 T228 238 T276 242 T324 240 T${X0 + W} 242 V256 H${X0}Z" fill="#6FC653"/>`;
  o += `<rect x="${X0}" y="252" width="${W}" height="${H}" fill="#F4DDA6"/><rect x="${X0}" y="252" width="${W}" height="5" fill="#E3C27F"/>`;
  [[70, 300, 4], [128, 312, 3], [236, 304, 5], [300, 316, 3.5], [182, 318, 3]].forEach(([x, y, r]) => (o += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.6}" fill="#D9BC80"/>`));
  // the dotted arc of the jump
  o += `<path d="M86 ${G} Q170 92 262 ${G}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 13" opacity=".95"/>`;
  // a cattail reed cluster under the dino
  const reed = (x, h) =>
    `<path d="M${x} ${G} Q${x - 14} ${G - h * 0.45} ${x - 16} ${G - h * 0.75} Q${x - 4} ${G - h * 0.45} ${x + 3} ${G}Z" fill="#3F9A33"/>` +
    `<rect x="${x - 2.5}" y="${G - h}" width="5" height="${h}" rx="2.5" fill="#4FAE3E"/>` +
    `<rect x="${x - 7}" y="${G - h + 3}" width="14" height="26" rx="7" fill="#7A4420"/><rect x="${x - 7}" y="${G - h}" width="14" height="26" rx="7" fill="#A8642F"/>` +
    `<rect x="${x - 4}" y="${G - h + 5}" width="3" height="14" rx="1.5" fill="#fff" opacity=".3"/>`;
  o += sh(176, G + 2, 34, 5, 0.18) + reed(160, 66) + reed(182, 74) + reed(203, 60);
  // berries up high, on the far side of the jump
  const berry = (x, y, c, d) =>
    `<ellipse cx="${x + 4}" cy="${y - 13}" rx="7" ry="3.2" fill="#6FC653" transform="rotate(-30 ${x + 4} ${y - 13})"/>` +
    [[-5, 2], [5, 2], [0, -5]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy + 2}" r="6.4" fill="${d}"/><circle cx="${x + dx}" cy="${y + dy}" r="6.4" fill="${c}"/>`).join("") +
    `<circle cx="${x - 2}" cy="${y - 7}" r="1.8" fill="#fff" opacity=".8"/>`;
  o += berry(252, 150, "#5B6CFF", "#3542B8") + berry(282, 170, "#FF4F8B", "#B82A5E");
  // a dragonfly coming in from the right
  const fx = 300, fy = 112;
  o += `<ellipse cx="${fx + 16}" cy="${fy - 10}" rx="7" ry="16" fill="#E6F8FF" opacity=".85" transform="rotate(25 ${fx + 16} ${fy - 10})"/>`;
  o += `<ellipse cx="${fx + 28}" cy="${fy - 8}" rx="6" ry="13" fill="#E6F8FF" opacity=".75" transform="rotate(30 ${fx + 28} ${fy - 8})"/>`;
  o += `<rect x="${fx + 6}" y="${fy - 2}" width="44" height="10" rx="5" fill="#4C33C9"/><rect x="${fx + 6}" y="${fy - 4}" width="44" height="10" rx="5" fill="#7B61FF"/>`;
  o += `<circle cx="${fx + 2}" cy="${fy + 3}" r="10" fill="#4C33C9"/><circle cx="${fx + 2}" cy="${fy + 1}" r="10" fill="#7B61FF"/>`;
  o += `<circle cx="${fx - 2}" cy="${fy - 2}" r="4.6" fill="#fff"/><circle cx="${fx - 3}" cy="${fy - 2}" r="2.4" fill="${INK}"/>`;
  // the dino at the top of its jump, with its shadow on the path
  o += sh(176, G + 4, 26, 5, 0.22);
  const k = 2.15, dx = 128, dy = 180;
  o += `<g transform="translate(${dx} ${dy + 4}) scale(${k})">${dinoShapes("#C7552B", "#C7552B", "#D29A1F", "#C7552B")}</g>`;
  o += `<g transform="translate(${dx} ${dy}) scale(${k})">${dinoShapes("#FF8A57", "#FFE3B8", "#FFC94D", "#F07440")}` +
    `<circle cx="36" cy="-41" r="5" fill="#fff"/><circle cx="37.6" cy="-40.6" r="2.7" fill="${INK}"/><circle cx="38.4" cy="-41.8" r="1" fill="#fff"/>` +
    `<ellipse cx="35" cy="-33" rx="3.2" ry="2.1" fill="#FF5E7E" opacity=".55"/>` +
    `<path d="M36.2 -32.6 A4 4 0 0 0 43.6 -33.4" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/></g>`;
  return o + `</g>`;
}


/* ---------- 31. Mancala: a carved board floating on the lake, pearls dropping pit by pit into the store ---------- */
function mancala() {
  const cx = 200, cy = 206, bw = 360, bh = 192;
  const PEARL = ["#FFF8EA", "#FFD3E2", "#C4F0EC", "#E2D4FF", "#FFF0BF"];
  const pearl = (x, y, r, k) =>
    `<circle cx="${f(x)}" cy="${f(y + r * 0.25)}" r="${r}" fill="#0A3442" opacity=".35"/>` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${PEARL[k % PEARL.length]}"/>` +
    `<circle cx="${f(x - r * 0.35)}" cy="${f(y - r * 0.38)}" r="${f(r * 0.32)}" fill="#fff"/>`;
  let o = sh(200, 336, 160, 15);
  o += `<ellipse cx="200" cy="330" rx="150" ry="12" fill="none" stroke="#9AEAEC" stroke-width="3" opacity=".3"/>`;
  o += pad(62, 316, 22, "#6FC653", "#3E9A3A", -0.6) + pad(346, 308, 16, "#7FD05A", "#3F8C1E", -2.3);
  o += `<g transform="rotate(-8 ${cx} ${cy})">`;
  const x0 = cx - bw / 2, y0 = cy - bh / 2;
  // the board: two-tone wood with a few grain lines
  o += slab(x0, y0, bw, bh, 70, "#C9955A", "#7A4A22", 12);
  o += `<path d="M${x0 + 60} ${y0 + 28} H${x0 + bw - 70} M${x0 + 40} ${y0 + bh - 26} H${x0 + bw - 50}" stroke="#A8743E" stroke-width="3" stroke-linecap="round" opacity=".55"/>`;
  // stores at both ends
  const store = (x) =>
    `<rect x="${x - 21}" y="${y0 + 20}" width="42" height="${bh - 40}" rx="21" fill="#0E5562"/>` +
    `<rect x="${x - 21}" y="${y0 + 26}" width="42" height="${bh - 46}" rx="21" fill="#178A88"/>`;
  o += store(x0 + 36) + store(x0 + bw - 36);
  // twelve pits, with pearls (counts as in a real mid-game)
  const top = [3, 5, 0, 4, 2, 6], bottom = [4, 1, 5, 0, 6, 3];
  const colW = (bw - 144) / 6;
  let k = 0;
  const pit = (x, y, n) => {
    let s = `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(colW * 0.43)}" ry="33" fill="#0E5562"/>` +
      `<ellipse cx="${f(x)}" cy="${f(y + 3)}" rx="${f(colW * 0.43)}" ry="30" fill="#178A88"/>`;
    for (let j = 0; j < n; j++) {
      const r = 0.4 * Math.sqrt(j) * 14, a = j * 2.4;
      s += pearl(x + Math.cos(a) * r * 0.75, y + 2 + Math.sin(a) * r * 0.85, 7.5, k++);
    }
    return s;
  };
  for (let c = 0; c < 6; c++) {
    const x = x0 + 72 + colW * (c + 0.5);
    o += pit(x, y0 + 54, top[c]) + pit(x, y0 + bh - 52, bottom[c]);
  }
  // store pearls
  for (let j = 0; j < 11; j++) o += pearl(x0 + 30 + (j % 2) * 12, y0 + 46 + j * 9.5, 7.5, j + 2);
  for (let j = 0; j < 8; j++) o += pearl(x0 + bw - 42 + (j % 2) * 12, y0 + 70 + j * 9.5, 7.5, j);
  // the sowing hand: pearls arcing from the last bottom pit into the store
  const sx = x0 + 72 + colW * 5.5, sy = y0 + bh - 52;
  const ex = x0 + bw - 36, ey = y0 + 42;
  o += `<path d="M${f(sx)} ${f(sy - 22)} Q${f(sx + 20)} ${f(y0 - 40)} ${f(ex)} ${f(ey - 8)}" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="1 11" opacity=".9"/>`;
  o += pearl(sx + 8, y0 - 6, 8, 1) + pearl(ex - 6, ey - 22, 8, 3);
  o += `<circle cx="${f(ex)}" cy="${f(ey + 30)}" r="27" fill="none" stroke="${LIME}" stroke-width="5" opacity=".95"/>`;
  o += `</g>`;
  return o;
}

/* ---------- Word Scramble: L O T are home in the answer row; U hops up from the pool, S waits ---------- */
function scramble() {
  const word = "LOTUS", s = 56, g = 9, x0 = 200 - (5 * s + 4 * g) / 2, y0 = 62;
  let o = sh(200, 346, 160, 16);
  for (let i = 0; i < 5; i++) {
    const x = x0 + i * (s + g);
    if (i < 3) {
      o += slab(x, y0, s, s + 4, 13, "#2FC8C0", "#12807C", 6);
      o += `<rect x="${x + 7}" y="${y0 + 6}" width="${f(s * 0.42)}" height="${f(s * 0.16)}" rx="${f(s * 0.08)}" fill="#fff" opacity=".45"/>`;
      o += T(x + s / 2, y0 + s / 2 + 3, word[i], 34, "#063A3E");
    } else {
      o += `<rect x="${x + 1.5}" y="${y0 + 1.5}" width="${s - 3}" height="${s + 1}" rx="13" fill="#062E39" fill-opacity=".8" stroke="#1FD1C1" stroke-opacity=".6" stroke-width="3"/>`;
    }
  }
  // the pool the letters float in
  o += slab(52, 214, 296, 120, 56, "#0E5566", "#062E39", 8);
  const rip = (cx, cy, rx) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${f(rx * 0.26)}" fill="none" stroke="#8FE8FF" stroke-width="2.5" opacity=".35"/>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${f(rx * 0.66)}" ry="${f(rx * 0.17)}" fill="none" stroke="#8FE8FF" stroke-width="2" opacity=".5"/>`;
  const pebble = (cx, cy, r, ch, rot, edge = "") =>
    `<g transform="rotate(${rot} ${cx} ${cy})">` +
    (edge ? `<ellipse cx="${cx}" cy="${cy + 3}" rx="${r + 5}" ry="${f(r * 0.92 + 8)}" fill="${edge}"/>` : "") +
    `<ellipse cx="${cx}" cy="${cy + 6}" rx="${r}" ry="${f(r * 0.92)}" fill="#5F8400"/>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${f(r * 0.92)}" fill="${LIME}"/>` +
    `<ellipse cx="${f(cx - r * 0.32)}" cy="${f(cy - r * 0.42)}" rx="${f(r * 0.34)}" ry="${f(r * 0.18)}" fill="#fff" opacity=".6"/>` +
    T(cx, cy + 2, ch, f(r * 1.15), INK) + `</g>`;
  o += rip(128, 292, 58) + rip(272, 300, 50);
  // where L, O and T floated: faint rings on the water
  [[192, 300], [232, 268], [160, 256]].forEach(([x, y]) => (o += `<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="${LIME}" stroke-width="3" opacity=".3"/>`));
  o += pebble(126, 274, 32, "S", -8);
  // the U on its way to the fourth slot
  const sx = 286, sy = 200, ex = x0 + 3 * (s + g) + s / 2, ey = y0 + s + 16;
  o += rip(286, 300, 34);
  o += `<path d="M${sx} ${f(sy + 26)} Q${f(sx + 18)} ${f(sy + 60)} ${sx} ${f(sy + 96)}" fill="none" stroke="#8FE8FF" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9" opacity=".6"/>`;
  o += `<path d="M${f(sx - 6)} ${f(sy - 30)} Q${f(sx - 4)} ${f(ey + 10)} ${f(ex + 4)} ${f(ey + 4)}" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="1 11" opacity=".9"/>`;
  o += pebble(sx, sy, 31, "U", 12, "#0B4656");
  return o;
}

/* ---------- Word Groups: one group found (the teal bar), four pond words picked in lime ---------- */
function groups() {
  const W = 78, H = 52, g = 8, x0 = 200 - (4 * W + 3 * g) / 2, y0 = 112;
  let o = sh(200, 346, 165, 16);
  // the found group
  o += slab(x0, 44, 4 * W + 3 * g, 54, 14, "#1FD1C1", "#12807C", 6);
  o += `<rect x="${x0 + 10}" y="50" width="120" height="9" rx="4.5" fill="#fff" opacity=".35"/>`;
  o += T(200, 64, "OAK · PINE · ELM · ASH", 17, "#063A3E");
  o += `<text x="200" y="85" text-anchor="middle" font-family="Bric" font-weight="800" font-size="11" fill="#063A3E" opacity=".7" letter-spacing="2">TREES</text>`;
  // the dark slab the tiles sit on (as in the game)
  o += `<rect x="${x0 - 12}" y="${y0 - 12}" width="${4 * W + 3 * g + 24}" height="${3 * (H + g + 4) + 46}" rx="22" fill="#06212B" opacity=".82"/>`;
  const rows = [["STAR", "FROG", "GOLD", "LILY"], ["CAT", "JELLY", "REED", "SWORD"], ["DUCK", "SNOW", "EYE", "FOOT"]];
  const picked = new Set(["FROG", "LILY", "REED", "DUCK"]);
  rows.forEach((row, r) =>
    row.forEach((w, k) => {
      const x = x0 + k * (W + g), y = y0 + r * (H + g + 4);
      const on = picked.has(w);
      o += slab(x, y, W, H, 12, on ? LIME : CREAM, on ? "#5F8400" : "#A8956A", 5);
      o += `<rect x="${x + 7}" y="${y + 6}" width="${f(W * 0.36)}" height="7" rx="3.5" fill="#fff" opacity="${on ? 0.5 : 0.7}"/>`;
      o += T(x + W / 2, y + H / 2 + 2, w, w.length > 4 ? 15 : 17, INK);
    }),
  );
  // mistakes left: three lily pads and a sunk one
  const py = y0 + 3 * (H + g + 4) + 16;
  for (let k = 0; k < 4; k++) {
    const cx = 200 - 39 + k * 26;
    o += `<ellipse cx="${cx}" cy="${py + 2}" rx="10" ry="8" fill="#1F5A0A" opacity="${k === 3 ? 0.25 : 1}"/>` +
      `<ellipse cx="${cx}" cy="${py}" rx="10" ry="8" fill="#6CC24A" opacity="${k === 3 ? 0.3 : 1}"/>` +
      `<path d="M${cx - 3} ${py - 8} L${cx + 3} ${py - 8} L${cx} ${py - 1}Z" fill="#0A3442" opacity="${k === 3 ? 0.3 : 0.8}"/>`;
  }
  return o;
}

/* ---------- 27. Hearts: Hops across a round table, the Queen of spades landing on a trick, your hand fanned below ---------- */
function heartsOld() {
  let o = ssh(200, 350, 176, 18, 0.55, 8);
  // the round table: wood rim, lit felt, a stitched line
  o += wood(`<ellipse cx="200" cy="216" rx="184" ry="120"/>`);
  o += `<path d="M30 200 C40 120 120 98 200 97 C280 98 360 120 370 200" fill="none" stroke="#E0A867" stroke-width="2.5" opacity=".6"/>`;
  o += felt(`<ellipse cx="200" cy="210" rx="166" ry="104"/>`, { spotY: 38 });
  o += `<ellipse cx="200" cy="210" rx="150" ry="91" fill="none" stroke="#7FD9A8" stroke-width="1.6" stroke-dasharray="5 6" opacity=".35"/>`;
  o += spot(200, 196, 150, 86, 0.18);
  // three opponents' hands held up round the table
  const backs = (cx, cy, rot) => {
    let b = ssh(cx, cy + 22, 34, 7, 0.4, 4) + `<g transform="rotate(${rot} ${cx} ${cy})">`;
    for (const [dx, r] of [[-18, -16], [-6, -5], [6, 5], [18, 16]]) b += `<g transform="rotate(${r} ${cx + dx} ${cy + 26})">${card(cx + dx - 13, cy - 18, 26, 36, null)}</g>`;
    return b + "</g>";
  };
  o += backs(200, 108, 0) + backs(62, 196, -78) + backs(338, 196, 78);
  // the trick: two hearts and a club, with the Queen of spades crashing down on top
  const w = 50, h = 70;
  o += ssh(152, 236, 30, 8, 0.4, 4) + `<g transform="rotate(-14 150 196)">${card(125, 160, w, h, "9c", true)}</g>`;
  o += ssh(254, 232, 30, 8, 0.4, 4) + `<g transform="rotate(12 252 192)">${card(227, 156, w, h, "Kh", true)}</g>`;
  o += ssh(202, 214, 28, 7, 0.4, 4) + `<g transform="rotate(-4 200 172)">${card(175, 136, w, h, "5h", true)}</g>`;
  // the Queen's fall: a purple glow and speed lines
  o += glowAt(206, 216, 46, "#8C5CF0", 0.55, 16);
  o += ssh(208, 266, 36, 8, 0.5, 5);
  o += `<g transform="rotate(7 204 214)">${card(176, 172, 58, 82, "Qs", true)}</g>`;
  o += sparkle(250, 168, 8, "#E9DDFF") + sparkle(160, 176, 5, "#E9DDFF", 0.8);
  // hearts drifting up off the trick
  o += heartAt(122, 140, 14, RED, 0.85) + heartAt(286, 132, 11, RED, 0.75) + heartAt(300, 104, 8, RED, 0.5);
  // your hand, fanned at the bottom
  const hand = ["2c", "As", "Ah", "10h", "7h"];
  o += ssh(200, 352, 120, 12, 0.5, 8);
  hand.forEach((c, i) => {
    const r = (i - 2) * 10.5;
    o += `<g transform="rotate(${r} 200 540)">${card(176, 270, 48, 68, c, true)}</g>`;
  });
  return o;
}


/* ---------- Spades: the Ace of spades trumps the trick on a felt table, bids on the lily-pad chips ---------- */
function spadesOld() {
  let o = sh(200, 350, 168, 15, 0.3);
  o += `<ellipse cx="200" cy="214" rx="178" ry="118" fill="#0E5A47"/><ellipse cx="200" cy="204" rx="178" ry="118" fill="#1D7A55"/>`;
  o += `<ellipse cx="200" cy="204" rx="158" ry="100" fill="none" stroke="#2E9468" stroke-width="3" opacity=".7"/>`;
  // three cards of the trick (hearts led), the Ace of spades cutting in on top
  const w = 56, h = 80;
  o += `<g transform="rotate(-16 132 196)">${card(104, 156, w, h, "Kh", true)}</g>`;
  o += `<g transform="rotate(12 268 190)">${card(240, 150, w, h, "Qh", true)}</g>`;
  o += `<g transform="rotate(-2 200 150)">${card(172, 104, w, h, "9h", true)}</g>`;
  o += sh(204, 268, 38, 7, 0.32);
  o += `<g transform="rotate(6 204 214)">${card(170, 168, 66, 94, "As", true)}</g>`;
  // bid chips: "4" and "Nil" on lily pads
  const chip = (cx, cy, txt, fill) =>
    `<ellipse cx="${cx}" cy="${cy + 4}" rx="26" ry="20" fill="#1F5A0A"/><ellipse cx="${cx}" cy="${cy}" rx="26" ry="20" fill="${fill}"/>` +
    `<path d="M${cx - 5} ${cy - 20} L${cx + 5} ${cy - 20} L${cx} ${cy - 8}Z" fill="#1D7A55"/>` + T(cx, cy + 3, txt, txt.length > 2 ? 15 : 20, INK);
  o += chip(70, 292, "4", "#9BE36B") + chip(330, 292, "NIL", LIME);
  return o;
}

/* ---------- Batak: hearts are trumps (the badge), a small heart cuts the Ace and King of clubs, your trumps fanned, the winning bid on a lily pad ---------- */
function batakOld() {
  let o = sh(200, 352, 168, 15, 0.3);
  o += `<ellipse cx="200" cy="222" rx="178" ry="116" fill="#0E5A47"/><ellipse cx="200" cy="212" rx="178" ry="116" fill="#1D7A55"/>`;
  o += `<ellipse cx="200" cy="212" rx="158" ry="98" fill="none" stroke="#2E9468" stroke-width="3" opacity=".7"/>`;
  // the trick: the King of clubs led, the Ace forced over it, and the 4 of hearts trumping both
  const w = 56, h = 79;
  o += `<g transform="rotate(-18 128 196)">${card(100, 156, w, h, "Kc", true)}</g>`;
  o += `<g transform="rotate(-4 186 160)">${card(158, 118, w, h, "Ac", true)}</g>`;
  // the cut: lime streaks trailing the trump as it lands
  for (const [x, y, len] of [[262, 176, 44], [268, 196, 32], [256, 158, 28]])
    o += `<path d="M${x} ${y} l${len} ${-len * 0.36}" stroke="${LIME}" stroke-width="5" stroke-linecap="round" opacity=".85"/>`;
  o += sh(226, 270, 38, 7, 0.32);
  o += `<g transform="rotate(14 226 206)">${card(194, 160, 64, 90, "4h", true)}</g>`;
  // your trumps, fanned in the corner
  ["Qh", "Kh", "Ah"].forEach((c, i) => {
    o += `<g transform="rotate(${(i - 1) * 17} 330 400)">${card(306, 262, 48, 68, c, true)}</g>`;
  });
  // the trump badge, as in the game: hearts are trumps
  o += slab(36, 40, 92, 92, 22, CREAM, CREAM_D, 7);
  o += suitAt("h", 50, 54, 64);
  o += `<circle cx="116" cy="50" r="15" fill="${LIME}"/><path d="M109 50 l5 5 l9 -10" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // the winning bid on a lily pad
  const cx = 82, cy = 300;
  o += `<ellipse cx="${cx}" cy="${cy + 5}" rx="34" ry="25" fill="#1F5A0A"/><ellipse cx="${cx}" cy="${cy}" rx="34" ry="25" fill="#9BE36B"/>`;
  o += `<path d="M${cx - 6} ${cy - 25} L${cx + 6} ${cy - 25} L${cx} ${cy - 10}Z" fill="#1D7A55"/>` + T(cx, cy + 3, "7", 30, INK);
  return o;
}

/* ---------- Pinochle: the pinochle itself (Queen of spades and Jack of diamonds) crossed on the felt with its 40, a run in hearts fanned out as meld, the bid on a plaque ---------- */
function pinochleOld() {
  let o = sh(200, 352, 168, 15, 0.3);
  o += `<ellipse cx="200" cy="222" rx="180" ry="118" fill="#0E5A47"/><ellipse cx="200" cy="212" rx="180" ry="118" fill="#1D7A55"/>`;
  o += `<ellipse cx="200" cy="212" rx="160" ry="100" fill="none" stroke="#2E9468" stroke-width="3" opacity=".7"/>`;
  // the pinochle: a soft lime glow, the Queen of spades and the Jack of diamonds crossed
  o += `<ellipse cx="200" cy="160" rx="104" ry="74" fill="${LIME}" opacity=".16"/>`;
  o += sh(200, 222, 80, 9, 0.32);
  o += `<g transform="rotate(-16 172 176)">${card(128, 86, 80, 112, "Qs", true)}</g>`;
  o += `<g transform="rotate(14 230 176)">${card(192, 82, 80, 112, "Jd", true)}</g>`;
  // what it melds, as a round badge on the pair
  const bx = 294, by = 84;
  o += `<circle cx="${bx}" cy="${by + 5}" r="27" fill="#7A9A12"/><circle cx="${bx}" cy="${by}" r="27" fill="${LIME}"/>` + T(bx, by + 2, "40", 24, INK);
  // the run, fanned out along the front as meld: A 10 K Q J of hearts
  o += sh(232, 344, 84, 8, 0.28);
  ["Jh", "Qh", "Kh", "10h", "Ah"].forEach((c, i) => {
    o += `<g transform="rotate(${(i - 2) * 10} 236 440)">${card(208, 236, 54, 76, c, true)}</g>`;
  });
  // the bid: a warm plaque on the left
  const px = 50, py = 272, pw = 82, ph = 46;
  o += `<rect x="${px}" y="${py + 5}" width="${pw}" height="${ph}" rx="14" fill="#9A6A2E"/><rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="14" fill="#F2B86B"/>`;
  o += `<rect x="${px + 6}" y="${py + 5}" width="${pw - 12}" height="4" rx="2" fill="#fff" opacity=".35"/>` + T(px + pw / 2, py + ph / 2 + 1, "250", 24, INK);
  return o;
}


/* ---------- Burraco cover options (A: clean burraco fan, B: the pozzetto grab, C: the wild card moment) ---------- */
const jokerCard = (x, y, w, h, col = "#7A2FD0") => {
  const cx = x + w / 2, cy = y + h / 2, R = w * 0.3, r = R * 0.45;
  let p = "";
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? r : R;
    p += `${i ? "L" : "M"}${f(cx + Math.cos(a) * rad)} ${f(cy + Math.sin(a) * rad)}`;
  }
  return `<rect x="${f(x)}" y="${f(y)}" width="${w}" height="${h}" rx="${f(w * 0.11)}" fill="#FFFAF0" stroke="#DCCCA4" stroke-width="1.2"/>` +
    `<rect x="${f(x + w * 0.035)}" y="${f(y + w * 0.035)}" width="${f(w * 0.93)}" height="${f(h - w * 0.07)}" rx="${f(w * 0.075)}" fill="none" stroke="#E2C56D" stroke-opacity=".6" stroke-width="1"/>` +
    `<path d="${p}Z" fill="${col}"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * 0.5)}" fill="#FFF6C8"/>` +
    T(x + w * 0.2, y + h * 0.16, "J", w * 0.2, col) +
    `<g transform="rotate(180 ${f(cx)} ${f(cy)})">${T(x + w * 0.2, y + h * 0.16, "J", w * 0.2, col)}</g>`;
};
const burracoTable = () => {
  let o = ssh(200, 352, 176, 16, 0.55, 8);
  o += wood(`<ellipse cx="200" cy="218" rx="186" ry="126"/>`, { grain: 5 });
  o += `<path d="M28 204 C38 122 120 98 200 97 C280 98 362 122 372 204" fill="none" stroke="#E0A867" stroke-width="2.5" opacity=".6"/>`;
  o += felt(`<ellipse cx="200" cy="212" rx="168" ry="110"/>`, { spotY: 38 });
  o += `<ellipse cx="200" cy="212" rx="152" ry="96" fill="none" stroke="#7FD9A8" stroke-width="1.6" stroke-dasharray="5 6" opacity=".35"/>`;
  return o;
};
const backStack = (cx, cy, rot, n = 3, w = 40) => {
  let b = ssh(cx, cy + w * 0.8, w * 0.8, 6, 0.4, 4);
  for (let k = 0; k < n; k++) b += `<g transform="rotate(${rot + (k - 1) * 3} ${cx} ${cy})">${card(cx - w / 2 - k * 1.5, cy - w * 0.69 - k * 2, w, w * 1.38, null)}</g>`;
  return b;
};
const coin = (x, y, s, r = 26) =>
  ssh(x, y + r + 3, r, 5, 0.4, 3) + `<circle cx="${x}" cy="${y + 5}" r="${r}" fill="#7A9A12"/><circle cx="${x}" cy="${y}" r="${r}" fill="${LIME}"/>` + T(x, y + 1.5, s, r * 0.72, INK);

function burracoA() {
  let o = burracoTable() + spot(200, 220, 150, 86, 0.2);
  o += glowAt(200, 232, 96, LIME, 0.4, 20);
  // seven hearts fanned in a gentle arc
  o += ssh(200, 312, 120, 10, 0.5, 6);
  ["4h", "5h", "6h", "7h", "8h", "9h", "10h"].forEach((c, i) => {
    const a = (i - 3) * 9;
    o += `<g transform="rotate(${a} 190 372)">${card(160, 200, 58, 82, c)}</g>`;
  });
  o += sparkle(112, 190, 10) + sparkle(268, 158, 7, "#FFF6C8", 0.85) + sparkle(222, 146, 5, "#FFF6C8", 0.7);
  o += coin(330, 120, "+200");
  // the deck and the discard pile on the left, the two pozzetti on the right
  o += backStack(70, 144, -6, 3, 40);
  o += `<g transform="rotate(10 120 150)">${card(100, 118, 40, 56, "Qs")}</g>`;
  o += backStack(338, 196, 90, 2, 30) + backStack(340, 236, 90, 2, 30);
  return o;
}

function burracoB() {
  let o = burracoTable() + spot(200, 200, 150, 80, 0.18);
  // a set of three kings and a short run already on the table
  o += ssh(112, 178, 60, 6, 0.35, 4);
  ["Ks", "Kd", "Kc"].forEach((c, i) => { o += `<g transform="rotate(${(i - 1) * 9} 112 196)">${card(88 + (i - 1) * 6, 130, 42, 58, c)}</g>`; });
  o += ssh(290, 178, 70, 6, 0.35, 4);
  ["5s", "6s", "7s", "8s"].forEach((c, i) => { o += card(248 + i * 20, 134, 42, 58, c); });
  // the pozzetto lifting off the table, glowing
  o += glowAt(200, 190, 54, LIME, 0.5, 16);
  o += backStack(200, 196, 90, 3, 54);
  o += `<rect x="150" y="156" width="100" height="70" rx="12" fill="none" stroke="${LIME}" stroke-width="2.5" stroke-dasharray="6 6" opacity=".9"/>`;
  o += `<path d="M200 244 C200 262 200 270 200 282" stroke="${LIME}" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M190 272 L200 286 L210 272" stroke="${LIME}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  o += sparkle(262, 170, 9);
  // your hand, fanned at the foot of the table
  o += ssh(200, 372, 140, 12, 0.5, 6);
  ["3d", "9c", "Jh", "2s", "Ah"].forEach((c, i) => {
    const a = (i - 2) * 11;
    o += `<g transform="rotate(${a} 200 440)">${card(168, 290, 64, 90, c, c === "Ah")}</g>`;
  });
  return o;
}

function burracoC() {
  let o = burracoTable() + spot(200, 210, 150, 86, 0.2);
  const x0 = 82, st = 32, w = 44, h = 62;
  // the clean burraco above, gold-lit
  o += glowAt(200, 172, 80, "#F7D25C", 0.32, 18);
  o += ssh(200, 210, 118, 7, 0.4, 5);
  ["4h", "5h", "6h", "7h", "8h", "9h", "10h"].forEach((c, i) => { o += card(x0 + i * st, 142, w, h, c); });
  o += coin(348, 138, "+200", 22);
  // the dirty burraco below: a joker standing in for the 7
  o += ssh(200, 292, 118, 7, 0.4, 5);
  const jx = x0 + 3 * st;
  ["4s", "5s", "6s"].forEach((c, i) => { o += card(x0 + i * st, 224, w, h, c); });
  o += glowAt(jx + w / 2, 244, 30, "#F26B3A", 0.5, 12);
  o += `<g transform="rotate(-6 ${jx + w / 2} 250)">${jokerCard(jx, 200, w, h)}<rect x="${jx - 3}" y="197" width="${w + 6}" height="${h + 6}" rx="8" fill="none" stroke="#F26B3A" stroke-width="2.5" stroke-dasharray="6 5"/></g>`;
  ["8s", "9s", "10s"].forEach((c, i) => { o += card(x0 + (i + 4) * st, 224, w, h, c); });
  o += sparkle(jx + w + 6, 202, 9) + sparkle(jx - 6, 214, 5, "#FFF6C8", 0.85) + sparkle(92, 130, 6, "#FFF6C8", 0.8);
  o += coin(348, 256, "+100", 22);
  // the stock on the left edge
  o += backStack(44, 150, -8, 3, 28);
  return o;
}

/* ---------- Burraco: a tilted game screen, a wild 2 flying into the gap of a hearts run (+100), the pozzetto glowing, three kings. Options A-E kept as drafts. ---------- */
function burracoD() {
  let o = ssh(210, 388, 190, 16, 0.5, 10);
  o += `<g transform="rotate(-8 200 200)">`;
  o += slab(10, 22, 380, 350, 36, "#0E4B3B", "#06271f", 10);
  o += felt(`<rect x="10" y="22" width="380" height="350" rx="36"/>`, { spotX: 40, spotY: 30 });
  o += `<rect x="10" y="22" width="380" height="350" rx="36" fill="none" stroke="#7FE0B0" stroke-width="2.5" opacity=".5"/>`;
  o += `<path d="M44 23.5 H356" stroke="#C8F5DC" stroke-width="2" stroke-linecap="round" opacity=".4"/>`;
  o += `<rect x="30" y="42" width="340" height="310" rx="26" fill="none" stroke="#7FD9A8" stroke-width="1.6" stroke-dasharray="5 6" opacity=".3"/>`;
  o += spot(190, 230, 230, 130, 0.16);
  // the three kings, a set, top left; the pozzetto top right
  o += ssh(92, 134, 54, 6, 0.4, 4);
  ["Ks", "Kd", "Kc"].forEach((c, i) => { o += `<g transform="rotate(${(i - 1) * 10} 92 140)">${card(66 + (i - 1) * 8, 66, 52, 72, c, true)}</g>`; });
  o += glowAt(316, 100, 40, LIME, 0.4, 14) + backStack(316, 104, 90, 3, 46);
  o += `<rect x="276" y="68" width="82" height="68" rx="12" fill="none" stroke="${LIME}" stroke-width="2.5" stroke-dasharray="6 6" opacity=".85"/>`;
  // the burraco: seven hearts, large, with a gold lit edge
  o += glowAt(190, 250, 120, "#F7D25C", 0.28, 20);
  o += ssh(190, 322, 150, 9, 0.5, 6);
  ["4h", "5h", "6h", "7h", "8h", "9h", "10h"].forEach((c, i) => { o += card(34 + i * 40, 226, 70, 98, c); });
  // the next card landing on the run
  o += glowAt(330, 178, 46, "#FFD27A", 0.4, 14);
  o += `<path d="M298 126 L346 168 M312 112 L362 150 M286 142 L328 184" stroke="#FFF6D6" stroke-width="3" stroke-linecap="round" opacity=".35"/>`;
  o += ssh(338, 236, 40, 7, 0.4, 5);
  o += `<g transform="rotate(14 338 190)">${card(304, 138, 68, 96, "Jh", true)}</g>`;
  o += sparkle(374, 150, 9) + sparkle(290, 200, 6, "#FFF6C8", 0.85) + sparkle(160, 214, 7, "#FFF6C8", 0.8);
  // the bonus
  o += `<g transform="rotate(-4 120 350)"><rect x="70" y="334" width="100" height="32" rx="16" fill="#C99A1E"/><rect x="70" y="330" width="100" height="32" rx="16" fill="#F7D25C"/>${T(120, 347, "+200", 22, "#3B2A00")}</g>`;
  return o + `</g>`;
}

function burracoE() {
  // dusk sky and a long felt table running to the horizon
  const sk = U("sk");
  let o = `<defs><linearGradient id="${sk}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1D5F7E"/><stop offset=".55" stop-color="#6FA8A8"/><stop offset="1" stop-color="#F5C98A"/></linearGradient></defs>`;
  o += `<rect width="400" height="400" fill="url(#${sk})"/>`;
  o += glowAt(286, 118, 70, "#FFE9B0", 0.8, 24) + sparkle(70, 52, 7) + sparkle(332, 60, 9) + sparkle(210, 36, 5, "#FFF6C8", 0.7);
  // the table in perspective
  o += felt(`<path d="M120 126 H300 L470 400 H-70Z"/>`, { spotX: 60, spotY: 20, light: "#3FB583", mid: "#1D7C57", dark: "#0B4A37" });
  o += `<path d="M120 126 H300 L470 400 H-70Z" fill="none" stroke="#E0A867" stroke-width="3" opacity=".7"/>`;
  o += `<path d="M150 126 L40 400 M180 126 L130 400 M210 126 L210 400 M240 126 L290 400 M270 126 L380 400" stroke="#9FE8C4" stroke-width="1.4" opacity=".16"/>`;
  // far away: the kings, the deck and the pozzetto
  o += ssh(168, 146, 30, 3, 0.4, 2);
  ["Ks", "Kd", "Kc"].forEach((c, i) => { o += `<g transform="rotate(${(i - 1) * 10} 168 150)">${card(156 + (i - 1) * 4, 124, 24, 33, c)}</g>`; });
  o += ssh(262, 148, 24, 3, 0.4, 2) + backStack(254, 140, 0, 3, 18) + `<g transform="rotate(8 276 140)">${card(268, 126, 18, 25, "Qs")}</g>`;
  o += glowAt(300, 150, 20, LIME, 0.4, 8);
  // mid: the dirty run with the joker, small
  o += ssh(200, 214, 74, 4, 0.4, 3);
  ["4s", "5s", "6s", "J", "8s", "9s", "10s"].forEach((c, i) => {
    if (c === "J") o += jokerCard(124 + i * 24, 176, 32, 44);
    else o += card(124 + i * 24, 176, 32, 44, c);
  });
  o += `<rect x="${124 + 3 * 24 - 2}" y="174" width="36" height="48" rx="6" fill="none" stroke="#F26B3A" stroke-width="2" stroke-dasharray="4 3"/>`;
  // the hero: a big fan of seven hearts in the foreground, cropped by the frame
  o += glowAt(200, 330, 130, "#F7D25C", 0.35, 24);
  o += ssh(200, 396, 190, 14, 0.5, 8);
  ["4h", "5h", "6h", "7h", "8h", "9h", "10h"].forEach((c, i) => {
    const a = (i - 3) * 11;
    o += `<g transform="rotate(${a} 200 560)">${card(150, 236, 100, 140, c)}</g>`;
  });
  o += sparkle(86, 266, 10) + sparkle(318, 252, 8) + sparkle(50, 330, 6, "#FFF6C8", 0.8);
  o += coin(338, 224, "+200", 24);
  return o;
}

/* Scala 40: the joker swap. A real 7 of diamonds drops into the run's gap and the joker that held the place flies out; the 40 to open */
function scala40() {
  let o = fullBg([[0, "#6A2342"], [0.6, "#3A1230"], [1, "#220A1E"]]);
  o += spot(200, 230, 200, 150, 0.14);
  [[40, 44, 1.8], [96, 90, 1.3], [150, 36, 1.5], [350, 60, 1.4], [372, 200, 1.6], [24, 196, 1.2], [226, 70, 1.2]].forEach(([x, y, r]) => { o += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".7"/>`; });
  // the run on the table with a gap
  o += ssh(200, 372, 170, 8, 0.45, 5);
  ["5d", "6d", null, "8d", "9d"].forEach((c, i) => { if (c) o += card(26 + i * 70, 264, 66, 92, c, true); });
  o += `<rect x="${26 + 2 * 70 + 1}" y="266" width="64" height="88" rx="10" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 6" opacity=".45"/>`;
  // the real 7 dropping in
  o += glowAt(202, 220, 60, LIME, 0.55, 18);
  o += `<path d="M184 150 L184 206 M206 140 L206 200 M164 160 L166 212" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".22"/>`;
  o += at("7d", 202, 226, 84, -8, true) + `<g transform="rotate(-8 202 226)"><rect x="158" y="164" width="88" height="124" rx="12" fill="none" stroke="${LIME}" stroke-width="3" opacity=".9"/></g>`;
  // the joker flying out, orange glow and a trail
  o += `<path d="M268 168 L322 108 M290 186 L346 132 M254 150 L304 94" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".22"/>`;
  o += glowAt(316, 104, 70, "#F26B3A", 0.55, 20);
  o += `<g transform="rotate(16 316 108)">${jokerCard(280, 40, 78, 108)}<rect x="276" y="36" width="86" height="116" rx="12" fill="none" stroke="#F26B3A" stroke-width="3" stroke-dasharray="7 6"/></g>`;
  o += sparkle(262, 52, 10) + sparkle(372, 168, 7, "#FFF6C8", 0.85) + sparkle(112, 140, 6, "#FFF6C8", 0.8);
  o += coin(60, 70, "40", 34);
  return o;
}




// G: like the Chess cover: warm sky, a felt table in real perspective with melds receding, a chunky hero card in front
function machiavelli() {
  const g = U("mg"), f = U("mf");
  let o = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9A8F0"/><stop offset=".55" stop-color="#F6C9B0"/><stop offset="1" stop-color="#FFE7B8"/></linearGradient><linearGradient id="${f}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2FA37A"/><stop offset="1" stop-color="#0E5A47"/></linearGradient></defs>`;
  o += `<rect width="400" height="400" fill="url(#${g})"/>`;
  o += glowAt(300, 120, 110, "#FFF3C4", 0.7, 30) + sparkle(70, 60, 8, "#fff", 0.9) + sparkle(330, 90, 12, "#fff", 0.95);
  // table plane with converging edges and stitched lines
  o += `<path d="M0 400 L0 205 L400 205 L400 400 Z" fill="url(#${f})"/>`;
  for (let i = -4; i <= 4; i++) o += `<path d="M${200 + i * 28} 205 L${200 + i * 140} 400" stroke="#fff" stroke-width="1.5" opacity=".1"/>`;
  o += `<rect y="205" width="400" height="3" fill="#8CF5C2" opacity=".5"/>`;
  // receding rows: the farther, the smaller and higher
  const row = (codes, y, w, gapAt) => { const h = w * 1.4, gap = w * 0.12, tot = codes.length * w + (codes.length - 1) * gap; let r = `<ellipse cx="200" cy="${y + h}" rx="${tot / 2 + 6}" ry="${w * 0.12}" fill="#000" opacity=".25"/>`; codes.forEach((c, i) => { const x = 200 - tot / 2 + i * (w + gap); if (c) r += card(x, y, w, h, c, true); else r += `<rect x="${x + 1}" y="${y + 2}" width="${w - 2}" height="${h - 4}" rx="${w * 0.14}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 5" opacity=".6"/>`; }); return r; };
  o += row(["Qs", "Qh", "Qd"], 196, 22);
  o += row(["2c", "3c", "4c", "5c", "6c"], 214, 34);
  o += row(["4h", "5h", "6h", null, "8h", "9h"], 252, 52);
  // the hero: a chunky 7h with visible thickness, tilted, glowing, about to drop into the gap
  o += `<ellipse cx="208" cy="318" rx="34" ry="7" fill="#000" opacity=".3"/>`;
  o += glowAt(206, 120, 90, "#FFE066", 0.7, 26);
  o += `<path d="M204 196 L204 250" stroke="#fff" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" opacity=".85" fill="none"/>`;
  o += `<g transform="translate(36 -118) scale(.82) rotate(-9 206 230)"><rect x="150" y="210" width="112" height="152" rx="16" fill="#C9B078"/>${card(146, 200, 112, 156, "7h", true)}<rect x="146" y="200" width="112" height="156" rx="16" fill="none" stroke="#FFD23B" stroke-width="4"/><path d="M158 212 Q176 206 196 208" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7" fill="none"/></g>`;
  o += sparkle(120, 190, 10, "#fff", 0.95) + sparkle(290, 220, 8, "#FFF6C8", 0.9);
  return o;
}

function burraco() {
  let o = ssh(220, 388, 170, 15, 0.5, 9);
  o += `<g transform="rotate(8 200 200)">`;
  // a game screen in a cream frame, like the pinball cover
  o += slab(30, 36, 340, 326, 38, "#FFF3D6", "#D9C08A", 9);
  const sc = U("sc");
  o += `<defs><linearGradient id="${sc}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E3A52"/><stop offset="1" stop-color="#17795A"/></linearGradient></defs>`;
  o += `<rect x="44" y="50" width="312" height="298" rx="28" fill="url(#${sc})"/>`;
  o += spot(180, 200, 190, 130, 0.14);
  [[70, 74, 1.6], [120, 66, 1.2], [226, 80, 1.4], [276, 70, 1.1], [90, 120, 1.2]].forEach(([x, y, r]) => { o += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".7"/>`; });
  // the pozzetto glowing at the top left, the three kings at the top right
  o += glowAt(94, 106, 40, LIME, 0.45, 14) + backStack(94, 110, 90, 3, 44);
  o += `<rect x="56" y="74" width="80" height="66" rx="12" fill="none" stroke="${LIME}" stroke-width="2.5" stroke-dasharray="6 6" opacity=".85"/>`;
  ["Ks", "Kd", "Kc"].forEach((c, i) => { o += `<g transform="rotate(${(i - 1) * 9} 300 140)">${card(276 + (i - 1) * 6, 78, 44, 62, c)}</g>`; });
  // the run with a gap for the 7
  o += ssh(200, 296, 140, 7, 0.4, 5);
  ["4h", "5h", "6h", null, "8h", "9h", "10h"].forEach((c, i) => { if (c) o += card(58 + i * 40, 222, 56, 78, c); });
  o += `<rect x="${58 + 3 * 40 + 2}" y="226" width="52" height="70" rx="9" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 5" opacity=".4"/>`;
  // a wild 2 flying in, orange dashed, with a trail
  o += `<path d="M150 104 L196 168 M168 90 L216 158 M138 124 L178 180" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".22"/>`;
  o += glowAt(208, 178, 52, "#F26B3A", 0.5, 16);
  o += `<g transform="rotate(16 214 176)">${card(180, 126, 68, 96, "2s", true)}<rect x="176" y="122" width="76" height="104" rx="12" fill="none" stroke="#F26B3A" stroke-width="3" stroke-dasharray="7 6"/></g>`;
  o += sparkle(262, 130, 10) + sparkle(160, 150, 6, "#FFF6C8", 0.85) + sparkle(286, 214, 6, "#FFF6C8", 0.7);
  o += `<g transform="rotate(-6 288 328)">${T(288, 328, "+100", 34, LIME)}</g>`;
  return o + `</g>`;
}

/* ---------- Hearts, Spades, Belote and Pinochle covers (full-bleed scenes, one hero each); batakB is an unused draft ---------- */
const fullBg = (stops, x2 = 0, y2 = 1) => {
  const id = U("fb");
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient></defs><rect width="400" height="400" fill="url(#${id})"/>`;
};
const at = (c, cx, cy, w, rot, big = true) =>
  `<g transform="rotate(${rot} ${f(cx)} ${f(cy)})">${card(cx - w / 2, cy - (w * 1.4) / 2, w, w * 1.4, c, big)}</g>`;
const lilyPad = (x, y, rx, ry, txt, size = 26) =>
  ssh(x, y + ry + 4, rx, 5, 0.4, 3) + `<ellipse cx="${x}" cy="${y + 5}" rx="${rx}" ry="${ry}" fill="#2E8A2A"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#9BE36B"/>` +
  `<path d="M${x - 5} ${y - ry} L${x + 5} ${y - ry} L${x} ${y - 2}Z" fill="#2A6A5A" opacity=".55"/>` + (txt ? T(x, y + 2, txt, size, INK) : "");

/* Hearts: shooting the moon, every heart and the Queen of spades streaming up to the moon */
function hearts() {
  let o = fullBg([[0, "#0A1B45"], [0.58, "#3A2C7A"], [1, "#8A4A96"]]);
  [[44, 50, 1.8], [96, 98, 1.3], [150, 40, 1.5], [346, 40, 1.4], [372, 190, 1.6], [28, 170, 1.2], [210, 90, 1.2], [62, 210, 1.4]].forEach(([x, y, r]) => { o += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".75"/>`; });
  o += sparkle(70, 70, 8) + sparkle(330, 232, 6, "#FFF6C8", 0.8);
  o += glowAt(292, 122, 100, "#FFE9B0", 0.5, 28);
  o += `<circle cx="292" cy="122" r="66" fill="#FFF1C2"/><circle cx="270" cy="104" r="11" fill="#F0DDA0" opacity=".7"/><circle cx="312" cy="140" r="14" fill="#F0DDA0" opacity=".6"/><circle cx="300" cy="94" r="6" fill="#F0DDA0" opacity=".6"/>`;
  // the lake below with the moon's long reflection
  o += `<rect y="336" width="400" height="64" fill="#1B2563"/>`;
  [[292, 346, 54], [292, 358, 38], [292, 370, 24], [292, 382, 12]].forEach(([x, y, w]) => { o += `<rect x="${x - w}" y="${y}" width="${w * 2}" height="4" rx="2" fill="#FFE9B0" opacity=".35"/>`; });
  // the cards streaming away toward the moon, smaller as they go
  o += sparkle(244, 164, 5, "#FFF6C8", 0.8) + sparkle(214, 196, 6, "#FFF6C8", 0.7) + sparkle(178, 232, 5, "#FFF6C8", 0.7);
  o += glowAt(104, 262, 64, "#A27BFF", 0.55, 18) + ssh(108, 336, 60, 8, 0.5, 5);
  o += at("5h", 266, 146, 40, 30) + at("10h", 238, 176, 48, 24) + at("Kh", 202, 210, 58, 16, true) + at("Ah", 164, 246, 68, 6, true);
  o += at("Qs", 104, 262, 98, -10, true);
  return o;
}

/* Crazy Eights: a violet felt table under a lamp. The wild 8 slams onto the pile (impact ring, speed lines), the suit
 * picker pops up over it with hearts chosen, the stock waits on the left and your hand fans in from the bottom with a +2 ready */
/** Crazy Eights' own card back (no lake): deep violet with a gold border, a diamond lattice and an 8 medallion. */
function c8Back(x, y, w, h) {
  const id = U("cb"), cl = U("cc");
  let lat = "";
  for (let i = -6; i <= 12; i++) lat += `<path d="M${f(x + i * w * 0.16)} ${f(y)} L${f(x + i * w * 0.16 + h)} ${f(y + h)} M${f(x + i * w * 0.16)} ${f(y + h)} L${f(x + i * w * 0.16 + h)} ${f(y)}" stroke="#B9A2FF" stroke-opacity=".16" stroke-width="1"/>`;
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5B3FA8"/><stop offset="1" stop-color="#2A1A5C"/></linearGradient><clipPath id="${cl}"><rect x="${f(x + w * 0.07)}" y="${f(y + w * 0.07)}" width="${f(w * 0.86)}" height="${f(h - w * 0.14)}" rx="${f(w * 0.07)}"/></clipPath></defs>` +
    `<rect x="${f(x)}" y="${f(y)}" width="${w}" height="${h}" rx="${f(w * 0.11)}" fill="${CREAM}" stroke="#DCCCA4" stroke-width="1.2"/>` +
    `<rect x="${f(x + w * 0.07)}" y="${f(y + w * 0.07)}" width="${f(w * 0.86)}" height="${f(h - w * 0.14)}" rx="${f(w * 0.07)}" fill="url(#${id})"/>` +
    `<g clip-path="url(#${cl})">${lat}</g>` +
    `<rect x="${f(x + w * 0.12)}" y="${f(y + w * 0.12)}" width="${f(w * 0.76)}" height="${f(h - w * 0.24)}" rx="${f(w * 0.05)}" fill="none" stroke="#E2C56D" stroke-width="1.4" opacity=".8"/>` +
    `<circle cx="${f(x + w / 2)}" cy="${f(y + h / 2)}" r="${f(w * 0.24)}" fill="#2A1A5C" stroke="#E2C56D" stroke-width="2"/>` +
    T(x + w / 2, y + h / 2 + w * 0.01, "8", w * 0.3, "#FFC93C");
}

function crazyeights() {
  // clean and calm: the game's own card back with the wild 8 on the left, the four eights fanned face up on the right
  let o = fullBg([[0, "#3B2C78"], [0.6, "#231850"], [1, "#130C2C"]]);
  o += `<circle cx="200" cy="204" r="150" fill="#2E2163"/><circle cx="200" cy="204" r="150" fill="none" stroke="#E2C56D" stroke-width="2" opacity=".18"/>`;
  o += spot(200, 180, 200, 160, 0.1);
  // the card back, big and tilted
  o += ssh(116, 334, 70, 10, 0.5, 7);
  o += `<g transform="rotate(-10 112 208)">${c8Back(50, 122, 124, 172)}</g>`;
  // the eights fanned face up, the wild 8 of spades in front
  o += ssh(290, 340, 92, 10, 0.5, 7);
  o += at("8h", 238, 204, 92, -16, true);
  o += at("8c", 262, 198, 92, -4, true);
  o += at("8d", 286, 200, 92, 8, true);
  o += glowAt(312, 214, 70, "#FFC93C", 0.3, 18);
  o += at("8s", 312, 214, 98, 20, true);
  o += sparkle(66, 78, 9) + sparkle(340, 80, 11) + sparkle(356, 338, 6, "#FFF6C8", 0.8);
  return o;
}

/* Spades: the Ace of spades slashes through a trick of hearts, a giant spade behind it */
function spades() {
  let o = fullBg([[0, "#0E4559"], [1, "#061B26"]]);
  o += `<g transform="translate(26 14) scale(17.4)"><path d="${SUIT.s}" fill="#0F5167"/><path d="${SUIT.s}" fill="none" stroke="#1F8AA3" stroke-width=".35" opacity=".7"/></g>`;
  o += spot(200, 200, 190, 150, 0.12);
  o += `<path d="M30 104 L112 70 M24 138 L96 108 M40 72 L118 44" stroke="${LIME}" stroke-width="6" stroke-linecap="round" opacity=".8"/>`;
  // three hearts knocked aside
  o += ssh(92, 330, 56, 8, 0.45, 5) + at("Kh", 90, 282, 66, -26, true);
  o += ssh(316, 332, 56, 8, 0.45, 5) + at("Qh", 312, 286, 66, 22, true);
  o += glowAt(210, 190, 90, "#7FE8F5", 0.45, 22) + ssh(216, 350, 70, 9, 0.5, 6);
  o += at("9h", 214, 292, 62, -4);
  o += at("As", 210, 188, 114, -9, true);
  o += sparkle(298, 112, 10) + sparkle(120, 224, 6, "#FFF6C8", 0.8);
  o += coin(338, 78, "4", 24);
  return o;
}

/* Belote: a gingham bistro tablecloth, the Jack and the 9 of trumps with the King and Queen (belote-rebelote) */
function belote() {
  const gp = U("gp");
  let o = `<defs><pattern id="${gp}" width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)"><rect width="56" height="56" fill="#F6E7CC"/><rect width="28" height="56" fill="#C94A55" opacity=".5"/><rect width="56" height="28" fill="#C94A55" opacity=".5"/></pattern>` +
    `<radialGradient id="${gp}v" cx="50%" cy="45%" r="70%"><stop offset=".5" stop-color="#2A0F10" stop-opacity="0"/><stop offset="1" stop-color="#2A0F10" stop-opacity=".55"/></radialGradient></defs>`;
  o += `<rect width="400" height="400" fill="url(#${gp})"/><rect width="400" height="400" fill="url(#${gp}v)"/>`;
  o += glowAt(300, 190, 90, "#FFD27A", 0.5, 24);
  o += ssh(100, 326, 50, 7, 0.4, 5) + at("9h", 92, 246, 84, -15);
  o += ssh(330, 340, 70, 8, 0.4, 5) + at("Kh", 296, 214, 88, 11, true) + at("Qh", 346, 240, 88, 21, true);
  o += glowAt(200, 190, 76, "#FFD27A", 0.4, 18) + ssh(204, 276, 58, 8, 0.4, 5);
  o += at("Jh", 198, 190, 108, -3, true);
  o += sparkle(262, 98, 12) + sparkle(130, 108, 8) + sparkle(350, 130, 7, "#FFF6C8", 0.85);
  return o;
}

/* Batak: a trick landing on the lake, ripples spreading, a small heart trump cutting the clubs */
function batakB() {
  let o = fullBg([[0, "#10708A"], [1, "#06303F"]]);
  o += `<circle cx="206" cy="206" r="200" fill="#0B5A70" opacity=".5"/>`;
  [46, 84, 124, 166, 210].forEach((r, i) => { o += `<circle cx="206" cy="206" r="${r}" fill="none" stroke="#B6F0F0" stroke-width="${3.2 - i * 0.45}" opacity="${f(0.5 - i * 0.08)}"/>`; });
  o += spot(206, 206, 180, 160, 0.12);
  o += lilyPad(62, 78, 44, 30, "7", 34) + lilyPad(346, 326, 36, 24) + lilyPad(54, 336, 26, 18) + lilyPad(352, 62, 24, 17);
  o += sparkle(330, 130, 7) + sparkle(78, 196, 6, "#FFF6C8", 0.85);
  o += at("Ac", 150, 176, 76, -14, true);
  o += at("Kc", 258, 164, 76, 10, true);
  o += at("9c", 170, 272, 72, 8);
  o += glowAt(262, 262, 60, LIME, 0.55, 16) + at("4h", 262, 258, 84, -7);
  o += `<g transform="rotate(-7 262 258)"><rect x="216" y="196" width="92" height="124" rx="12" fill="none" stroke="${LIME}" stroke-width="3" opacity=".9"/></g>`;
  return o;
}

/* Pinochle: a double pinochle in the spotlight, two Queens of spades and two Jacks of diamonds, worth 300 */
function pinochle() {
  const sp = U("pl");
  let o = fullBg([[0, "#0E4D5F"], [1, "#04202B"]]);
  o += `<defs><linearGradient id="${sp}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6D6" stop-opacity=".3"/><stop offset="1" stop-color="#FFF6D6" stop-opacity=".02"/></linearGradient></defs>`;
  o += `<path d="M150 0 H250 L400 400 H0Z" fill="url(#${sp})"/>`;
  o += `<ellipse cx="200" cy="330" rx="190" ry="34" fill="#FFF6D6" opacity=".14"/>`;
  [[104, 160], [296, 160]].forEach(([cx]) => {
    o += ssh(cx, 292, 74, 8, 0.5, 5);
    o += at("Qs", cx - 32, 190, 84, -8, true) + at("Jd", cx + 30, 198, 84, 7, true);
  });
  o += glowAt(200, 190, 110, "#F7D25C", 0.2, 24);
  o += sparkle(200, 96, 12) + sparkle(62, 88, 7) + sparkle(340, 96, 8) + sparkle(200, 268, 6, "#FFF6C8", 0.8);
  // the 300 ribbon
  o += `<path d="M96 312 L132 312 L132 350 L96 350 L110 331Z" fill="#B58A12"/><path d="M304 312 L268 312 L268 350 L304 350 L290 331Z" fill="#B58A12"/>`;
  o += `<rect x="116" y="322" width="168" height="44" rx="10" fill="#C99A1E"/><rect x="116" y="316" width="168" height="44" rx="10" fill="#F7D25C"/>` + T(200, 339, "300", 34, "#3B2A00");
  return o;
}

/* Batak option C: the must-raise staircase, each club higher than the last, a small trump cutting the Ace */
function batakC() {
  let o = fullBg([[0, "#10708A"], [1, "#06303F"]]);
  [60, 104, 150].forEach((r, i) => { o += `<circle cx="318" cy="86" r="${r}" fill="none" stroke="#B6F0F0" stroke-width="${3 - i * 0.7}" opacity="${f(0.45 - i * 0.12)}"/>`; });
  o += spot(250, 170, 220, 160, 0.12);
  o += lilyPad(60, 76, 42, 29, "9", 34) + lilyPad(346, 340, 34, 22) + lilyPad(120, 350, 28, 18);
  o += `<path d="M96 322 C170 300 214 240 262 192" stroke="#B6F0F0" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" fill="none" opacity=".5"/>`;
  const steps = [["7c", 64, 296, 50, -12], ["10c", 110, 262, 56, -8], ["Jc", 156, 226, 62, -4], ["Qc", 206, 190, 68, 0], ["Kc", 258, 152, 76, 5], ["Ac", 316, 112, 86, 10]];
  steps.forEach(([c, cx, cy, w, r]) => { o += ssh(cx + 4, cy + w * 0.74, w * 0.42, 5, 0.35, 4) + at(c, cx, cy, w, r); });
  // the small trump landing on the Ace
  o += glowAt(330, 150, 54, LIME, 0.55, 16);
  o += `<g transform="rotate(-14 336 168)">${card(312, 128, 48, 67, "2h", true)}<rect x="308" y="124" width="56" height="75" rx="9" fill="none" stroke="${LIME}" stroke-width="3"/></g>`;
  o += sparkle(374, 112, 9) + sparkle(290, 150, 6, "#FFF6C8", 0.85) + sparkle(160, 150, 6, "#FFF6C8", 0.7);
  return o;
}

/* Batak option D: the auction, one big winning bid on a lit lily pad with the trump it names, the outbid pads fading */
function batakD() {
  let o = fullBg([[0, "#10708A"], [1, "#06303F"]]);
  [70, 116, 164, 212].forEach((r, i) => { o += `<circle cx="200" cy="168" r="${r}" fill="none" stroke="#B6F0F0" stroke-width="${3 - i * 0.5}" opacity="${f(0.45 - i * 0.09)}"/>`; });
  o += spot(200, 168, 190, 130, 0.14);
  // the outbid pads, fading back
  o += `<g opacity=".55">${lilyPad(62, 100, 36, 25, "5", 28)}${lilyPad(338, 112, 34, 24, "6", 28)}${lilyPad(70, 262, 32, 22, "7", 26)}</g>`;
  // the winning bid
  o += glowAt(200, 160, 100, LIME, 0.5, 26);
  o += ssh(200, 244, 96, 10, 0.5, 6) + `<ellipse cx="200" cy="178" rx="92" ry="64" fill="#2E8A2A"/><ellipse cx="200" cy="168" rx="92" ry="64" fill="#9BE36B"/><path d="M193 104 L207 104 L200 166Z" fill="#2A6A5A" opacity=".55"/>`;
  o += T(188, 170, "9", 92, INK);
  // the trump it names, planted like a flag
  o += `<circle cx="262" cy="150" r="27" fill="#FFF8EA"/>` + suitAt("h", 249, 138, 26);
  o += sparkle(298, 100, 11) + sparkle(110, 140, 8) + sparkle(300, 226, 6, "#FFF6C8", 0.8);
  // the bidder's hand: trumps fanned at the foot of the pond
  o += ssh(200, 396, 120, 10, 0.5, 6);
  ["Ah", "Kh", "Jh", "10h", "7h"].forEach((c, i) => {
    o += `<g transform="rotate(${(i - 2) * 12} 200 470)">${card(166, 296, 68, 95, c, true)}</g>`;
  });
  return o;
}

/* Batak option E: no lake. A Turkish tile pattern behind the must-raise staircase, a small heart trump cutting the Ace of clubs in a burst, the winning bid on a plaque */
function batak() {
  const pt = U("tp"), vg = U("tv");
  let o = fullBg([[0, "#123F66"], [1, "#0A1D3A"]]);
  // an eight-pointed star tile, repeated
  o += `<defs><pattern id="${pt}" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">` +
    `<rect x="14" y="14" width="36" height="36" fill="none" stroke="#3E86B5" stroke-width="2" opacity=".5"/><rect x="14" y="14" width="36" height="36" fill="none" stroke="#3E86B5" stroke-width="2" opacity=".5" transform="rotate(45 32 32)"/>` +
    `<circle cx="32" cy="32" r="5" fill="#E26A5A" opacity=".55"/><circle cx="0" cy="0" r="3" fill="#3E86B5" opacity=".5"/><circle cx="64" cy="0" r="3" fill="#3E86B5" opacity=".5"/><circle cx="0" cy="64" r="3" fill="#3E86B5" opacity=".5"/><circle cx="64" cy="64" r="3" fill="#3E86B5" opacity=".5"/></pattern>` +
    `<radialGradient id="${vg}" cx="70%" cy="30%" r="80%"><stop offset="0" stop-color="#0A1D3A" stop-opacity="0"/><stop offset="1" stop-color="#0A1D3A" stop-opacity=".75"/></radialGradient></defs>`;
  o += `<rect width="400" height="400" fill="url(#${pt})"/><rect width="400" height="400" fill="url(#${vg})"/>`;
  // the burst where the trump lands
  let rays = "";
  for (let i = 0; i < 14; i++) {
    const a = (i * 360) / 14, w = 5;
    rays += `<path d="M0 0 L${f(150 * Math.cos(((a - w) * Math.PI) / 180))} ${f(150 * Math.sin(((a - w) * Math.PI) / 180))} L${f(150 * Math.cos(((a + w) * Math.PI) / 180))} ${f(150 * Math.sin(((a + w) * Math.PI) / 180))}Z"/>`;
  }
  o += `<g transform="translate(326 122)" fill="#FFE9B0" opacity=".22">${rays}</g>` + glowAt(326, 122, 80, "#FFD27A", 0.5, 22);
  // the staircase of clubs, each one higher than the last
  const steps = [["7c", 62, 300, 52, -12], ["10c", 110, 264, 58, -8], ["Jc", 158, 228, 64, -4], ["Qc", 208, 192, 70, 0], ["Kc", 262, 154, 78, 5], ["Ac", 326, 112, 90, 9]];
  steps.forEach(([c, cx, cy, w, r]) => { o += ssh(cx + 4, cy + w * 0.74, w * 0.42, 5, 0.4, 4) + at(c, cx, cy, w, r); });
  // the small trump cutting the Ace
  o += `<g transform="rotate(-16 340 176)">${card(314, 134, 52, 73, "2h", true)}<rect x="310" y="130" width="60" height="81" rx="9" fill="none" stroke="#FFE9B0" stroke-width="3"/></g>`;
  o += `<path d="M296 190 L270 206 M304 206 L284 232 M360 214 L378 236" stroke="#FFF6D6" stroke-width="3.5" stroke-linecap="round"/>`;
  o += sparkle(380, 96, 10) + sparkle(292, 128, 7, "#FFF6C8", 0.9) + sparkle(150, 160, 6, "#FFF6C8", 0.7);
  // the winning bid and its trump on a plaque
  o += `<g transform="rotate(-6 78 78)">` + slab(32, 38, 92, 66, 16, "#FFF8EA", "#D9C9A3", 7) + T(66, 70, "9", 52, INK) + `<circle cx="104" cy="58" r="14" fill="#FFF8EA" stroke="#E2C56D" stroke-width="1.5"/>` + suitAt("h", 95, 49, 18) + `</g>`;
  return o;
}

/* Klaverjassen (16 Nov 2026, premium look, own materials): a bruin café table at night seen low across the baize. The Ace of
 * clubs comes down on the Jack, Queen and King of trumps (four in a row + stuk = +70 roem); the score on a beer mat, your hand out of focus. */
function klaverjassen() {
  let n = 0;
  const id = (p) => `kj${p}${++n}`;
  const SUIT = {
    h: "M10 18.5 C3 13 0 9.5 0 6 A5 5 0 0 1 10 3.6 A5 5 0 0 1 20 6 C20 9.5 17 13 10 18.5Z",
    d: "M10 0 L18 10 L10 20 L2 10Z",
    s: "M10 0.5 C17 7 20 10 20 13 A4.6 4.6 0 0 1 11.6 15.6 L13.2 19.6 H6.8 L8.4 15.6 A4.6 4.6 0 0 1 0 13 C0 10 3 7 10 0.5Z",
    c: "M10 1 A4.7 4.7 0 0 1 13.6 8.8 A4.7 4.7 0 1 1 11.6 15.4 L13.2 19.6 H6.8 L8.4 15.4 A4.7 4.7 0 1 1 6.4 8.8 A4.7 4.7 0 0 1 10 1Z",
  };
  const r2 = (x) => +x.toFixed(2);
  const suit = (s, x, y, size, fill) => `<path d="${SUIT[s]}" fill="${fill}" transform="translate(${r2(x)} ${r2(y)}) scale(${r2(size / 20)})"/>`;
  const defs = [];
  const D = (x) => (defs.push(x), "");
  const blur = (sd) => {
    const k = id("b");
    D(`<filter id="${k}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${sd}"/></filter>`);
    return `filter="url(#${k})"`;
  };
  // paper for the card faces, gold for court frames
  const paper = id("pp");
  D(`<linearGradient id="${paper}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFDF6"/><stop offset=".6" stop-color="#F7F0DF"/><stop offset="1" stop-color="#E9DFC6"/></linearGradient>`);
  const gold = id("gd");
  D(`<linearGradient id="${gold}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6DC8A"/><stop offset=".5" stop-color="#C99A2E"/><stop offset="1" stop-color="#8E6614"/></linearGradient>`);
  const navy = id("nv");
  D(`<linearGradient id="${navy}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22355E"/><stop offset="1" stop-color="#121D38"/></linearGradient>`);
  const crim = id("cr");
  D(`<linearGradient id="${crim}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B3283A"/><stop offset="1" stop-color="#6E1220"/></linearGradient>`);

  /** A card face drawn at the origin, w wide. code like "Ac", "Jc", "Qc", "Kc". */
  const card = (code, w) => {
    const h = w * 1.4, rank = code.slice(0, -1), s = code.slice(-1);
    const ink = s === "h" || s === "d" ? "#C21F33" : "#15161C";
    let o = `<rect width="${w}" height="${r2(h)}" rx="${r2(w * 0.08)}" fill="url(#${paper})" stroke="#CDBF9C" stroke-width="0.8"/>`;
    o += `<rect x="${r2(w * 0.045)}" y="${r2(w * 0.045)}" width="${r2(w * 0.91)}" height="${r2(h - w * 0.09)}" rx="${r2(w * 0.055)}" fill="none" stroke="#D8C38A" stroke-width="0.7" opacity=".8"/>`;
    const idx = (flip) => {
      const g = `<text x="${r2(w * 0.15)}" y="${r2(w * 0.25)}" text-anchor="middle" font-family="Bric" font-weight="800" font-size="${r2(w * 0.22)}" fill="${ink}">${rank}</text>` + suit(s, w * 0.07, w * 0.3, w * 0.16, ink);
      return flip ? `<g transform="rotate(180 ${r2(w / 2)} ${r2(h / 2)})">${g}</g>` : g;
    };
    o += idx(false) + idx(true);
    if (rank !== "A" && rank !== "J" && rank !== "Q" && rank !== "K") {
      const k = +rank, cols = [0.3, 0.7], pw = w * 0.16;
      const pts = k === 9 ? [[0.3, 0.24], [0.7, 0.24], [0.3, 0.41], [0.7, 0.41], [0.5, 0.5], [0.3, 0.59], [0.7, 0.59], [0.3, 0.76], [0.7, 0.76]] : cols.map((c) => [c, 0.5]);
      for (const [px, py] of pts) o += suit(s, px * w - pw / 2, py * h - pw / 2, pw, ink);
    } else if (rank === "A") {
      o += `<circle cx="${r2(w / 2)}" cy="${r2(h / 2)}" r="${r2(w * 0.3)}" fill="#EFE4C7" opacity=".7"/>`;
      o += suit(s, w * 0.24, h / 2 - w * 0.26, w * 0.52, ink);
      o += `<path d="${SUIT[s]}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="0.8" transform="translate(${r2(w * 0.25)} ${r2(h / 2 - w * 0.27)}) scale(${r2((w * 0.52) / 20)})"/>`;
    } else {
      // a court panel: gold frame, deep colour field, the rank as a monogram under a crown/emblem
      const fx = w * 0.2, fy = w * 0.2, fw = w * 0.6, fh = h - w * 0.4;
      const field = rank === "Q" ? crim : navy;
      o += `<rect x="${r2(fx)}" y="${r2(fy)}" width="${r2(fw)}" height="${r2(fh)}" rx="${r2(w * 0.04)}" fill="url(#${gold})"/>`;
      o += `<rect x="${r2(fx + w * 0.03)}" y="${r2(fy + w * 0.03)}" width="${r2(fw - w * 0.06)}" height="${r2(fh - w * 0.06)}" rx="${r2(w * 0.03)}" fill="url(#${field})"/>`;
      const cx = w / 2, cy = h / 2;
      // emblem
      if (rank === "K") o += `<path d="M${r2(cx - w * 0.15)} ${r2(cy - w * 0.12)} L${r2(cx - w * 0.15)} ${r2(cy - w * 0.3)} L${r2(cx - w * 0.07)} ${r2(cy - w * 0.21)} L${r2(cx)} ${r2(cy - w * 0.34)} L${r2(cx + w * 0.07)} ${r2(cy - w * 0.21)} L${r2(cx + w * 0.15)} ${r2(cy - w * 0.3)} L${r2(cx + w * 0.15)} ${r2(cy - w * 0.12)}Z" fill="url(#${gold})"/>`;
      if (rank === "Q") o += `<circle cx="${r2(cx)}" cy="${r2(cy - w * 0.22)}" r="${r2(w * 0.1)}" fill="none" stroke="url(#${gold})" stroke-width="${r2(w * 0.035)}"/>` + `<circle cx="${r2(cx)}" cy="${r2(cy - w * 0.32)}" r="${r2(w * 0.03)}" fill="#F6DC8A"/>`;
      if (rank === "J") o += `<path d="M${r2(cx)} ${r2(cy - w * 0.36)} L${r2(cx + w * 0.11)} ${r2(cy - w * 0.2)} L${r2(cx)} ${r2(cy - w * 0.1)} L${r2(cx - w * 0.11)} ${r2(cy - w * 0.2)}Z" fill="url(#${gold})"/>`;
      o += `<text x="${r2(cx)}" y="${r2(cy + w * 0.22)}" text-anchor="middle" font-family="Bric" font-weight="800" font-size="${r2(w * 0.36)}" fill="url(#${gold})">${rank}</text>`;
      o += suit(s, cx - w * 0.07, cy + w * 0.3, w * 0.14, "#F6DC8A");
    }
    // a soft sheen across the face
    const sh = id("sn");
    D(`<linearGradient id="${sh}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></linearGradient>`);
    o += `<rect width="${w}" height="${r2(h)}" rx="${r2(w * 0.08)}" fill="url(#${sh})"/>`;
    return o;
  };
  /** A card back: deep red with a fine lattice and a gold oval. */
  const back = (w) => {
    const h = w * 1.4, p = id("bk");
    D(`<pattern id="${p}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#7A1626"/><path d="M0 0H6M0 0V6" stroke="#A8303F" stroke-width="1.2"/></pattern>`);
    return `<rect width="${w}" height="${r2(h)}" rx="${r2(w * 0.08)}" fill="#F7F0DF"/><rect x="${r2(w * 0.06)}" y="${r2(w * 0.06)}" width="${r2(w * 0.88)}" height="${r2(h - w * 0.12)}" rx="${r2(w * 0.05)}" fill="url(#${p})"/>` +
      `<ellipse cx="${r2(w / 2)}" cy="${r2(h / 2)}" rx="${r2(w * 0.2)}" ry="${r2(w * 0.28)}" fill="none" stroke="#E2B95A" stroke-width="${r2(w * 0.03)}"/>`;
  };
  /** Place something lying flat on the table: centre (x, y), turned `rot`, seen at the table's tilt. */
  const flat = (inner, w, x, y, rot, tilt = 0.56) => `<g transform="translate(${x} ${y}) scale(1 ${tilt}) rotate(${rot}) translate(${r2(-w / 2)} ${r2(-w * 0.7)})">${inner}</g>`;

  let o = "";
  // ---- the café behind: dark wood panelling, warm lamps out of focus ----
  const wall = id("wl");
  D(`<linearGradient id="${wall}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B170D"/><stop offset="1" stop-color="#140A05"/></linearGradient>`);
  o += `<rect width="400" height="400" fill="url(#${wall})"/>`;
  // a stained-glass window, far and soft
  o += `<g ${blur(5)} opacity=".55"><rect x="24" y="18" width="120" height="96" rx="8" fill="#3A2412"/>` +
    `<rect x="32" y="26" width="32" height="38" fill="#B8462F"/><rect x="68" y="26" width="32" height="38" fill="#D9A23A"/><rect x="104" y="26" width="32" height="38" fill="#3F7A4E"/>` +
    `<rect x="32" y="68" width="32" height="38" fill="#D9A23A"/><rect x="68" y="68" width="32" height="38" fill="#3F7A4E"/><rect x="104" y="68" width="32" height="38" fill="#B8462F"/></g>`;
  // bokeh lamps
  [[300, 40, 26, "#FFC46B", 0.55], [356, 92, 16, "#FFB04A", 0.45], [232, 22, 14, "#FFD98F", 0.45], [180, 70, 10, "#FFC46B", 0.35], [384, 24, 12, "#FFE2A8", 0.4]].forEach(([x, y, r, c, a]) => {
    o += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}" ${blur(r * 0.35)}/>`;
  });
  // the lamp's warm cone over the table
  const cone = id("cn");
  D(`<linearGradient id="${cone}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD58A" stop-opacity=".22"/><stop offset="1" stop-color="#FFD58A" stop-opacity="0"/></linearGradient>`);
  o += `<path d="M168 0 H232 L360 230 H40Z" fill="url(#${cone})"/>`;

  // ---- the table: a mahogany rail round the baize, in perspective ----
  const wood = id("wd");
  D(`<linearGradient id="${wood}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A4E27"/><stop offset=".45" stop-color="#5B2F16"/><stop offset="1" stop-color="#2E160A"/></linearGradient>`);
  o += `<path d="M-40 400 L52 142 H348 L440 400Z" fill="url(#${wood})"/>`;
  o += `<path d="M52 142 H348" stroke="#D99A5B" stroke-width="2" opacity=".55"/>`;
  // wood grain on the rail
  for (let i = 0; i < 9; i++) o += `<path d="M${-30 + i * 6} 400 L${58 + i * 2} 146" stroke="#2A1307" stroke-width="1" opacity=".18"/><path d="M${430 - i * 6} 400 L${342 - i * 2} 146" stroke="#2A1307" stroke-width="1" opacity=".18"/>`;
  const baize = id("bz");
  D(`<radialGradient id="${baize}" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#3C9563"/><stop offset=".45" stop-color="#226B44"/><stop offset="1" stop-color="#0D3321"/></radialGradient>`);
  const noise = id("nz");
  D(`<filter id="${noise}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .1 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>`);
  const bz = "M-6 400 L72 156 H328 L406 400Z";
  const clip = id("bc");
  D(`<clipPath id="${clip}"><path d="${bz}"/></clipPath>`);
  o += `<path d="${bz}" fill="url(#${baize})"/><g clip-path="url(#${clip})"><rect width="400" height="400" fill="#fff" filter="url(#${noise})"/>`;
  // the lamp's pool of light on the cloth
  o += `<ellipse cx="200" cy="262" rx="170" ry="84" fill="#FFE3A0" opacity=".16" ${blur(18)}/></g>`;
  o += `<path d="M72 156 H328" stroke="#07160E" stroke-width="3" opacity=".6"/>`;

  // ---- out of focus at the back: the deck and a coffee cup ----
  o += `<g ${blur(1.6)}>${flat(back(40), 40, 300, 182, 14)}${flat(back(40), 40, 302, 179, 18)}</g>`;
  o += `<g ${blur(2)} opacity=".95"><ellipse cx="106" cy="186" rx="26" ry="9" fill="#EDE6D6"/><path d="M84 160 Q84 186 106 188 Q128 186 128 160Z" fill="#F4EEE2"/><ellipse cx="106" cy="160" rx="22" ry="6" fill="#5A3519"/><path d="M128 166 q12 2 8 12 q-3 6 -10 4" fill="none" stroke="#F4EEE2" stroke-width="4"/></g>`;
  o += `<path d="M98 150 q-6 -10 2 -18 q6 -8 0 -16 M110 152 q-6 -10 2 -18" stroke="#fff" stroke-width="2" fill="none" opacity=".18" ${blur(1.5)}/>`;

  // ---- the trick on the cloth: Jack, Queen and King of clubs ----
  o += `<ellipse cx="200" cy="268" rx="124" ry="30" fill="#000" opacity=".35" ${blur(7)}/>`;
  o += flat(card("Jc", 96), 96, 112, 254, -24);
  o += flat(card("Qc", 96), 96, 186, 234, -6);
  o += flat(card("Kc", 96), 96, 290, 256, 21);
  // the Ace of clubs coming down to finish four in a row plus stuk: sharp, lifted, its shadow on the cloth
  o += `<ellipse cx="246" cy="288" rx="58" ry="14" fill="#000" opacity=".4" ${blur(9)}/>`;
  o += `<g ${blur(1.2)} opacity=".35"><path d="M276 92 L258 134 M292 98 L274 140 M260 88 L242 126" stroke="#FFF1D0" stroke-width="5" stroke-linecap="round"/></g>`;
  o += `<g transform="translate(246 190) rotate(13) scale(1 0.9) translate(-52 -73)">${card("Ac", 104)}</g>`;

  // ---- +70 roem: a gold medallion with a lime ribbon of light ----
  o += `<circle cx="322" cy="104" r="50" fill="#FFD27A" opacity=".35" ${blur(14)}/>`;
  const medal = id("md");
  D(`<radialGradient id="${medal}" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#FFF0B8"/><stop offset=".45" stop-color="#E7B54A"/><stop offset="1" stop-color="#8E6214"/></radialGradient>`);
  o += `<circle cx="322" cy="108" r="40" fill="#5E3F0A"/><circle cx="322" cy="104" r="40" fill="url(#${medal})"/><circle cx="322" cy="104" r="32" fill="none" stroke="#FFF4C9" stroke-width="1.6" opacity=".7"/>`;
  o += `<text x="322" y="102" text-anchor="middle" font-family="Bric" font-weight="800" font-size="27" fill="#3A2504">+70</text>`;
  o += `<text x="322" y="122" text-anchor="middle" font-family="Bric" font-weight="800" font-size="11" letter-spacing="2.5" fill="#3A2504">ROEM</text>`;
  o += `<path d="M300 70 l3 -9 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3Z" fill="#FFF7DA"/>`;

  // ---- the score on a beer mat in the corner, pencil beside it ----
  const mat = `<circle cx="70" cy="70" r="70" fill="#F4ECDA"/><circle cx="70" cy="70" r="64" fill="none" stroke="#C2272D" stroke-width="5"/>` +
    `<path d="M70 18 V122 M24 46 H116" stroke="#C2272D" stroke-width="3"/>` +
    `<text x="46" y="40" text-anchor="middle" font-family="Bric" font-weight="800" font-size="17" fill="#2A1A10">WIJ</text><text x="94" y="40" text-anchor="middle" font-family="Bric" font-weight="800" font-size="17" fill="#2A1A10">ZIJ</text>` +
    `<text x="46" y="68" text-anchor="middle" font-family="Bric" font-weight="700" font-size="16" fill="#2A1A10">96</text><text x="94" y="68" text-anchor="middle" font-family="Bric" font-weight="700" font-size="16" fill="#2A1A10">66</text>` +
    `<text x="46" y="86" text-anchor="middle" font-family="Bric" font-weight="700" font-size="13" fill="#C2272D">+20</text>` +
    `<text x="46" y="108" text-anchor="middle" font-family="Bric" font-weight="700" font-size="16" fill="#2A1A10">182</text><text x="94" y="108" text-anchor="middle" font-family="Bric" font-weight="700" font-size="16" fill="#2A1A10">nat</text>`;
  o += `<ellipse cx="78" cy="350" rx="72" ry="30" fill="#000" opacity=".4" ${blur(6)}/>`;
  o += `<g transform="translate(74 338) scale(1 0.6) rotate(-14) translate(-70 -70)">${mat}</g>`;
  o += `<g transform="translate(150 372) rotate(-32)"><rect x="-4" y="-56" width="8" height="96" rx="2" fill="#E3B23C"/><rect x="-4" y="30" width="8" height="10" fill="#B8B8B8"/><path d="M-4 -56 L0 -70 L4 -56Z" fill="#E9C99C"/><path d="M-1.4 -66 L0 -70 L1.4 -66Z" fill="#333"/></g>`;

  // ---- your hand in the foreground, out of focus, so the trick reads as the centre ----
  o += `<g ${blur(2.4)}>`;
  [[-26, 262], [-12, 300], [2, 338]].forEach(([r, x], i) => {
    o += `<g transform="translate(${x} 416) rotate(${r}) translate(-40 -112)">${i === 2 ? card("9c", 80) : back(80)}</g>`;
  });
  o += `</g>`;
  // a soft vignette
  const vg = id("vg");
  D(`<radialGradient id="${vg}" cx="50%" cy="50%" r="72%"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>`);
  o += `<rect width="400" height="400" fill="url(#${vg})"/>`;
  return `<defs>${defs.join("")}</defs>` + o;
}

/* Toepen (16 Nov 2026, premium look): a dark oak bar table; the 10 of hearts lands on the last trick, TOEP! bursts with impact
   rings in the wood, the penalty tally on a beer mat. */
function toepen() {

  let n = 0;
  const id = (p) => `kj${p}${++n}`;
  const SUIT = {
    h: "M10 18.5 C3 13 0 9.5 0 6 A5 5 0 0 1 10 3.6 A5 5 0 0 1 20 6 C20 9.5 17 13 10 18.5Z",
    d: "M10 0 L18 10 L10 20 L2 10Z",
    s: "M10 0.5 C17 7 20 10 20 13 A4.6 4.6 0 0 1 11.6 15.6 L13.2 19.6 H6.8 L8.4 15.6 A4.6 4.6 0 0 1 0 13 C0 10 3 7 10 0.5Z",
    c: "M10 1 A4.7 4.7 0 0 1 13.6 8.8 A4.7 4.7 0 1 1 11.6 15.4 L13.2 19.6 H6.8 L8.4 15.4 A4.7 4.7 0 1 1 6.4 8.8 A4.7 4.7 0 0 1 10 1Z",
  };
  const r2 = (x) => +x.toFixed(2);
  const suit = (s, x, y, size, fill) => `<path d="${SUIT[s]}" fill="${fill}" transform="translate(${r2(x)} ${r2(y)}) scale(${r2(size / 20)})"/>`;
  const defs = [];
  const D = (x) => (defs.push(x), "");
  const blur = (sd) => {
    const k = id("b");
    D(`<filter id="${k}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${sd}"/></filter>`);
    return `filter="url(#${k})"`;
  };
  // paper for the card faces, gold for court frames
  const paper = id("pp");
  D(`<linearGradient id="${paper}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFDF6"/><stop offset=".6" stop-color="#F7F0DF"/><stop offset="1" stop-color="#E9DFC6"/></linearGradient>`);
  const gold = id("gd");
  D(`<linearGradient id="${gold}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6DC8A"/><stop offset=".5" stop-color="#C99A2E"/><stop offset="1" stop-color="#8E6614"/></linearGradient>`);
  const navy = id("nv");
  D(`<linearGradient id="${navy}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22355E"/><stop offset="1" stop-color="#121D38"/></linearGradient>`);
  const crim = id("cr");
  D(`<linearGradient id="${crim}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B3283A"/><stop offset="1" stop-color="#6E1220"/></linearGradient>`);

  /** A card face drawn at the origin, w wide. code like "Ac", "Jc", "Qc", "Kc". */
  const card = (code, w) => {
    const h = w * 1.4, rank = code.slice(0, -1), s = code.slice(-1);
    const ink = s === "h" || s === "d" ? "#C21F33" : "#15161C";
    let o = `<rect width="${w}" height="${r2(h)}" rx="${r2(w * 0.08)}" fill="url(#${paper})" stroke="#CDBF9C" stroke-width="0.8"/>`;
    o += `<rect x="${r2(w * 0.045)}" y="${r2(w * 0.045)}" width="${r2(w * 0.91)}" height="${r2(h - w * 0.09)}" rx="${r2(w * 0.055)}" fill="none" stroke="#D8C38A" stroke-width="0.7" opacity=".8"/>`;
    const idx = (flip) => {
      const g = `<text x="${r2(w * 0.15)}" y="${r2(w * 0.25)}" text-anchor="middle" font-family="Bric" font-weight="800" font-size="${r2(w * 0.22)}" fill="${ink}">${rank}</text>` + suit(s, w * 0.07, w * 0.3, w * 0.16, ink);
      return flip ? `<g transform="rotate(180 ${r2(w / 2)} ${r2(h / 2)})">${g}</g>` : g;
    };
    o += idx(false) + idx(true);
    if (rank !== "A" && rank !== "J" && rank !== "Q" && rank !== "K") {
      const k = +rank, pw = w * 0.16;
      const L = { 7: [[.3,.24],[.7,.24],[.5,.37],[.3,.5],[.7,.5],[.3,.76],[.7,.76]], 8: [[.3,.24],[.7,.24],[.5,.37],[.3,.5],[.7,.5],[.5,.63],[.3,.76],[.7,.76]], 9: [[.3,.24],[.7,.24],[.3,.41],[.7,.41],[.5,.5],[.3,.59],[.7,.59],[.3,.76],[.7,.76]], 10: [[.3,.24],[.7,.24],[.5,.33],[.3,.41],[.7,.41],[.3,.59],[.7,.59],[.5,.67],[.3,.76],[.7,.76]] };
      const pts = L[k] || [[.5,.3],[.5,.7]];
      for (const [px, py] of pts) o += suit(s, px * w - pw / 2, py * h - pw / 2, pw, ink);
    } else if (rank === "A") {
      o += `<circle cx="${r2(w / 2)}" cy="${r2(h / 2)}" r="${r2(w * 0.3)}" fill="#EFE4C7" opacity=".7"/>`;
      o += suit(s, w * 0.24, h / 2 - w * 0.26, w * 0.52, ink);
      o += `<path d="${SUIT[s]}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="0.8" transform="translate(${r2(w * 0.25)} ${r2(h / 2 - w * 0.27)}) scale(${r2((w * 0.52) / 20)})"/>`;
    } else {
      // a court panel: gold frame, deep colour field, the rank as a monogram under a crown/emblem
      const fx = w * 0.2, fy = w * 0.2, fw = w * 0.6, fh = h - w * 0.4;
      const field = rank === "Q" ? crim : navy;
      o += `<rect x="${r2(fx)}" y="${r2(fy)}" width="${r2(fw)}" height="${r2(fh)}" rx="${r2(w * 0.04)}" fill="url(#${gold})"/>`;
      o += `<rect x="${r2(fx + w * 0.03)}" y="${r2(fy + w * 0.03)}" width="${r2(fw - w * 0.06)}" height="${r2(fh - w * 0.06)}" rx="${r2(w * 0.03)}" fill="url(#${field})"/>`;
      const cx = w / 2, cy = h / 2;
      // emblem
      if (rank === "K") o += `<path d="M${r2(cx - w * 0.15)} ${r2(cy - w * 0.12)} L${r2(cx - w * 0.15)} ${r2(cy - w * 0.3)} L${r2(cx - w * 0.07)} ${r2(cy - w * 0.21)} L${r2(cx)} ${r2(cy - w * 0.34)} L${r2(cx + w * 0.07)} ${r2(cy - w * 0.21)} L${r2(cx + w * 0.15)} ${r2(cy - w * 0.3)} L${r2(cx + w * 0.15)} ${r2(cy - w * 0.12)}Z" fill="url(#${gold})"/>`;
      if (rank === "Q") o += `<circle cx="${r2(cx)}" cy="${r2(cy - w * 0.22)}" r="${r2(w * 0.1)}" fill="none" stroke="url(#${gold})" stroke-width="${r2(w * 0.035)}"/>` + `<circle cx="${r2(cx)}" cy="${r2(cy - w * 0.32)}" r="${r2(w * 0.03)}" fill="#F6DC8A"/>`;
      if (rank === "J") o += `<path d="M${r2(cx)} ${r2(cy - w * 0.36)} L${r2(cx + w * 0.11)} ${r2(cy - w * 0.2)} L${r2(cx)} ${r2(cy - w * 0.1)} L${r2(cx - w * 0.11)} ${r2(cy - w * 0.2)}Z" fill="url(#${gold})"/>`;
      o += `<text x="${r2(cx)}" y="${r2(cy + w * 0.22)}" text-anchor="middle" font-family="Bric" font-weight="800" font-size="${r2(w * 0.36)}" fill="url(#${gold})">${rank}</text>`;
      o += suit(s, cx - w * 0.07, cy + w * 0.3, w * 0.14, "#F6DC8A");
    }
    // a soft sheen across the face
    const sh = id("sn");
    D(`<linearGradient id="${sh}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></linearGradient>`);
    o += `<rect width="${w}" height="${r2(h)}" rx="${r2(w * 0.08)}" fill="url(#${sh})"/>`;
    return o;
  };
  /** A card back: deep red with a fine lattice and a gold oval. */
  const back = (w) => {
    const h = w * 1.4, p = id("bk");
    D(`<pattern id="${p}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#7A1626"/><path d="M0 0H6M0 0V6" stroke="#A8303F" stroke-width="1.2"/></pattern>`);
    return `<rect width="${w}" height="${r2(h)}" rx="${r2(w * 0.08)}" fill="#F7F0DF"/><rect x="${r2(w * 0.06)}" y="${r2(w * 0.06)}" width="${r2(w * 0.88)}" height="${r2(h - w * 0.12)}" rx="${r2(w * 0.05)}" fill="url(#${p})"/>` +
      `<ellipse cx="${r2(w / 2)}" cy="${r2(h / 2)}" rx="${r2(w * 0.2)}" ry="${r2(w * 0.28)}" fill="none" stroke="#E2B95A" stroke-width="${r2(w * 0.03)}"/>`;
  };
  /** Place something lying flat on the table: centre (x, y), turned `rot`, seen at the table's tilt. */
  const flat = (inner, w, x, y, rot, tilt = 0.56) => `<g transform="translate(${x} ${y}) scale(1 ${tilt}) rotate(${rot}) translate(${r2(-w / 2)} ${r2(-w * 0.7)})">${inner}</g>`;


  let o = "";
  // the bar behind: dark wood, warm lamps out of focus
  const wall = id("wl");
  D(`<linearGradient id="${wall}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1608"/><stop offset="1" stop-color="#120804"/></linearGradient>`);
  o += `<rect width="400" height="400" fill="url(#${wall})"/>`;
  for (let i = 0; i < 9; i++) o += `<rect x="${i * 46 - 6}" y="0" width="3" height="150" fill="#000" opacity=".25"/>`;
  [[60, 44, 22, "#FFB347", 0.55], [130, 24, 12, "#FFD27A", 0.5], [330, 52, 26, "#FF9F43", 0.5], [262, 20, 10, "#FFE2A8", 0.45], [380, 110, 14, "#FFB347", 0.35], [18, 112, 12, "#FFC46B", 0.35]].forEach(([x, y, r, c, a]) => {
    o += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}" ${blur(r * 0.35)}/>`;
  });
  // the table: oak planks in perspective
  const oak = id("ok");
  D(`<linearGradient id="${oak}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4523"/><stop offset=".5" stop-color="#9a5a2e"/><stop offset="1" stop-color="#5a3016"/></linearGradient>`);
  o += `<path d="M-60 400 L60 140 H340 L460 400Z" fill="url(#${oak})"/>`;
  for (let i = 1; i < 8; i++) {
    const xt = 60 + i * 35, xb = -60 + i * 65;
    o += `<path d="M${xt} 140 L${xb} 400" stroke="#2e1708" stroke-width="2" opacity=".5"/>`;
  }
  for (let i = 0; i < 26; i++) {
    const x = 70 + ((i * 53) % 270), w = 6 + (i % 4) * 3;
    o += `<path d="M${x} ${150 + (i % 9) * 26} q${w} 3 ${w * 2} 0" stroke="#3a1d0b" stroke-width="1" fill="none" opacity=".35"/>`;
  }
  o += `<path d="M60 140 H340" stroke="#d99a5b" stroke-width="2" opacity=".5"/>`;
  o += `<ellipse cx="200" cy="262" rx="170" ry="80" fill="#FFD9A0" opacity=".14" ${blur(18)}/>`;
  // three cards of the last trick down, the 10 of hearts landing on top: the last trick wins
  o += `<ellipse cx="206" cy="276" rx="120" ry="28" fill="#000" opacity=".35" ${blur(7)}/>`;
  o += flat(card("9h", 92), 92, 120, 258, -20);
  o += flat(card("Ah", 92), 92, 200, 240, -4);
  o += flat(card("Kh", 92), 92, 282, 260, 18);
  o += `<ellipse cx="226" cy="292" rx="56" ry="13" fill="#000" opacity=".4" ${blur(9)}/>`;
  o += `<g ${blur(1.2)} opacity=".35"><path d="M262 92 L244 134 M278 98 L260 140 M246 88 L228 126" stroke="#FFF1D0" stroke-width="5" stroke-linecap="round"/></g>`;
  o += `<g transform="translate(232 196) rotate(12) scale(1 0.9) translate(-52 -73)">${card("10h", 104)}</g>`;
  // TOEP! knock: impact rings on the table and a burst
  o += `<g transform="translate(330 330) scale(1 0.5)" fill="none" stroke="#FFE08A">` + [18, 34, 52].map((r, i) => `<circle r="${r}" stroke-width="${4 - i}" opacity="${0.8 - i * 0.22}"/>`).join("") + `</g>`;
  let rays = "";
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12, a2 = a + 0.13;
    const R = i % 2 ? 58 : 70;
    rays += `L${r2(Math.cos(a) * R)} ${r2(Math.sin(a) * R)} L${r2(Math.cos(a2 + 0.13) * 40)} ${r2(Math.sin(a2 + 0.13) * 40)} `;
  }
  o += `<g transform="translate(316 84) rotate(-10)"><path d="M70 0 ${rays}Z" fill="#FFCF5A" stroke="#a8651a" stroke-width="3" stroke-linejoin="round"/>` +
    `<text x="0" y="9" text-anchor="middle" font-family="Bric" font-weight="800" font-size="30" fill="#2a1606">TOEP!</text></g>`;
  // the beer mat with the penalty tally
  const mat = id("mt");
  D(`<radialGradient id="${mat}" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="#fbf3e1"/><stop offset="1" stop-color="#eadcbd"/></radialGradient>`);
  o += `<ellipse cx="82" cy="356" rx="72" ry="30" fill="#000" opacity=".4" ${blur(6)}/>`;
  let marks = "";
  for (let g = 0; g < 2; g++) {
    const x0 = 34 + g * 46;
    for (let i = 0; i < 4; i++) marks += `<path d="M${x0 + i * 8} 54 L${x0 + i * 8 + 2} 86" stroke="#1d1d1d" stroke-width="4" stroke-linecap="round"/>`;
    marks += `<path d="M${x0 - 6} 82 L${x0 + 30} 58" stroke="#1d1d1d" stroke-width="4" stroke-linecap="round"/>`;
  }
  marks += `<path d="M58 98 L60 126 M68 98 L70 126" stroke="#1d1d1d" stroke-width="4" stroke-linecap="round"/>`;
  o += `<g transform="translate(80 344) scale(1 0.58) rotate(-12) translate(-70 -70)"><circle cx="70" cy="70" r="70" fill="url(#${mat})"/><circle cx="70" cy="70" r="63" fill="none" stroke="#c2272d" stroke-width="5"/>${marks}</g>`;
  // your last card in hand, out of focus
  o += `<g ${blur(2.4)}><g transform="translate(372 418) rotate(-14) translate(-40 -112)">${back(80)}</g></g>`;
  const vg = id("vg");
  D(`<radialGradient id="${vg}" cx="50%" cy="50%" r="72%"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>`);
  o += `<rect width="400" height="400" fill="url(#${vg})"/>`;
  return `<defs>${defs.join("")}</defs>` + o;
}

/* Plump / Oh Hell / Boerenbridge (16 Nov 2026, premium look): a Swedish summer-house table at dusk, candle, blue linen runner,
   the protokoll with missed bids struck through, a bid of three in counters, your hand fanned up front. */
function plump() {

  let n = 0;
  const id = (p) => `kj${p}${++n}`;
  const SUIT = {
    h: "M10 18.5 C3 13 0 9.5 0 6 A5 5 0 0 1 10 3.6 A5 5 0 0 1 20 6 C20 9.5 17 13 10 18.5Z",
    d: "M10 0 L18 10 L10 20 L2 10Z",
    s: "M10 0.5 C17 7 20 10 20 13 A4.6 4.6 0 0 1 11.6 15.6 L13.2 19.6 H6.8 L8.4 15.6 A4.6 4.6 0 0 1 0 13 C0 10 3 7 10 0.5Z",
    c: "M10 1 A4.7 4.7 0 0 1 13.6 8.8 A4.7 4.7 0 1 1 11.6 15.4 L13.2 19.6 H6.8 L8.4 15.4 A4.7 4.7 0 1 1 6.4 8.8 A4.7 4.7 0 0 1 10 1Z",
  };
  const r2 = (x) => +x.toFixed(2);
  const suit = (s, x, y, size, fill) => `<path d="${SUIT[s]}" fill="${fill}" transform="translate(${r2(x)} ${r2(y)}) scale(${r2(size / 20)})"/>`;
  const defs = [];
  const D = (x) => (defs.push(x), "");
  const blur = (sd) => {
    const k = id("b");
    D(`<filter id="${k}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${sd}"/></filter>`);
    return `filter="url(#${k})"`;
  };
  // paper for the card faces, gold for court frames
  const paper = id("pp");
  D(`<linearGradient id="${paper}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFDF6"/><stop offset=".6" stop-color="#F7F0DF"/><stop offset="1" stop-color="#E9DFC6"/></linearGradient>`);
  const gold = id("gd");
  D(`<linearGradient id="${gold}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6DC8A"/><stop offset=".5" stop-color="#C99A2E"/><stop offset="1" stop-color="#8E6614"/></linearGradient>`);
  const navy = id("nv");
  D(`<linearGradient id="${navy}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22355E"/><stop offset="1" stop-color="#121D38"/></linearGradient>`);
  const crim = id("cr");
  D(`<linearGradient id="${crim}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B3283A"/><stop offset="1" stop-color="#6E1220"/></linearGradient>`);

  /** A card face drawn at the origin, w wide. code like "Ac", "Jc", "Qc", "Kc". */
  const card = (code, w) => {
    const h = w * 1.4, rank = code.slice(0, -1), s = code.slice(-1);
    const ink = s === "h" || s === "d" ? "#C21F33" : "#15161C";
    let o = `<rect width="${w}" height="${r2(h)}" rx="${r2(w * 0.08)}" fill="url(#${paper})" stroke="#CDBF9C" stroke-width="0.8"/>`;
    o += `<rect x="${r2(w * 0.045)}" y="${r2(w * 0.045)}" width="${r2(w * 0.91)}" height="${r2(h - w * 0.09)}" rx="${r2(w * 0.055)}" fill="none" stroke="#D8C38A" stroke-width="0.7" opacity=".8"/>`;
    const idx = (flip) => {
      const g = `<text x="${r2(w * 0.15)}" y="${r2(w * 0.25)}" text-anchor="middle" font-family="Bric" font-weight="800" font-size="${r2(w * 0.22)}" fill="${ink}">${rank}</text>` + suit(s, w * 0.07, w * 0.3, w * 0.16, ink);
      return flip ? `<g transform="rotate(180 ${r2(w / 2)} ${r2(h / 2)})">${g}</g>` : g;
    };
    o += idx(false) + idx(true);
    if (rank !== "A" && rank !== "J" && rank !== "Q" && rank !== "K") {
      const k = +rank, pw = w * 0.16;
      const L = { 7: [[.3,.24],[.7,.24],[.5,.37],[.3,.5],[.7,.5],[.3,.76],[.7,.76]], 8: [[.3,.24],[.7,.24],[.5,.37],[.3,.5],[.7,.5],[.5,.63],[.3,.76],[.7,.76]], 9: [[.3,.24],[.7,.24],[.3,.41],[.7,.41],[.5,.5],[.3,.59],[.7,.59],[.3,.76],[.7,.76]], 10: [[.3,.24],[.7,.24],[.5,.33],[.3,.41],[.7,.41],[.3,.59],[.7,.59],[.5,.67],[.3,.76],[.7,.76]] };
      const pts = L[k] || [[.5,.3],[.5,.7]];
      for (const [px, py] of pts) o += suit(s, px * w - pw / 2, py * h - pw / 2, pw, ink);
    } else if (rank === "A") {
      o += `<circle cx="${r2(w / 2)}" cy="${r2(h / 2)}" r="${r2(w * 0.3)}" fill="#EFE4C7" opacity=".7"/>`;
      o += suit(s, w * 0.24, h / 2 - w * 0.26, w * 0.52, ink);
      o += `<path d="${SUIT[s]}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="0.8" transform="translate(${r2(w * 0.25)} ${r2(h / 2 - w * 0.27)}) scale(${r2((w * 0.52) / 20)})"/>`;
    } else {
      // a court panel: gold frame, deep colour field, the rank as a monogram under a crown/emblem
      const fx = w * 0.2, fy = w * 0.2, fw = w * 0.6, fh = h - w * 0.4;
      const field = rank === "Q" ? crim : navy;
      o += `<rect x="${r2(fx)}" y="${r2(fy)}" width="${r2(fw)}" height="${r2(fh)}" rx="${r2(w * 0.04)}" fill="url(#${gold})"/>`;
      o += `<rect x="${r2(fx + w * 0.03)}" y="${r2(fy + w * 0.03)}" width="${r2(fw - w * 0.06)}" height="${r2(fh - w * 0.06)}" rx="${r2(w * 0.03)}" fill="url(#${field})"/>`;
      const cx = w / 2, cy = h / 2;
      // emblem
      if (rank === "K") o += `<path d="M${r2(cx - w * 0.15)} ${r2(cy - w * 0.12)} L${r2(cx - w * 0.15)} ${r2(cy - w * 0.3)} L${r2(cx - w * 0.07)} ${r2(cy - w * 0.21)} L${r2(cx)} ${r2(cy - w * 0.34)} L${r2(cx + w * 0.07)} ${r2(cy - w * 0.21)} L${r2(cx + w * 0.15)} ${r2(cy - w * 0.3)} L${r2(cx + w * 0.15)} ${r2(cy - w * 0.12)}Z" fill="url(#${gold})"/>`;
      if (rank === "Q") o += `<circle cx="${r2(cx)}" cy="${r2(cy - w * 0.22)}" r="${r2(w * 0.1)}" fill="none" stroke="url(#${gold})" stroke-width="${r2(w * 0.035)}"/>` + `<circle cx="${r2(cx)}" cy="${r2(cy - w * 0.32)}" r="${r2(w * 0.03)}" fill="#F6DC8A"/>`;
      if (rank === "J") o += `<path d="M${r2(cx)} ${r2(cy - w * 0.36)} L${r2(cx + w * 0.11)} ${r2(cy - w * 0.2)} L${r2(cx)} ${r2(cy - w * 0.1)} L${r2(cx - w * 0.11)} ${r2(cy - w * 0.2)}Z" fill="url(#${gold})"/>`;
      o += `<text x="${r2(cx)}" y="${r2(cy + w * 0.22)}" text-anchor="middle" font-family="Bric" font-weight="800" font-size="${r2(w * 0.36)}" fill="url(#${gold})">${rank}</text>`;
      o += suit(s, cx - w * 0.07, cy + w * 0.3, w * 0.14, "#F6DC8A");
    }
    // a soft sheen across the face
    const sh = id("sn");
    D(`<linearGradient id="${sh}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></linearGradient>`);
    o += `<rect width="${w}" height="${r2(h)}" rx="${r2(w * 0.08)}" fill="url(#${sh})"/>`;
    return o;
  };
  /** A card back: deep red with a fine lattice and a gold oval. */
  const back = (w) => {
    const h = w * 1.4, p = id("bk");
    D(`<pattern id="${p}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#7A1626"/><path d="M0 0H6M0 0V6" stroke="#A8303F" stroke-width="1.2"/></pattern>`);
    return `<rect width="${w}" height="${r2(h)}" rx="${r2(w * 0.08)}" fill="#F7F0DF"/><rect x="${r2(w * 0.06)}" y="${r2(w * 0.06)}" width="${r2(w * 0.88)}" height="${r2(h - w * 0.12)}" rx="${r2(w * 0.05)}" fill="url(#${p})"/>` +
      `<ellipse cx="${r2(w / 2)}" cy="${r2(h / 2)}" rx="${r2(w * 0.2)}" ry="${r2(w * 0.28)}" fill="none" stroke="#E2B95A" stroke-width="${r2(w * 0.03)}"/>`;
  };
  /** Place something lying flat on the table: centre (x, y), turned `rot`, seen at the table's tilt. */
  const flat = (inner, w, x, y, rot, tilt = 0.56) => `<g transform="translate(${x} ${y}) scale(1 ${tilt}) rotate(${rot}) translate(${r2(-w / 2)} ${r2(-w * 0.7)})">${inner}</g>`;


  let o = "";
  // a Swedish summer-house kitchen at dusk: pale wall, window light, a candle
  const wall = id("wl");
  D(`<linearGradient id="${wall}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4d66"/><stop offset="1" stop-color="#1c2738"/></linearGradient>`);
  o += `<rect width="400" height="400" fill="url(#${wall})"/>`;
  o += `<g ${blur(4)} opacity=".6"><rect x="250" y="10" width="120" height="110" rx="6" fill="#f2c27a"/><path d="M310 10 V120 M250 65 H370" stroke="#3a4d66" stroke-width="6"/></g>`;
  // the table: birch planks, a blue linen runner across
  const birch = id("bh");
  D(`<linearGradient id="${birch}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcbf8e"/><stop offset=".55" stop-color="#e8cfa2"/><stop offset="1" stop-color="#b8925f"/></linearGradient>`);
  o += `<path d="M-60 400 L60 150 H340 L460 400Z" fill="url(#${birch})"/>`;
  for (let i = 1; i < 6; i++) o += `<path d="M${60 + i * 47} 150 L${-60 + i * 87} 400" stroke="#9c7848" stroke-width="1.5" opacity=".45"/>`;
  o += `<path d="M38 198 H362 L382 248 H18Z" fill="#2f5f99"/><path d="M38 198 H362 L382 248 H18Z" fill="none" stroke="#e7eef8" stroke-width="2" stroke-dasharray="1 0" opacity=".0"/>`;
  o += `<path d="M30 204 H370 M24 242 H376" stroke="#e7eef8" stroke-width="2" opacity=".55"/>`;
  // a candle, soft and warm, at the back left
  o += `<circle cx="78" cy="118" r="36" fill="#FFC46B" opacity=".45" ${blur(14)}/>`;
  o += `<g ${blur(1.6)}><rect x="68" y="124" width="20" height="54" rx="3" fill="#f4ecdb"/><path d="M78 108 q-7 10 0 18 q7 -8 0 -18Z" fill="#FFD27A"/><ellipse cx="78" cy="178" rx="20" ry="6" fill="#8f6a3e"/></g>`;
  // the score sheet (protokoll): suit columns, one score struck through in red
  const sheetPaper = id("pa");
  D(`<linearGradient id="${paper}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf6ea"/><stop offset="1" stop-color="#eee5d0"/></linearGradient>`);
  let sh = `<rect width="190" height="150" rx="6" fill="url(#${paper})"/>`;
  for (let y = 34; y < 150; y += 22) sh += `<path d="M8 ${y} H182" stroke="#cfd8e8" stroke-width="1.5"/>`;
  sh += `<path d="M30 6 V144" stroke="#27548a" stroke-width="2"/>`;
  ["s", "h", "d", "c"].forEach((x, i) => (sh += suit(x, 48 + i * 36, 10, 14, x === "h" || x === "d" ? "#c2272d" : "#1d2c45")));
  sh += `<path d="M8 30 H182" stroke="#27548a" stroke-width="2"/>`;
  const rows = [[10, ["13", "0", "12", "14"]], [9, ["12", "11", "0", "13"]], [8, ["15", "0", "11", "10"]], [7, ["11", "12", "14", "0"]], [6, ["0", "13", "12", "11"]]];
  rows.forEach(([n, vals], r) => {
    const y = 50 + r * 22;
    sh += `<text x="18" y="${y}" text-anchor="middle" font-family="Bric" font-weight="800" font-size="11" fill="#8a96aa">${n}</text>`;
    vals.forEach((v, i) => {
      const x = 55 + i * 36;
      if (v === "0") sh += `<path d="M${x - 10} ${y - 4} l20 0" stroke="#c2272d" stroke-width="3" stroke-linecap="round"/><path d="M${x - 9} ${y + 2} l18 -12" stroke="#c2272d" stroke-width="2.4" stroke-linecap="round"/>`;
      else sh += `<text x="${x}" y="${y}" text-anchor="middle" font-family="Bric" font-weight="800" font-size="14" fill="#1d2c45">${v}</text>`;
    });
  });
  o += `<ellipse cx="128" cy="306" rx="100" ry="26" fill="#000" opacity=".3" ${blur(7)}/>`;
  o += `<g transform="translate(124 278) scale(1 0.62) rotate(-8) translate(-95 -75)">${sh}</g>`;
  o += `<g transform="translate(232 314) rotate(-58)"><rect x="-4" y="-58" width="8" height="100" rx="2" fill="#27548a"/><rect x="-4" y="34" width="8" height="10" fill="#f2c94c"/><path d="M-4 -58 L0 -72 L4 -58Z" fill="#E9C99C"/><path d="M-1.4 -68 L0 -72 L1.4 -68Z" fill="#333"/></g>`;
  // a bid of three: three cream bid tokens stacked like counters
  for (let i = 0; i < 3; i++) o += `<g transform="translate(318 ${296 - i * 9})"><ellipse rx="34" ry="13" fill="#b9a774"/><ellipse cy="-4" rx="34" ry="13" fill="#fbf3e1"/></g>`;
  o += `<text x="318" y="${282}" text-anchor="middle" font-family="Bric" font-weight="800" font-size="20" fill="#27548a" transform="scale(1 1)">3</text>`;
  // your hand: five cards fanned up from the bottom, the top three of hearts sharp
  const fan = [["7s", -24], ["Qd", -12], ["Kh", 0], ["Ah", 12], ["10c", 24]];
  fan.forEach(([cd, r], i) => {
    const sharp = i >= 2 && i <= 3;
    o += `<g ${sharp ? "" : blur(0.8)} transform="translate(252 548) rotate(${r}) translate(-40 -250)">${card(cd, 80)}</g>`;
  });
  // the turned trump card glowing at the top right of the table
  o += `<circle cx="330" cy="176" r="30" fill="#c8f53b" opacity=".35" ${blur(10)}/>`;
  o += flat(card("Jd", 56), 56, 330, 178, 8, 0.7);
  const vg = id("vg");
  D(`<radialGradient id="${vg}" cx="50%" cy="50%" r="72%"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>`);
  o += `<rect width="400" height="400" fill="url(#${vg})"/>`;
  return `<defs>${defs.join("")}</defs>` + o;
}

/* ---------- Pyramid Solitaire: a pyramid of cards on the lake, an 8 and a 5 lifting off together as a 13 ---------- */
function pyramid() {
  const w = 50, h = 70, gx = 6, step = 34;
  const rows = [["Kh"], ["9c", "4d"], ["Js", "6h", "10c"], ["2d", "Qs", "7c", "3h"]];
  let o = sh(200, 352, 165, 15, 0.3);
  const top = 58;
  rows.forEach((row, r) => {
    const x0 = 200 - (row.length * w + (row.length - 1) * gx) / 2;
    row.forEach((c, i) => {
      const x = x0 + i * (w + gx), y = top + r * step;
      o += sh(x + w / 2, y + h + 2, w * 0.42, 4, 0.18) + card(x, y, w, h, c);
    });
  });
  // the pair that just left the bottom row: 8 + 5 = 13
  const y = 236;
  for (const [x, c, rot] of [[98, "8s", -12], [252, "5d", 12]]) {
    o += sh(x + w / 2, y + h + 18, w * 0.5, 5, 0.25);
    o += `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" rx="12" fill="${LIME}" opacity=".6"/>${card(x, y, w, h, c)}</g>`;
  }
  o += `<rect x="160" y="250" width="80" height="44" rx="22" fill="#0B2A33"/>` + T(200, 273, "13", 30, LIME);
  return o;
}

/* ---------- Belote: belote-rebelote, the King and Queen of trumps, with the Jack on top; the talon and Hops behind ---------- */
function beloteOld() {
  let o = ssh(200, 350, 176, 18, 0.55, 8);
  // the round table: wood rim, lit felt, a stitched line
  o += wood(`<ellipse cx="200" cy="218" rx="186" ry="122"/>`, { grain: 11 });
  o += `<path d="M28 202 C38 120 120 98 200 97 C280 98 362 120 372 202" fill="none" stroke="#E0A867" stroke-width="2.5" opacity=".6"/>`;
  o += felt(`<ellipse cx="200" cy="212" rx="168" ry="106"/>`, { spotY: 40 });
  o += `<ellipse cx="200" cy="212" rx="152" ry="93" fill="none" stroke="#7FD9A8" stroke-width="1.6" stroke-dasharray="5 6" opacity=".35"/>`;
  o += spot(220, 206, 150, 86, 0.18);
  const backs = (cx, cy, rot, n = 4, w = 26) => {
    let b = ssh(cx, cy + 22, 34, 7, 0.4, 4) + `<g transform="rotate(${rot} ${cx} ${cy})">`;
    const spread = [[-18, -16], [-6, -5], [6, 5], [18, 16]].slice(0, n);
    for (const [dx, r] of spread) b += `<g transform="rotate(${r} ${cx + dx} ${cy + 26})">${card(cx + dx - w / 2, cy - 18, w, w * 1.38, null)}</g>`;
    return b + "</g>";
  };
  // your partner across the table and the two opponents
  o += backs(200, 112, 0) + backs(56, 214, -80, 3) + backs(344, 214, 80, 3);
  // the talon with the turned card (the 9 of hearts) on the left
  o += ssh(102, 246, 40, 8, 0.45, 4);
  for (let k = 0; k < 3; k++) o += `<g transform="rotate(-8 112 210)">${card(84 - k * 3, 168 - k * 3, 50, 70, null)}</g>`;
  o += `<g transform="rotate(10 134 220)">${card(112, 184, 48, 67, "9h", true)}</g>`;
  // belote and rebelote: King and Queen of hearts fanned, lime glow behind, the Jack of trumps on top
  o += glowAt(240, 206, 62, LIME, 0.42, 18);
  o += ssh(242, 266, 76, 10, 0.5, 6);
  o += `<g transform="rotate(-24 210 262)">${card(179, 170, 62, 88, "Kh", true)}</g>`;
  o += `<g transform="rotate(24 270 262)">${card(239, 170, 62, 88, "Qh", true)}</g>`;
  o += `<g transform="rotate(0 240 250)">${card(206, 148, 68, 96, "Jh", true)}</g>`;
  o += sparkle(286, 146, 9) + sparkle(196, 156, 6, "#FFF6C8", 0.8);
  // a trump chip on a lily pad: hearts are trumps
  o += ssh(332, 310, 30, 7, 0.5, 4) + `<ellipse cx="330" cy="304" rx="28" ry="21" fill="#1F5A0A"/><ellipse cx="330" cy="300" rx="28" ry="21" fill="#9BE36B"/>`;
  o += `<path d="M325 279 L335 279 L330 291Z" fill="#1D7A55"/>`;
  o += suitAt("h", 318, 288, 24);
  return o;
}

/* ---------- Chinese Checkers: the star board mid-game (a real 6-player position), a five-hop chain about to land ---------- */
function chinesecheckers() {
  const COLS = ["#FF5E7E", "#B6EE2E", "#FFC93C", "#3FB2F5", "#A27BFF", "#F2EEE6"];
  const DARK = ["#A81E44", "#3F7A0C", "#A9710A", "#0F5F8C", "#5530B8", "#8A8478"];
  // the 121 holes in the game's own order (rows top to bottom, left to right)
  const H = [];
  for (let r = -8; r <= 8; r++)
    for (let q = -8; q <= 8; q++) {
      const s = -q - r;
      if (s < -8 || s > 8) continue;
      if ((q <= 4 && r <= 4 && s <= 4) || (q >= -4 && r >= -4 && s >= -4)) H.push([q, r]);
    }
  const B = "3...33.3...2.224354..4..42..2..3.4.22.1...44.4.31....33415.1...551.12....05..1.2...5..1.42.03.0555.11.000.5....00....00..";
  const from = 112, path = [90, 69, 49, 26, 6];
  const k = 22.5, cx = 200, cy = 188;
  const X = (h) => f(cx + (H[h][0] + H[h][1] / 2) * k), Y = (h) => f(cy + H[h][1] * 0.866 * k);
  const at = (q, r) => H.findIndex(([a, b]) => a === q && b === r);
  const tips = [[-4, 8], [-8, 4], [-4, -4], [4, -8], [8, -4], [4, 4]].map(([q, r]) => at(q, r));
  const tri = (a, b, c, dy = 0) => `${X(a)},${f(+Y(a) + dy)} ${X(b)},${f(+Y(b) + dy)} ${X(c)},${f(+Y(c) + dy)}`;
  const star = (fill, w, dy = 0) =>
    `<polygon points="${tri(tips[0], tips[2], tips[4], dy)}" fill="${fill}" stroke="${fill}" stroke-width="${w}" stroke-linejoin="round"/>` +
    `<polygon points="${tri(tips[1], tips[3], tips[5], dy)}" fill="${fill}" stroke="${fill}" stroke-width="${w}" stroke-linejoin="round"/>`;
  let o = sh(200, 352, 150, 14);
  o += star("#03161d", 36, 12).replace(/fill="#03161d"/g, 'fill="#03161d" opacity=".35"');
  o += star("#7A4A22", 34, 9) + star("#C9955A", 34) + star("#D9A86A", 26);
  // each camp tinted in its player's colour
  const camp = (q, r) => { const s = -q - r; return r > 4 ? 0 : q < -4 ? 1 : s > 4 ? 2 : r < -4 ? 3 : q > 4 ? 4 : s < -4 ? 5 : -1; };
  for (let c = 0; c < 6; c++) {
    const hs = H.map((p, i) => i).filter((i) => camp(...H[i]) === c);
    const t0 = tips[c];
    const far = hs.filter((i) => Math.max(Math.abs(H[i][0] - H[t0][0]), Math.abs(H[i][1] - H[t0][1]), Math.abs(H[i][0] + H[i][1] - H[t0][0] - H[t0][1])) === 3);
    far.sort((a, b) => +X(a) - +X(b) || +Y(a) - +Y(b));
    const [a, b] = [far[0], far[far.length - 1]];
    o += `<polygon points="${tri(t0, a, b)}" fill="${COLS[c]}" stroke="${COLS[c]}" stroke-width="15" stroke-linejoin="round" opacity=".3"/>`;
  }
  H.forEach((_, h) => (o += `<circle cx="${X(h)}" cy="${f(+Y(h) + 1)}" r="4.6" fill="#F4D9A8" opacity=".7"/><circle cx="${X(h)}" cy="${Y(h)}" r="4.4" fill="#6B4220"/>`));
  const marble = (h, c, r = 9.4, lift = 0) => {
    const x = +X(h), y = +Y(h) - lift;
    return (lift ? `<ellipse cx="${f(x + 1)}" cy="${f(y + lift + 6)}" rx="${r * 0.9}" ry="${r * 0.35}" fill="#03161d" opacity=".3"/>` : "") +
      `<circle cx="${f(x)}" cy="${f(y + 2.2)}" r="${r}" fill="${DARK[c]}"/><circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${COLS[c]}"/>` +
      `<ellipse cx="${f(x - r * 0.33)}" cy="${f(y - r * 0.4)}" rx="${f(r * 0.42)}" ry="${f(r * 0.26)}" fill="#fff" opacity=".7" transform="rotate(-30 ${f(x - r * 0.33)} ${f(y - r * 0.4)})"/>`;
  };
  [...B].forEach((ch, h) => {
    if (ch !== "." && h !== from) o += marble(h, +ch);
  });
  // the chain: dotted hops from landing to landing, a lime ring where it ends
  let prev = from;
  for (const h of path) {
    const x1 = +X(prev), y1 = +Y(prev), x2 = +X(h), y2 = +Y(h);
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, len = Math.hypot(x2 - x1, y2 - y1);
    const nx = (y1 - y2) / len, ny = (x2 - x1) / len, bend = ny > 0 ? -1 : 1;
    o += `<path d="M${f(x1)} ${f(y1 - 4)} Q${f(mx + nx * 16 * bend)} ${f(my + ny * 16 * bend - 4)} ${f(x2)} ${f(y2 - 4)}" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="0.5 7.5" opacity=".95"/>`;
    if (h !== path[path.length - 1]) o += `<circle cx="${f(x2)}" cy="${f(y2)}" r="3.6" fill="${LIME}"/>`;
    prev = h;
  }
  const end = path[path.length - 1];
  o += `<circle cx="${X(end)}" cy="${Y(end)}" r="13" fill="none" stroke="${LIME}" stroke-width="3.6"/>`;
  o += marble(from, 0, 11.5, 7);
  return o;
}
/* ---------- Farkle: Hops peeking over a felt dice tray, a triple of 1s set aside, two dice still tumbling ---------- */
/** A chunky die as a little cube: front face, top and right side in perspective, glossy highlight. */
function cubeDie(x, y, s, front, top, right, rot = 0, glow = false) {
  const dx = s * 0.3, dy = s * 0.26, PIP = { 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.27, .27], [.5, .5], [.73, .73]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]], 5: [[.27, .27], [.73, .27], [.5, .5], [.27, .73], [.73, .73]], 6: [[.27, .25], [.73, .25], [.27, .5], [.73, .5], [.27, .75], [.73, .75]] };
  const pips = (v, shade) => PIP[v].map(([u, w]) => `<circle cx="${u}" cy="${w}" r="${v === 1 ? 0.13 : 0.085}" fill="${v === 1 ? "#E0294F" : shade}"/>`).join("");
  const face = (m, fill, v, shade) => `<g transform="matrix(${m.map(f).join(" ")})"><rect width="1" height="1" rx=".2" fill="${fill}"/>${pips(v, shade)}</g>`;
  let o = `<g transform="rotate(${rot} ${x + s / 2} ${y + s / 2})">`;
  if (glow) o += `<rect x="${x - 9}" y="${y - dy - 9}" width="${s + dx + 18}" height="${s + dy + 18}" rx="${s * 0.32}" fill="${LIME}" opacity=".55"/>`;
  o += face([s, 0, -dx, dy, x + dx, y - dy], "#FFFFFF", top, "#3E5563");
  o += face([dx, -dy, 0, s, x + s, y], "#CBBE9C", right, "#2A3F4A");
  o += face([s, 0, 0, s, x, y], CREAM, front, INK);
  o += `<path d="M${f(x + s * 0.18)} ${f(y + s * 0.1)} h${f(s * 0.3)}" stroke="#fff" stroke-width="${f(s * 0.06)}" stroke-linecap="round" opacity=".8"/>`;
  return o + `</g>`;
}
function farkle() {
  let o = ssh(200, 350, 176, 18, 0.55, 8);
  // the wooden tray: polished rim, lit felt with an inner shadow
  o += wood(`<rect x="26" y="116" width="348" height="222" rx="38"/>`);
  o += `<rect x="27" y="117" width="346" height="220" rx="37" fill="none" stroke="#E7B27A" stroke-width="2" opacity=".5"/>`;
  o += felt(`<rect x="46" y="136" width="308" height="182" rx="24"/>`, { spotY: 30 });
  o += `<rect x="46" y="136" width="308" height="182" rx="24" fill="none" stroke="#06261c" stroke-width="6" opacity=".35"/>`;
  o += spot(200, 200, 160, 90, 0.2);
  // a triple of 1s set aside, glowing lime
  o += glowAt(152, 262, 70, LIME, 0.45, 18);
  o += `<rect x="54" y="214" width="200" height="86" rx="22" fill="none" stroke="${LIME}" stroke-width="3" opacity=".9"/>`;
  o += ssh(152, 302, 96, 9, 0.5, 5);
  [[64, 238], [124, 238], [184, 238]].forEach(([x, y], i) => (o += cubeDie(x, y, 46, 1, [5, 3, 2][i], [4, 6, 3][i])));
  o += sparkle(250, 214, 9) + sparkle(62, 222, 6, "#FFF6C8", 0.8);
  // a 5 that just landed, with a little skid
  o += `<path d="M262 300 Q290 304 318 300" stroke="#9FE3BE" stroke-width="3" stroke-linecap="round" fill="none" opacity=".4"/>`;
  o += ssh(300, 302, 34, 7, 0.5, 4) + cubeDie(274, 234, 52, 5, 1, 4, 8);
  // two dice tumbling through the air, with motion trails
  const trail = (d) => `<path d="${d}" stroke="#EAF7F0" stroke-width="10" stroke-linecap="round" fill="none" opacity=".14"/><path d="${d}" stroke="#EAF7F0" stroke-width="3" stroke-linecap="round" fill="none" stroke-dasharray="2 10" opacity=".7"/>`;
  o += trail("M344 56 Q314 110 290 150") + trail("M104 50 Q134 104 156 146");
  o += ssh(240, 232, 28, 6, 0.4, 5) + cubeDie(252, 146, 50, 6, 2, 3, -24);
  o += ssh(172, 226, 24, 5, 0.38, 5) + cubeDie(146, 146, 44, 4, 5, 1, 30);
  o += sparkle(316, 110, 6, "#FFF6C8", 0.9) + sparkle(116, 92, 5, "#FFF6C8", 0.7);
  return o;
}

/* ---------- Yatzy: five 6s glowing on the felt, Hops cheering over the rim, the score pad with a circled 50 ---------- */
function yatzy() {
  let o = sh(200, 354, 170, 14, 0.3);
  // the score pad, tilted behind the tray: a 50 circled in the Yatzy box
  o += ssh(300, 168, 70, 10, 0.45, 6);
  o += `<g transform="rotate(9 296 100)">`;
  o += slab(232, 24, 128, 136, 14, CREAM, CREAM_D, 7);
  o += `<rect x="232" y="24" width="128" height="22" rx="14" fill="#2FC8C0"/><rect x="232" y="36" width="128" height="10" fill="#2FC8C0"/>`;
  [["8", 2], ["12", 3], ["50", 5]].forEach(([v, n], i) => {
    const y = 64 + i * 28;
    o += `<rect x="244" y="${y + 14}" width="104" height="2" rx="1" fill="${CREAM_D}"/>`;
    for (let k = 0; k < n; k++) o += `<rect x="${246 + k * 11}" y="${y - 2}" width="9" height="9" rx="2.5" fill="${i === 2 ? "#E0294F" : INK}" opacity="${i === 2 ? 0.9 : 0.55}"/>`;
    o += T(330, y + 3, v, i === 2 ? 20 : 15, INK);
  });
  o += `<ellipse cx="330" cy="123" rx="22" ry="14" fill="none" stroke="${LIME}" stroke-width="4.5"/>`;
  o += `</g>`;
  // a pencil leaning on the pad
  o += `<g transform="rotate(-62 360 70)"><rect x="312" y="64" width="92" height="12" rx="3" fill="#FFC93C"/><rect x="312" y="64" width="92" height="5" rx="2" fill="#FFE08A"/>`;
  o += `<path d="M312 64 L296 70 L312 76Z" fill="#F2D2A0"/><path d="M301 68.2 L296 70 L301 71.8Z" fill="${INK}"/><rect x="398" y="64" width="10" height="12" rx="3" fill="#FF7AA8"/></g>`;
  // the wooden tray: polished rim, lit felt with an inner shadow
  o += ssh(200, 346, 178, 14, 0.55, 8);
  o += `<rect x="24" y="170" width="352" height="172" rx="32" fill="#3B220F"/>` + wood(`<rect x="24" y="162" width="352" height="172" rx="32"/>`, { grain: 13 });
  o += `<path d="M44 165 H356" stroke="#F2C48E" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`;
  o += felt(`<rect x="39" y="179" width="322" height="140" rx="22"/>`, { spotY: 35 });
  o += `<rect x="39" y="179" width="322" height="140" rx="22" fill="none" stroke="#06261c" stroke-width="6" opacity=".35"/>`;
  o += spot(200, 244, 160, 60, 0.2);
  // five of a kind: five 6s in a glowing row
  o += glowAt(200, 254, 120, LIME, 0.38, 22);
  o += `<rect x="46" y="204" width="308" height="94" rx="26" fill="none" stroke="${LIME}" stroke-width="3" opacity=".85"/>`;
  const dice = [[54, 230, 6, 2, 3, -10], [114, 220, 6, 5, 4, 6], [176, 226, 6, 3, 5, -4], [238, 218, 6, 4, 2, 9], [298, 230, 6, 2, 4, -7]];
  for (const [x, y, fr, tp, rt, rot] of dice) o += ssh(x + 28, 300, 26, 5, 0.5, 4) + cubeDie(x, y, 48, fr, tp, rt, rot);
  o += sparkle(104, 210, 8) + sparkle(292, 206, 7) + sparkle(352, 280, 5, "#FFF6C8", 0.8);
  // sparkles
  const star = (cx, cy, r) => `<path d="M${cx} ${cy - r} L${f(cx + r * 0.28)} ${f(cy - r * 0.28)} L${cx + r} ${cy} L${f(cx + r * 0.28)} ${f(cy + r * 0.28)} L${cx} ${cy + r} L${f(cx - r * 0.28)} ${f(cy + r * 0.28)} L${cx - r} ${cy} L${f(cx - r * 0.28)} ${f(cy - r * 0.28)}Z" fill="#fff"/>`;
  o += star(40, 120, 10) + star(212, 60, 8) + star(372, 334, 7) + star(28, 236, 6);
  return o;
}
/* ---------- Okey: Hops peeking over the felt, the stack and the indicator in the middle, your wooden rack with an okey lifting out ---------- */
const OKC = ["#D7263D", "#E89A0C", "#1F6FD1", INK];
function okShape(c, cx, cy, r) {
  const col = OKC[c];
  if (c === 0) return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${col}"/>`;
  if (c === 1) return `<path d="M${f(cx)} ${f(cy - r * 1.05)} L${f(cx + r * 1.1)} ${f(cy + r * 0.9)} L${f(cx - r * 1.1)} ${f(cy + r * 0.9)}Z" fill="${col}"/>`;
  if (c === 2) return `<rect x="${f(cx - r * 0.85)}" y="${f(cy - r * 0.85)}" width="${f(r * 1.7)}" height="${f(r * 1.7)}" rx="1.2" fill="${col}"/>`;
  return `<path d="M${f(cx)} ${f(cy - r * 1.1)} L${f(cx + r * 1.1)} ${f(cy)} L${f(cx)} ${f(cy + r * 1.1)} L${f(cx - r * 1.1)} ${f(cy)}Z" fill="${col}"/>`;
}
function okTile(x, y, w, h, n, c, opt = {}) {
  let o = "";
  if (opt.glow) o += `<rect x="${f(x - 4)}" y="${f(y - 4)}" width="${f(w + 8)}" height="${f(h + 12)}" rx="${f(w * 0.24)}" fill="none" stroke="${LIME}" stroke-width="4"/>`;
  o += slab(x, y, w, h, w * 0.17, opt.gold ? "#FFF3C4" : CREAM, opt.gold ? "#D8A93A" : CREAM_D, 4);
  if (opt.gold) o += `<rect x="${f(x + 1.5)}" y="${f(y + 1.5)}" width="${f(w - 3)}" height="${f(h - 3)}" rx="${f(w * 0.14)}" fill="none" stroke="#E2B22A" stroke-width="2.2"/>`;
  if (opt.back) return slab(x, y, w, h, w * 0.17, "#2C8A6C", "#14503F", 4) + `<circle cx="${f(x + w / 2)}" cy="${f(y + h / 2)}" r="${f(w * 0.22)}" fill="#7CCF52"/>`;
  return o + T(x + w / 2, y + h * 0.4, n, w * 0.62, OKC[c]) + okShape(c, x + w / 2, y + h * 0.78, w * 0.11);
}
function okey() {
  let o = ssh(200, 352, 176, 16, 0.5, 8);
  // the felt table with a wooden rim
  o += wood(`<ellipse cx="200" cy="196" rx="188" ry="110"/>`, { grain: 5 });
  o += `<path d="M26 182 C36 112 118 88 200 87 C282 88 364 112 374 182" fill="none" stroke="#E0A867" stroke-width="2.5" opacity=".6"/>`;
  o += felt(`<ellipse cx="200" cy="190" rx="170" ry="94"/>`, { spotY: 42 });
  o += `<ellipse cx="200" cy="190" rx="154" ry="81" fill="none" stroke="#7FD9A8" stroke-width="1.6" stroke-dasharray="5 6" opacity=".35"/>`;
  o += spot(200, 176, 150, 76, 0.18);
  // the other players' rack edges round the rim
  for (let k = 0; k < 6; k++) o += okTile(147 + k * 18, 100, 15, 20, "", 0, { back: true });
  o += slab(138, 114, 124, 12, 5, "#A8703C", "#6D3C19", 4);
  for (const [cx, rot] of [[50, -62], [350, 62]]) {
    o += `<g transform="rotate(${rot} ${cx} 186)">`;
    for (let k = 0; k < 4; k++) o += okTile(cx - 36 + k * 18, 170, 15, 20, "", 0, { back: true });
    o += slab(cx - 42, 184, 84, 10, 4, "#A8703C", "#6D3C19", 3) + "</g>";
  }
  // the middle: the stack and the indicator (yellow 5: the okey is the yellow 6)
  o += ssh(140, 206, 34, 7, 0.45, 4) + ssh(226, 204, 30, 7, 0.45, 4) + ssh(304, 214, 24, 6, 0.4, 4);
  for (let k = 0; k < 3; k++) o += okTile(128 - k * 3, 150 - k * 5, 36, 48, "", 0, { back: true });
  o += `<g transform="rotate(-8 222 170)">${okTile(204, 144, 38, 51, "5", 1)}</g>`;
  // a thrown tile in the corner
  o += `<g transform="rotate(10 300 186)">${okTile(284, 162, 32, 43, "9", 0)}</g>`;
  // your wooden rack (ıstaka), two rows of tiles in sets
  o += ssh(200, 350, 186, 10, 0.55, 6);
  o += `<rect x="16" y="252" width="368" height="104" rx="14" fill="#4A2A12"/>` + wood(`<rect x="16" y="244" width="368" height="104" rx="14"/>`, { top: "#C68748", bot: "#7A4520", grain: 3 });
  o += `<path d="M30 247 H370" stroke="#F2C48E" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`;
  o += `<rect x="16" y="294" width="368" height="5" fill="#6D3C19" opacity=".75"/><rect x="16" y="299" width="368" height="2" fill="#E8B680" opacity=".45"/>`;
  const w = 28, h = 38, step = 31.5, x0 = 27;
  const top = [[4, 0], [5, 0], [6, 0], [7, 0], null, [9, 2], [9, 3], [9, 0], null, [2, 3], [3, 3]];
  const bottom = [[10, 1], [11, 1], [12, 1], [13, 1], [1, 1], null, [6, 2], [7, 2], null, null, [12, 0]];
  top.forEach((t, i) => t && (o += okTile(x0 + i * step, 251, w, h, String(t[0]), t[1])));
  bottom.forEach((t, i) => t && (o += okTile(x0 + i * step, 302, w, h, String(t[0]), t[1])));
  // the okey (yellow 6, wild) lifting out to finish the blue 6-7-8
  o += glowAt(x0 + 8 * step + w / 2, 306, 34, "#FFD23F", 0.5, 12);
  o += `<g transform="rotate(-4 ${x0 + 8 * step + w / 2} 305)">${okTile(x0 + 8 * step - 1, 284, w + 2, h + 4, "6", 1, { gold: true, glow: true })}</g>`;
  o += sparkle(x0 + 8 * step + w + 8, 280, 8) + sparkle(x0 + 8 * step - 8, 290, 5, "#FFF6C8", 0.8);
  return o;
}
/* ---------- Word Ladder: a reed ladder in the lake, COLD climbing to WARM one letter at a time ---------- */
function wordladder() {
  const words = ["WARM", "WARD", "CARD", "CORD", "COLD"];
  const S = 46, g = 7, x0 = 200 - (4 * S + 3 * g) / 2, top = 46, step = 60;
  let o = sh(200, 352, 150, 14);
  // the dark water behind the ladder (as in the game), so the lime letters read against the sun
  o += `<rect x="58" y="34" width="284" height="306" rx="26" fill="#06212B" opacity=".82"/>`;
  // the two reeds, standing in the water
  for (const x of [72, 328]) {
    o += `<rect x="${x - 6}" y="28" width="12" height="328" rx="6" fill="#2F7A22"/>`;
    o += `<rect x="${x - 6}" y="28" width="8" height="328" rx="4" fill="#79C94C"/>`;
    for (let y = 70; y < 350; y += 58) o += `<rect x="${x - 7}" y="${y}" width="14" height="4" rx="2" fill="#1F5A0A" opacity=".8"/>`;
    o += `<ellipse cx="${x}" cy="356" rx="26" ry="6" fill="none" stroke="#8FE8FF" stroke-width="2.5" opacity=".45"/>`;
  }
  // reed tips
  o += `<path d="M72 28 C66 14 70 6 80 2 C78 12 78 20 72 28Z" fill="#79C94C"/><path d="M328 28 C334 14 330 6 320 2 C322 12 322 20 328 28Z" fill="#79C94C"/>`;
  words.forEach((w, r) => {
    const y = top + r * step;
    const below = words[r + 1];
    // the plank
    o += `<rect x="64" y="${y + S / 2 - 3}" width="272" height="13" rx="6" fill="#6B4523"/>`;
    o += `<rect x="64" y="${y + S / 2 - 5}" width="272" height="11" rx="5.5" fill="#B98A52"/>`;
    for (let i = 0; i < 4; i++) {
      const x = x0 + i * (S + g);
      const changedHere = below && below[i] !== w[i];
      const [face, side, ink] =
        r === 0 ? ["#FFC93C", "#C98A10", INK] : r === words.length - 1 ? ["#2FC8C0", "#12807C", "#063A3E"] : changedHere ? [LIME, "#5F8400", INK] : [CREAM, CREAM_D, INK];
      o += slab(x, y, S, S, 11, face, side, 5);
      o += `<rect x="${f(x + 6)}" y="${f(y + 5)}" width="${f(S * 0.4)}" height="6" rx="3" fill="#fff" opacity=".5"/>`;
      o += T(x + S / 2, y + S / 2 + 1, w[i], 27, ink);
    }
  });
  // a sparkle at the top: the target is reached
  const star = (cx, cy, r) => `<path d="M${cx} ${cy - r} L${f(cx + r * 0.28)} ${f(cy - r * 0.28)} L${cx + r} ${cy} L${f(cx + r * 0.28)} ${f(cy + r * 0.28)} L${cx} ${cy + r} L${f(cx - r * 0.28)} ${f(cy + r * 0.28)} L${cx - r} ${cy} L${f(cx - r * 0.28)} ${f(cy - r * 0.28)}Z" fill="#fff"/>`;
  o += star(352, 50, 11) + star(44, 96, 7) + star(360, 104, 5);
  return o;
}
/* ---------- Golf Solitaire: seven columns being cleared, an 8 flying onto the 7 on the pile, a flag on the green ---------- */
function golf() {
  const w = 44, h = 62, gx = 6, x0 = 200 - (7 * w + 6 * gx) / 2, top = 44, step = 23;
  const X = (i) => x0 + i * (w + gx);
  let o = sh(200, 352, 165, 15, 0.3);
  const cols = [["Kc", "4h", "9s", "Jd"], ["2s", "Qh", "6c"], ["10d", "3c", "Qs", "5s", "9h"], ["7c", "Jh"], ["9d", "Kh", "4s", "10c"], ["3d", "6s", "Ah"], ["Js", "5d", "2h", "6d"]];
  cols.forEach((col, i) => {
    o += sh(X(i) + w / 2, top + (col.length - 1) * step + h + 3, w * 0.45, 4, 0.2);
    col.forEach((c, k) => (o += card(X(i), top + k * step, w, h, c, k === col.length - 1)));
  });
  // the stock and the pile, a little bigger, below
  const W = 58, H = 81, y = 238;
  o += sh(76, y + H + 6, 40, 6, 0.3);
  for (let k = 3; k >= 0; k--) o += card(46 - k * 3, y - k * 2, W, H, null);
  o += sh(150, y + H + 6, 38, 6, 0.3) + card(118, y + 4, W, H, "6h") + `<g transform="rotate(-4 147 ${y + 40})">${card(120, y, W, H, "7d", true)}</g>`;
  // the 8 lifting off its column onto the 7
  const fx = 182, fy = 196;
  o += sh(fx + W / 2, fy + H + 30, 30, 5, 0.22);
  o += `<g transform="rotate(12 ${fx + W / 2} ${fy + H / 2})"><rect x="${fx - 5}" y="${fy - 5}" width="${W + 10}" height="${H + 10}" rx="12" fill="${LIME}" opacity=".6"/>${card(fx, fy, W, H, "8s", true)}</g>`;
  // the green: a lily pad with the hole and the flag
  const gcx = 316, gcy = 306;
  o += `<ellipse cx="${gcx}" cy="${gcy + 6}" rx="62" ry="24" fill="#3E9A3A"/><ellipse cx="${gcx}" cy="${gcy}" rx="62" ry="24" fill="#7FD15A"/>`;
  o += `<ellipse cx="${gcx}" cy="${gcy}" rx="48" ry="16" fill="#8EDB68" opacity=".7"/>`;
  o += `<ellipse cx="${gcx + 6}" cy="${gcy + 1}" rx="12" ry="5.5" fill="#0D2A24"/>`;
  o += `<rect x="${gcx + 4}" y="${gcy - 78}" width="4" height="78" rx="2" fill="${CREAM}"/>`;
  o += `<path d="M${gcx + 8} ${gcy - 78} C${gcx + 26} ${gcy - 76} ${gcx + 34} ${gcy - 68} ${gcx + 48} ${gcy - 66} L${gcx + 8} ${gcy - 52}Z" fill="${LIME}"/>`;
  o += `<circle cx="${gcx - 24}" cy="${gcy - 2}" r="7" fill="#D7DDD9"/><circle cx="${gcx - 24}" cy="${gcy - 3}" r="6.4" fill="#fff"/>`;
  return o;
}

/* ---------- TriPeaks Solitaire: three peaks on the lake (cards face up only once uncovered), a run climbing up the pile ---------- */
function tripeaks() {
  const w = 40, h = 56, gx = 2, step = 28, top = 60;
  const x0 = 200 - (9 * w + 8 * gx) / 2;
  const X = (u) => x0 + u * (w + gx);
  let o = sh(200, 352, 170, 15, 0.3);
  // rows from the tops down: [x in card widths, card or null for a back, gone]
  const rows = [
    [[1, null], [4, null], [7, null]],
    [[0.5, null], [1.5, null], [3.5, "Qs"], [4.5, "3c"], [6.5, null], [7.5, "9h"]],
    [[0, "4c"], [1, "Jh"], [2, "7s"], [3, false], [4, false], [5, false], [6, "2d"], [7, false], [8, false]],
  ];
  rows.forEach((row, r) =>
    row.forEach(([u, c]) => {
      if (c === false) return;
      const x = X(u), y = top + r * step;
      o += sh(x + w / 2, y + h + 2, w * 0.4, 3, 0.16) + card(x, y, w, h, c || null, !!c && r === 2);
    }),
  );
  // the pile: a run 5-6-7-8 fanned up the middle, the 8 glowing
  const W = 58, H = 81, y = 214;
  o += sh(76, y + H + 8, 40, 6, 0.3);
  for (let k = 3; k >= 0; k--) o += card(46 - k * 3, y + 16 - k * 2, W, H, null);
  const run = ["5h", "6c", "7d", "8s"];
  run.forEach((c, k) => {
    const x = 150 + k * 24, yy = y + 20 - k * 8, rot = -9 + k * 6;
    if (k === run.length - 1) o += `<g transform="rotate(${rot} ${x + W / 2} ${yy + H / 2})"><rect x="${x - 5}" y="${yy - 5}" width="${W + 10}" height="${H + 10}" rx="12" fill="${LIME}" opacity=".6"/>${card(x, yy, W, H, c, true)}</g>`;
    else o += sh(x + W / 2, yy + H + 4, W * 0.4, 4, 0.18) + `<g transform="rotate(${rot} ${x + W / 2} ${yy + H / 2})">${card(x, yy, W, H, c, true)}</g>`;
  });
  o += `<rect x="296" y="248" width="74" height="44" rx="22" fill="#0B2A33"/>` + T(333, 271, "×4", 26, LIME);
  return o;
}
/* ---------- Backgammon: a wooden case with sand and coral points, glossy checkers, two dice and the cube ---------- */
function backgammon() {
  const bx = 34, by = 64, bw = 332, bh = 236, fr = 12, barW = 22;
  const fw = (bw - 2 * fr - barW) / 2, pw = fw / 6, ph = 94;
  const top = by + fr, bot = by + bh - fr;
  let o = sh(200, 330, 165, 16) + slab(bx, by, bw, bh, 18, "#8A6234", "#4A3118", 8);
  const fx = [bx + fr, bx + fr + fw + barW];
  fx.forEach((x) => (o += `<rect x="${f(x)}" y="${top}" width="${f(fw)}" height="${bh - 2 * fr}" rx="6" fill="#17707F"/>`));
  o += `<rect x="${f(bx + fr + fw)}" y="${by}" width="${barW}" height="${bh}" fill="#6B4220"/>`;
  // point A (1–24, from the green side) → column x and whether it hangs from the top
  const colX = (A) => (A <= 6 ? fx[1] + (6 - A) * pw : A <= 12 ? fx[0] + (12 - A) * pw : A <= 18 ? fx[0] + (A - 13) * pw : fx[1] + (A - 19) * pw);
  for (let A = 1; A <= 24; A++) {
    const x = colX(A), up = A >= 13;
    const y0 = up ? top : bot, y1 = up ? top + ph : bot - ph;
    o += `<path d="M${f(x + 2)} ${y0} L${f(x + pw / 2)} ${y1} L${f(x + pw - 2)} ${y0}Z" fill="${A % 2 ? "#E9C990" : "#E07B54"}"/>`;
  }
  const r = pw / 2 - 1;
  const green = (cx, cy) =>
    `<circle cx="${f(cx)}" cy="${f(cy + 2.5)}" r="${f(r)}" fill="#2F7A1E"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#74C64A"/>` +
    `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * 0.62)}" fill="none" stroke="#3E9A3A" stroke-width="1.6" opacity=".7"/><ellipse cx="${f(cx - r * 0.35)}" cy="${f(cy - r * 0.42)}" rx="${f(r * 0.32)}" ry="${f(r * 0.2)}" fill="#fff" opacity=".7"/>`;
  const wood = (cx, cy) =>
    `<circle cx="${f(cx)}" cy="${f(cy + 2.5)}" r="${f(r)}" fill="#4A2A10"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#8A5A2A"/>` +
    `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * 0.62)}" fill="none" stroke="#6B4220" stroke-width="1.6"/><ellipse cx="${f(cx - r * 0.35)}" cy="${f(cy - r * 0.42)}" rx="${f(r * 0.32)}" ry="${f(r * 0.2)}" fill="#C89A62" opacity=".7"/>`;
  const stack = (A, n, g) => {
    const up = A >= 13, cx = colX(A) + pw / 2;
    for (let k = 0; k < n; k++) {
      const cy = up ? top + r + 1 + k * (2 * r) : bot - r - 3 - k * (2 * r);
      o += g ? green(cx, cy) : wood(cx, cy);
    }
  };
  [[4, 2, 1], [5, 3, 1], [6, 4, 1], [8, 2, 1], [12, 4, 0], [13, 3, 1], [17, 3, 0], [19, 4, 0], [20, 2, 0], [21, 2, 1], [23, 2, 0], [16, 1, 0]].forEach(([A, n, g]) => stack(A, n, g));
  // a green checker on 21 is about to hit the lone wooden one on 16 with the 5
  const ax = colX(21) + pw / 2, ay = top + r + 1 + 2 * r;
  const tx = colX(16) + pw / 2, ty = top + r + 1;
  o += `<circle cx="${f(tx)}" cy="${f(ty)}" r="${f(r + 4)}" fill="none" stroke="${LIME}" stroke-width="3"/>`;
  o += `<path d="M${f(ax)} ${f(ay)} Q${f((ax + tx) / 2)} ${f(ay + 46)} ${f(tx)} ${f(ty + r + 3)}" fill="none" stroke="${LIME}" stroke-width="3" stroke-dasharray="5 5" opacity=".95"/>`;
  // the doubling cube on the bar
  const cx0 = bx + fr + fw + barW / 2;
  o += `<g transform="translate(${f(cx0)} ${by + bh / 2})"><rect x="-15" y="-13" width="30" height="30" rx="6" fill="#D2C09B"/><rect x="-15" y="-16" width="30" height="30" rx="6" fill="${CREAM}"/>` + T(0, -1, "2", 19, INK) + `</g>`;
  // two dice in front
  const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  const die = (x, y, rot, v) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})">${sh(3, 34, 34, 8)}<rect x="-28" y="-25" width="56" height="56" rx="13" fill="#D2C09B"/><rect x="-28" y="-30" width="56" height="56" rx="13" fill="${CREAM}"/>` +
    PIPS[v].map(([px, py]) => `<circle cx="${px * 14}" cy="${py * 14 - 2}" r="5.5" fill="${INK}"/>`).join("") + `</g>`;
  o += die(282, 318, -12, 6) + die(342, 304, 10, 5);
  return o;
}

/* ---------- Hangman: the chalkboard by the lake, a cheerful chalk figure on the diving plank, the word on tiles ---------- */
/* Hangman (18 Nov 2026, gallows look, own scene): a wooden gallows on a hill at dusk, moon, stars and a glowing lantern;
 * three parts of the figure drawn, the rest waiting as dashed outlines; a crow on the beam; the word on parchment tiles. */
function hangman() {
  let n = 0;
  const id = (p) => `hm${p}${++n}`;
  const INKH = "#2A2340", CHALK = "#F4E9D0", WD = "#9A6B3F", WDD = "#5E3B1F", WDL = "#C08A55", ROPE = "#D9B47A", ROPED = "#A88246";
  const sky = id("s"), glow = id("g"), moon = id("m");
  let o = `<defs>
<linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a3c"/><stop offset=".55" stop-color="#2a2c5c"/><stop offset=".8" stop-color="#5a3f6e"/><stop offset="1" stop-color="#7a4d6e"/></linearGradient>
<radialGradient id="${glow}"><stop offset="0" stop-color="#FFD27A" stop-opacity=".55"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient>
<radialGradient id="${moon}"><stop offset=".6" stop-color="#FFF1C8" stop-opacity=".35"/><stop offset="1" stop-color="#FFF1C8" stop-opacity="0"/></radialGradient></defs>
<rect width="400" height="400" fill="url(#${sky})"/>`;
  const rnd = rng(7);
  for (let k = 0; k < 26; k++) o += `<circle cx="${f(rnd() * 400)}" cy="${f(rnd() * 190)}" r="${f(0.6 + rnd() * 1.4)}" fill="${CHALK}" opacity="${f(0.4 + rnd() * 0.5)}"/>`;
  o += `<circle cx="318" cy="82" r="58" fill="url(#${moon})"/><circle cx="318" cy="82" r="34" fill="#F4E6C1"/><circle cx="306" cy="74" r="7" fill="#E3D2A8"/><circle cx="328" cy="94" r="5" fill="#E3D2A8"/><circle cx="330" cy="68" r="3" fill="#E3D2A8"/>`;
  o += `<path d="M0 238 Q70 200 150 222 T300 214 T400 226 V400 H0Z" fill="#2A2C58"/>`;
  o += `<path d="M0 262 Q100 232 210 248 T400 240 V400 H0Z" fill="#1F3A40"/>`;
  o += `<path d="M0 290 Q120 266 240 278 T400 284 V400 H0Z" fill="#2C4A3B"/>`;
  for (let gx = 10; gx < 400; gx += 34) o += `<path d="M${gx} ${300 + (gx % 3) * 6} l3 -10 l2 10 l3 -7 l1 7" stroke="#457055" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  // platform
  const plank = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${WD}" stroke="${WDD}" stroke-width="2.5"/><rect x="${x + 2}" y="${y + 2}" width="${Math.max(w * 0.3, 3)}" height="${h - 4}" fill="${WDL}" opacity=".35"/>`;
  o += plank(84, 266, 12, 34) + plank(302, 266, 12, 34);
  o += `<rect x="66" y="252" width="268" height="17" rx="3" fill="${WD}" stroke="${WDD}" stroke-width="2.5"/>`;
  for (let px = 100; px < 330; px += 34) o += `<line x1="${px}" y1="253" x2="${px}" y2="268" stroke="${WDD}" stroke-width="1.6"/>`;
  // post, beam, brace
  o += plank(104, 36, 20, 218);
  for (let yy = 54; yy < 244; yy += 34) o += `<path d="M110 ${yy} q4 10 0 22" stroke="${WDD}" stroke-width="1.4" fill="none" opacity=".55"/>`;
  o += plank(94, 28, 190, 18);
  o += `<line x1="122" y1="112" x2="176" y2="48" stroke="${WDD}" stroke-width="15" stroke-linecap="round"/><line x1="122" y1="112" x2="176" y2="48" stroke="${WD}" stroke-width="10" stroke-linecap="round"/>`;
  for (const [nx, ny] of [[114, 37], [274, 37], [128, 108], [170, 52], [114, 244]]) o += `<circle cx="${nx}" cy="${ny}" r="2.6" fill="#3A2412"/>`;
  // lantern
  o += `<circle cx="146" cy="164" r="44" fill="url(#${glow})"/><path d="M124 140 h22 v8" stroke="#3A2412" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  o += `<path d="M137 150 h18 l-3 -4 h-12z" fill="#3A2412"/><rect x="138" y="150" width="16" height="24" rx="3" fill="#FFD27A" stroke="#3A2412" stroke-width="2.5"/><path d="M146 158 q3 4 0 9 q-3 -5 0 -9z" fill="#F2853D"/><rect x="136" y="173" width="20" height="4" rx="1.5" fill="#3A2412"/>`;
  // crow on the beam
  o += `<g fill="#12142A"><ellipse cx="262" cy="18" rx="13" ry="9"/><circle cx="273" cy="11" r="6.5"/><path d="M278 10 l8 2 l-8 2z" fill="#D9A33A"/><path d="M250 16 l-10 6 l10 1z"/></g><circle cx="275" cy="10" r="1.6" fill="${CHALK}"/>`;
  // rope and the figure: head, body, left arm drawn, the rest dashed
  const cx = 236;
  o += `<rect x="${cx - 9}" y="42" width="18" height="10" rx="3" fill="${ROPED}"/><line x1="${cx}" y1="50" x2="${cx}" y2="104" stroke="${ROPE}" stroke-width="6" stroke-linecap="round"/>`;
  for (let yy = 54; yy < 102; yy += 6) o += `<line x1="${cx - 3}" y1="${yy}" x2="${cx + 3}" y2="${yy + 4}" stroke="${ROPED}" stroke-width="1.6"/>`;
  const limb = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${INKH}" stroke-width="11" stroke-linecap="round"/><line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${CHALK}" stroke-width="6" stroke-linecap="round"/>`;
  const ghost = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${CHALK}" stroke-width="3" stroke-dasharray="4 7" stroke-linecap="round" opacity=".45"/>`;
  const hy = 104, neck = 124, hip = 184;
  o += limb(cx, neck, cx, hip) + limb(cx, neck + 14, cx - 26, neck + 50) + ghost(cx, neck + 14, cx + 26, neck + 50) + ghost(cx, hip, cx - 20, hip + 50) + ghost(cx, hip, cx + 20, hip + 50);
  o += `<circle cx="${cx}" cy="${hy}" r="20" fill="${CHALK}" stroke="${INKH}" stroke-width="3"/>`;
  o += `<circle cx="${cx - 7}" cy="${hy - 2}" r="2.6" fill="${INKH}"/><circle cx="${cx + 7}" cy="${hy - 2}" r="2.6" fill="${INKH}"/><path d="M${cx - 10} ${hy - 7} l5 -2.5 M${cx + 10} ${hy - 7} l-5 -2.5" stroke="${INKH}" stroke-width="2" stroke-linecap="round"/><path d="M${cx - 5} ${hy + 9} q5 -4 10 0" stroke="${INKH}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M${cx + 17} ${hy - 14} q3 6 0 9 q-3 -3 0 -9z" fill="#9FD3F0"/>`;
  o += `<ellipse cx="${cx}" cy="${hy + 23}" rx="9" ry="3.5" fill="none" stroke="${ROPE}" stroke-width="4"/>`;
  // the word on parchment tiles: L A _ T _ R _
  const word = ["L", "A", "", "T", "", "R", ""];
  const tw = 42, gap = 7, x0 = (400 - (tw * 7 + gap * 6)) / 2;
  o += `<rect x="${f(x0 - 12)}" y="318" width="${f(tw * 7 + gap * 6 + 24)}" height="66" rx="14" fill="#121733" opacity=".82"/>`;
  word.forEach((ch, k) => {
    const x = x0 + k * (tw + gap);
    if (ch) o += slab(x, 326, tw, 46, 8, CHALK, WDL, 5) + T(x + tw / 2, 349, ch, 28, "#1A1530");
    else o += `<rect x="${f(x + 1)}" y="327" width="${tw - 2}" height="44" rx="8" fill="none" stroke="${CHALK}" stroke-opacity=".45" stroke-width="2" stroke-dasharray="5 5"/><rect x="${f(x + 1)}" y="368" width="${tw - 2}" height="5" rx="2.5" fill="${CHALK}" opacity=".55"/>`;
  });
  return o;
}

/* ---------- Dots and Boxes: pebble dots on a dark pond, pink and lime lines, a box snapping shut with a sparkle ---------- */
function dotsandboxes() {
  const PINK = "#FF5E7E", PINK_D = "#A81E44", GREEN = "#B6EE2E", GREEN_D = "#3F7A0C";
  const N = 4, S = 60, x0 = 80, y0 = 76;
  const P = (x, y) => [x0 + x * S, y0 + y * S];
  let o = sh(200, 368, 150, 13);
  // wooden frame and the dark water inside
  o += slab(42, 38, 316, 316, 30, "#C9955A", "#7A4A22", 10);
  o += `<rect x="50" y="46" width="300" height="300" rx="24" fill="#D9A86A"/>`;
  const w = U("w");
  o += `<defs><radialGradient id="${w}" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#11505F"/><stop offset="1" stop-color="#072B36"/></radialGradient></defs>`;
  o += `<rect x="58" y="54" width="284" height="284" rx="19" fill="url(#${w})"/>`;
  // claimed boxes: [row, col, colour]
  const boxes = [[0, 0, "p"], [0, 1, "p"], [1, 0, "p"], [2, 3, "l"], [3, 3, "l"], [3, 2, "l"]];
  const fillBox = (r, c, k, glow = false) => {
    const [x, y] = P(c, r);
    const col = k === "p" ? PINK : GREEN;
    let b = `<rect x="${x + 5}" y="${y + 5}" width="${S - 10}" height="${S - 10}" rx="9" fill="${col}" opacity="${glow ? 0.7 : 0.42}"/>`;
    const cx = x + S / 2, cy = y + S / 2;
    b += `<circle cx="${cx}" cy="${cy + 2}" r="14" fill="${k === "p" ? PINK_D : GREEN_D}"/><circle cx="${cx}" cy="${cy}" r="14" fill="${col}"/>`;
    if (k === "p") b += `<path d="${star(cx, cy + 1, 9)}" fill="#fff"/>`;
    else b += `<circle cx="${cx - 5}" cy="${cy}" r="3.6" fill="${INK}"/><circle cx="${cx + 5}" cy="${cy}" r="3.6" fill="${INK}"/>`;
    b += `<ellipse cx="${cx - 5}" cy="${cy - 7}" rx="5" ry="2.6" fill="#fff" opacity=".55" transform="rotate(-30 ${cx - 5} ${cy - 7})"/>`;
    return b;
  };
  boxes.forEach(([r, c, k]) => (o += fillBox(r, c, k)));
  o += fillBox(1, 1, "p", true);
  // faint guides everywhere a line can go
  for (let y = 0; y <= N; y++)
    for (let x = 0; x <= N; x++) {
      const [ax, ay] = P(x, y);
      if (x < N) o += `<line x1="${ax}" y1="${ay}" x2="${ax + S}" y2="${ay}" stroke="#BFF6F2" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round" opacity=".28"/>`;
      if (y < N) o += `<line x1="${ax}" y1="${ay}" x2="${ax}" y2="${ay + S}" stroke="#BFF6F2" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round" opacity=".28"/>`;
    }
  // drawn lines: ["h" | "v", row, col, colour]
  const L = [
    ["h", 0, 0, "p"], ["h", 1, 0, "l"], ["v", 0, 0, "p"], ["v", 0, 1, "p"],
    ["h", 0, 1, "l"], ["h", 1, 1, "p"], ["v", 0, 2, "p"],
    ["h", 2, 0, "l"], ["v", 1, 0, "p"], ["v", 1, 1, "l"], ["h", 2, 1, "l"],
    ["h", 2, 3, "l"], ["h", 3, 3, "p"], ["v", 2, 3, "l"], ["v", 2, 4, "l"],
    ["h", 4, 3, "l"], ["v", 3, 3, "l"], ["v", 3, 4, "p"],
    ["h", 3, 2, "p"], ["h", 4, 2, "l"], ["v", 3, 2, "l"],
    ["h", 0, 3, "l"], ["v", 0, 4, "p"], ["h", 4, 0, "l"], ["v", 2, 0, "p"], ["v", 3, 0, "l"], ["h", 4, 1, "p"],
  ];
  const seg = (d, r, c) => {
    const [ax, ay] = P(c, r);
    return d === "h" ? [ax, ay, ax + S, ay] : [ax, ay, ax, ay + S];
  };
  const line = (d, r, c, k, wd = 11) => {
    const [a, b, e, g] = seg(d, r, c);
    const col = k === "p" ? PINK : GREEN, dark = k === "p" ? PINK_D : GREEN_D;
    return `<line x1="${a}" y1="${b + 3}" x2="${e}" y2="${g + 3}" stroke="${dark}" stroke-width="${wd}" stroke-linecap="round"/>` +
      `<line x1="${a}" y1="${b}" x2="${e}" y2="${g}" stroke="${col}" stroke-width="${wd}" stroke-linecap="round"/>`;
  };
  L.forEach(([d, r, c, k]) => (o += line(d, r, c, k)));
  // the line that just snapped shut box (1, 1): a white glow under it
  const [nx1, ny1, nx2, ny2] = seg("v", 1, 2);
  o += `<line x1="${nx1}" y1="${ny1}" x2="${nx2}" y2="${ny2}" stroke="#fff" stroke-width="30" stroke-linecap="round" opacity=".22"/>`;
  o += `<line x1="${nx1}" y1="${ny1}" x2="${nx2}" y2="${ny2}" stroke="#fff" stroke-width="20" stroke-linecap="round" opacity=".35"/>`;
  o += line("v", 1, 2, "p", 12);
  // the pebble dots
  for (let y = 0; y <= N; y++)
    for (let x = 0; x <= N; x++) {
      const [ax, ay] = P(x, y);
      o += `<circle cx="${ax}" cy="${ay}" r="15" fill="${LIME}" opacity=".16"/><circle cx="${ax}" cy="${ay + 2.5}" r="8.5" fill="#03161d" opacity=".5"/>` +
        `<circle cx="${ax}" cy="${ay}" r="8.5" fill="#E4FBF4"/><circle cx="${ax - 2.6}" cy="${ay - 2.8}" r="3" fill="#fff"/>`;
    }
  // sparkles around the new box
  const [bx, by] = P(1.5, 1.5);
  [[-40, -38, 8], [44, -40, 7], [52, 30, 9], [-36, 40, 6], [6, -54, 5.5]].forEach(([dx, dy, r]) => {
    const x = bx + dx, y = by + dy;
    o += `<path d="M${x} ${y - r * 1.8} L${x + r * 0.45} ${y - r * 0.45} L${x + r * 1.8} ${y} L${x + r * 0.45} ${y + r * 0.45} L${x} ${y + r * 1.8} L${x - r * 0.45} ${y + r * 0.45} L${x - r * 1.8} ${y} L${x - r * 0.45} ${y - r * 0.45}Z" fill="#FFF6C8"/>`;
  });
  return o;
}

/* ---------- Cribbage: a wooden pegging board with pegs racing to the finish, the 29 hand in front ---------- */
function cribbage() {
  let o = sh(200, 350, 168, 15, 0.3);
  // the board: three streets, a lane for each player, holes in groups of five
  const bx = 26, by = 78, bw = 348, bh = 128;
  o += sh(200, 218, 170, 10, 0.3) + slab(bx, by, bw, bh, 20, "#8A6234", "#4A3118", 9);
  o += `<rect x="${bx + 6}" y="${by + 5}" width="${bw - 12}" height="5" rx="2.5" fill="#A87A45" opacity=".7"/>`;
  const x0 = bx + 40, step = 8, gap = 5;
  const xOf = (i) => x0 + i * step + Math.floor(i / 5) * gap;
  const xEnd = xOf(29);
  const lanes = [-8, 8];
  const rows = [by + 30, by + 66, by + 102];
  rows.forEach((y) => {
    o += `<rect x="${f(x0 - 12)}" y="${y - 17}" width="${f(xEnd - x0 + 24)}" height="34" rx="17" fill="#6B4220"/>`;
    o += `<rect x="${f(x0 - 12)}" y="${y - 17}" width="${f(xEnd - x0 + 24)}" height="3" rx="1.5" fill="#4A2A10" opacity=".7"/>`;
    for (const l of lanes) for (let i = 0; i < 30; i++) o += `<circle cx="${f(xOf(i))}" cy="${y + l}" r="2.3" fill="#2B1606"/>`;
  });
  // the finish: a lily pad at the end of the last street
  o += pad(xEnd + 27, rows[2], 13, "#9BE36B", "#4E9A2E");
  o += `<circle cx="${f(xEnd + 27)}" cy="${rows[2]}" r="3" fill="#2B1606"/>`;
  // start holes on the left
  for (const l of lanes) o += `<circle cx="${bx + 16}" cy="${rows[0] + l}" r="2.3" fill="#2B1606"/><circle cx="${bx + 24}" cy="${rows[0] + l}" r="2.3" fill="#2B1606"/>`;
  const peg = (x, y, face, dark) =>
    `<ellipse cx="${f(x + 1)}" cy="${f(y + 4.5)}" rx="7" ry="3.4" fill="#2B1606" opacity=".55"/>` +
    `<circle cx="${f(x)}" cy="${f(y + 2)}" r="7.4" fill="${dark}"/><circle cx="${f(x)}" cy="${f(y)}" r="7.4" fill="${face}"/>` +
    `<ellipse cx="${f(x - 2.4)}" cy="${f(y - 2.6)}" rx="2.6" ry="1.7" fill="#fff" opacity=".75"/>`;
  // green pegs on the far lane, gold pegs on the near one; the gold back peg moves ahead
  o += peg(xOf(8), rows[1] - 8, "#74C64A", "#2F7A1E") + peg(xOf(17), rows[1] - 8, "#74C64A", "#2F7A1E");
  const ax = xOf(4), ay = rows[1] + 8, tx = xOf(22), ty = rows[1] + 8;
  o += peg(xOf(13), rows[1] + 8, "#FFC93C", "#B8860B");
  o += `<path d="M${f(ax)} ${f(ay - 9)} Q${f((ax + tx) / 2)} ${f(ay - 52)} ${f(tx)} ${f(ty - 10)}" fill="none" stroke="${LIME}" stroke-width="3" stroke-dasharray="5 5"/>`;
  o += `<circle cx="${f(ax)}" cy="${f(ay)}" r="5" fill="none" stroke="${LIME}" stroke-width="2" opacity=".6"/>`;
  o += peg(tx, ty, "#FFC93C", "#B8860B");
  // the best hand there is: three 5s and the Jack, with a 5 turned up as the starter
  o += `<ellipse cx="186" cy="300" rx="120" ry="58" fill="${LIME}" opacity=".14"/>`;
  o += sh(176, 352, 96, 9, 0.3);
  const hand = ["5h", "5c", "5d", "Js"];
  hand.forEach((c, i) => {
    const r = (i - 1.5) * 11;
    o += `<g transform="rotate(${r} 166 470)">${card(138, 238, 58, 82, c, true)}</g>`;
  });
  o += sh(318, 344, 34, 7, 0.3);
  o += `<g transform="rotate(9 316 300)">${card(288, 256, 58, 82, "5s", true)}</g>`;
  return o;
}

/* ---------- Memory Match: a board of cards by the lake, a found pair of koi glowing, one card mid-flip ---------- */
/* the card pictures, copied from src/games/memory/art.ts (100×100 each) */
const MEM_ART = {
  duck: "<ellipse cx=\"50\" cy=\"89\" rx=\"34\" ry=\"5.5\" fill=\"#14303A\" opacity=\".14\"/><path d=\"M8 54 L20 58 L14 64Z\" fill=\"#2B2F36\"/><path d=\"M6 62 L18 62 L14 68Z\" fill=\"#fff\"/><path d=\"M12 64 C14 56 26 56 38 58 L66 58 C80 58 88 66 86 75 C84 85 70 89 48 89 C28 89 12 80 12 64Z\" fill=\"#A9B1BC\"/><path d=\"M16 64 C18 59 28 59 38 61 L64 61 C76 61 82 67 81 74 C79 81 68 84 48 84 C30 84 16 78 16 64Z\" fill=\"#D7DCE3\"/><path d=\"M30 66 C40 60 58 62 64 70 C56 77 38 76 30 66Z\" fill=\"#8F99A6\"/><path d=\"M40 70 C46 68 52 68 56 71 L54 74 C48 72 44 72 40 73Z\" fill=\"#3F6FD8\"/><path d=\"M62 60 C72 58 84 62 86 72 C80 76 70 74 62 62Z\" fill=\"#8C5A3C\"/><path d=\"M66 60 C62 52 62 40 66 32 C70 20 88 20 90 34 C92 44 84 50 78 58Z\" fill=\"#2E8F5A\"/><path d=\"M64 58 C68 54 76 54 80 56 L79 60 C74 59 68 59 64 62Z\" fill=\"#fff\"/><path d=\"M88 32 C96 30 99 34 98 37 C96 40 91 40 87 39Z\" fill=\"#F5B700\"/><circle cx=\"80\" cy=\"31\" r=\"3.6\" fill=\"#fff\"/><circle cx=\"80.6\" cy=\"31.6\" r=\"1.9800000000000002\" fill=\"#14303A\"/><circle cx=\"81.392\" cy=\"30.352\" r=\"0.7200000000000001\" fill=\"#fff\"/>",
  lotus: "<path d=\"M14 86 q9 -5 18 0 t18 0 t18 0 t18 0\" fill=\"none\" stroke=\"#7FD3E6\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"76\" rx=\"34\" ry=\"8\" fill=\"#3F9A30\"/><path d=\"M50 74 C34 74 16 66 12 52 C26 50 40 56 50 70 C60 56 74 50 88 52 C84 66 66 74 50 74Z\" fill=\"#F48FB1\"/><path d=\"M50 72 C38 64 30 50 34 30 C44 36 50 50 50 66 C50 50 56 36 66 30 C70 50 62 64 50 72Z\" fill=\"#EC6A98\"/><path d=\"M50 70 C42 56 42 36 50 18 C58 36 58 56 50 70Z\" fill=\"#E2457F\"/><path d=\"M50 66 C46 56 46 42 50 30 C54 42 54 56 50 66Z\" fill=\"#F48FB1\" opacity=\".7\"/><ellipse cx=\"50\" cy=\"66\" rx=\"6\" ry=\"3\" fill=\"#FFD23F\"/>",
  koi: "<ellipse cx=\"50\" cy=\"86\" rx=\"30\" ry=\"5.5\" fill=\"#14303A\" opacity=\".14\"/><path d=\"M14 50 C24 30 54 26 70 40 L84 30 C88 30 88 34 86 38 L80 50 L86 62 C88 66 88 70 84 70 L70 60 C54 74 24 70 14 50Z\" fill=\"#E25B1C\"/><path d=\"M17 50 C27 33 53 30 68 42 L72 50 L68 58 C53 70 27 67 17 50Z\" fill=\"#F57C2A\"/><path d=\"M30 36 C38 34 46 38 46 46 C38 50 32 46 30 36Z\" fill=\"#FFF8EA\"/><path d=\"M48 56 C54 52 62 54 64 60 C58 64 50 62 48 56Z\" fill=\"#FFF8EA\"/><path d=\"M40 30 C46 22 56 22 60 32Z\" fill=\"#E25B1C\"/><path d=\"M40 66 C46 74 54 74 56 66Z\" fill=\"#E25B1C\"/><circle cx=\"25\" cy=\"47\" r=\"4\" fill=\"#fff\"/><circle cx=\"24.2\" cy=\"47.6\" r=\"2.2\" fill=\"#14303A\"/><circle cx=\"25.08\" cy=\"46.28\" r=\"0.8\" fill=\"#fff\"/><path d=\"M18 55 Q22 57 24 55\" fill=\"none\" stroke=\"#14303A\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M52 40 Q56 48 52 56\" fill=\"none\" stroke=\"#C2410C\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
};

function memCardBack(x, y, w, h) {
  const id = U("mb");
  let o = `<rect x="${f(x)}" y="${f(y + 6)}" width="${f(w)}" height="${f(h)}" rx="13" fill="#063341"/>`;
  o += `<defs><linearGradient id="${id}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#1D8FA8"/><stop offset="1" stop-color="#0D5164"/></linearGradient></defs>`;
  o += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="13" fill="url(#${id})"/>`;
  const cx = x + w / 2, cy = y + h / 2;
  o += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(w * 0.36)}" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="3"/>`;
  o += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(w * 0.47)}" fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="3"/>`;
  o += pad(cx, cy, w * 0.2, LIME, "#7FA200", -0.45);
  return o;
}
function memCardFace(x, y, w, h, art, glow = false) {
  let o = "";
  if (glow) o += `<rect x="${f(x - 7)}" y="${f(y - 7)}" width="${f(w + 14)}" height="${f(h + 20)}" rx="19" fill="#0B4656"/><rect x="${f(x - 5)}" y="${f(y - 5)}" width="${f(w + 10)}" height="${f(h + 16)}" rx="17" fill="${LIME}"/>`;
  o += slab(x, y, w, h, 13, CREAM, CREAM_D, 6);
  const s = (w * 0.88) / 100;
  o += `<g transform="translate(${f(x + (w - 100 * s) / 2)} ${f(y + (h - 100 * s) / 2)}) scale(${f(s)})">${art}</g>`;
  if (glow) {
    // a found pair: a little check badge on the corner
    const bx = x + w - 4, by = y + 4;
    o += `<circle cx="${f(bx)}" cy="${f(by + 2)}" r="13" fill="#0B4656"/><circle cx="${f(bx)}" cy="${f(by)}" r="13" fill="${INK}"/>`;
    o += `<path d="M${f(bx - 6)} ${f(by)} L${f(bx - 1.5)} ${f(by + 4.5)} L${f(bx + 6.5)} ${f(by - 4.5)}" fill="none" stroke="${LIME}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  return o;
}
function memory() {
  const W = 84, H = 96, G = 14;
  const x0 = 200 - (3 * W + 2 * G) / 2, y0 = 30;
  const at = (c, r) => [x0 + c * (W + G), y0 + r * (H + G)];
  let o = sh(200, 362, 150, 13);
  const layout = [
    ["back", "koi", "back"],
    ["duck", "flip", "koi"],
    ["back", "lotus", "back"],
  ];
  layout.forEach((row, r) =>
    row.forEach((k, c) => {
      const [x, y] = at(c, r);
      if (k === "back") o += memCardBack(x, y, W, H);
      else if (k === "flip") {
        // a card caught mid-turn: narrow, showing its cream edge, with a swoosh either side
        const w = W * 0.34, cx = x + W / 2;
        o += `<path d="M${f(cx - w / 2)} ${f(y + 8)} L${f(cx + w / 2)} ${f(y + 2)} L${f(cx + w / 2)} ${f(y + H + 2)} L${f(cx - w / 2)} ${f(y + H + 8)}Z" fill="#D9C9A3"/>`;
        o += `<path d="M${f(cx - w / 2)} ${f(y + 4)} L${f(cx + w / 2 - 6)} ${f(y)} L${f(cx + w / 2 - 6)} ${f(y + H)} L${f(cx - w / 2)} ${f(y + H + 4)}Z" fill="${CREAM}"/>`;
        o += `<path d="M${f(cx - w / 2)} ${f(y + 4)} L${f(cx - w / 2 + 9)} ${f(y + 3.4)} L${f(cx - w / 2 + 9)} ${f(y + H + 3.4)} L${f(cx - w / 2)} ${f(y + H + 4)}Z" fill="#1D8FA8"/>`;
        o += `<path d="M${f(cx - W * 0.62)} ${f(y + H * 0.3)} Q${f(cx - W * 0.42)} ${f(y + H * 0.5)} ${f(cx - W * 0.62)} ${f(y + H * 0.7)} M${f(cx + W * 0.62)} ${f(y + H * 0.3)} Q${f(cx + W * 0.42)} ${f(y + H * 0.5)} ${f(cx + W * 0.62)} ${f(y + H * 0.7)}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/>`;
      } else o += memCardFace(x, y, W, H, MEM_ART[k], k === "koi");
    }),
  );
  // sparkles by the found pair
  const star4 = (x, y, s) => `<path d="M${x} ${y - s} L${f(x + s * 0.28)} ${f(y - s * 0.28)} L${x + s} ${y} L${f(x + s * 0.28)} ${f(y + s * 0.28)} L${x} ${y + s} L${f(x - s * 0.28)} ${f(y + s * 0.28)} L${x - s} ${y} L${f(x - s * 0.28)} ${f(y - s * 0.28)}Z" fill="${LIME}"/>`;
  o += star4(156, 20, 10) + star4(370, 228, 9) + star4(52, 262, 8);
  return o;
}

/* ---------- Shut the Box: the wooden box, the high tiles already shut, a 6 flipping down for the 5 and 1 on the felt ---------- */
function shutthebox() {
  let o = ssh(200, 350, 182, 16, 0.55, 8);
  // the box: wooden walls, a lit felt floor
  o += `<rect x="16" y="120" width="368" height="222" rx="28" fill="#3B220F"/>` + wood(`<rect x="16" y="112" width="368" height="222" rx="28"/>`, { grain: 21 });
  o += `<path d="M40 115 H360" stroke="#F2C48E" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`;
  o += felt(`<rect x="34" y="212" width="332" height="106" rx="18"/>`, { spotY: 30 });
  o += `<rect x="34" y="212" width="332" height="106" rx="18" fill="none" stroke="#06261c" stroke-width="6" opacity=".35"/>`;
  o += spot(200, 250, 170, 60, 0.18);
  // the tile rail: nine flaps; shut ones lie flat and show their dark side
  const shutT = new Set([7, 8, 9]), flip = 6, w = 34, gap = 4, x0 = 200 - (9 * w + 8 * gap) / 2, top = 132, h = 64;
  o += `<rect x="${f(x0 - 10)}" y="${top + h - 4}" width="${f(9 * w + 8 * gap + 20)}" height="16" rx="6" fill="#5A3416"/>`;
  for (let n = 1; n <= 9; n++) {
    const x = x0 + (n - 1) * (w + gap);
    if (shutT.has(n)) {
      // folded forward onto the rail: a short dark slab
      o += slab(x, top + h - 10, w, 18, 5, "#7A4A22", "#4A2A10", 4) + `<rect x="${x + 6}" y="${top + h - 6}" width="${w - 12}" height="3" rx="1.5" fill="#A8703C" opacity=".7"/>`;
    } else if (n === flip) {
      // halfway down, lit
      o += glowAt(x + w / 2, top + h - 6, 30, LIME, 0.5, 12);
      o += `<g transform="translate(${f(x + w / 2)} ${top + h + 4}) scale(1 .56) translate(${f(-x - w / 2)} ${-top - h - 4})">`;
      o += slab(x, top, w, h, 6, CREAM, CREAM_D, 5) + T(x + w / 2, top + h * 0.46, n, 30, INK) + `</g>`;
      o += sparkle(x + w + 6, top + 18, 7) + sparkle(x - 6, top + 30, 5, "#FFF6C8", 0.85);
    } else o += slab(x, top, w, h, 6, CREAM, CREAM_D, 5) + T(x + w / 2, top + h * 0.46, n, 30, INK);
  }
  // the roll: 5 and 1 on the felt, the 6 they make glowing between them
  o += ssh(146, 304, 30, 6, 0.5, 4) + cubeDie(118, 236, 56, 5, 3, 2, -12);
  o += ssh(250, 306, 30, 6, 0.5, 4) + cubeDie(222, 242, 56, 1, 2, 4, 10);
  o += sparkle(212, 232, 8) + sparkle(330, 296, 5, "#FFF6C8", 0.8) + sparkle(70, 290, 6, "#FFF6C8", 0.7);
  return o;
}

/* ---------- Nine Men's Morris: the wooden board, a glowing mill of ivory pieces, a walnut piece lifted off ---------- */
function morris() {
  const cx = 200, cy = 196, R = [140, 94, 48];
  let o = ssh(200, 352, 176, 16, 0.55, 8);
  o += `<g transform="rotate(-6 ${cx} ${cy})">`;
  o += `<rect x="${cx - 168}" y="${cy - 160}" width="336" height="336" rx="30" fill="#3B220F"/>` + wood(`<rect x="${cx - 168}" y="${cy - 168}" width="336" height="336" rx="30"/>`, { top: "#C08A52", bot: "#7A4B22", grain: 9 });
  o += `<path d="M${cx - 146} ${cy - 165} H${cx + 146}" stroke="#F6D2A0" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`;
  o += spot(cx - 20, cy - 40, 200, 160, 0.16);
  // the grooves: three squares and the four joining lines
  let g = "";
  for (const r of R) g += `<rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" rx="3"/>`;
  g += `<path d="M${cx} ${cy - R[0]} V${cy - R[2]} M${cx} ${cy + R[2]} V${cy + R[0]} M${cx - R[0]} ${cy} H${cx - R[2]} M${cx + R[2]} ${cy} H${cx + R[0]}"/>`;
  o += `<g fill="none" stroke="#F3C891" stroke-width="5" opacity=".35" transform="translate(0 1.5)">${g}</g><g fill="none" stroke="#3A210C" stroke-width="5" stroke-linecap="round">${g}</g>`;
  const P = [];
  for (const r of R) for (const [dx, dy] of [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]]) P.push([cx + dx * r, cy + dy * r]);
  for (const [x, y] of P) o += `<circle cx="${x}" cy="${y}" r="7" fill="#3A210C"/>`;
  // a piece: ivory maple or dark walnut with a ring groove
  const piece = (x, y, w, lift = 0) => {
    const id = U("mp");
    return ssh(x + 2, y + 15, 22, 6, 0.5, 3) +
      `<defs><radialGradient id="${id}" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="${w ? "#FFFDF6" : "#5A6770"}"/><stop offset=".55" stop-color="${w ? "#F1E7D1" : "#2B3238"}"/><stop offset="1" stop-color="${w ? "#D5C5A1" : "#14191D"}"/></radialGradient></defs>` +
      `<circle cx="${x}" cy="${y + 4 - lift}" r="22" fill="${w ? "#B9A988" : "#0F1418"}"/><circle cx="${x}" cy="${y - lift}" r="22" fill="url(#${id})"/>` +
      `<circle cx="${x}" cy="${y - lift}" r="15" fill="none" stroke="${w ? "#C9B78F" : "#05080B"}" stroke-width="2" opacity=".75"/>` +
      `<path d="M${x - 13} ${y - 8 - lift} Q${x - 8} ${y - 16 - lift} ${x} ${y - 18 - lift}" stroke="#fff" stroke-opacity="${w ? 0.75 : 0.3}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  };
  // the mill along the top of the outer square, glowing
  const [a, b, c] = [P[0], P[1], P[2]];
  o += glowAt(cx, a[1], 120, LIME, 0.35, 16);
  o += `<path d="M${a[0]} ${a[1]} H${c[0]}" stroke="${LIME}" stroke-width="9" stroke-linecap="round" opacity=".9"/>`;
  for (const p of [a, b, c]) o += piece(p[0], p[1], true);
  // the rest of the game: a few pieces on each side
  for (const i of [11, 13, 21]) o += piece(P[i][0], P[i][1], true);
  for (const i of [3, 9, 12, 17, 22]) o += piece(P[i][0], P[i][1], false);
  // the mill is closed: the walnut pieces that may be taken now get an orange ring
  for (const i of [9, 17]) o += `<circle cx="${P[i][0]}" cy="${P[i][1]}" r="29" fill="none" stroke="#FF8A57" stroke-width="4" opacity=".95"/>`;
  o += sparkle(cx - 92, a[1] - 34, 9) + sparkle(cx + 104, a[1] - 26, 7) + sparkle(P[17][0] + 40, P[17][1] - 30, 6, "#FFF6C8", 0.85);
  return o + `</g>`;
}

/* Truco: Spanish cards (swords, clubs, coins, cups) drawn in the lake style. */
const SP_SUIT = {
  0: (x, y, k) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)}) translate(-12 -12)"><path d="M12 1.5l1.9 3.6v11.4h-3.8V5.1z" fill="#D9ECF2" stroke="#2C6F8A" stroke-width="1.1" stroke-linejoin="round"/><rect x="6.5" y="16.4" width="11" height="2.4" rx="1.2" fill="#2C6F8A"/><rect x="10.8" y="18.8" width="2.4" height="3.8" rx="1" fill="#8A5A2B"/></g>`,
  1: (x, y, k) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)}) translate(-12 -12)"><path d="M9 22.5l1.5-13.2c.2-2.1 1-4.9 3.2-6.1 1.7-1 3.6.4 3.1 2.3-.6 2.1-2.3 2.7-3 4.6L12.6 22.5z" fill="#C98A4B" stroke="#7A4A1E" stroke-width="1.1" stroke-linejoin="round"/><circle cx="14" cy="9.8" r="1" fill="#7A4A1E"/><circle cx="13" cy="14.4" r=".9" fill="#7A4A1E"/></g>`,
  2: (x, y, k) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)}) translate(-12 -12)"><circle cx="12" cy="12" r="9" fill="#FFC93C" stroke="#B07A10" stroke-width="1.3"/><circle cx="12" cy="12" r="4.9" fill="none" stroke="#B07A10" stroke-width="1.1"/><circle cx="12" cy="12" r="1.5" fill="#B07A10"/><path d="M7 8 Q9 5.5 12 5.2" stroke="#fff" stroke-opacity=".7" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>`,
  3: (x, y, k) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)}) translate(-12 -12)"><path d="M5 3.5h14c0 5.4-2.6 8.8-7 9.3C7.6 12.3 5 8.9 5 3.5z" fill="#E35D4F" stroke="#8F2A20" stroke-width="1.1" stroke-linejoin="round"/><rect x="10.7" y="12.8" width="2.6" height="5.4" fill="#D7A33A"/><rect x="7.2" y="18.2" width="9.6" height="2.6" rx="1.3" fill="#D7A33A" stroke="#8A6416" stroke-width=".8"/></g>`,
};
const SP_INK = ["#2C6F8A", "#7A4A1E", "#9A6A00", "#B23A2E"];
/** A Spanish card at (x, y) top-left, w wide, rotated by r degrees around its centre. */
function spCard(x, y, w, n, suit, r = 0, extra = "") {
  const h = w * 1.46, cx = x + w / 2, cy = y + h / 2, id = U("sc");
  return ssh(cx + 4, y + h + 6, w * 0.55, 8, 0.45, 6) +
    `<g transform="rotate(${r} ${f(cx)} ${f(cy)})"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF6"/><stop offset="1" stop-color="#EFE5CF"/></linearGradient></defs>` +
    `<rect x="${f(x)}" y="${f(y + 4)}" width="${f(w)}" height="${f(h)}" rx="${f(w * 0.12)}" fill="#C9B994"/>` +
    `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(w * 0.12)}" fill="url(#${id})"/>` +
    `<rect x="${f(x + w * 0.07)}" y="${f(y + w * 0.07)}" width="${f(w * 0.86)}" height="${f(h - w * 0.14)}" rx="${f(w * 0.08)}" fill="none" stroke="${SP_INK[suit]}" stroke-opacity=".25" stroke-width="1.5"/>` +
    `<text x="${f(x + w * 0.16)}" y="${f(y + w * 0.3)}" font-family="Bric" font-weight="800" font-size="${f(w * 0.24)}" fill="${SP_INK[suit]}">${n}</text>` +
    `<text x="${f(x + w * 0.84)}" y="${f(y + h - w * 0.12)}" text-anchor="end" font-family="Bric" font-weight="800" font-size="${f(w * 0.24)}" fill="${SP_INK[suit]}" transform="rotate(180 ${f(x + w * 0.74)} ${f(y + h - w * 0.2)})">${n}</text>` +
    SP_SUIT[suit](cx, cy, w / 30) + extra + `</g>`;
}
function trucoTable() {
  return felt(`<rect x="22" y="40" width="356" height="330" rx="40"/>`, { light: "#2E9A6E", mid: "#1D7553", dark: "#0E4A35", spotY: 35 });
}
/** A: the winning fan, the three best cards of the deck, with the 1 of swords glowing in the middle. */
function truco() {
  let o = ssh(200, 360, 170, 14, 0.5, 8) + trucoTable() + spot(200, 170, 190, 130, 0.14);
  o += glowAt(200, 190, 120, LIME, 0.28, 18);
  o += spCard(92, 132, 96, 7, 2, -16) + spCard(212, 132, 96, 1, 1, 16) + spCard(152, 98, 104, 1, 0, 0);
  o += sparkle(150, 96, 10) + sparkle(266, 110, 7) + sparkle(304, 236, 6, "#FFF6C8", 0.8);
  return o;
}
/** B: the envido: 7 and 6 of coins side by side, a third card face down, a glowing "33" chip. */
function trucoB() {
  let o = ssh(200, 360, 170, 14, 0.5, 8) + trucoTable() + spot(200, 180, 190, 130, 0.14);
  const back = (x, y, r) => `<g transform="rotate(${r} ${x + 44} ${y + 64})">${ssh(x + 48, y + 136, 46, 8, 0.4, 6)}<rect x="${x}" y="${y}" width="88" height="128" rx="11" fill="#136763"/><rect x="${x + 6}" y="${y + 6}" width="76" height="116" rx="8" fill="#1F8A84" stroke="#fff" stroke-opacity=".2" stroke-width="2"/></g>`;
  o += back(262, 150, 14);
  o += spCard(66, 128, 94, 7, 2, -8) + spCard(160, 120, 94, 6, 2, 6);
  o += glowAt(276, 108, 60, LIME, 0.4, 14) + `<circle cx="276" cy="108" r="38" fill="${LIME}"/><text x="276" y="122" text-anchor="middle" font-family="Bric" font-weight="800" font-size="40" fill="#10252E">33</text>`;
  o += sparkle(236, 74, 8) + sparkle(318, 140, 6);
  return o;
}
/** C: the showdown: two played cards crossing, the 1 of swords beating the 3 of cups. */
function trucoC() {
  let o = ssh(200, 360, 170, 14, 0.5, 8) + trucoTable() + spot(200, 190, 190, 130, 0.14);
  o += spCard(176, 132, 98, 3, 3, 18);
  o += glowAt(170, 200, 100, LIME, 0.3, 16);
  o += spCard(104, 110, 106, 1, 0, -12);
  o += sparkle(96, 102, 9) + sparkle(300, 250, 7) + sparkle(290, 104, 6, "#FFF6C8", 0.8);
  return o;
}

/* ---------- Redraw options (mockups for Shoaib) ---------- */
/** Chess B: a close-up corner of a wooden board, a knight forking king and queen, the fork lit. */
function chessB() {
  const s = 62, x0 = 76, y0 = 64;
  let o = ssh(200, 356, 168, 16, 0.55, 8);
  o += wood(`<rect x="${x0 - 22}" y="${y0 - 22}" width="${4 * s + 44}" height="${4 * s + 44}" rx="26"/>`, { top: "#B98652", bot: "#6E4422", grain: 3 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const light = (r + c) % 2 === 0;
    o += `<rect x="${x0 + c * s}" y="${y0 + r * s}" width="${s}" height="${s}" fill="${light ? "#F1E7CF" : "#3C8A8F"}"/>`;
  }
  o += spot(200, 170, 170, 130, 0.18);
  // the knight's two targets
  const at = (c, r) => [x0 + c * s + s / 2, y0 + r * s + s / 2];
  const [kx, ky] = at(1, 2), [qx, qy] = at(0, 0), [tx, ty] = at(2, 0);
  o += glowAt(kx, ky, 54, LIME, 0.35, 14);
  o += `<path d="M${kx} ${ky} L${qx} ${qy} M${kx} ${ky} L${tx} ${ty}" stroke="${LIME}" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 10" opacity=".95"/>`;
  for (const [x, y] of [[qx, qy], [tx, ty]]) o += `<circle cx="${x}" cy="${y}" r="27" fill="none" stroke="#FF8A57" stroke-width="5" opacity=".95"/>`;
  const big = (t, c, r, white) => piece(t, x0 + c * s + s / 2 - 27, y0 + (r + 1) * s - 6 - 50, 54, white);
  o += big("q", 0, 0, false) + big("k", 2, 0, false) + big("p", 3, 1, false) + big("p", 0, 3, true) + big("n", 1, 2, true) + big("r", 3, 3, true);
  o += sparkle(kx + 40, ky - 46, 9) + sparkle(qx - 6, qy - 44, 6, "#FFF6C8", 0.85);
  return o;
}
/** Solitaire B: a lit felt table, a long run cascading King to 9 and the Ace flying to its foundation. */
function solitaireB() {
  let o = ssh(200, 356, 172, 16, 0.55, 8);
  o += wood(`<rect x="18" y="40" width="364" height="320" rx="34"/>`);
  o += felt(`<rect x="32" y="54" width="336" height="292" rx="24"/>`, { spotY: 30 });
  o += spot(200, 150, 160, 110, 0.18);
  const w = 66, h = 92;
  // foundations along the top: the lotus slot and a hearts ace landing
  o += `<rect x="248" y="70" width="${w}" height="${h}" rx="8" fill="none" stroke="#9BE3BF" stroke-width="2" stroke-dasharray="5 5" opacity=".6"/>`;
  o += glowAt(281, 116, 50, LIME, 0.35, 14);
  o += ssh(284, 172, 32, 6, 0.4, 4) + `<g transform="rotate(-8 281 116)">${card(248, 70, w, h, "Ah", true)}</g>`;
  o += `<path d="M150 210 C180 170 220 130 240 110" stroke="${LIME}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9" fill="none" opacity=".8"/>`;
  // a face-down stock and the long run
  o += card(70, 70, w, h, null) + card(74, 74, w, h, null);
  const run = ["Ks", "Qh", "Jc", "10d", "9s"];
  run.forEach((c, i) => (o += card(104, 176 + i * 21, 58, 82, c, i === run.length - 1)));
  o += card(186, 186, 58, 82, null) + card(186, 200, 58, 82, "7h", true);
  o += sparkle(318, 82, 9) + sparkle(236, 168, 6);
  return o;
}
/** Sudoku B: a sheet on a wooden desk, a 3x3 box in close-up with pencil marks and the solved cell glowing. */
function sudokuB() {
  let o = wood(`<rect x="0" y="0" width="400" height="400"/>`, { top: "#B07A45", bot: "#7A4B22", grain: 5 });
  o += ssh(206, 352, 168, 14, 0.5, 10);
  o += `<g transform="rotate(-5 200 200)">` + `<rect x="54" y="56" width="292" height="292" rx="10" fill="#FFFDF6"/>`;
  const s = 88, x0 = 68, y0 = 70;
  const grid = [["5", "", "3"], ["", "", "8"], ["2", "", ""]];
  const notes = { "0,1": "1 4", "1,0": "4 6 9", "1,1": "", "2,1": "6 9", "2,2": "4 6" };
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const x = x0 + c * s, y = y0 + r * s;
    if (r === 1 && c === 1) {
      o += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#ECFAC0"/>` + glowAt(x + s / 2, y + s / 2, 46, LIME, 0.45, 12);
      o += `<text x="${x + s / 2}" y="${y + s / 2 + 22}" text-anchor="middle" font-family="Bric" font-weight="800" font-size="60" fill="#1D8A84">7</text>`;
    } else if (grid[r][c]) o += `<text x="${x + s / 2}" y="${y + s / 2 + 20}" text-anchor="middle" font-family="Bric" font-weight="800" font-size="56" fill="#14303A">${grid[r][c]}</text>`;
    else if (notes[`${r},${c}`]) o += `<text x="${x + 10}" y="${y + 24}" font-family="Bric" font-weight="800" font-size="17" fill="#6F8D97" letter-spacing="3">${notes[`${r},${c}`]}</text>`;
  }
  for (let i = 0; i <= 3; i++) o += `<path d="M${x0 + i * s} ${y0} V${y0 + 3 * s} M${x0} ${y0 + i * s} H${x0 + 3 * s}" stroke="#14303A" stroke-width="${i % 3 === 0 ? 4 : 1.6}" stroke-linecap="round"/>`;
  o += `</g>`;
  // the pencil
  o += ssh(300, 330, 70, 8, 0.4, 5) + `<g transform="rotate(-38 300 300)"><rect x="236" y="290" width="130" height="20" rx="4" fill="#FFC93C"/><rect x="236" y="290" width="130" height="7" rx="3" fill="#FFE08A"/><rect x="352" y="290" width="18" height="20" rx="3" fill="#F28B9B"/><rect x="346" y="290" width="7" height="20" fill="#C9CED2"/><path d="M236 290 L210 300 L236 310 Z" fill="#E9C9A0"/><path d="M216 298 L210 300 L216 302 Z" fill="#14303A"/></g>`;
  o += sparkle(250, 170, 8) + sparkle(130, 240, 5, "#FFF6C8", 0.8);
  return o;
}

/** Chess C: checkmate. A big white queen lit from above, the black king tipped over at her feet. */
function chessC() {
  let o = ssh(200, 360, 170, 14, 0.55, 8);
  o += felt(`<rect x="22" y="36" width="356" height="330" rx="38"/>`, { light: "#1E5A6E", mid: "#123E4E", dark: "#0A2632", spotY: 30 });
  // a slice of board seen at an angle: squares squashed into a floor
  o += `<g transform="translate(200 292) scale(1 .42) rotate(45)">`;
  for (let r = -2; r < 2; r++) for (let c = -2; c < 2; c++) {
    const light = (r + c + 6) % 2 === 0;
    o += `<rect x="${c * 64}" y="${r * 64}" width="64" height="64" fill="${light ? "#F1E7CF" : "#3C8A8F"}"/>`;
  }
  o += `</g>`;
  o += spot(196, 170, 140, 170, 0.22) + glowAt(194, 214, 74, LIME, 0.22, 20);
  // the tipped king, lying on its side
  o += ssh(276, 318, 52, 9, 0.45, 5) + `<g transform="rotate(78 270 300)">${piece("k", 232, 236, 80, false)}</g>`;
  // the queen, big and lit
  o += ssh(190, 316, 58, 10, 0.55, 6) + piece("q", 120, 108, 150, true);
  o += sparkle(126, 120, 11) + sparkle(270, 140, 8) + sparkle(110, 230, 6, "#FFF6C8", 0.8);
  return o;
}
/** Chess D: the whole board tilted in perspective, lit from above, the first move e4 glowing. */
function chessD() {
  let o = ssh(200, 360, 176, 16, 0.55, 8);
  o += wood(`<rect x="18" y="40" width="364" height="320" rx="34"/>`, { top: "#7A4B26", bot: "#4A2B13", grain: 4 });
  const s = 34, x0 = -136, y0 = -136;
  o += `<g transform="translate(200 214) matrix(1 0 -0.18 0.62 0 0)">`;
  o += `<rect x="${x0 - 16}" y="${y0 - 16}" width="${8 * s + 32}" height="${8 * s + 32}" rx="18" fill="#6E4422"/><rect x="${x0 - 12}" y="${y0 - 16}" width="${8 * s + 24}" height="${8 * s + 24}" rx="16" fill="#A8743F"/>`;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const light = (r + c) % 2 === 0;
    let fill = light ? "#F1E7CF" : "#3C8A8F";
    if ((r === 6 || r === 4) && c === 4) fill = light ? "#ECFAC0" : "#9CC94A";
    o += `<rect x="${x0 + c * s}" y="${y0 + r * s}" width="${s}" height="${s}" fill="${fill}"/>`;
  }
  o += `</g>`;
  o += spot(200, 180, 190, 110, 0.2);
  // pieces stand upright on the tilted board: map a square to screen space
  const at = (c, r) => { const x = x0 + c * s + s / 2, y = y0 + r * s + s / 2; return [200 + x - 0.18 * y, 214 + 0.62 * y]; };
  const back = "rnbqkbnr";
  const put = (t, c, r, white, k = 1) => { const [x, y] = at(c, r); const z = (0.75 + (r / 7) * 0.45) * k; return piece(t, x - 20 * z, y - 36 * z, 40 * z, white); };
  for (let c = 0; c < 8; c++) o += put(back[c], c, 0, false);
  for (let c = 0; c < 8; c++) o += put("p", c, 1, false);
  for (let c = 0; c < 8; c++) if (c !== 4) o += put("p", c, 6, true);
  const [ex, ey] = at(4, 4);
  o += glowAt(ex, ey - 6, 40, LIME, 0.5, 12) + put("p", 4, 4, true, 1.05);
  for (let c = 0; c < 8; c++) o += put(back[c], c, 7, true);
  o += sparkle(ex + 26, ey - 46, 8);
  return o;
}
/** Solitaire C: the win. Four Kings crown the foundations and cards bounce across the felt leaving trails. */
function solitaireC() {
  let o = ssh(200, 356, 172, 16, 0.55, 8);
  o += wood(`<rect x="18" y="40" width="364" height="320" rx="34"/>`);
  o += felt(`<rect x="32" y="54" width="336" height="292" rx="24"/>`, { spotY: 28 });
  o += spot(200, 120, 170, 90, 0.2);
  const w = 62, h = 86;
  ["Ks", "Kh", "Kc", "Kd"].forEach((c, i) => (o += glowAt(80 + i * 80, 112, 34, LIME, 0.22, 10) + card(49 + i * 80, 70, w, h, c, true)));
  // bouncing cards: a trail of ghost copies along an arc
  const trail = (c, pts) => pts.map(([x, y, op], i) => `<g opacity="${op}">${card(x, y, 50, 70, c, i === pts.length - 1)}</g>`).join("");
  o += trail("Qh", [[70, 190, 0.18], [96, 222, 0.28], [122, 244, 0.42], [148, 252, 0.6], [174, 246, 1]]);
  o += trail("Jc", [[312, 196, 0.18], [286, 230, 0.3], [262, 256, 0.45], [238, 266, 1]]);
  o += sparkle(110, 64, 9) + sparkle(352, 70, 7) + sparkle(210, 230, 6);
  return o;
}
/** Solitaire D: the reveal. A column's last face-down card flips over to show an Ace, light spilling from it. */
function solitaireD() {
  let o = ssh(200, 356, 172, 16, 0.55, 8);
  o += wood(`<rect x="18" y="40" width="364" height="320" rx="34"/>`);
  o += felt(`<rect x="32" y="54" width="336" height="292" rx="24"/>`, { spotY: 40 });
  const w = 70, h = 98;
  // the column beside: a neat run
  ["10h", "9c", "8d"].forEach((c, i) => (o += card(250, 82 + i * 28, w, h, c, i === 2)));
  // the flipping card: face-down cards stacked, the top one turning, the Ace beneath glowing
  o += card(84, 82, w, h, null) + card(84, 94, w, h, null);
  o += glowAt(150, 220, 80, LIME, 0.45, 18) + spot(150, 220, 120, 90, 0.22);
  o += ssh(152, 312, 40, 7, 0.4, 4) + card(116, 186, w, h, "As", true);
  o += `<g transform="translate(116 186) skewY(-14) scale(.38 1)">${card(0, -20, w, h, null)}</g>`;
  o += sparkle(200, 176, 9) + sparkle(104, 214, 7) + sparkle(196, 282, 6, "#FFF6C8", 0.8);
  return o;
}

/* ---------- Nov 2026 redraws: each game its own palette, a close angled view ---------- */

/** Full-bleed backdrop: vertical gradient, a soft light from the top left and a vignette. */
function bgFill(top, bot, { light = "#FFFFFF", lo = 0.28, lx = 30, ly = 18, vig = 0.28 } = {}) {
  const g = U("bg"), l = U("bl"), v = U("bv");
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient>` +
    `<radialGradient id="${l}" cx="${lx}%" cy="${ly}%" r="60%"><stop offset="0" stop-color="${light}" stop-opacity="${lo}"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="${v}" cx="50%" cy="48%" r="72%"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${vig}"/></radialGradient></defs>` +
    `<rect width="400" height="400" fill="url(#${g})"/><rect width="400" height="400" fill="url(#${l})"/><rect width="400" height="400" fill="url(#${v})"/>`;
}
/** A gradient id from top to bottom colour (for faces). */
function lg(a, b, x2 = 0, y2 = 1) {
  const id = U("lg");
  return [`<defs><linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`, `url(#${id})`];
}
function rg(a, b, cx = 38, cy = 32, r = 70) {
  const id = U("rg");
  return [`<defs><radialGradient id="${id}" cx="${cx}%" cy="${cy}%" r="${r}%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs>`, `url(#${id})`];
}

/* ---------- Tic-tac-toe: soft clay X and O on a cream board, peach sky ---------- */
function clayX(cx, cy, s, face = "#FF7A6B", side = "#D9493F", hi = "#FFB3A8") {
  const w = s * 0.3, L = s;
  const bar = (rot, fill, dy = 0) => `<rect x="${f(cx - L / 2)}" y="${f(cy - w / 2 + dy)}" width="${f(L)}" height="${f(w)}" rx="${f(w / 2)}" fill="${fill}" transform="rotate(${rot} ${f(cx)} ${f(cy + dy)})"/>`;
  return bar(45, side, s * 0.09) + bar(-45, side, s * 0.09) + bar(45, face) + bar(-45, face) +
    `<path d="M${f(cx - L * 0.3)} ${f(cy - L * 0.36)} L${f(cx - L * 0.12)} ${f(cy - L * 0.18)}" stroke="${hi}" stroke-width="${f(w * 0.26)}" stroke-linecap="round" opacity=".9"/>`;
}
function clayO(cx, cy, s, face = "#2EC4B6", side = "#178F86", hi = "#A6F0E8") {
  const r = s * 0.36, w = s * 0.28;
  return `<circle cx="${f(cx)}" cy="${f(cy + s * 0.09)}" r="${f(r)}" fill="none" stroke="${side}" stroke-width="${f(w)}"/>` +
    `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="none" stroke="${face}" stroke-width="${f(w)}"/>` +
    `<path d="M${f(cx - r * 0.86)} ${f(cy - r * 0.5)} A${f(r)} ${f(r)} 0 0 1 ${f(cx - r * 0.2)} ${f(cy - r * 0.98)}" stroke="${hi}" stroke-width="${f(w * 0.26)}" stroke-linecap="round" fill="none" opacity=".9"/>`;
}
function tictactoeN() {
  let o = bgFill("#FFE3CF", "#F59E86", { light: "#FFF8EE", lo: 0.6, vig: 0.18 });
  // a couple of soft round clouds of colour in the back
  o += glowAt(330, 70, 60, "#FFF3E6", 0.7, 20) + glowAt(60, 340, 70, "#FFC3B0", 0.6, 24);
  o += ssh(204, 360, 160, 16, 0.32, 12);
  o += `<g transform="rotate(-7 200 205)">`;
  o += slab(52, 58, 296, 296, 46, "#FFF7EC", "#E8CDB6", 12);
  o += `<rect x="52" y="58" width="296" height="296" rx="46" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>`;
  // grooved grid
  const x0 = 72, y0 = 78, s = 85.3;
  for (let i = 1; i < 3; i++) {
    o += `<rect x="${f(x0 + i * s - 4)}" y="${y0 + 6}" width="8" height="${f(3 * s - 12)}" rx="4" fill="#EBD5C1"/><rect x="${f(x0 + i * s - 4)}" y="${y0 + 6}" width="8" height="4" rx="2" fill="#D9BCA3"/>`;
    o += `<rect x="${x0 + 6}" y="${f(y0 + i * s - 4)}" width="${f(3 * s - 12)}" height="8" rx="4" fill="#EBD5C1"/><rect x="${x0 + 6}" y="${f(y0 + i * s - 4)}" width="${f(3 * s - 12)}" height="3" rx="1.5" fill="#D9BCA3"/>`;
  }
  const c = (i, j) => [x0 + s * (i + 0.5), y0 + s * (j + 0.5)];
  const put = (k, i, j) => { const [x, y] = c(i, j); return ssh(x, y + s * 0.36, s * 0.3, s * 0.07, 0.25, 4) + (k === "x" ? clayX(x, y - 3, s * 0.62) : clayO(x, y - 3, s * 0.62)); };
  o += put("x", 0, 0) + put("x", 1, 0) + put("o", 2, 0) + put("o", 1, 1) + put("x", 2, 2) + put("x", 2, 1);
  // the winning glow along the middle column
  o += `<path d="M${f(c(1, 0)[0])} ${f(c(1, 0)[1] - 30)} V${f(c(1, 2)[1] + 26)}" stroke="#FFD23F" stroke-width="10" stroke-linecap="round" opacity=".0"/>`;
  o += `</g>`;
  // the O being placed: hovering over the last square, with its shadow below
  o += ssh(116, 322, 30, 7, 0.3, 5);
  o += `<g transform="rotate(-14 104 252)">${clayO(104, 252, 78)}</g>`;
  o += sparkle(160, 222, 10, "#FFFFFF") + sparkle(60, 214, 6, "#FFFFFF", 0.85) + sparkle(312, 90, 7, "#FFFFFF", 0.8);
  return o;
}

/* ---------- 2048: chunky tiles merging into a glowing 2048, sunset gradient ---------- */
function tile3d(x, y, s, n, face, side, ink, rot = 0, extra = "") {
  const fs = String(n).length >= 4 ? s * 0.36 : String(n).length === 3 ? s * 0.42 : s * 0.52;
  return `<g transform="rotate(${rot} ${f(x + s / 2)} ${f(y + s / 2)})">` + slab(x, y, s, s, s * 0.2, face, side, s * 0.1) +
    `<rect x="${f(x + s * 0.08)}" y="${f(y + s * 0.06)}" width="${f(s * 0.84)}" height="${f(s * 0.16)}" rx="${f(s * 0.08)}" fill="#fff" opacity=".22"/>` +
    T(x + s / 2, y + s / 2 + s * 0.02, n, fs, ink) + extra + `</g>`;
}
function g2048N() {
  let o = bgFill("#FFC36B", "#FF6F61", { light: "#FFF5D6", lo: 0.55, lx: 50, ly: 30, vig: 0.22 });
  // soft rays from the centre
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, b = a + 0.13;
    o += `<path d="M200 190 L${f(200 + Math.cos(a) * 420)} ${f(190 + Math.sin(a) * 420)} L${f(200 + Math.cos(b) * 420)} ${f(190 + Math.sin(b) * 420)}Z" fill="#FFF3D0" opacity=".12"/>`;
  }
  // smaller tiles drifting at the edges
  o += ssh(70, 118, 34, 6, 0.25, 5) + tile3d(30, 40, 78, 128, "#FFE9B8", "#E2B866", "#B4512D", -14);
  o += ssh(338, 112, 30, 6, 0.25, 5) + tile3d(298, 36, 70, 8, "#FFFFFF", "#E8D3BC", "#E0663F", 12);
  o += ssh(70, 372, 36, 7, 0.25, 6) + tile3d(24, 280, 86, 512, "#FF9F43", "#C9681A", "#FFFFFF", 10);
  o += ssh(336, 376, 36, 7, 0.25, 6) + tile3d(292, 288, 82, 64, "#FF6B6B", "#C2393F", "#FFFFFF", -9);
  // the two 1024s sliding together, with motion marks
  o += `<path d="M44 214 H96 M54 236 H100 M304 214 H356 M300 236 H346" stroke="#FFF6E0" stroke-width="7" stroke-linecap="round" opacity=".55"/>`;
  // the merged 2048
  o += glowAt(200, 206, 120, "#FFF2A8", 0.9, 26);
  o += ssh(204, 326, 110, 14, 0.38, 10);
  o += tile3d(106, 108, 192, 2048, "#FFD23F", "#D99A12", "#7A3E0C", -4,
    `<rect x="${106 + 8}" y="${108 + 8}" width="176" height="176" rx="34" fill="none" stroke="#FFF2B0" stroke-width="4" opacity=".7"/>`);
  o += sparkle(292, 120, 14) + sparkle(116, 296, 9, "#FFFFFF", 0.9) + sparkle(312, 262, 7, "#FFFFFF", 0.85) + sparkle(110, 102, 7, "#FFFFFF", 0.8);
  return o;
}

/* ---------- 4 in a Row: close-up of a blue board, a disc dropping in, lemon backdrop ---------- */
function c4Disc(cx, cy, r, kind) {
  const P = kind === "r" ? ["#FF8A80", "#EF4444", "#B91C1C"] : ["#FFF1A6", "#FFC93C", "#D6930A"];
  const [d, u] = rg(P[0], P[1], 36, 30, 78);
  return d + `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${P[2]}"/><circle cx="${f(cx)}" cy="${f(cy - r * 0.06)}" r="${f(r * 0.94)}" fill="${u}"/>` +
    `<circle cx="${f(cx)}" cy="${f(cy - r * 0.06)}" r="${f(r * 0.62)}" fill="none" stroke="${P[2]}" stroke-width="${f(r * 0.08)}" opacity=".35"/>` +
    `<path d="M${f(cx - r * 0.55)} ${f(cy - r * 0.4)} A${f(r * 0.72)} ${f(r * 0.72)} 0 0 1 ${f(cx - r * 0.05)} ${f(cy - r * 0.72)}" stroke="#fff" stroke-width="${f(r * 0.14)}" stroke-linecap="round" fill="none" opacity=".6"/>`;
}
function connect4N() {
  let o = bgFill("#FFF1B8", "#FFC86B", { light: "#FFFFFF", lo: 0.6, vig: 0.2 });
  o += `<g transform="rotate(-8 200 200)">`;
  const s = 74, cols = 5, rows = 4, x0 = 26, y0 = 140, W = cols * s + 20, H = rows * s + 20;
  // board with holes (mask), drawn after the discs that sit in it
  const m = U("m");
  let holes = "";
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) holes += `<circle cx="${x0 + 10 + s * (c + 0.5)}" cy="${y0 + 10 + s * (r + 0.5)}" r="${s * 0.38}" fill="#000"/>`;
  const grid = ["....", ".y..", "ryr.", "yrry", "rryy"]; // columns, top to bottom: only rows 0..3
  const layout = [
    [".", ".", "y", "r"],
    [".", ".", "r", "y"],
    [".", "y", "y", "r"],
    [".", "r", "r", "y"],
    ["y", "r", "y", "r"],
  ];
  void grid;
  // the back of the slots, darker blue
  o += `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="26" fill="#123C9C"/>`;
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
    const k = layout[c][r];
    if (k !== ".") o += c4Disc(x0 + 10 + s * (c + 0.5), y0 + 10 + s * (r + 0.5), s * 0.4, k);
  }
  const [bd, bu] = lg("#4D86FF", "#2251D6");
  o += bd + `<defs><mask id="${m}"><rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="26" fill="#fff"/>${holes}</mask></defs>`;
  o += `<rect x="${x0}" y="${y0 + 12}" width="${W}" height="${H}" rx="26" fill="#173FA8" mask="url(#${m})" transform="translate(0 0)"/>`;
  o += `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="26" fill="${bu}" mask="url(#${m})"/>`;
  // hole rims
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) o += `<circle cx="${x0 + 10 + s * (c + 0.5)}" cy="${y0 + 10 + s * (r + 0.5)}" r="${s * 0.38}" fill="none" stroke="#7FA8FF" stroke-width="2.5" opacity=".55"/>`;
  o += `<path d="M${x0 + 24} ${y0 + 3} H${x0 + W - 24}" stroke="#A9C4FF" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
  // the disc dropping into column 1
  const dx = x0 + 10 + s * 1.5;
  o += `<path d="M${dx - 14} ${y0 - 112} V${y0 - 74} M${dx + 14} ${y0 - 120} V${y0 - 84}" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
  o += c4Disc(dx, y0 - 34, s * 0.42, "r");
  o += `</g>`;
  o += sparkle(318, 64, 11, "#FFFFFF") + sparkle(64, 92, 7, "#FFFFFF", 0.85);
  return o;
}

/* ---------- Reversi: big glossy discs on dark-emerald felt, one mid-flip ---------- */
function rvDisc(cx, cy, r, white) {
  const top = white ? rg("#FFFFFF", "#D9DEE2", 36, 30, 80) : rg("#4A5560", "#0E1418", 36, 30, 80);
  const edge = white ? "#AEB6BC" : "#05080A";
  return ssh(cx, cy + r * 0.32, r * 1.02, r * 0.5, 0.5, 5) + top[0] +
    `<ellipse cx="${f(cx)}" cy="${f(cy + r * 0.14)}" rx="${f(r)}" ry="${f(r * 0.86)}" fill="${edge}"/>` +
    `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(r)}" ry="${f(r * 0.86)}" fill="${top[1]}"/>` +
    `<path d="M${f(cx - r * 0.6)} ${f(cy - r * 0.3)} A${f(r * 0.7)} ${f(r * 0.6)} 0 0 1 ${f(cx - r * 0.05)} ${f(cy - r * 0.62)}" stroke="#fff" stroke-width="${f(r * 0.13)}" stroke-linecap="round" fill="none" opacity="${white ? 0.9 : 0.35}"/>`;
}
function reversiN() {
  let o = felt(`<rect x="0" y="0" width="400" height="400"/>`, { light: "#2E9E6B", mid: "#17734C", dark: "#08402A", spotX: 46, spotY: 34 });
  // board lines in perspective (a simple trapezoid grid)
  const top = 30, bot = 420, l0 = 40, r0 = 360, l1 = -90, r1 = 490;
  const N = 6;
  const yAt = (t) => top + (bot - top) * (t * t * 0.35 + t * 0.65);
  let g = "";
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const y = yAt(t);
    const xl = l0 + (l1 - l0) * ((y - top) / (bot - top)), xr = r0 + (r1 - r0) * ((y - top) / (bot - top));
    g += `<path d="M${f(xl)} ${f(y)} H${f(xr)}" />`;
    const xt = l0 + (r0 - l0) * t, xb = l1 + (r1 - l1) * t;
    g += `<path d="M${f(xt)} ${top} L${f(xb)} ${bot}"/>`;
  }
  o += `<g stroke="#0A3B26" stroke-width="3.5" opacity=".75">${g}</g><g stroke="#4FC08A" stroke-width="1.2" opacity=".25" transform="translate(0 2)">${g}</g>`;
  o += spot(200, 180, 230, 170, 0.14);
  // cell centre on the perspective grid
  const at = (i, j) => {
    const ty = (j + 0.5) / N, y = yAt(ty), k = (y - top) / (bot - top);
    const xl = l0 + (l1 - l0) * k, xr = r0 + (r1 - r0) * k;
    return [xl + (xr - xl) * ((i + 0.5) / N), y, 0.7 + k * 0.6];
  };
  const discs = [[1, 1, 0], [2, 1, 1], [4, 1, 0], [1, 2, 1], [2, 2, 1], [3, 2, 0], [4, 3, 1], [2, 3, 0], [3, 3, 1], [1, 4, 0], [4, 4, 0], [0, 3, 1], [5, 2, 1]];
  for (const [i, j, w] of discs.sort((a, b) => a[1] - b[1])) { const [x, y, k] = at(i, j); o += rvDisc(x, y, 26 * k, !!w); }
  // the flipping disc above (3,4): half black, half white, tipped on its edge
  const [fx, fy, fk] = at(3, 4);
  const R = 34 * fk;
  o += ssh(fx, fy + 6, R * 0.9, R * 0.3, 0.45, 7);
  o += `<g transform="translate(${f(fx)} ${f(fy - 82)}) rotate(-24)">` +
    `<ellipse cx="0" cy="9" rx="${f(R)}" ry="${f(R * 0.62)}" fill="#0E1418"/>` +
    `<rect x="${f(-R)}" y="0" width="${f(R * 2)}" height="9" fill="#0E1418"/>` +
    `<ellipse cx="0" cy="0" rx="${f(R)}" ry="${f(R * 0.62)}" fill="#F4F6F7"/><ellipse cx="0" cy="0" rx="${f(R)}" ry="${f(R * 0.62)}" fill="none" stroke="#C9D0D5" stroke-width="2"/>` +
    `<path d="M${f(-R * 0.6)} ${f(-R * 0.18)} A${f(R * 0.6)} ${f(R * 0.25)} 0 0 1 ${f(-R * 0.05)} ${f(-R * 0.34)}" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/></g>`;
  o += `<path d="M${f(fx + 52)} ${f(fy - 120)} C${f(fx + 86)} ${f(fy - 92)} ${f(fx + 84)} ${f(fy - 48)} ${f(fx + 60)} ${f(fy - 24)}" stroke="#E8FFF2" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>` +
    `<path d="M${f(fx + 48)} ${f(fy - 30)} L${f(fx + 60)} ${f(fy - 22)} L${f(fx + 66)} ${f(fy - 38)}" stroke="#E8FFF2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".7"/>`;
  o += sparkle(fx - 50, fy - 110, 9) + sparkle(fx + 30, fy - 140, 6, "#FFF6C8", 0.8);
  return o;
}

/* ---------- Snake: a friendly green snake curling toward a shiny apple, sunny sand board ---------- */
function snakeN() {
  // board: big sand checker in a slight tilt, full bleed
  let o = `<rect width="400" height="400" fill="#F3DC9A"/>`;
  o += `<g transform="rotate(-6 200 200)">`;
  const s = 66;
  for (let i = -2; i < 9; i++) for (let j = -2; j < 9; j++) if ((i + j) % 2 === 0) o += `<rect x="${i * s}" y="${j * s}" width="${s}" height="${s}" fill="#ECCF83"/>`;
  o += `</g>`;
  o += bgFill("rgba(0,0,0,0)", "rgba(0,0,0,0)", { light: "#FFF8E0", lo: 0.55, vig: 0.25 }).replace(/<rect width="400" height="400" fill="url\(#bg\d+\)"\/>/, "");
  o += `<g transform="rotate(-6 200 200) translate(-46 -26)">`;
  const C = (i, j) => [f(i * s + s / 2), f(j * s + s / 2)];
  const cells = [[-1, 4], [0, 4], [1, 4], [1, 3], [1, 2], [2, 2], [3, 2], [3, 3], [3, 4], [4, 4], [5, 4], [5, 3]];
  const d = "M" + cells.map((c) => C(...c).join(" ")).join(" L");
  // shadow, side, body, belly light, spots
  o += `<path d="${d}" stroke="#7A5A1E" stroke-opacity=".28" stroke-width="56" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(4 12)"/>`;
  o += `<path d="${d}" stroke="#2E8F3A" stroke-width="54" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 6)"/>`;
  o += `<path d="${d}" stroke="#4CC85A" stroke-width="54" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  o += `<path d="${d}" stroke="#8BE58F" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(-4 -9)" opacity=".75"/>`;
  o += `<path d="${d}" stroke="#2E9E43" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="0 30" transform="translate(3 6)" opacity=".75"/>`;
  // head at (5,3) looking up toward the apple at (5,1)
  const [hx, hy] = C(5, 3).map(Number);
  o += `<ellipse cx="${hx}" cy="${hy - 14 + 6}" rx="38" ry="40" fill="#2E8F3A"/><ellipse cx="${hx}" cy="${hy - 14}" rx="38" ry="40" fill="#4CC85A"/>`;
  o += `<ellipse cx="${hx - 10}" cy="${hy - 34}" rx="14" ry="8" fill="#8BE58F" opacity=".7"/>`;
  for (const ex of [-15, 15]) o += `<circle cx="${hx + ex}" cy="${hy - 30}" r="11.5" fill="#fff"/><circle cx="${hx + ex}" cy="${hy - 33}" r="6.5" fill="#14303A"/><circle cx="${hx + ex - 2}" cy="${hy - 35.5}" r="2.2" fill="#fff"/>`;
  o += `<circle cx="${hx - 22}" cy="${hy - 12}" r="5" fill="#FF8FA3" opacity=".55"/><circle cx="${hx + 22}" cy="${hy - 12}" r="5" fill="#FF8FA3" opacity=".55"/>`;
  o += `<path d="M${hx} ${hy - 54} V${hy - 70} M${hx} ${hy - 70} L${hx - 6} ${hy - 78} M${hx} ${hy - 70} L${hx + 6} ${hy - 78}" stroke="#E5484D" stroke-width="4" stroke-linecap="round"/>`;
  // apple
  const [ax, ay] = C(5, 1).map(Number);
  o += glowAt(ax, ay - 14, 44, "#FFF6C8", 0.6, 14);
  o += ssh(ax, ay + 26, 30, 7, 0.3, 5);
  const ap = rg("#FF8A7A", "#D92B2B", 34, 30, 80);
  o += ap[0] + `<path d="M${ax} ${ay - 20} C${ax - 18} ${ay - 34} ${ax - 42} ${ay - 22} ${ax - 38} ${ay + 2} C${ax - 34} ${ay + 28} ${ax - 14} ${ay + 32} ${ax} ${ay + 24} C${ax + 14} ${ay + 32} ${ax + 34} ${ay + 28} ${ax + 38} ${ay + 2} C${ax + 42} ${ay - 22} ${ax + 18} ${ay - 34} ${ax} ${ay - 20}Z" fill="${ap[1]}"/>`;
  o += `<path d="M${ax - 22} ${ay - 12} C${ax - 26} ${ay - 2} ${ax - 24} ${ay + 6} ${ax - 18} ${ay + 12}" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".6"/>`;
  o += `<path d="M${ax} ${ay - 20} C${ax + 1} ${ay - 30} ${ax + 3} ${ay - 36} ${ax + 6} ${ay - 40}" stroke="#7A4B22" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  o += `<path d="M${ax + 6} ${ay - 34} C${ax + 18} ${ay - 48} ${ax + 34} ${ay - 44} ${ax + 38} ${ay - 38} C${ax + 28} ${ay - 28} ${ax + 14} ${ay - 28} ${ax + 6} ${ay - 34}Z" fill="#4CC85A"/>`;
  o += `</g>`;
  o += sparkle(358, 40, 9, "#FFFFFF") + sparkle(300, 30, 5, "#FFFFFF", 0.8);
  return o;
}


/* ---------- shared: a card with a soft drop shadow, optionally rotated ---------- */
function cardR(x, y, w, h, c, rot = 0, big = true, shadow = 0.35) {
  return `<g transform="rotate(${rot} ${f(x + w / 2)} ${f(y + h / 2)})">` +
    `<rect x="${f(x + 3)}" y="${f(y + 7)}" width="${w}" height="${h}" rx="${f(w * 0.11)}" fill="#000" opacity="${shadow}" filter="url(#cshadow)"/>` + card(x, y, w, h, c, big) + `</g>`;
}
const CSHADOW = `<defs><filter id="cshadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs>`;

/* ---------- Chess: golden-hour board running to the horizon, big sculpted pieces up front ---------- */
function pieceN(t, x, y, size, white) {
  const k = size / 40;
  const [a, b, rim, side] = white ? ["#FFFDF6", "#E3CFA6", "#FFFFFF", "#A8875A"] : ["#5A4A6E", "#1C1428", "#C9A7FF", "#0C0812"];
  const [d, u] = lg(a, b, 1, 0.25);
  const det = DETAIL[t] ? `<g stroke="${side}" fill="${side}" opacity=".7">${DETAIL[t]}</g>` : "";
  return d + `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)})">` +
    `<g fill="${side}" stroke="${side}" stroke-width="2" stroke-linejoin="round" transform="translate(.8 1.4)">${PIECE[t]}</g>` +
    `<g fill="${u}">${PIECE[t]}</g>` +
    `<g fill="none" stroke="${rim}" stroke-width=".9" opacity="${white ? 0.6 : 0.55}" transform="translate(-.5 -.3)" clip-path="none">${PIECE[t].replace(/<(path|circle|ellipse|rect)/g, '<$1 fill="none"')}</g>${det}</g>`;
}
function chessN() {
  // sky
  let o = bgFill("#B9A6E8", "#FFB98A", { light: "#FFE7C2", lo: 0.7, lx: 70, ly: 28, vig: 0 });
  o += glowAt(300, 118, 70, "#FFF0C8", 0.9, 22);
  // the board in perspective from y=130 (horizon) down past the frame
  const hy = 132, N = 8;
  const P = (u, v) => { // u: 0..1 across, v: 0..1 depth (0 far)
    const y = hy + Math.pow(v, 1.9) * 330;
    const half = 120 + Math.pow(v, 1.9) * 470;
    return [200 - half + u * half * 2, y];
  };
  let sq = "";
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const a = P(i / N, j / N), b = P((i + 1) / N, j / N), c = P((i + 1) / N, (j + 1) / N), d = P(i / N, (j + 1) / N);
    sq += `<path d="M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])} L${f(c[0])} ${f(c[1])} L${f(d[0])} ${f(d[1])}Z" fill="${(i + j) % 2 ? "#B98552" : "#F6E7C8"}"/>`;
  }
  o += `<path d="M${f(P(0, 0)[0])} ${hy} L${f(P(1, 0)[0])} ${hy} L${f(P(1, 0)[0] + 6)} ${hy + 6} L${f(P(0, 0)[0] - 6)} ${hy + 6}Z" fill="#7A4B22"/>`;
  o += sq;
  // light falling across it and haze at the horizon
  const [hd, hu] = lg("#FFD9B0", "#FFD9B0");
  o += hd + `<defs><linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD7B4" stop-opacity=".75"/><stop offset="1" stop-color="#FFD7B4" stop-opacity="0"/></linearGradient></defs><rect x="0" y="${hy}" width="400" height="70" fill="url(#haze)"/>`;
  void hu;
  o += spot(250, 300, 260, 120, 0.18);
  // pieces: far ones small, a big white knight up front, the black queen a little behind it
  const at = (i, j, sz, t, w) => { const [x, y] = P((i + 0.5) / N, (j + 0.78) / N); return ssh(x + sz * 0.06, y - sz * 0.03, sz * 0.32, sz * 0.06, 0.4, 3) + pieceN(t, x - sz / 2, y - sz * 0.93, sz, w); };
  o += at(2, 1, 30, "p", false) + at(5, 1, 30, "r", false) + at(4, 2, 40, "p", false) + at(1, 3, 52, "p", true);
  o += at(5, 4, 120, "q", false);
  o += ssh(150, 382, 92, 18, 0.45, 10) + pieceN("n", 26, 150, 248, true);
  o += sparkle(318, 92, 10, "#FFFFFF") + sparkle(84, 72, 6, "#FFFFFF", 0.8);
  return o;
}

/* ---------- Solitaire: the winning card cascade bouncing across royal-blue felt ---------- */
function solitaireN() {
  let o = CSHADOW + felt(`<rect x="0" y="0" width="400" height="400"/>`, { light: "#4D7BE8", mid: "#2A4FB5", dark: "#152A6E", spotX: 50, spotY: 30 });
  o += spot(200, 160, 260, 200, 0.12);
  // the four foundations, all finished
  ["Ks", "Kh", "Kc", "Kd"].forEach((c, k) => { o += cardR(34 + k * 86, 30, 70, 98, c, 0, true, 0.3); });
  // one card bouncing out of the foundation, leaving a ribbon of copies behind it
  const w = 74, h = 104, pts = [];
  for (let i = 0; i < 26; i++) {
    const t = i / 25, x = 50 + t * 300;
    const b1 = t < 0.55 ? Math.cos((t / 0.55) * Math.PI / 2) : Math.sin(((t - 0.55) / 0.45) * Math.PI) * 0.55;
    pts.push([x, 330 - b1 * 210]);
  }
  pts.forEach(([x, y], i) => { o += card(x - w / 2, y - h / 2, w, h, "Qh", i === pts.length - 1); });
  o += sparkle(200, 150, 12) + sparkle(110, 226, 7, "#FFF6C8", 0.85) + sparkle(352, 210, 8, "#FFF6C8", 0.85);
  return o;
}

/* ---------- Spider: a full K→A run fanned in an arc on plum felt, a faint web behind ---------- */
function spiderN() {
  let o = CSHADOW + felt(`<rect x="0" y="0" width="400" height="400"/>`, { light: "#8F5BB8", mid: "#5E3487", dark: "#2E1747", spotX: 50, spotY: 36 });
  // a soft web in the top corner
  let web = "";
  const cx = -6, cy = -8;
  for (let a = 0; a <= 90; a += 15) { const r = (a * Math.PI) / 180; web += `<path d="M${cx} ${cy} L${f(cx + Math.cos(r) * 260)} ${f(cy + Math.sin(r) * 260)}"/>`; }
  for (let R = 40; R <= 240; R += 38) {
    let d = "";
    for (let a = 0; a <= 90; a += 15) { const r = (a * Math.PI) / 180; const x = cx + Math.cos(r) * R, y = cy + Math.sin(r) * R; d += a === 0 ? `M${f(x)} ${f(y)}` : ` Q${f(cx + Math.cos(r - 0.13) * R * 0.9)} ${f(cy + Math.sin(r - 0.13) * R * 0.9)} ${f(x)} ${f(y)}`; }
    web += `<path d="${d}"/>`;
  }
  o += `<g stroke="#F0DCFF" stroke-width="1.6" fill="none" opacity=".22">${web}</g>`;
  o += spot(210, 250, 240, 180, 0.12);
  // thirteen spades fanned from K to A
  const ranks = ["K", "Q", "J", "10", "9", "8", "7", "6", "5", "4", "3", "2", "A"];
  const w = 86, h = 120, px = 200, py = 548, R = 340;
  ranks.forEach((r, i) => {
    const a = -25.2 + i * 4.2;
    const rad = ((a - 90) * Math.PI) / 180;
    const x = px + Math.cos(rad) * R - w / 2, y = py + Math.sin(rad) * R - h / 2;
    o += cardR(x, y, w, h, r + "s", a, i === ranks.length - 1, 0.3);
  });
  o += glowAt(px + Math.cos(((42 - 90) * Math.PI) / 180) * R, py + Math.sin(((42 - 90) * Math.PI) / 180) * R, 40, "#FFF2B0", 0.0, 10);
  // a small friendly spider hanging on its thread
  o += `<path d="M330 0 V96" stroke="#F0DCFF" stroke-width="1.6" opacity=".7"/>`;
  o += `<g transform="translate(330 108)"><g stroke="#1A0E26" stroke-width="3" fill="none" stroke-linecap="round">` +
    [-1, 1].map((sx) => `<path d="M${sx * 6} -4 q${sx * 12} -10 ${sx * 18} -2"/><path d="M${sx * 7} 0 q${sx * 13} -4 ${sx * 20} 4"/><path d="M${sx * 7} 4 q${sx * 12} 2 ${sx * 17} 12"/><path d="M${sx * 5} 8 q${sx * 9} 6 ${sx * 11} 16"/>`).join("") +
    `</g><ellipse cx="0" cy="2" rx="12" ry="13" fill="#2A1840"/><circle cx="-4.5" cy="-1" r="4" fill="#fff"/><circle cx="4.5" cy="-1" r="4" fill="#fff"/><circle cx="-4" cy="0" r="2" fill="#14303A"/><circle cx="5" cy="0" r="2" fill="#14303A"/><ellipse cx="-4" cy="-6" rx="4" ry="2" fill="#6E4B96" opacity=".7"/></g>`;
  o += sparkle(110, 150, 8, "#FFF6C8", 0.9) + sparkle(372, 190, 6, "#FFF6C8", 0.8);
  return o;
}

/* ---------- FreeCell: four glowing free cells on burgundy felt, a card lifting into one ---------- */
function freecellN() {
  let o = CSHADOW + felt(`<rect x="0" y="0" width="400" height="400"/>`, { light: "#C2465A", mid: "#8E2440", dark: "#4A0F22", spotX: 50, spotY: 30 });
  o += spot(200, 120, 240, 140, 0.13);
  const w = 74, h = 104, gap = 16, x0 = (400 - (4 * w + 3 * gap)) / 2, yT = 34;
  for (let k = 0; k < 4; k++) {
    const x = x0 + k * (w + gap);
    o += `<rect x="${x}" y="${yT}" width="${w}" height="${h}" rx="9" fill="#3A0A1A" opacity=".45"/><rect x="${x}" y="${yT}" width="${w}" height="${h}" rx="9" fill="none" stroke="#FFC9D3" stroke-width="2.4" stroke-dasharray="7 6" opacity=".75"/>`;
  }
  o += cardR(x0, yT, w, h, "Qd", 0, true, 0.3) + cardR(x0 + 3 * (w + gap), yT, w, h, "7c", 0, true, 0.3);
  // the empty cell 2 glows: the card is on its way up into it
  const tx = x0 + 2 * (w + gap);
  o += glowAt(tx + w / 2, yT + h / 2, 46, "#FFE3A0", 0.55, 14);
  // columns below, cascading, large
  const cw = 92, ch = 128, cg = 8, cx0 = (400 - (4 * cw + 3 * cg)) / 2, cy = 172;
  const cols = [["Ks", "Qh", "Jc"], ["9d", "8s", "7h"], ["5c", "4h"], ["10s", "9h", "8c"]];
  cols.forEach((col, i) => col.forEach((c, k) => { o += cardR(cx0 + i * (cw + cg), cy + k * 40, cw, ch, c, 0, k === col.length - 1, 0.35); }));
  // the lifted card: the 4h rising toward the free cell, tipped
  o += `<path d="M${tx + 30} ${cy + 150} C${tx + 10} ${cy + 70} ${tx + 40} ${yT + h + 40} ${tx + w / 2} ${yT + h + 8}" stroke="#FFE3A0" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round" fill="none" opacity=".8"/>`;
  o += cardR(tx - 2, yT + 48, w + 4, h + 6, "6s", 8, true, 0.45);
  o += sparkle(tx + w + 10, yT + 40, 10) + sparkle(tx - 14, yT + 120, 6, "#FFF6C8", 0.85);
  return o;
}

/* ---------- Dominoes: a curving chain toppling across a warm table ---------- */
const DPIPS = { 0: [], 1: [[0.5, 0.5]], 2: [[0.25, 0.25], [0.75, 0.75]], 3: [[0.25, 0.25], [0.5, 0.5], [0.75, 0.75]], 4: [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]], 5: [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]], 6: [[0.25, 0.22], [0.75, 0.22], [0.25, 0.5], [0.75, 0.5], [0.25, 0.78], [0.75, 0.78]] };
const DCOL = ["#14303A", "#EF4444", "#F59E0B", "#10B981", "#3B82F6", "#8B5CF6", "#EC4899"];
function dominoUp(x, y, w, a, b, rot = 0) {
  // a standing domino seen from the front, with a little depth to the right
  const h = w * 2, d = w * 0.16;
  let o = `<g transform="rotate(${rot} ${f(x + w / 2)} ${f(y + h)})">`;
  o += `<path d="M${f(x + w)} ${f(y + 4)} l${f(d)} ${f(-d * 0.6)} V${f(y + h - d * 0.6 - 2)} l${f(-d)} ${f(d * 0.6)}Z" fill="#C9B88F"/>`;
  o += `<path d="M${f(x + 4)} ${f(y)} l${f(d)} ${f(-d * 0.6)} H${f(x + w + d - 4)} l${f(-d)} ${f(d * 0.6)}Z" fill="#FFFFFF"/>`;
  o += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(w * 0.14)}" fill="#FFF9EC" stroke="#D9C9A3" stroke-width="1.2"/>`;
  o += `<path d="M${f(x + w * 0.16)} ${f(y + h / 2)} H${f(x + w * 0.84)}" stroke="#C9B88F" stroke-width="${f(w * 0.05)}" stroke-linecap="round"/>`;
  for (const [n, oy] of [[a, 0], [b, w]]) for (const [px, py] of DPIPS[n]) o += `<circle cx="${f(x + px * w)}" cy="${f(y + oy + py * w)}" r="${f(w * 0.085)}" fill="${DCOL[n]}"/>`;
  return o + `</g>`;
}
function dominoesN() {
  let o = bgFill("#FFD9B8", "#F28C6B", { light: "#FFF4E6", lo: 0.6, vig: 0.22 });
  o += spot(200, 230, 260, 150, 0.2);
  // the chain along a curve from the back right to the front left: [x, y(base), w, rot]
  const n = 11, pairs = [[6, 6], [5, 3], [4, 4], [2, 6], [1, 5], [3, 3], [6, 2], [5, 5], [4, 1], [2, 2], [6, 4]];
  const items = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const x = 300 - t * 250 + Math.sin(t * Math.PI) * 90, base = 128 + t * 250;
    const w = 26 + t * 54;
    const rot = i < 3 ? -72 + i * 20 : i < 4 ? -14 : 0; // the far ones are already falling
    items.push([x, base, w, rot, pairs[i]]);
  }
  for (const [x, base, w, rot, [a, b]] of items) {
    o += ssh(x + w * 0.5 + (rot ? -w * 0.8 : w * 0.25), base + 2, w * (rot ? 1.2 : 0.75), w * 0.14, 0.32, 4);
    o += dominoUp(x, base - w * 2, w, a, b, rot);
  }
  // a little motion near the falling end
  o += `<path d="M262 92 q14 -18 34 -16 M250 112 q10 -12 24 -12" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>`;
  o += sparkle(84, 96, 10, "#FFFFFF") + sparkle(350, 300, 7, "#FFFFFF", 0.85);
  return o;
}

/* ---------- Mahjong: a close stack of chunky tiles on red lacquer, a matched pair lifting ---------- */
function mjTile(x, y, w, h, t, glow = false) {
  const d = w * 0.14;
  let o = `<rect x="${f(x + d)}" y="${f(y + d)}" width="${f(w)}" height="${f(h)}" rx="${f(w * 0.16)}" fill="#1F7A55"/>`;
  o += `<rect x="${f(x + d * 0.5)}" y="${f(y + d * 0.5)}" width="${f(w)}" height="${f(h)}" rx="${f(w * 0.16)}" fill="#E9DDBF"/>`;
  o += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(w * 0.16)}" fill="${glow ? "#FFFBE6" : "#FFF9EC"}" stroke="${glow ? "#FFD23F" : "#E2D3AE"}" stroke-width="${glow ? 3 : 1.2}"/>`;
  o += `<rect x="${f(x + w * 0.1)}" y="${f(y + w * 0.08)}" width="${f(w * 0.8)}" height="${f(w * 0.08)}" rx="${f(w * 0.04)}" fill="#fff" opacity=".9"/>`;
  const k = w / 40;
  return o + `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)}) translate(${f(-x)} ${f(-y)})">${mjFace(x, y, 40, h / k, t)}</g>`;
}
function mahjongN() {
  let o = bgFill("#E04A4F", "#7A1424", { light: "#FFC9A8", lo: 0.45, vig: 0.3 });
  // faint gold cloud scrolls
  const cloud = (x, y, s) => `<path d="M${x} ${y} c${s * 0.2} ${-s * 0.5} ${s * 0.8} ${-s * 0.5} ${s} 0 c${s * 0.2} ${-s * 0.4} ${s * 0.8} ${-s * 0.4} ${s} 0 M${x + s * 0.5} ${y} a${s * 0.18} ${s * 0.18} 0 1 1 ${s * 0.3} ${-s * 0.1}" stroke="#FFD27A" stroke-width="4" fill="none" stroke-linecap="round" opacity=".22"/>`;
  o += cloud(24, 64, 70) + cloud(286, 40, 60) + cloud(300, 360, 60) + cloud(10, 380, 50);
  const w = 82, h = 106, gx = 5;
  const T0 = [{ n: 3, i: "lotus" }, { n: 2, i: "leaf" }, { wind: 1 }, { n: 7, i: "fish" }, { flake: 1 }, { n: 4, i: "leaf" }, { n: 8, i: "lotus" }, { n: 6, i: "fish" }];
  o += ssh(200, 384, 175, 18, 0.45, 12);
  let k = 0;
  // base: 4 × 2, lower on the frame
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) o += mjTile(22 + c * (w + gx), 160 + r * (h + gx), w, h, T0[k++]);
  // second layer: 2 tiles raised and set back, with the shadow they throw
  o += ssh(22 + 2 * (w + gx) + 8, 140 + h + 18, w + 30, 10, 0.35, 7);
  o += mjTile(22 + (w + gx) - 2, 140, w, h, { n: 9, i: "lotus" }) + mjTile(22 + 2 * (w + gx) - 2, 140, w, h, { n: 1, i: "leaf" });
  // the matched pair lifted up top, glowing
  o += glowAt(200, 70, 90, "#FFE28A", 0.55, 20);
  o += `<g transform="rotate(-9 140 70)">${mjTile(96, 18, w * 0.9, h * 0.9, { n: 5, i: "lotus" }, true)}</g>`;
  o += `<g transform="rotate(10 260 70)">${mjTile(226, 14, w * 0.9, h * 0.9, { n: 5, i: "lotus" }, true)}</g>`;
  o += sparkle(200, 40, 11) + sparkle(76, 40, 7, "#FFF6C8", 0.9) + sparkle(338, 112, 7, "#FFF6C8", 0.8);
  return o;
}

/* ---------- Jigsaw: big pieces of a sunset-balloon picture, the last one floating in ---------- */
function jgPath(x, y, s, [t, r, b, l]) {
  const n = s * 0.2, q = s * 0.36;
  const edge = (x0, y0, dx, dy, k) => {
    // from (x0,y0) along (dx,dy) of length s; k: 1 tab out (to the left of travel), -1 hole, 0 flat
    const px = -dy, py = dx; // left normal (unit, since dx/dy are 0/±1)
    if (!k) return ` L${f(x0 + dx * s)} ${f(y0 + dy * s)}`;
    const P = (a, o) => `${f(x0 + dx * a + px * o * k)} ${f(y0 + dy * a + py * o * k)}`;
    return ` L${P(q, 0)} C${P(q + n * 0.2, n * 0.5)} ${P(s / 2 - n * 1.1, n * 0.6)} ${P(s / 2 - n * 0.9, n * 1.2)} C${P(s / 2 - n * 0.6, n * 1.9)} ${P(s / 2 + n * 0.6, n * 1.9)} ${P(s / 2 + n * 0.9, n * 1.2)} C${P(s / 2 + n * 1.1, n * 0.6)} ${P(s - q - n * 0.2, n * 0.5)} ${P(s - q, 0)} L${P(s, 0)}`;
  };
  return `M${f(x)} ${f(y)}` + edge(x, y, 1, 0, -t) + edge(x + s, y, 0, 1, -r) + edge(x + s, y + s, -1, 0, -b) + edge(x, y + s, 0, -1, -l) + "Z";
}
function jgPicture(x, y, w, h) {
  const [d1, u1] = lg("#FFB36B", "#FF6F91");
  let o = d1 + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${u1}"/>`;
  o += `<circle cx="${x + w * 0.62}" cy="${y + h * 0.5}" r="${w * 0.15}" fill="#FFE8A3"/>`;
  o += `<path d="M${x} ${y + h * 0.62} L${x + w * 0.18} ${y + h * 0.44} L${x + w * 0.36} ${y + h * 0.6} L${x + w * 0.56} ${y + h * 0.38} L${x + w * 0.8} ${y + h * 0.58} L${x + w} ${y + h * 0.46} V${y + h} H${x}Z" fill="#9B5DE5"/>`;
  o += `<path d="M${x} ${y + h * 0.78} C${x + w * 0.2} ${y + h * 0.66} ${x + w * 0.4} ${y + h * 0.74} ${x + w * 0.6} ${y + h * 0.68} S${x + w * 0.9} ${y + h * 0.72} ${x + w} ${y + h * 0.66} V${y + h} H${x}Z" fill="#5B3FA8"/>`;
  o += `<path d="M${x} ${y + h * 0.9} C${x + w * 0.3} ${y + h * 0.84} ${x + w * 0.6} ${y + h * 0.92} ${x + w} ${y + h * 0.86} V${y + h} H${x}Z" fill="#3A2878"/>`;
  // the balloon
  const bx = x + w * 0.3, by = y + h * 0.24, br = w * 0.1;
  o += `<path d="M${bx - br} ${by} A${br} ${br * 1.1} 0 1 1 ${bx + br} ${by} C${bx + br} ${by + br * 0.7} ${bx + br * 0.3} ${by + br * 1.2} ${bx + br * 0.25} ${by + br * 1.4} H${bx - br * 0.25} C${bx - br * 0.3} ${by + br * 1.2} ${bx - br} ${by + br * 0.7} ${bx - br} ${by}Z" fill="#2EC4B6"/>`;
  o += `<path d="M${bx} ${by - br * 1.1} C${bx - br * 0.5} ${by - br * 0.6} ${bx - br * 0.5} ${by + br * 0.8} ${bx} ${by + br * 1.4} C${bx + br * 0.5} ${by + br * 0.8} ${bx + br * 0.5} ${by - br * 0.6} ${bx} ${by - br * 1.1}Z" fill="#FFD23F"/>`;
  o += `<rect x="${bx - br * 0.22}" y="${by + br * 1.62}" width="${br * 0.44}" height="${br * 0.36}" rx="2" fill="#8A5A2A"/><path d="M${bx - br * 0.24} ${by + br * 1.4} L${bx - br * 0.2} ${by + br * 1.62} M${bx + br * 0.24} ${by + br * 1.4} L${bx + br * 0.2} ${by + br * 1.62}" stroke="#8A5A2A" stroke-width="1.5"/>`;
  o += `<path d="M${x + w * 0.72} ${y + h * 0.2} q8 -6 16 0 q8 -6 16 0 M${x + w * 0.78} ${y + h * 0.28} q6 -4 12 0 q6 -4 12 0" stroke="#7A2E4D" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".6"/>`;
  return o;
}
function jigsawN() {
  let o = bgFill("#E6FBF4", "#8EDCC8", { light: "#FFFFFF", lo: 0.6, vig: 0.18 });
  const s = 96, X0 = 30, Y0 = 72, cols = 3, rows = 3;
  // edges: horizontal seams h[r][c] (between row r and r+1), vertical v[r][c] (between col c and c+1)
  const H = [[1, -1, 1], [-1, 1, -1]], V = [[1, -1], [-1, 1], [1, -1]];
  const edges = (c, r) => [r ? -H[r - 1][c] : 0, c < cols - 1 ? V[r][c] : 0, r < rows - 1 ? H[r][c] : 0, c ? -V[r][c - 1] : 0];
  const pic = jgPicture(X0, Y0, s * cols, s * rows);
  o += ssh(200, Y0 + s * rows + 12, 170, 14, 0.35, 10);
  o += `<g transform="rotate(-4 200 220)">`;
  const miss = "2,2";
  let floater = "";
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const d = jgPath(X0 + c * s, Y0 + r * s, s, edges(c, r)), id = U("jc");
    if (`${c},${r}` === miss) { o += `<path d="${d}" fill="#3E7F73" opacity=".55"/><path d="${d}" fill="none" stroke="#2A5F55" stroke-width="2"/>`; floater = d; continue; }
    o += `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><path d="${d}" fill="#3B2A6A" transform="translate(0 4)" opacity=".5"/><g clip-path="url(#${id})">${pic}</g><path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity=".55"/>`;
  }
  o += `</g>`;
  // the floating last piece, lifted up and to the right with a soft shadow below the gap
  const fid = U("jc");
  o += ssh(X0 + 2.5 * s + 70, Y0 + 2.5 * s + 76, 50, 12, 0.3, 8);
  o += `<g transform="translate(70 18) rotate(16 ${X0 + 2.5 * s} ${Y0 + 2.5 * s})"><defs><clipPath id="${fid}"><path d="${floater}"/></clipPath></defs>` +
    `<path d="${floater}" fill="#3B2A6A" transform="translate(3 9)" opacity=".45"/><g clip-path="url(#${fid})">${pic}</g><path d="${floater}" fill="none" stroke="#fff" stroke-width="2.2" opacity=".8"/></g>`;
  o += sparkle(366, 230, 11, "#FFFFFF") + sparkle(350, 60, 6, "#FFFFFF", 0.9) + sparkle(40, 50, 7, "#FFFFFF", 0.8);
  return o;
}

/* ---------- Nonograms: a pixel heart appearing on a tilted puzzle card, mint backdrop ---------- */
function nonogramsN(boat = false) {
  let o = bgFill("#E9F7FF", "#9CCBF2", { light: "#FFFFFF", lo: 0.6, vig: 0.18 });
  // faint graph paper
  let g = "";
  for (let i = 0; i <= 400; i += 20) g += `<path d="M${i} 0 V400 M0 ${i} H400"/>`;
  o += `<g stroke="#5D9BD6" stroke-width="1" opacity=".18">${g}</g>`;
  const heart = boat
    ? ["0000100000", "0000110000", "0000111000", "0000111100", "0000111110", "0000100000", "1111111111", "0111111110", "0011111100", "0000000000"]
    : ["0110001100", "1111011110", "1111111111", "1111111111", "0111111110", "0011111100", "0001111000", "0000110000", "0000000000", "0000000000"];
  const s = 27, x0 = 112, y0 = 104, N = 10;
  o += ssh(220, 386, 160, 14, 0.35, 10);
  o += `<g transform="rotate(-6 220 230)">`;
  o += slab(x0 - 84, y0 - 82, s * N + 102, s * N + 100, 22, "#FFFFFF", "#C9DCEB", 9);
  // clues
  const rowsClue = heart.map((r) => (r.match(/1+/g) || ["0"]).map((m) => m.length || 0).join(" ")).map((c) => c === "" ? "0" : c);
  heart.forEach((_, i) => { o += `<text x="${x0 - 10}" y="${y0 + i * s + s / 2 + 6}" text-anchor="end" font-family="Bric" font-weight="800" font-size="13" fill="#5A7387">${rowsClue[i] || 0}</text>`; });
  for (let c = 0; c < N; c++) {
    const col = heart.map((r) => r[c]).join("");
    const clue = (col.match(/1+/g) || ["0"]).map((m) => m.length);
    clue.forEach((n, k) => { o += `<text x="${x0 + c * s + s / 2}" y="${y0 - 10 - (clue.length - 1 - k) * 16}" text-anchor="middle" font-family="Bric" font-weight="800" font-size="13" fill="${c === (boat ? 7 : 6) ? "#E5484D" : "#5A7387"}">${n}</text>`; });
  }
  // cells: most of the heart filled, a few left, X marks on known blanks
  const notYet = new Set([boat ? "7,7" : "6,5"]);
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const x = x0 + c * s, y = y0 + r * s, on = heart[r][c] === "1";
    if (on && !notYet.has(`${c},${r}`)) {
      const pal = boat ? (r >= 6 ? ["#FFB15C", "#E8862A"] : c === 4 && r === 5 ? ["#8A5A2A", "#6B4220"] : ["#4FA3FF", "#2F7BE0"]) : [r < 3 ? "#FF7A85" : "#F2545B", r < 3 ? "#F2545B" : "#D63A4A"];
      const [d, u] = lg(pal[0], pal[1]);
      o += d + `<rect x="${x + 2}" y="${y + 2}" width="${s - 4}" height="${s - 4}" rx="5" fill="${u}"/><rect x="${x + 5}" y="${y + 4}" width="${s - 13}" height="4" rx="2" fill="#fff" opacity=".35"/>`;
    } else if (!on && r < (boat ? 9 : 8)) o += `<path d="M${x + 9} ${y + 9} l${s - 18} ${s - 18} M${x + s - 9} ${y + 9} l${-(s - 18)} ${s - 18}" stroke="#B5C8D6" stroke-width="2.2" stroke-linecap="round"/>`;
  }
  for (let i = 0; i <= N; i++) o += `<path d="M${x0 + i * s} ${y0} V${y0 + N * s} M${x0} ${y0 + i * s} H${x0 + N * s}" stroke="${i % 5 === 0 ? "#3D5A70" : "#C3D3E0"}" stroke-width="${i % 5 === 0 ? 2.4 : 1.2}"/>`;
  // the cell being filled right now
  const fx = x0 + (boat ? 7 : 6) * s, fy = y0 + (boat ? 7 : 5) * s;
  o += glowAt(fx + s / 2, fy + s / 2, 26, "#FFD23F", 0.7, 9) + `<rect x="${fx + 2}" y="${fy + 2}" width="${s - 4}" height="${s - 4}" rx="6" fill="#FF9AA2" stroke="#FFD23F" stroke-width="3"/>`;
  if (boat) o += `<rect x="${fx + 2}" y="${fy + 2}" width="${s - 4}" height="${s - 4}" rx="5" fill="#FFB15C" opacity=".85"/>`;
  o += `</g>`;
  o += sparkle(338, 238, 10, "#FFFFFF") + sparkle(60, 340, 7, "#FFFFFF", 0.85);
  return o;
}

/* ---------- Bubble Shooter: glossy candy bubbles, one flying up to pop a cluster, sky backdrop ---------- */
const BUBN = { r: ["#FF8A8A", "#E53E4F", "#A61E35"], y: ["#FFF29A", "#FFC93C", "#C98A07"], g: ["#A6F28B", "#3FC75A", "#1F7A35"], b: ["#9AD8FF", "#3B8FF0", "#1D4FA8"], p: ["#E3B5FF", "#A35BE8", "#5E2A9C"] };
function gloss(cx, cy, r, k) {
  const [a, b, c] = BUBN[k], [d, u] = rg(a, b, 35, 30, 75);
  return d + `<circle cx="${f(cx)}" cy="${f(cy + r * 0.06)}" r="${f(r)}" fill="${c}"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * 0.97)}" fill="${u}"/>` +
    `<ellipse cx="${f(cx - r * 0.34)}" cy="${f(cy - r * 0.4)}" rx="${f(r * 0.3)}" ry="${f(r * 0.18)}" fill="#fff" opacity=".85" transform="rotate(-35 ${f(cx - r * 0.34)} ${f(cy - r * 0.4)})"/>` +
    `<circle cx="${f(cx + r * 0.42)}" cy="${f(cy + r * 0.36)}" r="${f(r * 0.1)}" fill="#fff" opacity=".45"/>`;
}
const BSM_P = [["#FFC2DC","#F2709F","#7A2650","#FFF0F6"],["#FFEAB0","#F2BE52","#7A5418","#FFF8E6"],["#E9FFB0","#A9D85A","#46621E","#F8FFE6"],["#C4F1FF","#5EC8E8","#1E5870","#ECFBFF"],["#E4D2FF","#A98BF0","#4A3482","#F5EEFF"],["#FFD4BC","#F29468","#7A3A1E","#FFF1E8"]];
const BSM_SYMS = {
  heart:(x,y,s,c)=>`<path d="M${x} ${y+s*0.42} C${x-s*0.9} ${y-s*0.15} ${x-s*0.45} ${y-s*0.75} ${x} ${y-s*0.28} C${x+s*0.45} ${y-s*0.75} ${x+s*0.9} ${y-s*0.15} ${x} ${y+s*0.42}Z" fill="${c}"/>`,
  leaf:(x,y,s,c)=>`<path d="M${x-s*0.5} ${y+s*0.4} C${x-s*0.5} ${y-s*0.3} ${x+s*0.1} ${y-s*0.6} ${x+s*0.55} ${y-s*0.5} C${x+s*0.5} ${y+s*0.1} ${x} ${y+s*0.5} ${x-s*0.5} ${y+s*0.4}Z" fill="${c}"/>`,
  drop:(x,y,s,c)=>`<path d="M${x} ${y-s*0.6} C${x+s*0.5} ${y-s*0.05} ${x+s*0.45} ${y+s*0.5} ${x} ${y+s*0.5} C${x-s*0.45} ${y+s*0.5} ${x-s*0.5} ${y-s*0.05} ${x} ${y-s*0.6}Z" fill="${c}"/>`,
  star:(x,y,s,c)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?s*0.24:s*0.56;d+=(i?'L':'M')+f(x+Math.cos(a)*r)+' '+f(y+Math.sin(a)*r)}return `<path d="${d}Z" fill="${c}"/>`},
  moon:(x,y,s,c)=>`<path d="M${x+s*0.15} ${y-s*0.55} A${s*0.55} ${s*0.55} 0 1 0 ${x+s*0.5} ${y+s*0.3} A${s*0.42} ${s*0.42} 0 1 1 ${x+s*0.15} ${y-s*0.55}Z" fill="${c}"/>`,
  flower:(x,y,s,c)=>{let d='';for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2;d+=`<circle cx="${f(x+Math.cos(a)*s*0.3)}" cy="${f(y+Math.sin(a)*s*0.3)}" r="${f(s*0.22)}" fill="${c}"/>`}return d},
};
const BSM_SN = ["heart","star","leaf","drop","moon","flower"];
function bsmBub(x, y, r, i) {
  const c = BSM_P[i]; const [gd, gu] = rg(c[0], c[1], 38, 32, 74);
  const [dd, du] = rg(c[1], c[2], 50, 40, 70);
  return gd + dd + glowAt(x, y, r * 1.25, c[1], 0.35, r * 0.35) +
    `<circle cx="${f(x)}" cy="${f(y + r * 0.08)}" r="${r}" fill="${c[2]}"/>` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${gu}"/>` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.94)}" fill="none" stroke="${c[0]}" stroke-width="${f(r * 0.07)}" opacity=".7"/>` +
    BSM_SYMS[BSM_SN[i]](x, y + r * 0.04, r * 0.95, c[3]) +
    `<path d="M${f(x - r * 0.6)} ${f(y - r * 0.18)} A${f(r * 0.66)} ${f(r * 0.66)} 0 0 1 ${f(x - r * 0.14)} ${f(y - r * 0.62)}" stroke="#fff" stroke-width="${f(r * 0.13)}" fill="none" stroke-linecap="round" opacity=".6"/>`;
}
/* ---------- Bubble Shooter (Soft Midnight, 8 Nov 2026): a tilted close-up of the board: the ceiling glow, three rows of big bubbles off the top and
   right, the launcher ring in the corner and a sky bubble flying up to join its two twins. */
function bubbleshooterMid() {
  let o = bgFill("#26306A", "#0D1330", { light: "#9DD8FF", lo: 0.3, lx: 60, ly: 0, vig: 0.22 });
  o += `<g transform="rotate(-9 200 200)">`;
  // the board panel
  o += `<rect x="-60" y="-80" width="520" height="560" rx="40" fill="#141B3E"/>`;
  for (let i = 0; i < 26; i++) { const x = -40 + (i * 83) % 480, y = 60 + (i * 131) % 380; o += `<circle cx="${x}" cy="${y}" r="${1 + (i % 3) * 0.6}" fill="#DDE6FF" opacity="${0.12 + (i % 4) * 0.06}"/>`; }
  // ceiling glow bar
  o += glowAt(200, -6, 120, "#5EC8E8", 0.35, 18) + `<rect x="-60" y="-14" width="520" height="12" rx="6" fill="#5EC8E8"/><rect x="-60" y="-12" width="520" height="3" fill="#fff" opacity=".5"/>`;
  const R = 46, X0 = -10, Y0 = 40;
  const at = (r, c) => [X0 + c * R * 2 + (r % 2 ? R : 0), Y0 + r * R * 1.732];
  const rows = [
    [4, 1, 0, 4, 2, 0],
    [2, 3, 3, 1, 4, 1],
    [0, 1, -1, -1, 3, 5],
  ];
  rows.forEach((row, r) => row.forEach((v, c) => { if (v >= 0) { const [x, y] = at(r, c); o += bsmBub(x, y, R * 0.97, v); } }));
  // the target gap (row 2, col 2) next to the two sky bubbles: a soft ghost ring
  const [gx, gy] = at(2, 2);
  o += `<circle cx="${gx}" cy="${gy}" r="${R * 0.9}" fill="none" stroke="#C4F1FF" stroke-width="4" stroke-dasharray="10 9" opacity=".7"/>`;
  // the launcher ring in the lower left
  o += `<ellipse cx="70" cy="420" rx="110" ry="40" fill="#1E2A5A"/>` + glowAt(70, 420, 120, "#5EC8E8", 0.25, 16) + `<ellipse cx="70" cy="420" rx="110" ry="40" fill="none" stroke="#5EC8E8" stroke-width="4" opacity=".8"/>`;
  // flight: dotted aim + trail + the flying bubble
  const fx = gx - 40, fy = gy + 128;
  for (let i = 0; i < 6; i++) { const t = (i + 1) / 7; o += `<circle cx="${f(gx + (fx - gx) * (1 - t * 0.4) - 0)}" cy="${f(gy + (fy - gy) * (0.25 + t * 0.2))}" r="0" fill="none"/>`; }
  for (let i = 0; i < 6; i++) { const t = i / 6; o += `<circle cx="${f(fx - (1 - t) * 34)}" cy="${f(fy + (1 - t) * 110)}" r="${f(18 + t * 22)}" fill="#5EC8E8" opacity="${f(0.08 + t * 0.14)}"/>`; }
  for (let i = 1; i < 4; i++) o += `<circle cx="${f(fx + (gx - fx) * i / 4)}" cy="${f(fy + (gy - fy) * i / 4)}" r="5" fill="#fff" opacity=".85"/>`;
  o += bsmBub(fx, fy, R * 1.02, 3);
  o += sparkle(gx + 40, gy - 30, 12, "#FFFFFF") + sparkle(330, 330, 9, "#FFF6C8", 0.85) + sparkle(fx - 50, fy - 40, 7, "#C4F1FF", 0.9);
  o += `</g>`;
  return o;
}

/* the earlier lake cover, kept for reference */
function bubbleshooterN() {
  let o = bgFill("#7ED0FF", "#C7B4FF", { light: "#FFFFFF", lo: 0.5, lx: 60, ly: 70, vig: 0.15 });
  const cloud = (x, y, s, op) => `<g fill="#fff" opacity="${op}"><circle cx="${x}" cy="${y}" r="${s}"/><circle cx="${x + s}" cy="${y - s * 0.4}" r="${s * 1.2}"/><circle cx="${x + s * 2.1}" cy="${y}" r="${s * 0.9}"/><rect x="${x}" y="${y}" width="${s * 2.1}" height="${s * 0.9}"/></g>`;
  o += cloud(40, 300, 26, 0.5) + cloud(270, 330, 30, 0.45);
  const R = 31, rows = ["rrybbpg", "yrrbpgg", "ybbppgr", "gyypprr"], pop = new Set(["4,2", "5,2", "4,1", "3,2"]);
  rows.forEach((row, j) => {
    [...row].forEach((k, i) => {
      if (pop.has(`${i},${j}`)) return;
      const cx = 20 + i * R * 2 + (j % 2 ? R : 0) - 6, cy = 18 + j * R * 1.74;
      o += gloss(cx, cy, R - 1, k);
    });
  });
  // the pop: a burst ring and flying droplets where the purple cluster was
  const px = 20 + 4 * R * 2 - 6 - R * 0.5, py = 18 + 2 * R * 1.74 - 18;
  o += glowAt(px, py, 50, "#FFF2B0", 0.75, 14);
  for (let a = 0; a < 360; a += 40) { const r = (a * Math.PI) / 180; o += `<path d="M${f(px + Math.cos(r) * 34)} ${f(py + Math.sin(r) * 34)} L${f(px + Math.cos(r) * 52)} ${f(py + Math.sin(r) * 52)}" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".85"/>`; }
  o += gloss(px - 46, py + 40, 9, "p") + gloss(px + 50, py + 30, 7, "p") + gloss(px + 8, py + 58, 8, "p");
  // aim line and the launcher with the next bubble
  o += `<path d="M200 344 L${f(px + 10)} ${f(py + 64)}" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-dasharray="0 16" opacity=".9"/>`;
  o += ssh(200, 392, 70, 10, 0.3, 6);
  o += `<path d="M138 400 C140 360 170 336 200 336 C230 336 260 360 262 400Z" fill="#5E4BC2"/><path d="M152 400 C154 370 176 352 200 352 C224 352 246 370 248 400Z" fill="#7B66E0"/>`;
  o += gloss(200, 344, 30, "p");
  o += gloss(282, 376, 18, "y");
  o += sparkle(352, 210, 10, "#FFFFFF") + sparkle(60, 230, 7, "#FFFFFF", 0.9);
  return o;
}

/* ---------- Water Sort: tall glass tubes up close, one pouring into another, dusk lavender ---------- */
function wsTube(x, y, w, h, layers, rot = 0, fillTo = 4) {
  const id = U("wt"), seg = (h - w * 0.5 - 18) / 4;
  const shape = `M${x} ${y} V${f(y + h - w / 2)} A${f(w / 2)} ${f(w / 2)} 0 0 0 ${f(x + w)} ${f(y + h - w / 2)} V${y}`;
  let liq = "";
  layers.slice(0, fillTo).forEach((c, i) => {
    const top = y + h - (i + 1) * seg - 4;
    const [d, u] = lg(c[0], c[1], 1, 0);
    liq += d + `<rect x="${x}" y="${f(top)}" width="${w}" height="${f(seg + (i === 0 ? w : 1))}" fill="${u}"/>`;
    if (i === layers.slice(0, fillTo).length - 1) liq += `<ellipse cx="${x + w / 2}" cy="${f(top)}" rx="${w / 2}" ry="4" fill="${c[0]}"/>`;
  });
  return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><defs><clipPath id="${id}"><path d="${shape}Z"/></clipPath></defs>` +
    `<path d="${shape}Z" fill="#FFFFFF" opacity=".16"/><g clip-path="url(#${id})">${liq}</g>` +
    `<path d="${shape}" fill="none" stroke="#FFFFFF" stroke-width="4" opacity=".85" stroke-linejoin="round"/>` +
    `<rect x="${x - 6}" y="${y - 8}" width="${w + 12}" height="12" rx="6" fill="#FFFFFF" opacity=".9"/>` +
    `<path d="M${x + w * 0.2} ${y + 20} V${f(y + h - w * 0.6)}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/></g>`;
}
function watersortN() {
  let o = bgFill("#B9A2FF", "#5B3FC4", { light: "#FFD9F2", lo: 0.45, lx: 40, ly: 20, vig: 0.25 });
  for (const [x, y, r, op] of [[60, 60, 26, 0.18], [340, 90, 18, 0.2], [320, 300, 34, 0.12], [40, 280, 14, 0.2], [210, 40, 10, 0.25]]) o += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${op}"/>`;
  const P = { pk: ["#FF9AC8", "#F2509A"], tl: ["#7FF0DE", "#1FB8A6"], yl: ["#FFF08A", "#FFC23C"], or: ["#FFB27A", "#FF7A3C"], bl: ["#8EC5FF", "#3D7BF0"] };
  o += ssh(200, 384, 170, 14, 0.4, 10);
  const w = 66, h = 250;
  o += wsTube(40, 120, w, h, [P.tl, P.pk, P.yl, P.bl]);
  o += wsTube(150, 120, w, h, [P.pk, P.pk, P.pk], 0, 3);
  o += wsTube(260, 140, w, h - 20, [P.or, P.tl, P.or]);
  // the pouring tube, tipped over the middle one, and the stream
  o += `<path d="M195 104 C192 116 186 130 184 160 L184 250" stroke="#F2509A" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M192 108 C189 120 184 134 182 160" stroke="#FFC6E0" stroke-width="3" stroke-linecap="round" fill="none"/>`;
  o += wsTube(245, -15, 54, 170, [P.yl, P.pk], -115, 2);
  o += `<circle cx="194" cy="258" r="5" fill="#FFC6E0"/><circle cx="174" cy="262" r="3" fill="#FFC6E0"/>`;
  o += sparkle(120, 90, 10, "#FFFFFF") + sparkle(350, 50, 7, "#FFFFFF", 0.9);
  return o;
}

/* ---------- River Crossing: a fox, a hen and a boat on a lake-green river ---------- */
function rivercrossing() {
  const P = U("rc");
  const grads = `<defs>
<linearGradient id="${P}fox" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FAA85A"/><stop offset="1" stop-color="#E8761F"/></linearGradient>
<linearGradient id="${P}tail" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7A04B"/><stop offset="1" stop-color="#D9691A"/></linearGradient>
<linearGradient id="${P}hen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E1E9ED"/></linearGradient>
<linearGradient id="${P}hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B97A44"/><stop offset="1" stop-color="#8C5530"/></linearGradient>
<linearGradient id="${P}water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34A0C0"/><stop offset="1" stop-color="#114760"/></linearGradient>
<linearGradient id="${P}grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#63AD5E"/><stop offset="1" stop-color="#3B7A48"/></linearGradient>
<linearGradient id="${P}day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d93b4"/><stop offset="1" stop-color="#bfe8e2"/></linearGradient>
<radialGradient id="${P}sun"><stop offset="0" stop-color="#fff4c7" stop-opacity=".9"/><stop offset="1" stop-color="#fff4c7" stop-opacity="0"/></radialGradient>
</defs>`;
  const foxSym = `<g id="${P}f">
          <ellipse cx="38" cy="49.6" rx="27" ry="2.4" fill="rgba(0,0,0,0.25)" />
          <path d="M21 31 C9 36 0 27 2 13 C4 6 11 5 14 9 C20 13 26 20 28 27 Z" fill="url(#${P}tail)" />
          <path d="M6 22 C5 18 6 15 8 13 C12 17 17 22 21 27 C15 29 10 27 6 22 Z" fill="#C85A12" opacity="0.35" />
          <path d="M2 13 C3 7 9 5 14 9 C13 13 8 16 2 13 Z" fill="#FFF3E2" />
          <path d="M3.5 12 l3 2 l1 -3 l3 3 l2 -3" stroke="#EBD2B3" stroke-width="1" fill="none" stroke-linecap="round" />
          <rect x="25" y="37" width="5.5" height="11.5" rx="2.7" fill="#6B3B20" />
          <rect x="49.5" y="37" width="5.5" height="11.5" rx="2.7" fill="#6B3B20" />
          <path d="M25 44 h5.5 v3.8 a2.75 2.75 0 0 1 -5.5 0 Z M49.5 44 h5.5 v3.8 a2.75 2.75 0 0 1 -5.5 0 Z" fill="#241610" />
          <ellipse cx="37" cy="30" rx="19.5" ry="10.8" fill="url(#${P}fox)" />
          <path d="M20 26 C26 20 40 19 52 24" stroke="#C85A12" stroke-width="2" fill="none" opacity="0.35" stroke-linecap="round" />
          <ellipse cx="27" cy="32" rx="8.5" ry="7" fill="#EE8128" />
          <path d="M21 33 C24 29 30 29 33 34" stroke="#C85A12" stroke-width="1.4" fill="none" opacity="0.5" stroke-linecap="round" />
          <rect x="30.5" y="37" width="6" height="11.5" rx="3" fill="#E8761F" />
          <rect x="44" y="37" width="6" height="11.5" rx="3" fill="#E8761F" />
          <path d="M30.5 43.5 h6 v3.8 a3 3 0 0 1 -6 0 Z M44 43.5 h6 v3.8 a3 3 0 0 1 -6 0 Z" fill="#241610" />
          <path d="M44 28 C52 28 56 33 53 38 C49 41 42 40 40 35 Z" fill="#FFF3E2" />
          <path d="M42 38.2 l2 3 l2 -3 l2 3 l2 -3" stroke="#EBD2B3" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M52 14 L58.5 3 L62.5 14 Z" fill="#C85A12" />
          <path d="M46 17 L48.5 2.5 L57 13 Z" fill="#E8761F" />
          <path d="M49 14 L49.8 7.5 L54.5 12.5 Z" fill="#3A2A22" />
          <path d="M50 13 L50.4 9.5 L53 12 Z" fill="#F2B7A8" />
          <circle cx="54" cy="22" r="8.6" fill="url(#${P}fox)" />
          <path d="M47 25 l-3 2 l4 1 l-2 3 l5 -1 Z" fill="#FFF3E2" />
          <path d="M58 21 C63 21 68 24 70.4 27.4 C68 31 62 32 57 30 Z" fill="#F7A04B" />
          <path d="M56.5 27 C61 27.6 66 28.2 70 28.6 C67 31.8 61 32.4 57 30.4 Z" fill="#FFF3E2" />
          <ellipse cx="70.2" cy="27.6" rx="2.2" ry="1.8" fill="#1B1210" />
          <circle cx="69.6" cy="26.9" r="0.6" fill="#FFFFFF" />
          <path d="M63 30.2 q3 1.4 5.5 -0.6" stroke="#3A2A22" stroke-width="0.9" fill="none" stroke-linecap="round" />
          <path d="M56 19.4 q2.2 -1.8 4.4 0" stroke="#3A2A22" stroke-width="1.1" fill="none" stroke-linecap="round" />
          <ellipse cx="58" cy="21.5" rx="1.8" ry="2" fill="#1B1210" />
          <circle cx="58.6" cy="20.8" r="0.7" fill="#FFFFFF" />
          <path d="M64 28 l5 -2 M64 29 l5.4 0.2" stroke="rgba(255,255,255,0.75)" stroke-width="0.6" stroke-linecap="round" />
        </g>`;
  const henSym = `<g id="${P}h">
          <ellipse cx="28" cy="54.6" rx="17" ry="2" fill="rgba(0,0,0,0.25)" />
          <path d="M23 43 V52 M31 43 V52" stroke="#F2A81C" stroke-width="2.6" stroke-linecap="round" fill="none" />
          <path d="M23 52 l-4.5 1.6 M23 52 l4.5 1.6 M23 52 v2.4 M31 52 l-4.5 1.6 M31 52 l4.5 1.6 M31 52 v2.4" stroke="#F2A81C" stroke-width="1.8" stroke-linecap="round" fill="none" />
          <path d="M14 29 C4 28 0 16 5 8 C9 15 13 20 18 25 Z" fill="#C3CFD5" />
          <path d="M12 31 C3 33 -2 24 0 17 C5 21 10 24 16 27 Z" fill="#E4ECEF" />
          <path d="M15 27 C7 22 6 12 12 6 C13 13 16 19 21 24 Z" fill="#F6F9FA" />
          <path d="M5 8 C7 11 9 14 11 16 M12 6 C13 9 15 13 17 16" stroke="#AFBDC4" stroke-width="1" fill="none" stroke-linecap="round" />
          <ellipse cx="27" cy="32" rx="16.5" ry="13.2" fill="url(#${P}hen)" />
          <path d="M36 30 q3 1 3 4 q-3 0 -4 -2 M34 35 q3 1 3 4 q-3 0 -4 -2" stroke="#D2DCE1" fill="none" stroke-width="1.2" stroke-linecap="round" />
          <path d="M14 31 C18 22 32 23 37 32 C34 41 20 42 14 31 Z" fill="#E9EFF2" />
          <path d="M16 29 C21 25 30 25 35 30" stroke="#D0DADF" stroke-width="1.2" fill="none" stroke-linecap="round" />
          <path d="M18 33 q3 3 6 1 M23 36 q3 3 6 0 M28 36.5 q3 2 5 -1" stroke="#B9C7CE" stroke-width="1.4" fill="none" stroke-linecap="round" />
          <path d="M31 28 C30 20 33 14 38 11 L45 15 C46 21 44 28 40 32 Z" fill="#FFFFFF" />
          <path d="M33 26 q3 2 5 -1 q2 3 5 0" stroke="#D2DCE1" fill="none" stroke-width="1.2" stroke-linecap="round" />
          <circle cx="41" cy="16" r="7.2" fill="#FFFFFF" />
          <circle cx="37.2" cy="9.4" r="3" fill="#E5384F" />
          <circle cx="41.2" cy="8" r="3.4" fill="#E5384F" />
          <circle cx="45" cy="10.2" r="2.8" fill="#E5384F" />
          <circle cx="40.6" cy="6.9" r="0.9" fill="#FF8A99" />
          <circle cx="36.6" cy="8.4" r="0.7" fill="#FF8A99" />
          <path d="M46 14.6 L54.5 18 L46.4 18.4 Z" fill="#F5B31B" />
          <path d="M46.4 18.4 L53 18.2 L46.6 21 Z" fill="#E09A0E" />
          <path d="M45 21 C48 21 48 27 45 28.2 C42 27 42 22 45 21 Z" fill="#E5384F" />
          <circle cx="42.8" cy="15.2" r="1.8" fill="#16303B" />
          <circle cx="43.3" cy="14.6" r="0.6" fill="#FFFFFF" />
          <circle cx="39.4" cy="19" r="1.8" fill="#FFB1B1" opacity="0.6" />
          <circle cx="20" cy="27" r="0.6" fill="#C9D4D9" />
          <circle cx="25" cy="25" r="0.6" fill="#C9D4D9" />
          <circle cx="29" cy="27" r="0.6" fill="#C9D4D9" />
        </g>`;
  let o = grads + `<defs>${foxSym}${henSym}</defs>`;
  // close-up: fox and hen face each other in a tilted boat; spray, fish, rays and birds for life
  o += `<rect width="400" height="400" fill="url(#${P}day)"/>
<g><path d="M358.0 78.0 L548.0 78.0 L547.1 98.7 L357.8 81.6Z" fill="#fff4c7" opacity="0.22"/><path d="M354.0 95.4 L525.2 177.8 L515.4 196.0 L352.3 98.5Z" fill="#fff4c7" opacity="0.22"/><path d="M342.9 109.3 L461.4 257.8 L444.7 270.0 L340.0 111.4Z" fill="#fff4c7" opacity="0.22"/><path d="M326.9 117.0 L369.2 302.2 L348.8 305.9 L323.4 117.6Z" fill="#fff4c7" opacity="0.22"/><path d="M309.1 117.0 L266.8 302.2 L246.9 296.7 L305.6 116.0Z" fill="#fff4c7" opacity="0.22"/><path d="M293.1 109.3 L174.6 257.8 L159.0 244.2 L290.4 106.9Z" fill="#fff4c7" opacity="0.22"/><path d="M282.0 95.4 L110.8 177.8 L102.6 158.8 L280.5 92.0Z" fill="#fff4c7" opacity="0.22"/><path d="M278.0 78.0 L88.0 78.0 L88.9 57.3 L278.2 74.4Z" fill="#fff4c7" opacity="0.22"/><path d="M282.0 60.6 L110.8 -21.8 L120.6 -40.0 L283.7 57.5Z" fill="#fff4c7" opacity="0.22"/><path d="M293.1 46.7 L174.6 -101.8 L191.3 -114.0 L296.0 44.6Z" fill="#fff4c7" opacity="0.22"/><path d="M309.1 39.0 L266.8 -146.2 L287.2 -149.9 L312.6 38.4Z" fill="#fff4c7" opacity="0.22"/><path d="M326.9 39.0 L369.2 -146.2 L389.1 -140.7 L330.4 40.0Z" fill="#fff4c7" opacity="0.22"/><path d="M342.9 46.7 L461.4 -101.8 L477.0 -88.2 L345.6 49.1Z" fill="#fff4c7" opacity="0.22"/><path d="M354.0 60.6 L525.2 -21.8 L533.4 -2.8 L355.5 64.0Z" fill="#fff4c7" opacity="0.22"/></g><circle cx="318" cy="78" r="36" fill="#FFF4C7"/><circle cx="318" cy="78" r="76" fill="url(#${P}sun)"/>
<g opacity=".55" fill="#fff"><ellipse cx="70" cy="70" rx="38" ry="10"/><ellipse cx="98" cy="62" rx="24" ry="10"/></g>
<path d="M138 120 q6 -9 12 0 q6 -9 12 0" stroke="#2b5a66" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M190.4 96 q4.800000000000001 -7.2 9.600000000000001 0 q4.800000000000001 -7.2 9.600000000000001 0" stroke="#2b5a66" stroke-width="2.08" fill="none" stroke-linecap="round"/><path d="M104.2 92 q3.9000000000000004 -5.8500000000000005 7.800000000000001 0 q3.9000000000000004 -5.8500000000000005 7.800000000000001 0" stroke="#2b5a66" stroke-width="1.6900000000000002" fill="none" stroke-linecap="round"/>
<path d="M0 214 C70 184 130 196 200 204 C270 212 330 186 400 198 V250 H0Z" fill="#3B7A78"/><path d="M0 236 C90 214 170 228 250 232 C320 236 370 220 400 224 V260 H0Z" fill="#2F6A63"/>
<rect y="250" width="400" height="150" fill="url(#${P}water)"/><rect y="250" width="400" height="8" fill="#CDEAF0" opacity=".35"/>
<path d="M0 250 H64 Q78 252 80 266 Q74 280 56 284 H0Z" fill="url(#${P}grass)"/><path d="M400 250 H340 Q326 252 324 266 Q330 280 348 284 H400Z" fill="url(#${P}grass)"/>
<path d="M20 336 q14.0 -7 28.0 0 t28.0 0" stroke="#fff" stroke-opacity="0.35" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M300 356 q14.0 -7 28.0 0 t28.0 0" stroke="#fff" stroke-opacity="0.35" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M130 382 q14.0 -7 28.0 0 t28.0 0" stroke="#fff" stroke-opacity="0.28" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M60 292 Q61.2 298.8 68 300 Q61.2 301.2 60 308 Q58.8 301.2 52 300 Q58.8 298.8 60 292Z" fill="#fff" opacity="0.9"/><path d="M350 324 Q350.9 329.1 356 330 Q350.9 330.9 350 336 Q349.1 330.9 344 330 Q349.1 329.1 350 324Z" fill="#fff" opacity="0.9"/><path d="M110 355 Q110.75 359.25 115 360 Q110.75 360.75 110 365 Q109.25 360.75 105 360 Q109.25 359.25 110 355Z" fill="#fff" opacity="0.8"/><path d="M250 371 Q251.05 376.95 257 378 Q251.05 379.05 250 385 Q248.95 379.05 243 378 Q248.95 376.95 250 371Z" fill="#fff" opacity="0.9"/><path d="M30 267 Q30.75 271.25 35 272 Q30.75 272.75 30 277 Q29.25 272.75 25 272 Q29.25 271.25 30 267Z" fill="#fff" opacity="0.7"/><path d="M372 283 Q372.75 287.25 377 288 Q372.75 288.75 372 293 Q371.25 288.75 367 288 Q371.25 287.25 372 283Z" fill="#fff" opacity="0.8"/>
<g transform="translate(332 300) rotate(-28)"><path d="M0 0 C12 -14 34 -14 46 0 C34 12 12 12 0 0Z" fill="#ff9f6b"/><path d="M44 0 L58 -10 L56 10Z" fill="#ff7d4d"/><circle cx="12" cy="-2" r="2.2" fill="#16303b"/></g><circle cx="318" cy="312" r="3" fill="#e8fbff" opacity=".9"/><circle cx="330" cy="296" r="2.2" fill="#e8fbff" opacity=".9"/><circle cx="344" cy="284" r="2.4" fill="#e8fbff" opacity=".9"/><circle cx="386" cy="308" r="2" fill="#e8fbff" opacity=".9"/><circle cx="312" cy="326" r="2" fill="#e8fbff" opacity=".9"/>
<g transform="translate(58 252) rotate(-3.5 145 40)">
<path d="M0 14 H290 C284 52 264 72 174.0 74 H116.0 C26 72 6 52 0 14Z" fill="url(#${P}hull)"/><path d="M8 32 H282 M16 48 H274" stroke="#7E4A24" stroke-width="2.5" stroke-linecap="round" opacity=".7"/><rect x="-3" y="8" width="296" height="11" rx="5.5" fill="#CF9258"/><rect x="4" y="9.6" width="282" height="2.2" rx="1.1" fill="#E6B57F" opacity=".8"/>
<g transform="translate(20 -64) rotate(0) scale(1.9 1.9)"><use href="#${P}f"/></g>
<g transform="translate(282 -70) rotate(0) scale(-1.8 1.8)"><use href="#${P}h"/></g>
<g fill="#7fd6ff"><path d="M236 -66 q5 9 0 13 q-5 -4 0 -13Z"/><path d="M252 -78 q4 7 0 10 q-4 -3 0 -10Z" opacity=".8"/></g>
</g>
<ellipse cx="200" cy="334" rx="150" ry="9" fill="#0d3b52" opacity=".35"/>
<path d="M48 326 q27.5 -7 55.0 0 t55.0 0" stroke="#fff" stroke-opacity="0.8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M188 334 q25.0 -7 50.0 0 t50.0 0" stroke="#fff" stroke-opacity="0.75" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M262 326 q23.0 -7 46.0 0 t46.0 0" stroke="#fff" stroke-opacity="0.7" stroke-width="4" fill="none" stroke-linecap="round"/>
<circle cx="46" cy="318" r="3" fill="#e8fbff" opacity=".9"/><circle cx="36" cy="308" r="2.2" fill="#e8fbff" opacity=".9"/><circle cx="30" cy="324" r="2" fill="#e8fbff" opacity=".9"/><circle cx="342" cy="320" r="3" fill="#e8fbff" opacity=".9"/><circle cx="352" cy="310" r="2.2" fill="#e8fbff" opacity=".9"/><circle cx="360" cy="326" r="2" fill="#e8fbff" opacity=".9"/>`;
  return o;
}

/* ---------- Daily Crossword: the morning puzzle on a tilted card, a mug and today's date ---------- */
function crosswordN() {
  let o = bgFill("#FFF0C2", "#FFB46B", { light: "#FFFFFF", lo: 0.7, lx: 70, ly: 12, vig: 0.18 });
  // morning sun glow and soft window light stripes
  o += glowAt(340, 40, 80, "#FFF8DC", 0.9, 26);
  o += `<g fill="#FFFFFF" opacity=".16"><path d="M220 0 L300 0 L120 400 L40 400Z"/><path d="M330 0 L370 0 L190 400 L150 400Z"/></g>`;
  const s = 50, x0 = 66, y0 = 96, N = 5;
  const grid = ["SUN#T", "#PEAR", "MOON#", "A#OAK", "PLUM#"];
  const nums = { "0,0": 1, "4,0": 2, "1,1": 3, "0,2": 4, "2,3": 5, "0,4": 6 };
  o += ssh(200, 384, 150, 14, 0.35, 10);
  o += `<g transform="rotate(-8 200 220)">`;
  o += slab(x0 - 24, y0 - 24, s * N + 48, s * N + 48, 18, "#FFFFFF", "#E2D3AE", 9);
  const active = new Set(["1,1", "2,1", "3,1", "4,1"]);
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const ch = grid[r][c], x = x0 + c * s, y = y0 + r * s;
    if (ch === "#") { o += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#2B2A4C"/>`; continue; }
    const on = active.has(`${c},${r}`);
    o += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${on ? (c === 3 ? "#FFD23F" : "#FFF1A8") : "#FFFDF6"}"/>`;
    if (nums[`${c},${r}`]) o += `<text x="${x + 4}" y="${y + 13}" font-family="Bric" font-weight="800" font-size="11" fill="#8A8FA8">${nums[`${c},${r}`]}</text>`;
    if (!(r === 1 && c === 4)) o += T(x + s / 2, y + s / 2 + 4, ch, 28, "#2B2A4C");
  }
  for (let i = 0; i <= N; i++) o += `<path d="M${x0 + i * s} ${y0} V${y0 + N * s} M${x0} ${y0 + i * s} H${x0 + N * s}" stroke="#2B2A4C" stroke-width="${i % N === 0 ? 3 : 1.6}"/>`;
  // a blinking caret in the last empty square
  o += `<rect x="${x0 + 4 * s + s / 2 - 2}" y="${y0 + s + 12}" width="4" height="${s - 24}" rx="2" fill="#2B2A4C"/>`;
  o += `</g>`;
  // the date card: a little tear-off calendar page, clipped to the top left
  o += `<g transform="rotate(-10 70 70)">` + ssh(74, 120, 40, 6, 0.3, 5) + slab(28, 22, 92, 96, 14, "#FFFFFF", "#E2D3AE", 6) +
    `<path d="M28 36 Q28 22 42 22 H106 Q120 22 120 36 V48 H28Z" fill="#F2545B"/>` + `<circle cx="52" cy="30" r="4" fill="#fff" opacity=".8"/><circle cx="96" cy="30" r="4" fill="#fff" opacity=".8"/>` +
    T(74, 86, "6", 44, "#2B2A4C") + `</g>`;
  // the mug, bottom right
  o += ssh(330, 384, 56, 10, 0.35, 7);
  o += `<path d="M366 318 a26 22 0 1 1 0 44" stroke="#5DBBAF" stroke-width="11" fill="none"/>`;
  o += `<path d="M278 300 H370 V360 Q370 384 346 384 H302 Q278 384 278 360Z" fill="#7FD3C5"/><path d="M278 300 H370 V312 H278Z" fill="#5DBBAF"/><ellipse cx="324" cy="300" rx="46" ry="10" fill="#6B3E1E"/><ellipse cx="318" cy="298" rx="18" ry="3" fill="#A06A3E"/>`;
  o += `<path d="M300 288 q-10 -16 0 -30 q10 -14 0 -28 M326 284 q-10 -16 0 -30 q10 -14 0 -28" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/>`;
  o += sparkle(250, 64, 9, "#FFFFFF") + sparkle(366, 150, 6, "#FFFFFF", 0.9);
  return o;
}

/* ---------- Word Guess: chunky letter tiles on a calm evening navy, the winning row flipping in ---------- */
function wgTile(x, y, s, ch, k, sy = 1) {
  const P = { g: ["#6ED36A", "#3FA84A", "#2B7A35", "#fff"], y: ["#FFE07A", "#F2B92C", "#B88207", "#fff"], x: ["#9AA3BA", "#6D7690", "#4C536A", "#fff"], e: ["#FFFFFF", "#ECEEF5", "#BFC5D6", "#2B3150"] }[k];
  const [d, u] = lg(P[0], P[1]);
  const h = s * sy, yy = y + (s - h) / 2;
  return d + `<rect x="${f(x)}" y="${f(yy + s * 0.08)}" width="${f(s)}" height="${f(h)}" rx="${f(s * 0.16)}" fill="${P[2]}"/>` +
    `<rect x="${f(x)}" y="${f(yy)}" width="${f(s)}" height="${f(h)}" rx="${f(s * 0.16)}" fill="${u}"/>` +
    (sy > 0.4 ? `<g transform="translate(0 ${f(yy + h / 2)}) scale(1 ${f(sy)}) translate(0 ${f(-(y + s / 2))})">${T(x + s / 2, y + s / 2 + s * 0.03, ch, s * 0.58, P[3])}</g>` : "") +
    `<rect x="${f(x + s * 0.1)}" y="${f(yy + s * 0.07)}" width="${f(s * 0.8)}" height="${f(Math.max(2, h * 0.12))}" rx="${f(s * 0.06)}" fill="#fff" opacity=".25"/>`;
}
function wordguessN() {
  let o = bgFill("#4B4FB0", "#1E2058", { light: "#9AA8FF", lo: 0.35, lx: 50, ly: 20, vig: 0.25 });
  for (const [x, y, r] of [[40, 40, 2.5], [90, 22, 1.8], [350, 30, 2.2], [372, 120, 1.6], [24, 150, 1.6], [300, 60, 1.4]]) o += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".7"/>`;
  const s = 58, g = 8, x0 = (400 - (5 * s + 4 * g)) / 2;
  const rows = [["CRANE", "xxgxg"], ["SLOPE", "xgxxg"], ["GLAZE", "gggxg"]];
  o += `<g transform="rotate(-6 200 210)">`;
  rows.forEach(([w, k], j) => [...w].forEach((ch, i) => { o += wgTile(x0 + i * (s + g), 56 + j * (s + g), s, ch, k[i]); }));
  // the winning row turning over, tile by tile
  const win = "GLADE", y = 56 + 3 * (s + g) + 10;
  const sy = [1, 1, 1, 0.35, 0];
  o += glowAt(200, y + s / 2, 140, "#8BF08A", 0.35, 22);
  [...win].forEach((ch, i) => {
    if (sy[i] === 0) o += wgTile(x0 + i * (s + g), y, s, "", "e");
    else o += wgTile(x0 + i * (s + g), y, s, ch, "g", sy[i]);
  });
  o += `</g>`;
  o += sparkle(76, 316, 11) + sparkle(350, 236, 8, "#FFF6C8", 0.9) + sparkle(330, 380, 6, "#FFF6C8", 0.8);
  return o;
}

/* ---------- Word Guess Quad: the real game screen. Four basins with the same three guesses coloured for four different
   words, the top-left board just solved (PLANT, all orange), and the keyboard below with one small patch per board. ---------- */
function wordquad() {
  const id = U("wq");
  let o = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26303E"/><stop offset="1" stop-color="#121820"/></linearGradient><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0A3442"/><stop offset="1" stop-color="#061E28"/></linearGradient></defs><rect width="400" height="400" fill="url(#${id})"/>`;
  o += glowAt(110, 80, 150, "#C8F53B", 0.12, 40);
  const COL = { c: "#FF8A3D", p: "#1FD1C1", a: "#2B4757" };
  const sc = (g, a) => {
    const m = Array(5).fill("a"), left = [];
    for (let i = 0; i < 5; i++) if (g[i] === a[i]) m[i] = "c"; else left.push(a[i]);
    for (let i = 0; i < 5; i++) if (m[i] !== "c") { const k = left.indexOf(g[i]); if (k >= 0) { m[i] = "p"; left.splice(k, 1); } }
    return m;
  };
  const answers = ["PLANT", "HOUSE", "WORLD", "TRAIL"];
  const guesses = ["RAISE", "COUNT", "GLYPH"];
  const ts = 26, tg = 4, pad = 7, bw = 5 * ts + 4 * tg + pad * 2, bh = 4 * ts + 3 * tg + pad * 2, gx = 12, x0 = (400 - (2 * bw + gx)) / 2, y0 = 16;
  o += glowAt(x0 + bw / 2, y0 + bh / 2, 130, "#FF8A3D", 0.22, 30);
  const tile = (x, y, ch, m, lit) => {
    let t = "";
    if (m) {
      t += `<rect x="${x}" y="${y + 2}" width="${ts}" height="${ts}" rx="5" fill="#000" opacity=".25"/><rect x="${x}" y="${y}" width="${ts}" height="${ts}" rx="5" fill="${COL[m]}"/><rect x="${x + 3}" y="${y + 2}" width="${ts - 6}" height="3" rx="1.5" fill="#fff" opacity=".28"/>`;
      if (m === "p") t += `<circle cx="${x + ts - 5}" cy="${y + ts - 5}" r="2" fill="#0A1F2B" opacity=".7"/>`;
    } else t += `<rect x="${x + 1}" y="${y + 1}" width="${ts - 2}" height="${ts - 2}" rx="5" fill="#EEF6EE" fill-opacity=".07" stroke="#EEF6EE" stroke-opacity="${lit ? 0.7 : 0.16}" stroke-width="2"/>`;
    if (ch) t += T(x + ts / 2, y + ts / 2 + 1, ch, ts * 0.56, m === "c" || m === "p" ? "#0A1F2B" : "#EEF6EE");
    return t;
  };
  answers.forEach((ans, b) => {
    const bx = x0 + (b % 2) * (bw + gx), by = y0 + Math.floor(b / 2) * (bh + gx);
    const solved = b === 0;
    o += `<rect x="${bx}" y="${by + 4}" width="${bw}" height="${bh}" rx="14" fill="#02121A" opacity=".45"/><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="14" fill="url(#${id}b)"/>`;
    o += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="14" fill="none" stroke="${solved ? "#C8F53B" : "#1FD1C1"}" stroke-opacity="${solved ? 0.95 : 0.25}" stroke-width="${solved ? 3.5 : 3}"/>`;
    const rows = solved ? [...guesses, ans] : [...guesses, ""];
    rows.forEach((g, r) => {
      for (let i = 0; i < 5; i++) {
        const x = bx + pad + i * (ts + tg), y = by + pad + r * (ts + tg);
        if (g) o += tile(x, y, g[i], sc(g, ans)[i]);
        else o += tile(x, y, i < 2 ? "SH"[i] : "", null, i < 2);
      }
    });
  });
  // the solved board sparkles
  o += sparkle(x0 + bw - 8, y0 + 6, 9, "#E8FFB0", 0.95) + sparkle(x0 + 10, y0 + bh - 4, 6, "#fff", 0.85);
  // keyboard: one patch per board on every key
  const kbY = y0 + 2 * bh + gx + 16, rowsK = ["QWERTYUIOP", "ASDFGHJKL"], kw = 34, kh = 40, kg = 4;
  const state = (ch, b) => {
    if (b === 0) return null; // solved board: blank patch
    let best = null;
    for (const g of guesses) {
      const m = sc(g, answers[b]);
      for (let i = 0; i < 5; i++) if (g[i] === ch) { const v = m[i]; if (v === "c" || (v === "p" && best !== "c") || (!best && v === "a")) best = v; }
    }
    return best;
  };
  rowsK.forEach((row, r) => {
    const n = row.length, wRow = n * kw + (n - 1) * kg, kx0 = (400 - wRow) / 2;
    [...row].forEach((ch, i) => {
      const x = kx0 + i * (kw + kg), y = kbY + r * (kh + 6);
      o += `<rect x="${x}" y="${y + 3}" width="${kw}" height="${kh}" rx="7" fill="#0B141B"/><rect x="${x}" y="${y}" width="${kw}" height="${kh}" rx="7" fill="#2A3A47"/>`;
      o += `<clipPath id="${id}k${r}${i}"><rect x="${x}" y="${y}" width="${kw}" height="${kh}" rx="7"/></clipPath><g clip-path="url(#${id}k${r}${i})">`;
      for (let b = 0; b < 4; b++) {
        const st = state(ch, b);
        if (!st) continue;
        const px = x + (b % 2) * (kw / 2), py = y + Math.floor(b / 2) * (kh / 2);
        o += `<rect x="${px}" y="${py}" width="${kw / 2}" height="${kh / 2}" fill="${st === "a" ? "#0A1921" : COL[st]}" opacity="${st === "a" ? 0.65 : 1}"/>`;
      }
      o += `</g>` + T(x + kw / 2, y + kh / 2 + 1, ch, 17, "#EEF6EE", `stroke="#0A1921" stroke-width="3" paint-order="stroke"`);
    });
  });
  return o;
}

/* ---------- Flag Quiz: the game screen. The Daily's lime outline of Italy on the dark sea with two guess rows
   (closeness bars and arrows pointing the way), and a flag card from the quiz (Japan) lit lime for a right answer. ---------- */
const ITALY_PATH = "M13.7,15L15.7,15.2L17.1,14.5L18.7,15.1L20,14.2L20.9,12.8L20.7,11.8L21.6,11.1L22.5,10.1L22.9,11.7L23.8,12.8L25.5,13.6L25.9,15.1L26.8,15.8L26.6,14.5L27.1,13.4L28,12.3L28.4,10.6L28.6,9.6L29.5,10.3L30.1,11.4L31.8,11L32.8,10.9L33.5,12.1L33.9,10.9L33.5,9.7L33.8,8.6L35,9L36,9.1L35.8,8L36.2,6.1L37.7,6.3L38.6,7L39.7,6.9L40.7,5.4L42.6,5L43.9,4.8L46.1,4.4L47.5,4L47.4,5.4L48.1,6.4L48.9,7.7L50.3,8.1L51.6,8.4L54,8.9L55.2,9L57.5,9.4L56.6,10.4L55.5,11.3L56.1,12.3L57.1,12.8L56.1,14L56.9,14.7L56.7,15.9L57.6,16.6L58.4,17.4L57.6,18.2L57,16.5L56,17.1L54.3,16.5L53.1,17.8L51.3,18.6L50.4,19.1L49.2,19.3L48.1,19.5L47.8,21.5L48.9,23.3L49.8,24L49.4,25.1L48.2,25.3L48,26.3L48.4,29L48.9,30.9L49.5,31.7L50.9,33L52.3,33.6L54.9,35.8L56.3,36.4L57.5,38.4L58.2,40.3L59,43.3L59.5,44.7L60.7,46.4L63,48.7L65.2,50.4L67.1,51.4L68.7,51.6L72.4,51.4L73.7,51.8L73.6,53L72,54.2L72.7,55.8L76.2,57.6L79.8,59.1L81,59.8L82.3,61L85.4,62.6L87.9,65.1L88.8,66.4L88.9,67.4L88.5,68.4L88,69.8L86.2,68.8L84.8,65.9L82.3,65.6L80.9,64.8L80.4,63.9L78.7,64.3L77.9,65.5L77,67.1L76.1,69.5L76.5,71.4L78,71.9L79.2,72.7L79.9,73.6L80,75.6L80.3,76.8L78.8,77.3L77.6,77.7L76.6,78.5L76.4,81L74.5,83.1L73.6,84.4L73,85.7L70.8,85.7L70.3,83.7L71.4,82.6L72,81.1L71.8,80L72.4,79.2L73.9,78.8L74,77.3L73.1,75.6L72.7,73.8L71.6,71.5L71,69.4L70.6,68.4L68.6,67.8L65.7,66.2L65.9,65L65.4,63.5L64.5,62.5L63.5,62.7L62,63.1L62.5,62L61.5,61.3L60.4,61.2L58.5,58.5L57.7,57.6L56.6,57.6L55.3,57.2L54.1,57.2L53.1,57L51.9,56.1L50.5,55.5L47.7,52.5L46.8,51.4L45.1,50.1L44,48.3L43,47.7L41.7,47.1L40.7,47.4L40.9,46.1L39.4,44.3L38.5,43.7L37.9,42.5L36.6,42.3L36.7,40.7L36.2,38.6L35.3,37.3L34.8,34.3L33.5,32.7L31.4,32L28.6,30L26.2,29.2L25.1,29L23.7,29.7L22,31.7L20.6,33.6L18.3,34.7L16.8,35L16.9,33.7L17.8,32.6L17.7,31.4L16,31.7L14.5,31.1L13.3,30.3L12.7,29.3L12.5,28.2L13.1,27.1L13.7,26.3L13.5,25.3L12.2,24.8L11.5,23.5L11.5,22.4L13.4,21.7L14.3,20.5L13.6,19L12.7,17.4L12.1,16.4L13.1,15.6ZM35.8,43.2L36,44.5L34.6,44.3L35.6,43.5ZM69.8,83.3L69.4,84.3L67.6,87L67.3,88.1L66.9,89.1L66.7,90.3L67.5,91.4L67.9,92.6L67.3,94L66.7,95.2L65.3,95.7L63.5,95.3L61.9,93.7L60.4,92.6L58.9,92.6L56.8,91.3L55.3,90.6L54.4,89.7L53.2,89.3L52.1,88.7L50.9,88.7L49.8,87.9L49.2,86.7L49.5,85.7L49.9,84.7L51,84L51.9,84.6L53.2,84.5L54,83.6L55.2,83.7L56.1,84.3L57.4,85.2L59.1,85L61.4,85L62.8,84.8L64.3,83.9L65.9,83.8L67.2,83.8L68.3,83.4L69.3,82.7ZM30.8,60.7L31.9,63.5L31.6,64.8L30.9,66L31.2,67.5L31.2,68.9L30.7,73.8L30.3,75.4L29.2,75.3L28,75L27,74.7L26.8,76.4L25.9,77.5L24.8,77.4L23.7,76.5L22.8,75L22.7,72.7L23.1,71.3L23.6,70.2L23.3,69.1L22.8,67.9L23.2,65.7L22.6,64.5L22,63.5L21.3,62.7L21.3,61.6L21.6,60.4L22.5,61L23.8,60.9L25.5,60.1L26.6,58.7L27.7,58L29,57.9L29.9,58.7L30.7,59.5Z";
function flags() {
  const id = U("fl");
  let o = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1D3B52"/><stop offset="1" stop-color="#0C1C28"/></linearGradient><radialGradient id="${id}s" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#12404C"/><stop offset="1" stop-color="#0A2530"/></radialGradient></defs><rect width="400" height="400" fill="url(#${id})"/>`;
  o += glowAt(150, 150, 170, "#C8F53B", 0.14, 40);
  // the Daily panel with Italy's outline
  const px = 22, py = 22, pw = 240, ph = 240;
  o += `<rect x="${px}" y="${py + 5}" width="${pw}" height="${ph}" rx="26" fill="#02121A" opacity=".5"/><rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="26" fill="url(#${id}s)"/><rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="26" fill="none" stroke="#1FD1C1" stroke-opacity=".3" stroke-width="3"/>`;
  o += `<g transform="translate(${px + 18} ${py + 18}) scale(2.04)"><path d="${ITALY_PATH}" fill="#C8F53B" stroke="#E8FFB0" stroke-width=".5" stroke-linejoin="round"/></g>`;
  // guess rows: name bar, closeness bar, arrow
  const arrow = (cx, cy, deg) => `<g transform="translate(${cx} ${cy}) rotate(${deg})"><path d="M0 -11 L8 -1 L3 -1 L3 10 L-3 10 L-3 -1 L-8 -1 Z" fill="#EEF6EE"/></g>`;
  [[0.62, 135], [0.88, 200]].forEach(([p, deg], i) => {
    const y = 284 + i * 50, x = 22, w = 356;
    o += `<rect x="${x}" y="${y + 3}" width="${w}" height="40" rx="10" fill="#02121A" opacity=".45"/><rect x="${x}" y="${y}" width="${w}" height="40" rx="10" fill="#2A3A47"/>`;
    o += `<rect x="${x + 14}" y="${y + 14}" width="${110 - i * 24}" height="12" rx="6" fill="#EEF6EE" opacity=".55"/>`;
    o += `<rect x="${x + 150}" y="${y + 14}" width="58" height="12" rx="6" fill="#EEF6EE" opacity=".3"/>`;
    o += arrow(x + 236, y + 20, deg);
    o += `<rect x="${x + 262}" y="${y + 9}" width="82" height="22" rx="6" fill="#0E2A36"/><rect x="${x + 262}" y="${y + 9}" width="${82 * p}" height="22" rx="6" fill="#1FD1C1" opacity=".75"/>`;
  });
  // a quiz flag card: Japan, answered right
  const fx = 238, fy = 150, fw = 140, fh = 105;
  o += `<g transform="rotate(8 ${fx + fw / 2} ${fy + fh / 2})">`;
  o += `<rect x="${fx - 8}" y="${fy - 2}" width="${fw + 16}" height="${fh + 16}" rx="14" fill="#02121A" opacity=".45"/>`;
  o += `<rect x="${fx - 8}" y="${fy - 8}" width="${fw + 16}" height="${fh + 16}" rx="14" fill="#F6F3EA"/><rect x="${fx - 12}" y="${fy - 12}" width="${fw + 24}" height="${fh + 24}" rx="17" fill="none" stroke="#C8F53B" stroke-width="5"/>`;
  o += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="4" fill="#FFFFFF" stroke="#00000022"/><circle cx="${fx + fw / 2}" cy="${fy + fh / 2}" r="${fh * 0.3}" fill="#BC002D"/>`;
  o += `</g>`;
  o += sparkle(380, 140, 9, "#E8FFB0", 0.95) + sparkle(232, 140, 7, "#fff", 0.9) + sparkle(56, 40, 6, "#E8FFB0", 0.8);
  return o;
}

/* ---------- Map Quiz: the game's own Europe map, close on Italy just found with a tap, France and Greece found earlier ---------- */
const MAPQ = {"c":{"gb":"M22,72L21,74L17,75L15,76L12,78L7,78L4,75L2,73L0,74L-2,74L-4,74L-3,72L-2,71L-5,71L-6,69L-9,69L-12,71L-15,72L-19,70L-20,67L-21,65L-20,64L-18,62L-15,61L-9,58L-6,57L-4,55L-2,53L-2,51L-1,49L0,47L-1,45L-1,43L-1,41L-2,40L-2,37L-4,37L-6,37L-8,38L-10,40L-11,39L-9,36L-7,34L-6,32L-2,28L3,26L6,26L8,26L10,25L11,25L15,27L14,23L16,23L18,26L21,26L19,25L17,24L16,20L16,18L17,16L18,14L16,13L16,11L16,9L18,7L19,5L19,2L17,1L15,3L11,0L10,-2L7,-7L7,-10L9,-16L12,-20L16,-21L10,-22L8,-21L6,-20L4,-19L2,-17L-1,-16L-3,-17L-4,-18L-7,-16L-9,-16L-11,-16L-14,-18L-15,-16L-15,-14L-17,-16L-19,-18L-20,-20L-20,-22L-18,-22L-16,-27L-13,-33L-12,-35L-11,-37L-12,-39L-15,-43L-15,-46L-15,-49L-14,-50L-10,-50L-11,-51L-14,-54L-13,-57L-14,-56L-16,-53L-18,-52L-20,-50L-21,-52L-21,-54L-20,-56L-17,-59L-18,-58L-22,-55L-23,-53L-24,-51L-23,-47L-23,-45L-26,-34L-28,-32L-30,-33L-29,-36L-28,-41L-27,-44L-25,-46L-27,-47L-27,-54L-26,-56L-26,-60L-25,-63L-24,-65L-23,-68L-22,-69L-22,-71L-21,-73L-20,-75L-26,-70L-28,-68L-30,-69L-31,-69L-33,-71L-33,-73L-36,-74L-34,-76L-32,-76L-29,-78L-31,-80L-29,-82L-27,-86L-26,-90L-27,-92L-30,-95L-31,-96L-30,-98L-27,-100L-28,-101L-29,-103L-28,-107L-27,-110L-23,-110L-19,-110L-23,-116L-23,-119L-23,-121L-21,-122L-18,-122L-17,-124L-18,-125L-18,-127L-18,-130L-17,-132L-16,-133L-14,-132L-12,-130L-9,-132L-7,-130L-3,-132L2,-132L6,-134L9,-134L12,-135L16,-134L15,-131L15,-128L14,-126L13,-124L10,-122L4,-116L0,-113L-1,-109L2,-109L2,-107L-1,-104L-2,-101L0,-101L2,-101L6,-103L10,-105L12,-105L15,-104L18,-104L19,-104L30,-104L32,-105L34,-104L36,-102L37,-98L36,-96L35,-94L33,-91L33,-88L29,-79L26,-75L25,-72L24,-69L22,-68L21,-67L16,-66L13,-64L12,-63L13,-63L15,-64L19,-64L23,-62L22,-60L21,-58L17,-58L14,-55L12,-54L11,-53L9,-53L5,-54L4,-55L5,-54L7,-53L16,-51L20,-53L24,-53L31,-49L33,-47L36,-43L38,-41L39,-40L40,-37L42,-30L43,-23L46,-16L46,-14L48,-13L54,-9L56,-8L59,-5L61,-2L63,1L66,3L65,4L64,6L64,8L65,10L67,14L69,17L67,17L64,15L63,14L59,14L58,14L59,15L62,15L69,21L72,25L73,30L72,32L71,34L69,35L68,37L72,40L74,39L76,36L79,35L81,35L83,36L85,36L89,37L90,38L95,41L96,44L97,46L97,49L96,52L95,54L94,58L93,60L91,62L89,63L89,65L89,66L87,68L83,67L80,70L82,71L82,74L81,75L79,75L77,75L74,77L76,76L78,78L82,80L84,80L88,79L90,79L91,81L91,84L85,88L84,90L80,91L79,92L76,93L74,94L72,95L71,95L64,94L60,94L54,95L50,94L48,93L46,93L43,92L45,94L42,96L39,96L36,97L33,96L34,99L28,99L26,100L24,99L23,98L21,97L18,96L17,97L10,99L9,101L8,104L7,107L5,109L4,110L2,108L-2,106L-3,105L-5,106L-8,107L-12,108L-14,109L-17,111L-19,115L-21,115L-22,113L-24,113L-26,113L-28,114L-26,110L-23,109L-19,106L-18,104L-16,102L-14,100L-10,95L-9,92L-9,90L-5,88L-3,84L3,83L7,83L10,84L12,84L14,84L16,82L19,78L20,76L22,75L24,73L26,69L25,70ZM-3,26L-1,26L-3,28L-5,30L-6,31L-8,30L-9,27L-10,24L-8,23L-5,23ZM49,97L48,98L46,100L42,98L44,96L48,96Z","ch":"M227,179L229,180L229,182L227,185L227,187L227,189L228,190L231,191L233,192L233,193L235,194L238,195L241,192L243,194L242,198L242,200L243,202L240,202L239,201L237,202L236,204L237,206L237,209L235,208L233,207L229,209L227,209L226,206L224,204L223,207L223,209L222,211L220,214L218,216L219,218L219,220L217,219L215,216L216,215L212,213L211,212L209,210L209,206L208,205L207,206L206,208L203,210L204,212L202,215L199,217L195,217L192,217L190,218L187,219L185,217L184,216L182,214L181,212L182,209L181,207L178,206L175,206L174,207L172,208L173,210L171,211L170,213L168,211L170,209L170,207L169,206L170,204L171,201L173,199L175,198L175,196L175,194L179,192L180,190L182,188L184,185L185,183L183,182L184,180L186,180L188,180L189,181L192,180L193,178L195,177L200,178L203,177L205,177L207,177L210,176L211,175L209,176L209,174L211,172L214,174L216,175L221,175L224,177Z","es":"M94,383L91,383L91,381L92,382L94,382ZM120,359L122,360L123,359L125,359L125,362L124,364L123,366L122,368L120,369L116,368L114,368L113,365L112,364L109,366L108,364L107,363L114,357L116,356L120,355L121,357ZM139,358L134,355L132,355L132,353L135,352L138,353L140,356ZM92,378L91,379L88,379L88,376L90,374L94,373L95,375L92,377ZM37,277L38,279L40,280L42,281L44,282L43,284L43,286L45,285L48,286L52,288L53,288L57,291L59,291L62,291L64,292L66,294L71,293L72,294L76,294L78,294L78,291L80,291L84,292L86,293L88,293L90,294L91,296L91,298L92,300L94,299L95,298L98,299L100,301L102,301L104,300L107,301L110,302L112,301L115,300L117,299L120,300L122,301L123,303L121,304L120,306L121,307L122,311L120,313L118,315L106,322L103,325L94,328L87,330L85,331L81,334L79,336L82,338L79,340L77,341L73,347L70,352L68,354L66,357L62,365L62,367L64,375L65,377L67,378L70,380L70,382L66,385L61,388L58,391L58,393L56,394L56,398L55,400L54,402L55,405L53,406L51,407L45,407L40,410L37,414L35,420L32,423L28,422L26,422L24,423L22,424L20,425L18,424L14,424L12,424L10,425L7,424L3,424L-6,424L-8,426L-11,429L-16,429L-20,431L-22,435L-23,437L-25,438L-26,439L-30,438L-33,436L-36,433L-37,431L-38,429L-40,426L-41,424L-39,422L-42,420L-48,414L-53,414L-57,415L-58,410L-59,408L-58,403L-57,402L-55,399L-54,397L-52,397L-50,395L-52,394L-56,388L-56,385L-55,384L-54,381L-53,380L-51,378L-51,376L-51,374L-53,373L-56,369L-56,366L-58,364L-59,362L-52,361L-50,359L-49,356L-49,354L-51,351L-51,350L-48,348L-48,345L-48,344L-48,340L-48,337L-48,335L-49,332L-47,330L-45,327L-43,325L-40,324L-38,322L-37,320L-39,318L-42,317L-43,314L-43,312L-44,311L-47,311L-51,311L-53,310L-54,312L-57,313L-59,313L-61,313L-66,312L-67,313L-69,314L-71,312L-69,309L-71,307L-73,307L-76,308L-79,309L-80,311L-82,307L-80,305L-79,303L-81,303L-80,302L-80,300L-81,297L-81,295L-84,296L-85,295L-83,292L-85,291L-86,290L-88,287L-87,283L-86,282L-82,279L-78,280L-76,279L-74,278L-71,277L-72,274L-70,272L-67,271L-65,270L-62,269L-60,270L-57,271L-55,273L-51,274L-49,273L-44,273L-42,273L-37,273L-35,273L-31,272L-28,273L-22,274L-19,275L-9,277L-5,277L0,276L2,275L4,276L7,275L10,276L16,278L18,277L23,277L28,279L30,279L34,279L36,278Z","sk":"M446,140L445,142L444,145L443,148L442,150L439,152L439,157L433,158L432,157L430,155L429,154L427,153L423,154L421,154L418,153L414,153L412,154L409,159L406,161L402,163L400,163L398,162L396,161L395,163L391,165L385,166L383,167L382,168L383,170L378,172L372,173L369,173L366,173L364,172L361,170L358,167L356,166L354,165L352,162L351,157L351,154L352,152L353,150L354,147L355,146L358,145L361,146L363,146L366,144L367,143L368,142L371,140L371,138L372,137L372,135L376,133L377,131L379,130L381,129L383,128L386,129L386,131L389,131L391,128L393,127L396,128L396,130L399,131L400,133L399,135L401,136L404,137L405,134L407,133L410,132L411,131L414,131L416,132L418,133L420,133L422,131L424,130L426,130L431,131L435,133L436,134L437,136L440,138L445,139Z","si":"M345,204L343,203L342,203L340,207L338,207L336,209L334,210L331,211L330,212L330,215L331,216L331,218L327,221L324,223L325,224L324,227L325,229L323,230L321,229L319,228L317,229L315,228L313,226L312,225L311,226L310,228L307,228L305,228L302,228L301,229L296,229L298,226L300,226L300,224L298,222L296,221L296,217L294,217L295,214L296,213L295,211L293,211L292,208L294,207L295,206L298,203L300,204L303,204L307,205L310,206L312,206L314,205L315,204L317,202L318,201L323,200L327,201L328,200L330,199L332,199L335,200L336,197L338,195L341,195L341,197L343,200L343,201L345,203Z","rs":"M449,258L448,259L447,262L445,263L444,264L443,267L443,269L444,271L445,275L446,276L449,278L451,280L453,282L453,285L451,286L449,290L446,290L445,290L445,292L444,295L445,297L446,300L444,302L443,302L439,302L437,302L434,303L433,304L431,304L429,302L430,301L432,296L432,294L427,292L427,291L426,290L424,289L422,286L421,285L420,284L418,283L417,281L415,282L414,284L414,286L411,288L412,290L409,291L408,288L406,288L402,285L400,284L398,283L396,282L394,279L392,277L390,276L391,273L393,273L394,274L395,272L393,267L391,265L392,264L394,264L396,264L396,262L394,260L392,258L390,257L389,255L389,252L390,249L391,247L392,245L393,243L391,242L389,242L387,243L388,241L388,237L389,235L392,236L393,235L391,234L388,232L387,231L387,229L386,227L386,224L385,222L384,220L385,218L387,217L389,216L391,216L393,215L396,212L399,212L401,213L406,213L408,215L409,217L412,219L414,221L416,222L416,224L416,226L416,228L418,230L419,231L421,232L424,234L427,235L428,237L427,238L427,241L428,241L429,243L427,243L429,245L431,247L433,248L435,248L437,249L438,251L440,250L443,248L445,247L448,248L449,249L447,250L445,252L446,255L448,256L449,258Z","sm":"M277,266L276,265L277,264Z","ru":"M419,-31L418,-28L413,-22L416,-21L418,-20L420,-20L423,-21L424,-26L424,-30L427,-31L430,-28L432,-27L435,-26L438,-24L443,-25L446,-24L448,-22L449,-21L451,-19L449,-12L448,-10L448,-8L449,-5L440,-4L431,-4L423,-5L415,-5L407,-6L402,-6L397,-7L399,-9L401,-12L402,-15L403,-18L403,-20L405,-21L410,-21L412,-23L415,-26L418,-30L418,-31Z","ro":"M541,229L543,232L545,233L551,234L552,233L555,232L558,230L561,230L564,231L566,233L566,234L566,236L565,241L564,244L555,246L556,243L556,241L554,240L553,242L553,245L552,246L552,249L551,250L550,255L549,257L549,264L548,268L545,270L542,269L539,268L537,266L536,264L533,265L530,263L528,263L523,260L518,260L512,262L508,264L503,267L501,269L499,270L496,271L490,271L484,270L478,268L474,269L470,269L463,267L458,267L452,268L451,266L452,264L454,263L453,261L450,259L448,257L447,256L445,253L446,251L449,251L448,248L445,247L443,248L440,250L438,251L437,249L435,248L433,248L431,247L429,245L426,244L428,243L429,242L427,241L427,240L428,237L427,236L424,234L423,233L421,232L419,231L418,230L417,229L417,227L416,224L416,222L414,221L413,219L411,218L408,215L407,213L412,212L414,213L415,212L417,210L421,210L422,209L423,208L425,206L424,204L425,202L427,200L429,199L428,197L430,195L431,193L431,191L433,188L435,184L436,183L437,179L439,178L440,176L441,174L443,173L445,172L448,172L451,169L455,167L456,165L461,167L464,167L471,168L474,169L475,169L477,168L479,168L480,168L482,170L485,173L487,174L489,173L490,171L495,169L499,168L503,168L507,167L508,165L509,162L512,161L514,161L516,160L519,162L521,163L522,166L524,168L525,171L526,174L527,176L529,178L530,180L531,183L533,185L534,186L535,189L537,191L539,192L540,197L541,199L542,200L542,204L541,208L540,213L540,217L540,219L540,221L540,223L539,225L540,228Z","pl":"M464,75L465,77L465,80L466,82L468,86L470,89L470,91L472,93L470,94L471,96L472,99L472,102L471,104L466,106L465,107L462,110L461,111L458,114L454,118L453,120L452,122L449,126L448,128L449,132L449,135L450,138L451,139L449,140L447,139L445,139L440,138L437,136L436,134L435,133L432,132L426,130L424,130L422,131L420,133L418,133L416,132L414,131L411,131L410,132L407,133L405,134L404,137L402,136L400,136L400,134L400,132L398,131L396,128L395,127L392,128L389,131L386,131L386,129L384,128L383,126L380,122L379,119L376,117L373,116L371,116L370,116L368,116L366,115L364,113L363,112L365,110L365,108L362,109L356,106L353,105L351,104L352,106L353,109L351,110L349,111L348,113L344,109L342,106L340,105L340,104L342,102L343,100L342,99L341,98L337,99L335,98L333,97L332,96L327,95L325,93L324,90L321,89L319,89L319,91L318,93L318,89L319,87L320,82L319,79L318,77L315,75L315,72L314,70L313,68L313,67L314,65L315,61L314,59L314,56L313,55L312,52L312,50L313,48L311,44L307,41L305,38L305,36L306,35L307,34L309,32L309,29L310,27L308,19L307,17L307,15L311,16L312,17L312,15L312,11L308,10L306,10L306,8L309,8L315,6L324,2L334,-1L337,-1L339,-2L341,-4L342,-6L346,-10L351,-11L353,-12L357,-15L367,-17L371,-18L375,-18L379,-16L382,-13L378,-15L380,-8L381,-6L384,-4L386,-4L393,-5L396,-6L402,-6L407,-6L415,-5L423,-5L431,-4L440,-4L449,-4L451,-5L453,-4L454,-2L457,-2L459,-1L460,1L461,2L462,4L462,6L464,18L467,27L468,31L469,34L469,37L469,40L469,43L462,47L459,50L457,53L457,55L459,56L462,58L464,59L465,61L465,63L464,65L464,67L463,70L463,72Z","nl":"M168,96L166,96L164,96L162,94L164,91L165,87L165,85L161,84L160,82L156,82L155,82L153,80L152,78L151,77L149,78L148,76L145,78L143,77L141,78L141,79L140,79L137,78L135,77L131,78L129,77L128,77L125,75L127,73L130,73L133,74L137,77L139,76L137,75L136,74L135,73L138,73L137,71L134,67L135,64L136,62L138,61L141,57L143,54L144,50L146,40L146,38L147,36L149,37L152,36L157,32L159,29L160,27L166,24L169,23L174,23L178,22L182,22L183,24L184,25L186,26L188,27L188,29L188,35L187,38L186,42L185,44L181,45L180,47L181,49L184,50L186,52L185,55L184,56L182,58L181,59L182,63L180,65L177,66L175,66L173,66L171,65L168,67L167,69L169,71L170,73L170,74L171,76L171,78L169,83L170,85L167,88L166,89L167,90L169,92ZM138,79L137,81L135,82L133,84L131,83L129,82L127,82L126,83L124,81L124,79L128,78L130,79L132,80L135,78L136,80ZM174,20L171,21L173,20ZM167,22L164,22L166,21ZM153,26L150,28L152,26ZM157,24L154,24L158,22L161,22ZM149,33L148,35L147,32L149,29ZM134,69L135,71L134,72L131,70L129,70L131,69Z","me":"M390,274L390,276L394,279L396,282L398,283L400,284L402,285L406,288L408,288L409,290L407,291L406,292L404,294L405,297L402,298L400,299L399,296L398,295L397,297L396,298L394,300L393,302L392,304L391,306L393,308L392,311L390,311L389,308L385,304L380,301L379,300L378,299L377,297L379,296L378,292L377,288L380,286L380,284L381,282L382,280L384,279L386,280L387,279L386,277L386,274L388,275Z","mk":"M430,304L433,304L435,302L438,303L441,302L442,302L445,306L447,307L448,308L450,309L452,313L454,315L453,318L453,324L450,325L449,328L447,329L445,329L441,329L439,329L437,329L433,333L431,334L428,334L426,335L423,335L420,335L418,334L416,334L414,331L413,329L412,326L412,323L411,320L412,318L412,316L413,313L415,313L416,309L421,306L424,307L426,305Z","lu":"M170,112L170,115L170,116L172,118L174,120L176,121L176,123L175,125L174,128L174,130L171,129L169,130L167,130L165,128L165,126L166,125L165,123L163,121L164,118L165,115L166,113L168,111L170,112Z","li":"M228,190L227,189L227,187L227,185L228,187L228,190Z","it":"M185,218L187,219L190,218L192,217L194,217L198,218L202,216L204,212L203,210L206,208L207,206L208,205L209,206L209,209L211,212L212,213L215,214L215,216L217,218L218,220L219,219L218,216L219,215L222,211L223,209L223,207L223,205L225,204L227,208L228,209L232,208L234,207L236,210L237,209L237,207L236,205L236,203L238,201L240,202L243,203L243,201L242,198L243,195L245,195L247,195L248,197L251,197L253,195L254,193L256,192L259,192L263,192L265,192L268,191L272,190L271,192L273,196L274,198L277,200L279,200L281,200L282,201L288,202L292,202L294,203L298,203L295,206L294,207L292,208L292,211L295,211L296,212L295,214L294,215L296,217L295,220L297,221L300,224L300,225L299,226L296,222L294,223L289,222L288,223L286,225L284,226L282,227L279,228L277,229L278,227L275,228L274,229L273,231L273,234L276,239L278,241L277,242L275,245L273,247L274,254L276,258L277,260L281,264L284,266L291,271L294,273L297,278L299,283L301,290L303,294L306,298L312,304L317,308L322,311L326,312L336,311L337,311L339,312L339,314L337,316L335,318L334,321L336,322L345,327L355,331L358,333L361,336L369,340L370,342L375,346L377,349L378,352L377,354L376,356L376,358L373,357L371,356L368,348L361,347L357,345L357,343L353,343L352,344L350,347L347,351L345,357L345,360L346,362L350,363L353,366L355,368L355,373L356,376L355,378L352,377L349,378L346,380L346,382L346,387L345,389L341,392L339,396L338,397L337,399L332,399L330,397L330,394L331,392L333,391L334,387L334,384L336,382L337,382L339,381L340,377L338,375L337,373L336,368L334,362L332,357L331,354L329,353L326,353L324,353L318,349L319,346L318,344L318,342L317,340L313,340L310,340L310,338L308,336L305,336L303,335L300,329L298,327L295,327L292,326L290,326L287,327L286,325L283,323L280,322L272,314L270,311L266,308L263,303L260,301L257,300L255,301L255,298L251,293L249,291L248,289L246,288L244,288L244,285L244,284L243,278L241,275L239,267L238,265L236,263L231,261L223,256L217,254L214,254L211,256L207,260L203,266L202,267L197,268L193,269L193,267L195,264L196,263L196,260L191,261L187,259L184,257L183,256L183,254L182,252L184,249L185,247L185,244L183,243L182,243L180,241L179,238L180,237L181,237L185,235L186,234L187,232L187,230L185,228L184,226L183,224L182,223L181,221L184,219ZM277,266L277,264L276,265ZM242,290L242,292L239,293L237,292L239,291L241,291ZM329,393L328,395L323,402L322,405L322,407L321,411L323,413L322,414L323,416L324,417L322,420L321,422L321,424L319,425L317,424L316,425L313,424L311,423L309,419L307,418L305,416L303,416L301,416L299,416L296,413L292,411L290,410L289,408L286,408L284,407L282,407L280,406L278,404L277,402L277,399L278,396L280,395L281,394L283,396L285,396L286,396L288,393L291,393L292,395L294,395L297,397L299,398L302,397L303,397L307,397L310,396L311,396L313,396L315,394L317,394L319,394L321,394L323,393L325,393L328,391L330,392ZM229,335L230,336L232,342L232,344L229,348L230,351L230,354L230,356L229,368L228,370L228,372L225,372L223,371L221,372L219,371L219,375L218,377L216,378L214,378L212,377L210,374L209,371L209,370L208,366L209,364L209,362L209,360L211,359L211,358L209,356L209,353L210,351L210,348L209,346L208,344L207,342L206,341L205,337L205,335L207,335L210,336L211,335L213,334L216,333L218,330L220,329L222,327L223,328L226,329L228,331L228,334ZM210,374L209,377L208,375L209,374Z","hu":"M439,157L441,156L442,159L443,160L446,162L447,163L448,164L451,165L451,168L448,172L445,172L443,173L441,174L440,176L439,178L437,179L437,182L435,183L433,188L432,190L431,192L430,195L428,197L429,199L427,200L425,202L424,204L425,206L423,208L421,210L417,210L416,211L414,213L412,212L408,213L406,213L402,212L399,212L397,212L394,214L392,215L390,216L388,216L385,218L382,219L379,221L377,222L375,222L369,222L366,221L365,220L363,218L360,217L358,216L357,214L355,213L354,212L352,210L351,208L349,206L346,204L343,201L343,200L341,197L341,195L338,195L340,192L342,192L344,191L344,189L343,186L343,183L345,182L347,181L348,178L347,177L343,175L345,174L347,173L349,175L352,174L354,173L353,171L354,169L355,167L358,167L361,170L364,172L366,173L369,173L372,173L378,172L382,172L383,170L382,168L383,167L385,166L391,165L394,164L396,161L398,162L400,163L402,164L406,161L409,159L411,154L414,153L418,153L420,154L423,154L427,153L429,154L430,155L432,157L439,157Z","gr":"M414,389L414,392L417,394L414,395L412,394L410,393L410,390L413,389ZM418,402L420,404L417,405L415,403L414,401L415,399L416,401ZM415,384L413,385L413,381L415,379L415,384ZM416,390L414,389L416,390ZM405,367L403,367L401,366L400,363L397,360L398,359L401,358L402,360L402,362L402,365L404,366ZM510,316L511,316L512,318L514,321L515,323L513,324L510,327L510,329L510,331L510,333L508,335L506,338L504,337L502,336L496,335L493,333L489,332L487,333L484,335L482,335L480,334L477,334L474,337L472,338L470,338L467,338L466,339L468,342L468,345L471,345L474,347L476,349L476,351L474,349L473,348L472,348L469,346L468,346L466,347L468,350L469,351L471,354L470,355L468,354L465,349L461,348L461,352L465,355L460,354L459,352L459,349L455,348L452,345L451,343L452,341L451,341L448,343L448,346L447,348L447,352L447,353L451,359L452,362L453,364L456,365L458,368L459,370L459,372L457,374L456,373L457,371L454,369L451,370L452,372L453,375L455,375L453,377L450,378L448,378L450,380L454,382L456,383L458,383L460,386L463,387L465,390L468,390L470,392L471,394L471,398L472,401L472,404L468,402L466,400L464,397L461,398L457,398L455,399L456,402L457,406L460,406L461,407L462,409L458,411L455,411L454,408L451,407L450,406L450,410L451,412L454,418L455,422L455,423L454,426L456,428L456,430L455,429L451,425L450,423L447,423L445,428L445,430L443,429L443,426L441,421L439,419L438,418L436,419L436,421L436,423L433,422L430,417L430,414L432,412L432,410L430,407L427,405L426,404L425,402L424,401L422,400L425,397L427,393L429,394L431,394L433,392L434,390L436,391L441,393L446,395L449,396L450,398L452,398L452,396L456,396L457,395L455,393L453,393L451,392L447,390L444,388L442,390L441,390L436,389L434,390L431,390L428,391L427,389L423,390L421,387L420,383L418,381L416,380L416,378L418,377L421,378L423,376L421,375L419,375L416,376L413,373L411,370L408,369L407,364L405,362L403,360L406,362L408,361L408,359L410,358L409,355L410,354L411,353L414,352L415,349L416,347L417,344L419,343L420,342L420,338L420,335L422,335L426,335L428,334L430,335L433,333L436,330L439,329L441,329L444,329L447,329L449,328L450,325L451,325L454,325L456,325L458,323L460,323L463,323L464,323L467,323L469,322L471,322L474,320L477,320L479,320L480,322L482,323L484,324L487,324L490,325L492,327L494,326L496,325L498,325L500,325L503,325L505,324L507,322L507,320L506,318L506,316L508,315Z","de":"M227,179L224,177L222,175L216,175L215,174L212,173L210,173L208,175L211,175L210,176L207,177L205,177L203,177L200,178L197,178L194,177L194,175L194,172L195,169L195,167L195,163L197,160L198,156L198,153L199,151L200,149L204,145L204,142L202,141L198,140L195,140L192,138L190,138L188,138L186,138L185,137L183,136L181,138L178,134L177,131L176,130L174,128L174,126L176,124L176,122L174,120L172,118L170,116L170,115L170,113L171,110L174,107L174,105L173,103L172,102L172,100L171,99L168,96L169,92L167,90L166,88L170,85L169,83L171,80L171,77L170,74L170,73L169,71L167,69L168,67L171,65L173,66L175,66L177,66L180,65L182,63L180,61L182,59L184,56L185,55L185,53L185,51L182,50L180,48L180,46L185,45L186,42L187,38L188,36L188,29L188,27L186,24L186,21L187,19L188,16L195,15L202,15L204,19L204,21L205,22L206,20L207,18L209,19L210,23L211,19L210,16L211,13L211,11L217,11L222,10L224,12L228,18L230,19L232,19L229,18L224,10L222,9L220,9L218,8L217,6L217,-1L215,-3L213,-2L212,-4L216,-6L218,-7L218,-9L216,-11L215,-14L213,-17L213,-20L216,-20L222,-18L224,-17L227,-18L229,-18L231,-18L233,-16L236,-13L236,-10L234,-9L233,-7L238,-8L239,-5L241,-6L248,-3L251,-4L253,-2L252,1L249,4L250,6L254,6L259,8L264,3L266,2L271,1L272,0L274,-2L275,-4L279,-7L282,-6L284,-6L286,-6L288,-2L293,2L298,2L300,6L300,10L302,12L307,14L307,17L308,19L310,27L309,28L309,32L307,34L306,35L305,36L305,38L307,41L311,44L313,48L312,50L312,52L313,55L314,56L314,59L315,61L314,63L313,67L313,68L314,70L315,72L314,74L318,77L319,79L320,82L319,87L318,89L316,93L315,94L314,94L313,91L312,89L309,88L307,89L309,91L306,93L304,94L302,94L301,96L298,97L295,97L294,99L291,99L290,100L289,102L286,103L285,105L284,104L282,104L280,105L277,106L275,108L274,110L272,108L271,110L272,113L274,114L275,116L277,117L278,118L276,121L275,122L277,124L278,127L280,130L282,132L284,133L286,135L288,137L290,139L291,140L292,142L295,142L297,145L299,146L299,149L299,151L298,153L294,152L293,157L291,158L289,159L287,160L284,162L283,163L282,164L283,167L285,170L285,172L284,173L286,174L287,175L286,177L286,179L284,179L282,177L280,175L279,175L276,175L273,174L272,176L264,177L262,178L260,179L257,181L256,181L253,182L251,181L250,179L248,179L243,178L242,181L241,184L238,185L239,183L237,182L236,180L233,178L231,177L229,179L228,178ZM298,-5L298,-3L296,-3L294,-3L293,-1L289,-3L288,-5L289,-8L290,-10L290,-12L291,-14L293,-12L296,-10L296,-8L296,-6ZM306,8L306,10L303,10L301,10L301,8L301,6L300,5L300,3L303,5ZM257,-6L254,-6L252,-7L254,-9L256,-8L257,-6ZM207,-16L207,-20L208,-24L208,-22L208,-21L212,-20L208,-18ZM212,-14L209,-14L210,-16L211,-15Z","fr":"M227,291L226,295L227,296L228,306L226,310L225,316L224,318L223,322L222,323L218,321L217,321L215,319L216,317L215,316L214,314L214,311L212,311L213,310L213,307L212,306L212,304L212,302L212,300L214,297L215,296L218,295L220,294L222,293L224,293L224,291L224,288L225,286L226,287L226,290ZM195,177L193,178L192,180L189,181L188,180L186,180L184,180L183,182L185,183L184,185L182,188L180,190L179,192L176,193L175,196L175,198L173,199L171,201L170,204L170,207L170,209L168,211L170,213L171,211L173,210L172,209L174,207L175,206L178,206L181,206L181,208L181,212L182,214L184,216L185,217L184,219L182,221L181,222L183,224L184,226L185,228L187,230L187,232L186,234L185,235L182,237L180,237L179,238L180,241L182,243L183,243L185,244L185,247L184,249L183,250L183,253L183,254L184,257L187,259L190,260L195,260L196,261L196,263L195,264L194,266L193,268L192,270L189,271L188,272L183,277L180,278L179,281L178,282L173,284L170,285L165,285L163,283L158,282L157,279L155,279L152,278L152,277L150,277L148,278L145,278L141,276L138,276L136,274L133,274L131,276L122,282L120,285L118,289L118,291L119,296L121,299L118,299L116,299L113,300L112,302L107,301L104,300L102,301L100,301L98,299L96,298L96,296L94,295L92,296L90,294L88,293L86,293L84,292L80,291L78,291L78,294L76,294L74,294L72,294L67,294L65,293L63,291L61,291L58,291L55,289L53,288L52,288L48,286L46,285L44,286L43,284L44,282L42,281L41,280L38,280L37,278L40,277L42,274L45,263L46,250L48,248L49,247L48,246L47,248L47,236L48,232L49,227L51,229L53,231L54,233L56,238L58,240L56,238L55,231L54,229L52,227L48,224L47,222L48,222L50,222L49,221L49,218L48,211L48,209L46,208L44,208L37,204L35,199L33,196L32,195L33,191L32,189L30,188L31,186L33,185L35,185L37,186L34,184L28,185L25,184L25,182L26,180L24,179L22,179L21,179L21,177L19,176L17,177L16,176L14,174L11,174L8,173L2,171L-1,171L-4,172L-6,170L-7,168L-11,166L-9,164L-6,164L-7,161L-10,160L-7,159L-4,159L-6,158L-9,157L-12,158L-13,155L-12,153L-9,151L-1,149L2,149L5,149L8,147L9,146L13,146L17,147L20,152L22,153L26,150L32,150L34,152L35,149L37,151L43,151L41,146L41,136L39,133L37,129L36,126L36,124L39,124L40,124L44,123L46,124L46,126L46,129L48,131L51,131L54,132L58,132L64,134L67,133L70,131L74,130L72,130L69,128L69,126L70,123L78,119L83,118L88,116L91,113L93,110L94,109L94,96L94,94L95,92L97,91L99,89L108,87L110,89L111,92L112,94L114,96L115,97L118,95L120,96L122,98L122,100L123,102L126,102L128,103L129,107L131,106L134,107L135,107L137,109L137,111L138,113L137,115L137,117L141,117L144,117L146,116L146,113L148,112L148,117L149,120L149,121L151,121L153,123L155,124L157,126L159,127L162,128L163,128L165,128L167,130L169,130L171,129L174,130L176,130L177,131L178,134L180,137L182,136L184,136L185,138L188,138L190,138L192,138L194,139L198,140L202,141L203,142L204,144L200,149L199,151L198,153L198,156L197,160L195,163L195,165L195,169L194,172L194,175L194,177ZM47,218L47,220L46,219L44,217L46,216Z","dk":"M278,-46L278,-43L277,-41L276,-41L274,-40L273,-38L273,-36L274,-35L275,-34L276,-31L274,-30L270,-28L270,-25L270,-22L270,-20L270,-17L267,-16L265,-20L265,-22L264,-24L264,-26L263,-28L260,-29L257,-28L255,-32L255,-36L254,-38L254,-40L252,-42L252,-44L256,-44L258,-45L260,-49L260,-51L263,-51L264,-50L264,-47L264,-44L265,-43L266,-46L268,-47L268,-49L267,-51L270,-54L273,-56L274,-56L276,-56L278,-55L279,-53L278,-51ZM231,-18L229,-18L227,-18L224,-17L222,-18L217,-20L213,-20L213,-22L212,-24L211,-27L213,-27L213,-32L212,-35L208,-38L204,-40L205,-49L205,-52L204,-57L204,-62L204,-71L206,-71L210,-69L212,-68L214,-69L214,-71L217,-75L218,-76L221,-75L222,-74L222,-77L223,-83L220,-84L218,-83L216,-79L215,-74L212,-74L210,-72L208,-74L206,-75L206,-77L209,-82L212,-86L215,-86L218,-87L219,-88L224,-87L226,-88L228,-90L232,-98L235,-101L240,-102L244,-106L243,-103L243,-100L244,-97L244,-95L244,-90L243,-88L241,-83L240,-77L240,-71L242,-69L244,-68L250,-68L251,-66L250,-63L250,-61L248,-60L246,-58L242,-61L241,-59L239,-52L238,-48L236,-49L234,-48L236,-45L234,-44L232,-42L230,-39L228,-37L229,-35L229,-33L230,-30L229,-29L227,-26L226,-24L228,-24L230,-23L230,-21ZM258,-20L261,-18L263,-18L265,-16L265,-13L262,-13L260,-12L253,-16L253,-20L256,-21ZM248,-15L246,-18L247,-20L248,-22L250,-24L251,-27L251,-24L248,-17ZM278,-22L275,-22L272,-20L271,-21L273,-22L274,-25L276,-24L278,-23ZM243,-18L241,-18L239,-21L241,-20L244,-19ZM236,-19L235,-19L232,-20L231,-24L235,-22L236,-20Z","cz":"M384,128L381,129L379,130L377,131L372,135L372,137L371,138L371,140L369,141L367,143L366,144L363,146L361,146L358,145L356,145L354,147L353,150L352,152L351,149L349,149L346,147L344,147L342,148L340,148L337,148L333,145L331,145L329,144L326,142L324,142L323,143L320,142L318,146L316,147L314,150L314,152L312,151L310,151L306,152L303,152L302,149L300,148L299,146L297,145L295,142L293,143L292,141L291,139L288,137L286,135L284,133L282,132L280,131L278,127L277,125L276,123L276,121L278,119L277,117L275,116L274,114L272,113L271,110L270,108L273,109L274,111L275,108L277,106L278,105L281,105L284,104L286,104L289,102L290,100L291,99L294,99L295,97L298,97L301,96L302,94L304,94L306,93L309,92L308,90L307,88L311,89L312,90L313,93L315,94L318,93L319,92L319,89L321,89L324,90L324,92L325,94L327,95L330,96L333,97L334,98L336,99L341,98L342,99L343,101L341,103L340,104L341,106L344,109L346,112L348,113L350,111L353,109L352,106L351,105L353,105L356,106L360,109L362,109L364,108L365,110L363,111L364,113L366,114L367,116L370,116L371,115L373,116L376,117L378,118L379,120L380,122L383,126L384,128Z","hr":"M295,228L300,230L302,229L304,229L307,228L310,228L311,226L312,225L313,226L315,228L317,229L319,228L321,229L323,230L325,229L324,227L325,225L324,223L327,221L330,220L331,218L331,216L330,215L329,213L330,211L332,210L335,209L337,207L340,207L340,204L343,203L345,204L349,206L351,208L352,210L354,212L355,213L357,214L358,216L360,217L362,218L364,219L366,221L369,222L374,222L376,222L379,221L381,218L384,218L384,220L385,222L386,224L386,227L388,228L387,229L387,231L388,232L391,234L393,235L392,236L390,236L388,237L388,241L387,242L386,243L384,243L383,241L381,238L378,238L376,237L373,237L370,237L368,238L364,236L362,237L358,236L356,236L352,234L349,235L345,235L344,236L342,239L341,240L339,238L337,236L334,235L333,236L332,240L332,244L332,246L334,248L337,251L338,253L339,255L340,259L341,261L342,262L344,264L346,266L348,268L351,272L354,275L357,276L358,279L360,282L363,286L364,288L362,288L358,284L355,282L351,278L346,276L343,274L341,275L338,275L336,275L335,273L333,270L330,268L328,266L322,260L321,258L324,257L327,257L326,256L324,255L319,249L318,247L317,244L318,241L317,238L313,235L312,233L309,232L307,233L306,236L304,240L303,242L302,244L298,240L296,238L296,235L294,229ZM347,287L350,288L352,287L355,288L353,288L350,289L349,289ZM356,284L348,284L345,284L343,282L345,282L347,282L354,284ZM349,281L347,281L344,280L344,278L346,278L350,279ZM316,241L314,241L311,239L311,237L312,235L314,238ZM316,246L314,246L315,244ZM322,256L321,255L319,254L318,252L315,248L317,249L319,251L321,253L323,255ZM326,264L327,266L324,265ZM311,248L309,246L308,242L308,241L307,237L309,238L310,241L310,243L310,247ZM363,292L365,294L359,292ZM377,297L378,299L375,298L372,295L367,292L363,291L357,288L354,286L357,286L365,290L366,289L368,291L370,293L372,294L375,296Z","ba":"M390,274L387,274L386,275L387,279L386,280L384,279L382,280L381,282L380,283L380,286L378,287L377,290L379,294L378,296L376,296L372,294L370,293L368,291L366,289L364,289L363,288L364,287L360,282L358,280L358,277L354,275L351,272L348,269L346,266L344,264L342,262L341,261L340,259L339,255L338,253L337,251L334,248L332,246L332,244L332,240L333,236L334,235L337,236L339,238L341,240L342,239L344,236L345,235L349,235L352,234L355,236L357,236L361,237L364,236L367,238L369,237L372,237L375,237L377,238L381,238L382,239L383,242L386,243L389,242L391,242L393,243L392,245L391,247L390,249L389,251L389,254L389,257L392,258L394,260L396,262L396,264L394,264L392,264L391,265L393,267L395,271L395,273L393,273Z","be":"M138,79L141,80L141,78L143,76L144,78L147,76L148,78L150,78L152,77L152,78L153,80L155,82L156,82L158,82L160,83L164,85L165,86L164,89L162,93L162,94L164,96L166,96L168,96L170,98L172,100L171,101L173,103L174,105L174,107L171,110L170,112L168,111L166,113L165,115L164,118L163,120L164,122L166,125L165,126L163,128L162,128L159,127L157,126L155,124L153,123L151,121L149,121L149,120L149,118L149,112L146,113L146,116L144,117L141,117L137,117L137,115L138,113L137,111L135,107L134,107L131,106L129,107L128,104L126,102L123,102L122,100L122,98L121,96L120,95L116,96L114,96L112,94L111,92L111,90L110,88L117,82L121,80L124,79L124,81L126,83L127,82L129,82L132,83L135,82L137,81Z","at":"M227,185L229,182L229,180L230,178L233,178L235,179L237,181L238,182L238,185L241,184L242,181L243,178L246,178L250,179L251,181L253,182L254,182L257,181L260,179L262,178L264,177L272,176L272,174L275,175L277,176L279,175L280,175L282,177L284,179L285,180L286,177L287,175L286,174L284,173L285,172L285,170L283,167L282,165L283,163L284,162L287,160L289,159L291,158L293,157L293,153L297,154L299,152L299,149L301,148L303,152L306,152L309,152L311,151L314,152L314,150L316,148L318,147L319,142L320,142L323,143L324,142L326,142L329,144L331,145L333,145L337,148L340,148L342,148L344,147L346,147L348,148L350,149L352,151L352,153L351,156L352,162L354,165L355,167L354,169L353,171L354,173L352,174L351,174L347,173L345,174L343,175L347,177L348,178L346,181L344,182L344,185L344,188L344,190L343,192L340,192L338,195L336,197L336,199L332,199L330,199L328,200L327,201L323,200L319,201L318,201L316,203L314,205L312,206L310,206L307,205L304,205L301,204L298,204L294,203L292,202L288,202L282,201L281,200L279,200L277,200L275,199L273,196L272,193L272,191L268,191L265,192L263,192L261,192L256,192L254,193L253,195L252,197L251,197L249,197L247,195L245,195L243,195L242,193L238,195L235,194L233,193L233,192L231,191L229,190L228,188L228,185Z","ad":"M96,298L94,299L92,300L91,298L91,296L92,295L96,296L96,298Z","al":"M392,313L393,310L393,308L391,306L392,304L393,302L394,300L396,298L397,297L398,295L399,296L399,298L401,299L404,297L406,300L407,302L409,303L412,305L413,309L413,311L412,316L412,318L411,320L412,323L412,326L413,329L415,334L418,334L420,335L419,337L421,340L420,342L419,343L417,344L416,347L415,349L415,351L414,352L411,353L409,354L409,357L410,358L408,360L407,362L404,361L403,359L403,357L401,353L395,350L393,348L392,345L394,346L394,344L392,340L393,337L394,334L394,330L395,327L394,325L394,323L395,320L396,318L396,314L394,313Z"},"land":["M33,136L32,137L30,137L30,135L32,135Z","M25,129L24,130L23,130L24,128Z","M-7,1L-10,5L-13,4L-12,0L-10,-1L-9,-5L-7,-5L-6,-1L-7,0Z","M409,291L411,290L414,286L414,284L415,282L417,281L418,283L421,285L422,286L424,288L426,290L427,291L427,292L431,294L433,295L431,300L429,302L429,303L427,305L425,307L423,306L416,308L416,312L413,313L413,309L412,306L410,303L407,302L406,300L405,298L405,295L404,293L406,292L407,291Z","M194,486L193,484L193,481L194,479L197,475L199,472L201,471L202,470L204,469L205,467L206,466L206,464L206,461L207,458L208,456L208,454L207,452L207,448L206,445L206,444L206,438L207,436L208,432L207,430L205,429L208,426L209,424L212,422L211,420L216,419L220,415L230,411L233,412L232,414L232,416L233,413L235,413L237,413L239,414L238,418L241,421L240,423L242,424L244,423L245,421L248,420L251,417L253,417L253,419L254,421L252,424L249,429L246,431L244,433L243,436L244,439L245,442L247,444L248,444L252,447L252,449L253,451L253,453L254,455L251,460L250,463L247,467L244,469L239,474L237,475L236,476L236,479L238,484L240,486L194,486Z","M38,486L38,483L39,481L38,477L37,473L38,470L37,469L36,467L35,464L31,461L30,458L33,458L35,458L39,456L42,454L45,453L47,450L49,448L52,446L60,442L64,443L66,443L68,442L70,438L72,436L76,434L80,432L84,430L88,429L100,428L107,427L111,427L115,424L117,423L126,423L131,421L147,421L149,422L151,423L155,425L156,426L158,425L163,423L169,421L172,420L174,418L176,417L178,418L184,420L187,420L188,417L192,417L195,419L198,421L200,422L204,420L211,420L212,422L210,423L208,426L206,428L207,430L208,432L207,436L206,438L206,442L206,445L207,448L207,452L208,454L208,456L207,458L206,461L206,464L206,466L205,467L204,469L202,470L201,471L199,472L197,475L194,478L193,481L193,484L194,486L38,486Z"],"dots":{"va":[276.2,311.9],"sm":[276.6,265.1],"mc":[191.8,269.4],"lu":[169.3,121.6],"li":[227.5,188.4],"ad":[93.4,297.3]}};
function mapquiz() {
  const id = U("mq");
  let o = `<defs><radialGradient id="${id}" cx=".55" cy=".5" r=".75"><stop offset="0" stop-color="#0F3140"/><stop offset="1" stop-color="#081C25"/></radialGradient></defs><rect width="400" height="400" fill="url(#${id})"/>`;
  const fill = { it: "#C8F53B", fr: "#1FD1C1", gr: "#FF9A3C" };
  o += `<g transform="rotate(-6 200 200) translate(2 0) scale(0.86)">`;
  for (const d of MAPQ.land) o += `<path d="${d}" fill="#213C46"/>`;
  for (const [c, d] of Object.entries(MAPQ.c)) o += `<path d="${d}" fill="${fill[c] ?? "#1D5470"}" stroke="#0B2530" stroke-width="1.6" stroke-linejoin="round"/>`;
  for (const [c, [x, y]] of Object.entries(MAPQ.dots)) if (c !== "va" && c !== "sm") o += `<circle cx="${x}" cy="${y}" r="7" fill="#C8F53B" fill-opacity=".12" stroke="#C8F53B" stroke-opacity=".75" stroke-width="2"/>`;
  o += `</g>`;
  // the tap on Italy: ripple rings and a glow
  const tx = 262, ty = 236;
  o += glowAt(tx, ty, 70, "#E8FFB0", 0.35, 18);
  o += `<circle cx="${tx}" cy="${ty}" r="34" fill="none" stroke="#F4FFD6" stroke-width="3.5" opacity=".85"/><circle cx="${tx}" cy="${ty}" r="54" fill="none" stroke="#F4FFD6" stroke-width="2.5" opacity=".45"/><circle cx="${tx}" cy="${ty}" r="11" fill="#F4FFD6"/>`;
  // zoom buttons, as in the game
  [["+", 300], ["−", 348]].forEach(([g, y]) => {
    o += `<rect x="12" y="${y + 3}" width="40" height="40" rx="12" fill="#02121A" opacity=".5"/><rect x="12" y="${y}" width="40" height="40" rx="12" fill="#0A1F2B" fill-opacity=".92" stroke="#FFFFFF" stroke-opacity=".14" stroke-width="1.5"/>`;
    o += T(32, y + 21, g, 24, "#EEF6EE");
  });
  o += sparkle(318, 236, 10, "#E8FFB0", 0.95) + sparkle(236, 360, 7, "#FFFFFF", 0.85) + sparkle(60, 52, 6, "#E8FFB0", 0.7);
  return o;
}

/* ---------- Word Search: a lemon page of letters, two found words in marker, a magnifier ---------- */
function wordsearchN() {
  let o = bgFill("#FFF6B8", "#FFD45C", { light: "#FFFFFF", lo: 0.6, vig: 0.15 });
  const rows = ["BREEZEQK", "SUNNYXPO", "WAVYTIDE", "KITECLAM", "SHELLOMP", "QSANDUFR", "PIERNOWS", "GULLSRAF"];
  const s = 44, x0 = 30, y0 = 34;
  o += `<g transform="rotate(-5 200 200)">`;
  o += ssh(206, 396, 170, 12, 0.3, 10);
  o += slab(x0 - 16, y0 - 16, 8 * s + 32, 8 * s + 32, 22, "#FFFFFF", "#E8D79A", 8);
  // found words: SUNNY (row 1), KITE (row 3, left), SHELL (row 4) and a diagonal
  const cap = (c0, r0, c1, r1, col) => `<path d="M${x0 + c0 * s + s / 2} ${y0 + r0 * s + s / 2} L${x0 + c1 * s + s / 2} ${y0 + r1 * s + s / 2}" stroke="${col}" stroke-width="${s * 0.82}" stroke-linecap="round" opacity=".55"/>`;
  o += cap(0, 1, 4, 1, "#FF8FB1") + cap(0, 3, 3, 3, "#7FD3F0") + cap(1, 5, 4, 5, "#9BE37F");
  rows.forEach((row, r) => [...row].forEach((ch, c) => { o += T(x0 + c * s + s / 2, y0 + r * s + s / 2 + 2, ch, 25, "#33385C"); }));
  o += `</g>`;
  // the magnifier over WAVE… row 2
  const mx = 280, my = 252, R = 66;
  const mid = U("mg");
  o += ssh(mx + 60, my + 110, 60, 10, 0.3, 8);
  o += `<g transform="rotate(38 ${mx} ${my})"><rect x="${mx - 13}" y="${my + R}" width="26" height="96" rx="12" fill="#7A3E9D"/><rect x="${mx - 13}" y="${my + R}" width="9" height="96" rx="4" fill="#A26BC4"/><rect x="${mx - 17}" y="${my + R - 6}" width="34" height="16" rx="5" fill="#C9A44A"/></g>`;
  void mid;
  o += `<circle cx="${mx}" cy="${my}" r="${R}" fill="#BFE9FF" opacity=".28"/>`;
  o += `<circle cx="${mx}" cy="${my}" r="${R}" fill="none" stroke="#C9A44A" stroke-width="10"/><circle cx="${mx}" cy="${my}" r="${R - 6}" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`;
  o += `<path d="M${mx - 44} ${my - 22} A${R - 16} ${R - 16} 0 0 1 ${mx - 16} ${my - 48}" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".75"/>`;
  o += sparkle(354, 40, 10, "#FFFFFF") + sparkle(40, 380, 7, "#FFFFFF", 0.9);
  return o;
}

/* ---------- Word Ladder: a wooden ladder climbing from cool to warm, COLD at the bottom to WARM in the sun ---------- */
function wordladderN() {
  let o = bgFill("#FFC27A", "#6FA8E8", { light: "#FFF2C2", lo: 0.8, lx: 50, ly: 0, vig: 0.15 });
  o += glowAt(200, -10, 110, "#FFF3B0", 0.95, 30);
  const cloud = (x, y, s, op) => `<g fill="#fff" opacity="${op}"><circle cx="${x}" cy="${y}" r="${s}"/><circle cx="${x + s}" cy="${y - s * 0.45}" r="${s * 1.2}"/><circle cx="${x + s * 2.1}" cy="${y}" r="${s * 0.9}"/><rect x="${x}" y="${y}" width="${s * 2.1}" height="${s * 0.9}"/></g>`;
  o += cloud(20, 250, 22, 0.55) + cloud(300, 300, 26, 0.5) + cloud(318, 120, 16, 0.45);
  // rails, narrowing toward the top
  const railL = (t) => 70 + t * 40, railR = (t) => 330 - t * 40; // t: 0 bottom … 1 top
  const Y = (t) => 410 - t * 400;
  for (const [x0, x1] of [[railL(0), railL(1)], [railR(0), railR(1)]]) {
    o += `<path d="M${x0} ${Y(0)} L${x1} ${Y(1)}" stroke="#7A4B22" stroke-width="20" stroke-linecap="round"/><path d="M${x0 - 4} ${Y(0)} L${x1 - 4} ${Y(1)}" stroke="#B07A45" stroke-width="7" stroke-linecap="round"/>`;
  }
  const words = [["COLD", -1], ["CORD", 2], ["CARD", 1], ["WARD", 0], ["WARM", 3]];
  words.forEach(([w, ch], i) => {
    const t = 0.1 + i * 0.19, y = Y(t), xl = railL(t) - 4, xr = railR(t) + 4, k = 1 - t * 0.22;
    const ts = 46 * k, g = 6 * k, W = 4 * ts + 3 * g, x0 = 200 - W / 2;
    o += `<rect x="${xl}" y="${y - 6}" width="${xr - xl}" height="14" rx="7" fill="#6B3E1E"/>`;
    [...w].forEach((c, j) => {
      const hot = j === ch, top = i === words.length - 1;
      const face = top ? "#FFD23F" : hot ? "#FFFFFF" : "#FFF6E6", side = top ? "#D99A12" : "#D9C9A3";
      o += slab(x0 + j * (ts + g), y - ts / 2 - 4, ts, ts, ts * 0.2, face, side, ts * 0.1) + T(x0 + j * (ts + g) + ts / 2, y - 4 + ts * 0.03, c, ts * 0.6, hot ? "#E5484D" : top ? "#7A3E0C" : "#2B3150");
    });
  });
  o += sparkle(110, 60, 10, "#FFFFFF") + sparkle(300, 40, 7, "#FFFFFF", 0.9);
  return o;
}

/** Three of the game's own card pictures (src/games/memory/art.ts: 0 ladybug, 14 butterfly, 17 owl). */
const MEM_ART_N = { 0: "<ellipse cx=\"50\" cy=\"88\" rx=\"30\" ry=\"5.5\" fill=\"#14303A\" opacity=\".14\"/><path d=\"M24 52 L13 47 M22 64 L11 66 M27 76 L17 83 M76 52 L87 47 M78 64 L89 66 M73 76 L83 83\" fill=\"none\" stroke=\"#14303A\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"31\" r=\"14\" fill=\"#14303A\"/><path d=\"M44 20 Q40 10 33 10\" fill=\"none\" stroke=\"#14303A\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M56 20 Q60 10 67 10\" fill=\"none\" stroke=\"#14303A\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"33\" cy=\"10\" r=\"3\" fill=\"#14303A\"/><circle cx=\"67\" cy=\"10\" r=\"3\" fill=\"#14303A\"/><circle cx=\"44.5\" cy=\"27\" r=\"2.8\" fill=\"#fff\"/><circle cx=\"55.5\" cy=\"27\" r=\"2.8\" fill=\"#fff\"/><ellipse cx=\"50\" cy=\"61\" rx=\"30\" ry=\"26\" fill=\"#B92A28\"/><ellipse cx=\"50\" cy=\"59\" rx=\"29\" ry=\"25\" fill=\"#E8453C\"/><path d=\"M50 36 L50 83\" fill=\"none\" stroke=\"#14303A\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"37\" cy=\"50\" r=\"5.2\" fill=\"#14303A\"/><circle cx=\"63\" cy=\"50\" r=\"5.2\" fill=\"#14303A\"/><circle cx=\"34\" cy=\"66\" r=\"4.6\" fill=\"#14303A\"/><circle cx=\"66\" cy=\"66\" r=\"4.6\" fill=\"#14303A\"/><circle cx=\"43\" cy=\"77\" r=\"3.6\" fill=\"#14303A\"/><circle cx=\"57\" cy=\"77\" r=\"3.6\" fill=\"#14303A\"/><ellipse cx=\"37\" cy=\"44\" rx=\"7\" ry=\"3.6\" fill=\"#fff\" opacity=\".35\" transform=\"rotate(-32 37 44)\"/>", 14: "<ellipse cx=\"50\" cy=\"89\" rx=\"20\" ry=\"5.5\" fill=\"#14303A\" opacity=\".14\"/><path d=\"M48 46 C40 24 22 14 12 22 C4 30 12 46 26 50 C34 52 42 50 48 48Z\" fill=\"#C2367F\"/><path d=\"M52 46 C60 24 78 14 88 22 C96 30 88 46 74 50 C66 52 58 50 52 48Z\" fill=\"#C2367F\"/><path d=\"M47 46 C40 28 24 20 16 26 C10 32 16 44 28 47 C36 49 42 48 47 47Z\" fill=\"#E255A1\"/><path d=\"M53 46 C60 28 76 20 84 26 C90 32 84 44 72 47 C64 49 58 48 53 47Z\" fill=\"#E255A1\"/><path d=\"M48 52 C38 54 24 60 24 72 C24 80 34 80 40 74 C44 70 46 62 48 54Z\" fill=\"#C2367F\"/><path d=\"M52 52 C62 54 76 60 76 72 C76 80 66 80 60 74 C56 70 54 62 52 54Z\" fill=\"#C2367F\"/><circle cx=\"26\" cy=\"34\" r=\"4.4\" fill=\"#FFD23F\"/><circle cx=\"74\" cy=\"34\" r=\"4.4\" fill=\"#FFD23F\"/><circle cx=\"34\" cy=\"68\" r=\"3\" fill=\"#FFD23F\"/><circle cx=\"66\" cy=\"68\" r=\"3\" fill=\"#FFD23F\"/><rect x=\"46\" y=\"36\" width=\"8\" height=\"40\" rx=\"4\" fill=\"#14303A\"/><path d=\"M48 38 Q44 26 38 22 M52 38 Q56 26 62 22\" fill=\"none\" stroke=\"#14303A\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", 17: "<ellipse cx=\"50\" cy=\"90\" rx=\"28\" ry=\"5.5\" fill=\"#14303A\" opacity=\".14\"/><path d=\"M22 46 C22 24 36 16 50 16 C64 16 78 24 78 46 L78 70 C78 84 66 90 50 90 C34 90 22 84 22 70Z\" fill=\"#8A5A2B\"/><path d=\"M22 22 L32 30 L24 36Z M78 22 L68 30 L76 36Z\" fill=\"#8A5A2B\"/><path d=\"M34 60 C34 52 42 50 50 50 C58 50 66 52 66 60 L66 72 C66 82 58 86 50 86 C42 86 34 82 34 72Z\" fill=\"#E9CFA0\"/><path d=\"M42 62 L45 65 L48 62 M52 62 L55 65 L58 62 M42 72 L45 75 L48 72 M52 72 L55 75 L58 72\" fill=\"none\" stroke=\"#B98A55\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"38\" cy=\"38\" r=\"11\" fill=\"#E9CFA0\"/><circle cx=\"62\" cy=\"38\" r=\"11\" fill=\"#E9CFA0\"/><circle cx=\"38\" cy=\"38\" r=\"7.5\" fill=\"#FFB020\"/><circle cx=\"62\" cy=\"38\" r=\"7.5\" fill=\"#FFB020\"/><circle cx=\"38\" cy=\"38\" r=\"4.2\" fill=\"#14303A\"/><circle cx=\"62\" cy=\"38\" r=\"4.2\" fill=\"#14303A\"/><circle cx=\"39.5\" cy=\"36.5\" r=\"1.4\" fill=\"#fff\"/><circle cx=\"63.5\" cy=\"36.5\" r=\"1.4\" fill=\"#fff\"/><path d=\"M46 44 L54 44 L50 52Z\" fill=\"#F07A2A\"/><path d=\"M40 88 L38 93 M46 89 L46 94 M54 89 L54 94 M60 88 L62 93\" stroke=\"#F07A2A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>" };

/* ---------- Memory Match: a fresh card back (indigo with a gold sunburst), a found pair and a card mid-turn ---------- */
function memBackN(x, y, w, h) {
  const id = U("mb"), c = U("mc");
  let o = `<rect x="${f(x)}" y="${f(y + 7)}" width="${f(w)}" height="${f(h)}" rx="14" fill="#1B1650"/>`;
  o += `<defs><linearGradient id="${id}" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#5B4FE0"/><stop offset="1" stop-color="#2E2585"/></linearGradient><clipPath id="${c}"><rect x="${f(x + 7)}" y="${f(y + 7)}" width="${f(w - 14)}" height="${f(h - 14)}" rx="9"/></clipPath></defs>`;
  o += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="14" fill="#FFF6E2"/><rect x="${f(x + 7)}" y="${f(y + 7)}" width="${f(w - 14)}" height="${f(h - 14)}" rx="9" fill="url(#${id})"/>`;
  const cx = x + w / 2, cy = y + h / 2;
  let rays = "";
  for (let a = 0; a < 360; a += 22.5) { const r = (a * Math.PI) / 180, r2 = ((a + 9) * Math.PI) / 180; rays += `<path d="M${f(cx)} ${f(cy)} L${f(cx + Math.cos(r) * w)} ${f(cy + Math.sin(r) * w)} L${f(cx + Math.cos(r2) * w)} ${f(cy + Math.sin(r2) * w)}Z"/>`; }
  o += `<g clip-path="url(#${c})" fill="#FFFFFF" opacity=".08">${rays}</g>`;
  o += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(w * 0.24)}" fill="none" stroke="#FFC93C" stroke-width="3"/>`;
  o += `<path d="M${f(cx)} ${f(cy - w * 0.15)} L${f(cx + w * 0.045)} ${f(cy - w * 0.045)} L${f(cx + w * 0.15)} ${f(cy)} L${f(cx + w * 0.045)} ${f(cy + w * 0.045)} L${f(cx)} ${f(cy + w * 0.15)} L${f(cx - w * 0.045)} ${f(cy + w * 0.045)} L${f(cx - w * 0.15)} ${f(cy)} L${f(cx - w * 0.045)} ${f(cy - w * 0.045)}Z" fill="#FFC93C"/>`;
  for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) o += `<circle cx="${f(cx + dx * w * 0.3)}" cy="${f(cy + dy * h * 0.36)}" r="2.6" fill="#FFC93C" opacity=".8"/>`;
  return o;
}
function memFaceN(x, y, w, h, art, glow) {
  let o = glow ? glowAt(x + w / 2, y + h / 2, w * 0.7, "#FFE28A", 0.6, 14) : "";
  o += slab(x, y, w, h, 14, "#FFFBF0", "#E2D3AE", 7);
  if (glow) o += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="none" stroke="#FFC93C" stroke-width="4"/>`;
  const s = (w * 0.86) / 100;
  return o + `<g transform="translate(${f(x + (w - 100 * s) / 2)} ${f(y + (h - 100 * s) / 2)}) scale(${f(s)})">${art}</g>`;
}
function memoryN() {
  let o = bgFill("#FFC8DD", "#F28AB3", { light: "#FFF2F7", lo: 0.6, vig: 0.18 });
  const A = MEM_ART_N;
  const W = 94, H = 114, G = 14, x0 = 200 - (3 * W + 2 * G) / 2 + 4, y0 = 16;
  o += `<g transform="rotate(-5 200 200)">`;
  const at = (c, r) => [x0 + c * (W + G), y0 + r * (H + G)];
  const layout = [["back", "fox", "back"], ["owl", "flip", "back"], ["back", "owl", "back"]];
  void layout;
  const L = [[["b"], [A[0], 0], ["b"]], [[A[17], 1], ["flip"], ["b"]], [["b"], [A[17], 1], [A[14], 0]]];
  L.forEach((row, r) => row.forEach((k, c) => {
    const [x, y] = at(c, r);
    if (k[0] === "b") o += memBackN(x, y, W, H);
    else if (k[0] === "flip") {
      const w = W * 0.3, cx = x + W / 2;
      o += `<path d="M${f(cx - w / 2)} ${f(y + 10)} L${f(cx + w / 2)} ${f(y + 2)} L${f(cx + w / 2)} ${f(y + H + 2)} L${f(cx - w / 2)} ${f(y + H + 10)}Z" fill="#E2D3AE"/>`;
      o += `<path d="M${f(cx - w / 2)} ${f(y + 6)} L${f(cx + w / 2 - 7)} ${f(y)} L${f(cx + w / 2 - 7)} ${f(y + H)} L${f(cx - w / 2)} ${f(y + H + 6)}Z" fill="#FFFBF0"/>`;
      o += `<path d="M${f(cx - w / 2)} ${f(y + 6)} L${f(cx - w / 2 + 10)} ${f(y + 5)} L${f(cx - w / 2 + 10)} ${f(y + H + 5)} L${f(cx - w / 2)} ${f(y + H + 6)}Z" fill="#4A3FC8"/>`;
      o += `<path d="M${f(cx - W * 0.6)} ${f(y + H * 0.3)} Q${f(cx - W * 0.4)} ${f(y + H * 0.5)} ${f(cx - W * 0.6)} ${f(y + H * 0.7)} M${f(cx + W * 0.6)} ${f(y + H * 0.3)} Q${f(cx + W * 0.4)} ${f(y + H * 0.5)} ${f(cx + W * 0.6)} ${f(y + H * 0.7)}" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/>`;
    } else o += memFaceN(x, y, W, H, k[0], k[1] === 1);
  }));
  o += `</g>`;
  o += sparkle(40, 210, 10, "#FFFFFF") + sparkle(372, 300, 8, "#FFFFFF", 0.9) + sparkle(200, 392, 6, "#FFFFFF", 0.8);
  return o;
}

/* ---------- Snake (B): as in the game: lime snake with teal stripes on dark water, apple on its lily pad ---------- */
function snakeB() {
  const [wd, wu] = rg("#2E7A88", "#123842", 45, 40, 75);
  let o = wd + `<rect width="400" height="400" fill="${wu}"/>`;
  const s = 72;
  o += `<g transform="rotate(-8 200 200)">`;
  let grid = "";
  for (let i = -3; i < 10; i++) grid += `<path d="M${i * s} -200 V600 M-200 ${i * s} H600"/>`;
  o += `<g stroke="#fff" stroke-width="1.4" opacity=".07">${grid}</g>`;
  for (const [x, y, r] of [[80, 330, 40], [330, 90, 30], [300, 360, 26]]) o += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.4}" fill="none" stroke="#9AEAEC" stroke-width="2" opacity=".18"/>`;
  const C = (i, j) => [i * s + s / 2, j * s + s / 2];
  // tail first … head last (head at 3,2 heading right toward the apple at 4,2)
  const cells = [[-1, 4], [0, 4], [1, 4], [2, 4], [2, 3], [1, 3], [0, 3], [0, 2], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]];
  const d = "M" + cells.map((c) => C(...c).join(" ")).join(" L");
  const W = s * 0.86;
  o += `<path d="${d}" stroke="#04283A" stroke-opacity=".35" stroke-width="${W}" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(${s * 0.08} ${s * 0.14})"/>`;
  o += `<path d="${d}" stroke="#6FD23A" stroke-width="${W}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  o += `<path d="${d}" stroke="#1FC4B6" stroke-width="${W}" fill="none" stroke-dasharray="${s * 0.32} ${s * 0.48}" stroke-linejoin="round"/>`;
  o += `<path d="${d}" stroke="#F0FFC8" stroke-opacity=".45" stroke-width="${s * 0.16}" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(${-s * 0.12} ${-s * 0.14})"/>`;
  // head, facing right
  const [hx, hy] = C(3, 2), r = s * 0.5;
  const [hd, hu] = rg("#D6FF8A", "#3A8A14", 35, 25, 90);
  o += hd + `<ellipse cx="${hx + r * 0.1}" cy="${hy}" rx="${r * 0.95}" ry="${r * 0.85}" fill="${hu}"/>`;
  o += `<path d="M${hx + r * 0.95} ${hy} H${hx + r * 1.35} L${hx + r * 1.5} ${hy - r * 0.12} M${hx + r * 1.35} ${hy} L${hx + r * 1.5} ${hy + r * 0.12}" stroke="#E5263F" stroke-width="${s * 0.06}" stroke-linecap="round" fill="none"/>`;
  for (const side of [-1, 1]) o += `<circle cx="${hx + r * 0.35}" cy="${hy + side * r * 0.42}" r="${r * 0.32}" fill="#fff"/><circle cx="${hx + r * 0.45}" cy="${hy + side * r * 0.42}" r="${r * 0.17}" fill="#06151E"/><circle cx="${hx + r * 0.5}" cy="${hy + side * r * 0.42 - r * 0.07}" r="${r * 0.06}" fill="#fff"/>`;
  // the apple on its lily pad, as the game serves it
  const [ax, ay] = C(4, 2);
  o += `<ellipse cx="${ax + s * 0.04}" cy="${ay + s * 0.18}" rx="${s * 0.46}" ry="${s * 0.36}" fill="#04283A" opacity=".25"/>`;
  const [pd, pu] = rg("#9BE36B", "#3F8C1E", 35, 35, 70);
  const pr = s * 0.46, py = ay + s * 0.12;
  o += pd + `<path d="M${ax} ${py} L${f(ax + Math.cos(0.35) * pr)} ${f(py + Math.sin(0.35) * pr)} A${pr} ${pr} 0 1 1 ${f(ax + Math.cos(-0.05) * pr)} ${f(py + Math.sin(-0.05) * pr)}Z" fill="${pu}"/>`;
  o += glowAt(ax, ay - s * 0.05, s * 0.5, "#FFF6C8", 0.35, 12);
  const R = s * 0.38, [ad, au] = rg("#FF9A9A", "#8F0C16", 35, 30, 85);
  o += ad + `<path d="M${ax} ${ay - R * 0.7} C${ax - R * 0.5} ${ay - R * 1.1} ${ax - R * 1.15} ${ay - R * 0.7} ${ax - R} ${ay + R * 0.05} C${ax - R * 0.9} ${ay + R * 0.8} ${ax - R * 0.4} ${ay + R * 0.95} ${ax} ${ay + R * 0.75} C${ax + R * 0.4} ${ay + R * 0.95} ${ax + R * 0.9} ${ay + R * 0.8} ${ax + R} ${ay + R * 0.05} C${ax + R * 1.15} ${ay - R * 0.7} ${ax + R * 0.5} ${ay - R * 1.1} ${ax} ${ay - R * 0.7}Z" fill="${au}"/>`;
  o += `<path d="M${ax - R * 0.55} ${ay - R * 0.35} Q${ax - R * 0.7} ${ay + R * 0.05} ${ax - R * 0.5} ${ay + R * 0.35}" stroke="#fff" stroke-width="${R * 0.16}" stroke-linecap="round" fill="none" opacity=".55"/>`;
  o += `<path d="M${ax} ${ay - R * 0.7} Q${ax + R * 0.05} ${ay - R * 1.1} ${ax + R * 0.2} ${ay - R * 1.25}" stroke="#5A3A12" stroke-width="${R * 0.14}" stroke-linecap="round" fill="none"/>`;
  o += `<path d="M${ax + R * 0.15} ${ay - R * 1.05} C${ax + R * 0.5} ${ay - R * 1.5} ${ax + R * 1} ${ay - R * 1.35} ${ax + R * 1.05} ${ay - R * 1.15} C${ax + R * 0.75} ${ay - R * 0.85} ${ax + R * 0.4} ${ay - R * 0.85} ${ax + R * 0.15} ${ay - R * 1.05}Z" fill="#5FB32A"/>`;
  o += `</g>`;
  o += sparkle(366, 150, 10) + sparkle(340, 228, 6, "#FFF6C8", 0.85) + sparkle(56, 50, 7, "#FFF6C8", 0.7);
  return o;
}

/* ---------- Nonograms (B): a little sailboat appearing, square by square ---------- */
function nonogramsB() {
  return nonogramsN(true);
}

/* ---------- Checkers: a low close view of a jump, teal against ivory on plum and blush (Nov 2026) ---------- */
const CKP = {
  red: { top: "#FF8A8A", mid: "#E03A45", edge: "#9E1E2B", ridge: "#B8252F", hi: 0.75 },
  black: { top: "#5A6370", mid: "#262D36", edge: "#0B0F14", ridge: "#46505C", hi: 0.35 },
  ivory: { top: "#FFFFFF", mid: "#F1E6CC", edge: "#B9A57E", ridge: "#D9C9A3", hi: 0.9 },
  coal: { top: "#6A707A", mid: "#33383F", edge: "#14171B", ridge: "#4E555E", hi: 0.35 },
};

CKP.coral = { top: "#FFB0A2", mid: "#FF6F61", edge: "#C2463B", ridge: "#E0574A", hi: 0.8 };
CKP.teal = { top: "#8FF0E4", mid: "#22B3A5", edge: "#127A70", ridge: "#1A968A", hi: 0.75 };
CKP.gold = { top: "#FFE9A6", mid: "#F5B52E", edge: "#B57A0C", ridge: "#D9960F", hi: 0.85 };
CKP.navy = { top: "#6C7FB8", mid: "#2D3E70", edge: "#141D3A", ridge: "#4A5C94", hi: 0.4 };
const CKT = {
  cherry: { bg: ["#33457E", "#121937"], glow: "#6F86E0", frame: "#1F2A4A", rim: "#3B4C85", dark: "#7E1E2C", light: "#F6E7CF", p1: CKP.red, p2: CKP.black },
  sage: { bg: ["#F7E7D2", "#E9C9A6"], glow: "#FFFFFF", frame: "#3F5F4B", rim: "#6E9479", dark: "#5E8C6A", light: "#F7EEDC", p1: CKP.coral, p2: CKP.coal },
  navy: { bg: ["#FFE2C4", "#F2A97E"], glow: "#FFF4E6", frame: "#1C2850", rim: "#3B4C85", dark: "#2D3E70", light: "#F3E3C3", p1: CKP.gold, p2: CKP.ivory },
  plum: { bg: ["#3B2A5C", "#1B1230"], glow: "#B48CFF", frame: "#2A1C45", rim: "#6B4FA0", dark: "#5B3A78", light: "#F6E9F0", p1: CKP.teal, p2: CKP.ivory },
};
/** A stacked checker: the edge (thickness) below, the face with two grooves, a highlight; a gold crown for kings. */
function ckToken(cx, cy, r, P, sq = 1, king = false) {
  const ry = r * sq, d = r * 0.32;
  const [gd, gu] = rg(P.top, P.mid, 36, 30, 80);
  let o = gd + ssh(cx + r * 0.08, cy + d + ry * 0.55, r * 1.02, ry * 0.5, 0.45, Math.max(2, r * 0.12));
  o += `<ellipse cx="${f(cx)}" cy="${f(cy + d)}" rx="${f(r)}" ry="${f(ry)}" fill="${P.edge}"/>`;
  o += `<rect x="${f(cx - r)}" y="${f(cy)}" width="${f(r * 2)}" height="${f(d)}" fill="${P.edge}"/>`;
  // ridges around the edge
  for (let k = 1; k < 3; k++) o += `<ellipse cx="${f(cx)}" cy="${f(cy + (d * k) / 3)}" rx="${f(r)}" ry="${f(ry)}" fill="none" stroke="${P.ridge}" stroke-width="${f(r * 0.05)}" opacity=".7"/>`;
  o += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(r)}" ry="${f(ry)}" fill="${gu}"/>`;
  o += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(r * 0.72)}" ry="${f(ry * 0.72)}" fill="none" stroke="${P.ridge}" stroke-width="${f(r * 0.07)}"/>`;
  o += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(r * 0.48)}" ry="${f(ry * 0.48)}" fill="none" stroke="${P.ridge}" stroke-width="${f(r * 0.05)}" opacity=".7"/>`;
  o += `<path d="M${f(cx - r * 0.7)} ${f(cy - ry * 0.35)} A${f(r * 0.78)} ${f(ry * 0.78)} 0 0 1 ${f(cx - r * 0.15)} ${f(cy - ry * 0.78)}" stroke="#fff" stroke-width="${f(r * 0.1)}" stroke-linecap="round" fill="none" opacity="${P.hi}"/>`;
  if (king) {
    const s = r * 0.62, x = cx - s / 2, y = cy - ry * 0.12 - s * 0.62;
    o += `<path d="M${f(x)} ${f(y + s * 0.62)} L${f(x - s * 0.04)} ${f(y + s * 0.12)} L${f(x + s * 0.28)} ${f(y + s * 0.38)} L${f(x + s / 2)} ${f(y)} L${f(x + s * 0.72)} ${f(y + s * 0.38)} L${f(x + s * 1.04)} ${f(y + s * 0.12)} L${f(x + s)} ${f(y + s * 0.62)}Z" fill="#FFC93C" stroke="#B8860B" stroke-width="${f(r * 0.05)}" stroke-linejoin="round"/>`;
    o += `<rect x="${f(x)}" y="${f(y + s * 0.58)}" width="${f(s)}" height="${f(s * 0.16)}" rx="${f(s * 0.05)}" fill="#E8A400"/>`;
    for (const t of [0, 0.5, 1]) o += `<circle cx="${f(x + s * t + (t === 0 ? -s * 0.04 : t === 1 ? s * 0.04 : 0))}" cy="${f(t === 0.5 ? y : y + s * 0.12)}" r="${f(s * 0.07)}" fill="#FFF2B0"/>`;
  }
  return o;
}

/** Perspective board helper: returns quad corners for cell (i,j) and a cell-centre function. */
function ckPersp(hy, spanTop, spanBot, depth) {
  const P = (u, v) => { const k = Math.pow(v, 1.5); const y = hy + k * depth; const half = spanTop + k * (spanBot - spanTop); return [200 - half + u * half * 2, y, 0.55 + k * 0.85]; };
  return P;
}

function ckCoverA(T = CKT.cherry) {
  let o = bgFill(T.bg[0], T.bg[1], { light: T.glow, lo: 0.35, lx: 50, ly: 10, vig: 0.25 });
  o += glowAt(200, 80, 120, T.glow, 0.35, 30);
  const P = ckPersp(96, 120, 300, 330);
  // frame
  const a = P(0, 0), b = P(1, 0), c = P(1, 1.08), d = P(0, 1.08);
  o += `<path d="M${f(a[0] - 14)} ${f(a[1] - 10)} L${f(b[0] + 14)} ${f(b[1] - 10)} L${f(c[0] + 40)} ${f(c[1])} L${f(d[0] - 40)} ${f(d[1])}Z" fill="${T.frame}"/>`;
  for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
    const p1 = P(i / 8, j / 8), p2 = P((i + 1) / 8, j / 8), p3 = P((i + 1) / 8, (j + 1) / 8), p4 = P(i / 8, (j + 1) / 8);
    o += `<path d="M${f(p1[0])} ${f(p1[1])} L${f(p2[0])} ${f(p2[1])} L${f(p3[0])} ${f(p3[1])} L${f(p4[0])} ${f(p4[1])}Z" fill="${(i + j) % 2 ? T.dark : T.light}"/>`;
  }
  o += spot(210, 260, 260, 140, 0.16);
  const C = (i, j) => { const a2 = P((i + 0.5) / 8, j / 8), b2 = P((i + 0.5) / 8, (j + 1) / 8); return [(a2[0] + b2[0]) / 2, (a2[1] + b2[1]) / 2 - 2, (a2[2] + b2[2]) / 2]; };
  const put = (i, j, P2, king = false) => { const [x, y, k] = C(i, j); return ckToken(x, y, 21 * k, P2, 0.58, king); };
  // far pieces (black), then nearer ones
  const far = [[1, 0], [3, 0], [5, 0], [7, 0], [0, 1], [4, 1], [6, 1], [1, 2], [5, 2]];
  for (const [i, j] of far) o += put(i, j, T.p2);
  o += put(6, 3, T.p1, true);
  o += put(3, 4, T.p2);
  for (const [i, j] of [[0, 5], [6, 5], [1, 6], [5, 6], [7, 6], [0, 7], [4, 7]]) o += put(i, j, T.p1);
  // the jump: red from (2,5) over black (3,4) to (4,3), drawn lifted mid-air
  const [sx, sy] = C(2, 5), [ex, ey, ek] = C(4, 3);
  o += `<path d="M${f(sx)} ${f(sy - 8)} Q${f((sx + ex) / 2)} ${f((sy + ey) / 2 - 130)} ${f(ex)} ${f(ey - 10)}" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round" fill="none" opacity=".85"/>`;
  o += `<ellipse cx="${f(ex)}" cy="${f(ey + 2)}" rx="${f(22 * ek)}" ry="${f(12 * ek)}" fill="none" stroke="#FFD23F" stroke-width="3.5"/>`;
  const mx = (sx + ex) / 2 + 4, my = (sy + ey) / 2 - 62;
  o += ckToken(mx, my, 30 * ek, T.p1, 0.66);
  o += sparkle(mx + 40, my - 30, 10) + sparkle(318, 40, 7, "#FFF6C8", 0.85) + sparkle(70, 60, 6, "#FFF6C8", 0.7);
  return o;
}
function checkersN() {
  return ckCoverA(CKT.plum);
}

/* ---------- This or That: two cards (a sun, a moon) and a pink heart between them ---------- */
function thisorthatN() {
  let o = bgFill("#1F6477", "#0A2A35", { light: "#6FD6CB", lo: 0.3, lx: 50, ly: 40, vig: 0.3 });
  o += ssh(200, 352, 150, 14, 0.5, 10);
  o += `<circle cx="200" cy="262" r="84" fill="#C8F53B"/>`;
  o += `<g transform="rotate(-11 139 200)">` + slab(78, 112, 122, 166, 17, "#FFF6E8", "#D9C6A6", 8);
  o += `<circle cx="139" cy="168" r="19" fill="none" stroke="#F5A623" stroke-width="6"/>`;
  for (const [x1, y1, x2, y2] of [[139, 134, 139, 141], [139, 195, 139, 202], [105, 168, 112, 168], [166, 168, 173, 168]])
    o += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#F5A623" stroke-width="6" stroke-linecap="round"/>`;
  o += `<rect x="108" y="226" width="62" height="9" rx="4.5" fill="#0A1F2B" opacity=".14"/><rect x="118" y="244" width="42" height="9" rx="4.5" fill="#0A1F2B" opacity=".1"/></g>`;
  o += `<g transform="rotate(11 261 200)">` + slab(200, 112, 122, 166, 17, "#1FD1C1", "#12A193", 8);
  o += `<path d="M268 146 a23 23 0 1 0 12 39 a19 19 0 1 1 -12 -39z" fill="#0A1F2B"/>`;
  o += `<rect x="228" y="226" width="62" height="9" rx="4.5" fill="#0A1F2B" opacity=".16"/><rect x="238" y="244" width="42" height="9" rx="4.5" fill="#0A1F2B" opacity=".12"/></g>`;
  const heart = (dy, c) => `<path transform="translate(163 ${f(140 + dy)}) scale(3.1)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="${c}"/>`;
  o += heart(4, "#D94F78") + heart(0, "#FF7AA2");
  o += `<path transform="translate(179 150) scale(1.0)" d="M0 0" fill="none"/>`;
  o += sparkle(340, 84, 11, "#C8F53B") + sparkle(66, 312, 8, "#C8F53B", 0.8) + sparkle(318, 300, 6, "#FFF6C8", 0.8);
  return o;
}


/* ---------- Christmas Quiz: a red quiz card whose question mark wears a Santa hat, the right answer lit ---------- */
function xmasquizN() {
  let o = bgFill("#1E5A45", "#0A2A24", { light: "#FFE7A8", lo: 0.22, lx: 50, ly: 30, vig: 0.36 });
  // falling snow
  const r = rng(1225);
  for (let i = 0; i < 46; i++) o += `<circle cx="${f(r() * 400)}" cy="${f(r() * 400)}" r="${f(1 + r() * 2.4)}" fill="#FFFFFF" opacity="${f(0.25 + r() * 0.5)}"/>`;
  o += ssh(200, 356, 150, 14, 0.5, 10);
  // the question card
  const [cardFill] = [lg("#B8303F", "#6E1824")];
  o += cardFill[0];
  o += `<g transform="rotate(-7 200 150)">` +
    `<rect x="70" y="58" width="260" height="176" rx="26" fill="#3E0F18" transform="translate(0 9)"/>` +
    `<rect x="70" y="58" width="260" height="176" rx="26" fill="${cardFill[1]}"/>` +
    `<rect x="96" y="78" width="70" height="11" rx="5.5" fill="#FFD36B"/>` +
    `<rect x="96" y="212" width="208" height="9" rx="4.5" fill="#000" opacity=".25"/><rect x="96" y="212" width="128" height="9" rx="4.5" fill="#FFD36B"/>` +
    `<path d="M176 136c0-20 12-32 28-32s28 11 28 28c0 22-24 22-24 44" fill="none" stroke="#5A1520" stroke-width="18" stroke-linecap="round" transform="translate(0 5)"/>` +
    `<path d="M176 136c0-20 12-32 28-32s28 11 28 28c0 22-24 22-24 44" fill="none" stroke="#FFF8EA" stroke-width="18" stroke-linecap="round"/>` +
    `<circle cx="208" cy="198" r="10" fill="#FFF8EA"/>` +
    `<path d="M168 116 C172 84 200 66 226 72 C246 78 258 96 262 112 C270 104 278 100 286 102 L272 118 Z" fill="#C72F3E"/>` +
    `<path d="M168 116 C172 84 200 66 226 72 C246 78 256 96 258 116 Z" fill="#E94B5A"/>` +
    `<circle cx="288" cy="100" r="11" fill="#FFFFFF"/>` +
    `<rect x="158" y="108" width="108" height="19" rx="9.5" fill="#FFFFFF"/>` +
    `</g>`;
  // the four answers
  const ans = (y, x, w, on, L) =>
    (on ? glowAt(x + w / 2, y + 18, 70, "#C8F53B", 0.35, 18) : "") +
    slab(x, y, w, 36, 13, on ? "#C8F53B" : "#16343E", on ? "#7FA200" : "#0B1E25", 5) +
    `<rect x="${x + 10}" y="${y + 8}" width="20" height="20" rx="6" fill="#0A1F2B"/>` + T(x + 20, y + 18, L, 13, on ? "#C8F53B" : "#C8F53B") +
    `<rect x="${x + 42}" y="${y + 14}" width="${w - 90}" height="8" rx="4" fill="${on ? "#0A1F2B" : "#4E6E78"}" opacity="${on ? 0.55 : 1}"/>` +
    (on ? `<path d="M${x + w - 34} ${y + 18} l7 7 l13 -14" fill="none" stroke="#0A1F2B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : "");
  o += ans(258, 62, 132, false, "A") + ans(258, 206, 132, true, "B") + ans(304, 62, 132, false, "C") + ans(304, 206, 132, false, "D");
  // holly sprig and sparkles
  o += `<g transform="translate(330 64) rotate(18)"><path d="M0 0c-18-6-30 4-34 16 10-2 18 2 22 10 4-12 10-20 12-26z" fill="#2E8B57"/><path d="M0 0c18-6 30 4 34 16-10-2-18 2-22 10-4-12-10-20-12-26z" fill="#247548"/><circle cx="-4" cy="4" r="7" fill="#E23B4B"/><circle cx="6" cy="6" r="7" fill="#C72F3E"/></g>`;
  o += sparkle(54, 70, 10, "#FFD36B") + sparkle(352, 214, 8, "#FFF6C8", 0.9) + sparkle(40, 236, 6, "#C8F53B", 0.8);
  return o;
}

/* ---------- Bingo: a dabbed card one ball from BINGO, the winning ball bouncing in ---------- */
function bingoN() {
  let o = bgFill("#3A2C6E", "#140F2A", { light: "#FFB36B", lo: 0.26, lx: 60, ly: 26, vig: 0.36 });
  o += ssh(190, 356, 140, 14, 0.5, 10);
  // the card
  o += `<g transform="translate(-14 18) rotate(-8 180 220)">` + slab(62, 118, 236, 236, 22, "#F6F1E7", "#C9BFA9", 9);
  "BINGO".split("").forEach((l, i) => (o += T(96 + i * 42, 144, l, 26, "#C0303E")));
  const nums = [[7, 19, 33, 52, 70], [3, 21, 38, 47, 66], [12, 25, 0, 58, 61], [9, 17, 41, 55, 73], [14, 28, 44, 49, 68]];
  const dab = new Set(["0,0", "1,1", "4,4", "0,3", "1,4", "3,0"]);
  nums.forEach((row, r) =>
    row.forEach((n, c) => {
      const x = 76 + c * 42, y = 160 + r * 38;
      if (n === 0) {
        o += `<rect x="${x}" y="${y}" width="38" height="34" rx="8" fill="#1F6B4A"/>` + T(x + 19, y + 17, "★", 18, "#FFFFFF");
        return;
      }
      o += `<rect x="${x}" y="${y}" width="38" height="34" rx="8" fill="#FFFFFF"/>`;
      if (r === 3 && c === 3) o += `<rect x="${x - 3}" y="${y - 3}" width="44" height="40" rx="10" fill="none" stroke="#C8F53B" stroke-width="5"/>` + T(x + 19, y + 17, n, 16, "#173039");
      else if (dab.has(`${r},${c}`)) o += `<circle cx="${x + 19}" cy="${y + 17}" r="15" fill="#E94B4B" opacity=".92"/>` + T(x + 19, y + 17, n, 16, "#FFFFFF");
      else o += T(x + 19, y + 17, n, 16, "#173039");
    }),
  );
  o += `</g>`;
  // the ball that completes the diagonal: O 61? no: the free-space diagonal needs 55 (row 3, col 3 is dabbed) → show N 38 bouncing
  const [ball] = [rg("#FFFFFF", "#FF6B2C", 34, 28, 74)];
  o += ball[0] + glowAt(318, 92, 56, "#FF6B2C", 0.4, 18);
  o += `<circle cx="318" cy="92" r="54" fill="${ball[1]}"/><circle cx="318" cy="92" r="33" fill="#FFFFFF"/>`;
  o += T(318, 80, "G", 15, "#B8401A") + T(318, 101, "55", 26, "#0A1F2B");
  o += sparkle(60, 80, 10, "#C8F53B") + sparkle(356, 230, 8, "#FFF6C8", 0.9) + sparkle(352, 330, 6, "#FFB36B", 0.8);
  return o;
}

/* ---------- Christmas Word Search (variant page): a cream card of Christmas words on pine green, a candy-cane magnifier ---------- */
function wordsearchXmasN() {
  let o = bgFill("#1E5A45", "#0A2A24", { light: "#FFE7A8", lo: 0.25, lx: 40, ly: 20, vig: 0.32 });
  const rnd = rng(2512);
  for (let i = 0; i < 36; i++) o += `<circle cx="${f(rnd() * 400)}" cy="${f(rnd() * 400)}" r="${f(1 + rnd() * 2.2)}" fill="#fff" opacity="${f(0.2 + rnd() * 0.5)}"/>`;
  const rows = ["SANTAKWE", "BOTOYSRN", "ELINSELG", "LINCOCOA", "LYSWREAT", "SDEXFUDG", "CALROLSP", "SLEIGHVK"];
  const s = 42, x0 = 38, y0 = 42;
  o += `<g transform="rotate(-5 200 200)">`;
  o += ssh(206, 392, 168, 12, 0.35, 10);
  o += slab(x0 - 16, y0 - 16, 8 * s + 32, 8 * s + 32, 22, "#FFFAF0", "#D8C39A", 8);
  const cap = (c0, r0, c1, r1, col) => `<path d="M${x0 + c0 * s + s / 2} ${y0 + r0 * s + s / 2} L${x0 + c1 * s + s / 2} ${y0 + r1 * s + s / 2}" stroke="${col}" stroke-width="${s * 0.82}" stroke-linecap="round" opacity=".5"/>`;
  o += cap(0, 0, 4, 0, "#F48A8A") + cap(0, 7, 5, 7, "#F5CF6A") + cap(2, 1, 2, 6, "#8FD19E") + cap(2, 1, 5, 1, "#9FC7F5");
  rows.forEach((row, r) => [...row].forEach((ch, c) => { o += T(x0 + c * s + s / 2, y0 + r * s + s / 2 + 2, ch, 24, "#8A1F2C"); }));
  o += `</g>`;
  // holly in the corner
  o += `<g transform="translate(372 372) rotate(160)"><path d="M0 0c-18-6-30 4-34 16 10-2 18 2 22 10 4-12 10-20 12-26z" fill="#2E8B57"/><path d="M0 0c18-6 30 4 34 16-10-2-18 2-22 10-4-12-10-20-12-26z" fill="#247548"/><circle cx="-4" cy="4" r="7" fill="#E23B4B"/><circle cx="6" cy="6" r="7" fill="#C72F3E"/></g>`;
  // magnifier with a candy-cane handle
  const mx = 282, my = 250, R = 62;
  o += ssh(mx + 60, my + 108, 58, 10, 0.35, 8);
  o += `<g transform="rotate(38 ${mx} ${my})"><rect x="${mx - 12}" y="${my + R}" width="24" height="92" rx="12" fill="#FFFFFF"/>` +
    [0, 1, 2, 3, 4].map((k) => `<path d="M${mx - 12} ${my + R + 10 + k * 18} l24 -10 v8 l-24 10z" fill="#D7263D"/>`).join("") + `</g>`;
  o += `<circle cx="${mx}" cy="${my}" r="${R}" fill="#BFE9FF" opacity=".25"/>`;
  o += `<circle cx="${mx}" cy="${my}" r="${R}" fill="none" stroke="#E0B54A" stroke-width="10"/><circle cx="${mx}" cy="${my}" r="${R - 6}" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`;
  o += `<path d="M${mx - 42} ${my - 20} A${R - 16} ${R - 16} 0 0 1 ${mx - 14} ${my - 46}" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".75"/>`;
  o += sparkle(356, 46, 10, "#FFD36B") + sparkle(34, 372, 7, "#FFFFFF", 0.9);
  return o;
}

/* ---------- Christmas Crossword (variant page): a cream grid with SANTA, STAR, NOEL and ANGEL on a pine night, holly and a candy-cane pencil ---------- */
function crosswordXmasN() {
  let o = bgFill("#1E5A45", "#0A2A24", { light: "#FFE7A8", lo: 0.26, lx: 60, ly: 16, vig: 0.34 });
  const rnd = rng(2412);
  for (let i = 0; i < 40; i++) o += `<circle cx="${f(rnd() * 400)}" cy="${f(rnd() * 400)}" r="${f(1 + rnd() * 2.2)}" fill="#fff" opacity="${f(0.2 + rnd() * 0.5)}"/>`;
  o += glowAt(200, 190, 150, "#FFD36B", 0.16, 30);
  const s = 52, N = 5, x0 = 200 - (s * N) / 2, y0 = 84;
  const grid = ["SANTA", "T#O#N", "A#E#G", "R#L#E", "####L"];
  const nums = { "0,0": 1, "2,0": 2, "4,0": 3 };
  const typed = new Set(["4,3", "4,4"]);
  o += ssh(200, 384, 160, 14, 0.4, 10);
  o += `<g transform="rotate(-6 200 220)">`;
  o += slab(x0 - 20, y0 - 20, s * N + 40, s * N + 40, 20, "#FFFAF0", "#D8C39A", 9);
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const ch = grid[r][c], x = x0 + c * s, y = y0 + r * s;
    if (ch === "#") { o += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#174A3A"/>`; continue; }
    const on = c === 4;
    o += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${on ? (r === 3 ? "#FFD36B" : "#FFE3E0") : "#FFFDF6"}"/>`;
    if (nums[`${c},${r}`]) o += `<text x="${x + 4}" y="${y + 13}" font-family="Bric" font-weight="800" font-size="11" fill="#B0435A">${nums[`${c},${r}`]}</text>`;
    if (!typed.has(`${c},${r}`)) o += T(x + s / 2, y + s / 2 + 4, ch, 28, "#8A1F2C");
  }
  for (let i = 0; i <= N; i++) o += `<path d="M${x0 + i * s} ${y0} V${y0 + N * s} M${x0} ${y0 + i * s} H${x0 + N * s}" stroke="#5A1A24" stroke-width="${i % N === 0 ? 3 : 1.6}"/>`;
  o += `<rect x="${x0 + 4 * s + s / 2 - 2}" y="${y0 + 3 * s + 12}" width="4" height="${s - 24}" rx="2" fill="#8A1F2C"/>`;
  o += `</g>`;
  // a candy-cane pencil leaning on the grid
  o += `<g transform="rotate(32 330 300)">` + ssh(336, 392, 30, 6, 0.3, 5) +
    `<rect x="318" y="210" width="24" height="150" rx="5" fill="#FFFFFF"/>` +
    [0, 1, 2, 3, 4, 5, 6].map((k) => `<path d="M318 ${222 + k * 20} l24 -10 v9 l-24 10z" fill="#D7263D"/>`).join("") +
    `<path d="M318 360 L330 392 L342 360Z" fill="#F2D3A0"/><path d="M326 382 L330 392 L334 382Z" fill="#3B2A20"/><rect x="318" y="204" width="24" height="12" rx="4" fill="#E0B54A"/></g>`;
  // holly top left, a little star top right
  o += `<g transform="translate(56 56) rotate(-20)"><path d="M0 0c-18-6-30 4-34 16 10-2 18 2 22 10 4-12 10-20 12-26z" fill="#2E8B57"/><path d="M0 0c18-6 30 4 34 16-10-2-18 2-22 10-4-12-10-20-12-26z" fill="#247548"/><circle cx="-4" cy="4" r="7" fill="#E23B4B"/><circle cx="6" cy="6" r="7" fill="#C72F3E"/></g>`;
  o += sparkle(360, 48, 11, "#FFD36B") + sparkle(46, 352, 8, "#FFFFFF", 0.9) + sparkle(372, 170, 6, "#FFF6C8", 0.9);
  return o;
}

/* ---------- New Year Word Search / New Year's Eve Bingo (variant pages): the puzzles on a midnight-violet night with fireworks ---------- */
function nyBurst(cx, cy, R, col, n, w) {
  let b = glowAt(cx, cy, R * 0.9, col, 0.3, 22);
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    b += `<path d="M${f(cx + Math.cos(a) * R * 0.2)} ${f(cy + Math.sin(a) * R * 0.2)} L${f(cx + Math.cos(a) * R)} ${f(cy + Math.sin(a) * R)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
    b += `<circle cx="${f(cx + Math.cos(a) * (R + 6))}" cy="${f(cy + Math.sin(a) * (R + 6))}" r="${f(w * 0.85)}" fill="#FFF8E1"/>`;
  }
  return b;
}
function wordsearchNyN() {
  let o = bgFill("#2A2466", "#0D1420", { light: "#5B4FB8", lo: 0.3, lx: 50, ly: 10, vig: 0.32 });
  const rnd = rng(3101);
  for (let i = 0; i < 36; i++) o += `<circle cx="${f(rnd() * 400)}" cy="${f(rnd() * 400)}" r="${f(1 + rnd() * 2)}" fill="#fff" opacity="${f(0.2 + rnd() * 0.5)}"/>`;
  o += nyBurst(340, 64, 46, "#FFD36B", 14, 4) + nyBurst(56, 70, 32, "#FF5FA2", 12, 3);
  const rows = ["MIDNIGHT", "BCONFETA", "TOASTXUR", "PARTYZLO", "CLOCKWES", "ROCKETNM", "KISSBOOM", "GLITTERS"];
  const sz = 38, x0 = 48, y0 = 74;
  o += `<g transform="rotate(-4 200 230)">`;
  o += ssh(206, 392, 160, 12, 0.4, 10);
  o += slab(x0 - 14, y0 - 14, 8 * sz + 28, 8 * sz + 28, 20, "#FFF8E1", "#D9BF7A", 8);
  const cap = (c0, r0, c1, r1, col) => `<path d="M${x0 + c0 * sz + sz / 2} ${y0 + r0 * sz + sz / 2} L${x0 + c1 * sz + sz / 2} ${y0 + r1 * sz + sz / 2}" stroke="${col}" stroke-width="${sz * 0.8}" stroke-linecap="round" opacity=".5"/>`;
  o += cap(0, 0, 7, 0, "#F5CF6A") + cap(0, 3, 4, 3, "#FF9FC4") + cap(0, 5, 5, 5, "#8FE3F5");
  rows.forEach((row, r) => [...row].forEach((ch, c) => { o += T(x0 + c * sz + sz / 2, y0 + r * sz + sz / 2 + 2, ch, 22, "#2A2466"); }));
  o += `</g>`;
  o += sparkle(370, 360, 9, "#FFD36B") + sparkle(26, 200, 7, "#FFFFFF", 0.9);
  return o;
}
/* ---------- Valentine's Crossword (variant page, "Love Letter"): a crossword on a lace doily over an envelope, sealed with wax ---------- */
function crosswordValN() {
  let o = bgFill("#8C1238", "#2A0A1C", { light: "#FF9FBF", lo: 0.28, lx: 40, ly: 12, vig: 0.34 });
  // the envelope behind
  o += `<g transform="rotate(8 200 220)"><rect x="40" y="96" width="330" height="240" rx="10" fill="#F6D9DF"/><path d="M40 106 L205 236 L370 106" stroke="#E4B6C0" stroke-width="4" fill="none"/></g>`;
  // lace doily: scallops round a paper disc
  const cx = 196, cy = 214, R = 158;
  for (let k = 0; k < 36; k++) { const a = (k / 36) * Math.PI * 2; o += `<circle cx="${f(cx + Math.cos(a) * R)}" cy="${f(cy + Math.sin(a) * R)}" r="17" fill="#FFF6F8"/>`; }
  o += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#FFF6F8"/>`;
  for (let k = 0; k < 36; k++) { const a = ((k + 0.5) / 36) * Math.PI * 2; o += `<circle cx="${f(cx + Math.cos(a) * (R - 6))}" cy="${f(cy + Math.sin(a) * (R - 6))}" r="4" fill="#F1C3D0"/>`; }
  const s = 44, N = 5, x0 = cx - (s * N) / 2, y0 = cy - (s * N) / 2;
  const grid = ["ROSES", "I#W#E", "N#E#A", "G#E#L", "##T##"];
  const nums = { "0,0": 1, "2,0": 2, "4,0": 3 };
  const typed = new Set(["2,3", "2,4"]);
  o += `<g transform="rotate(-5 ${cx} ${cy})">`;
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const ch = grid[r][c], x = x0 + c * s, y = y0 + r * s;
    if (ch === "#") continue;
    const on = c === 2;
    o += `<rect x="${x + 2}" y="${y + 2}" width="${s - 4}" height="${s - 4}" rx="6" fill="${on ? "#FFE3EC" : "#FFFFFF"}" stroke="#E6C3C6" stroke-width="1.5"/>`;
    if (nums[`${c},${r}`]) o += `<text x="${x + 6}" y="${y + 15}" font-family="Bric" font-weight="800" font-size="10" fill="#C4466E">${nums[`${c},${r}`]}</text>`;
    if (!typed.has(`${c},${r}`)) o += T(x + s / 2, y + s / 2 + 4, ch, 24, "#8C1238");
  }
  // the cursor: a wax seal with a gold ring on the next square
  const sx = x0 + 2 * s + s / 2, sy = y0 + 3 * s + s / 2;
  o += `<circle cx="${sx}" cy="${sy}" r="${s / 2 - 1}" fill="#C8203F" stroke="#F4D27A" stroke-width="3"/>`;
  o += `</g>`;
  // a big wax seal bottom right
  const wx = 330, wy = 330;
  o += ssh(wx, wy + 40, 40, 7, 0.35, 6);
  o += `<path d="M${wx} ${wy - 44} q14 6 22 2 q8 12 18 16 q-2 14 4 22 q-8 10 -6 22 q-12 4 -18 16 q-14 -4 -22 2 q-12 -8 -22 -4 q-6 -12 -18 -16 q2 -14 -4 -22 q8 -10 6 -22 q12 -4 18 -16 q12 4 22 -2z" fill="#B3163A"/>`;
  o += `<circle cx="${wx}" cy="${wy}" r="28" fill="#C8203F" stroke="#8E0F2C" stroke-width="3"/>`;
  o += `<path d="${heartPath(wx, wy, 30)}" fill="#8E0F2C"/>`;
  o += sparkle(56, 52, 10, "#FFE1EA") + sparkle(364, 70, 8, "#F4D27A");
  return o;
}
/* ---------- Valentine's Word Search (variant page): candy hearts with ruby letters on a rose card ---------- */
function heartPath(cx, cy, w) {
  const k = w / 100, x = (v) => f(cx + (v - 50) * k), y = (v) => f(cy + (v - 46) * k);
  return `M${x(50)} ${y(90)}C${x(22)} ${y(70)} ${x(2)} ${y(52)} ${x(2)} ${y(28)}C${x(2)} ${y(12)} ${x(14)} ${y(2)} ${x(28)} ${y(2)}C${x(38)} ${y(2)} ${x(45)} ${y(7)} ${x(50)} ${y(15)}C${x(55)} ${y(7)} ${x(62)} ${y(2)} ${x(72)} ${y(2)}C${x(86)} ${y(2)} ${x(98)} ${y(12)} ${x(98)} ${y(28)}C${x(98)} ${y(52)} ${x(78)} ${y(70)} ${x(50)} ${y(90)}Z`;
}
function wordsearchValN() {
  let o = bgFill("#C23C69", "#2A0A1C", { light: "#FF8FB1", lo: 0.32, lx: 50, ly: 8, vig: 0.34 });
  const rnd = rng(3201);
  for (let i = 0; i < 18; i++) { const cx = rnd() * 400, cy = rnd() * 400, w = 8 + rnd() * 14; o += `<path d="${heartPath(cx, cy, w)}" fill="#FF7FA6" opacity="${f(0.18 + rnd() * 0.25)}"/>`; }
  const rows = ["LOVEXB", "KISSAE", "ROSESS", "HEARTW", "DATEUE", "CANDYT"];
  const candy = ["#FFC2D6", "#FFE7A8", "#C9F0D8", "#D9D0FF", "#FFD9C2"];
  const sz = 46, x0 = 62, y0 = 76;
  o += `<g transform="rotate(-4 200 220)">`;
  o += ssh(200, 384, 160, 12, 0.4, 10);
  o += slab(x0 - 16, y0 - 16, 6 * sz + 32, 6 * sz + 32, 22, "#E35D86", "#7A1A3E", 8);
  const cap = (c0, r0, c1, r1, col) => `<path d="M${x0 + c0 * sz + sz / 2} ${y0 + r0 * sz + sz / 2} L${x0 + c1 * sz + sz / 2} ${y0 + r1 * sz + sz / 2}" stroke="${col}" stroke-width="${sz * 0.86}" stroke-linecap="round" opacity=".55"/>`;
  o += cap(0, 0, 3, 0, "#FFFFFF") + cap(0, 3, 4, 3, "#FFE7A8") + cap(5, 0, 5, 5, "#C9F0D8");
  rows.forEach((row, r) => [...row].forEach((ch, c) => {
    const cx = x0 + c * sz + sz / 2, cy = y0 + r * sz + sz / 2;
    o += `<path d="${heartPath(cx, cy + 1, sz * 0.94)}" fill="${candy[(r * 6 + c) % 5]}"/>`;
    o += `<ellipse cx="${f(cx - sz * 0.2)}" cy="${f(cy - sz * 0.22)}" rx="${f(sz * 0.12)}" ry="${f(sz * 0.07)}" fill="#fff" opacity=".7" transform="rotate(-30 ${f(cx - sz * 0.2)} ${f(cy - sz * 0.22)})"/>`;
    o += T(cx, cy - 1, ch, 21, "#A3123F");
  }));
  o += `</g>`;
  o += `<path d="${heartPath(352, 52, 48)}" fill="#FF5F8F"/>` + sparkle(36, 360, 8, "#FFE1EA") + sparkle(372, 340, 9, "#FFD36B");
  return o;
}
function bingoNyN() {
  let o = bgFill("#2A2466", "#0D1420", { light: "#5B4FB8", lo: 0.3, lx: 50, ly: 10, vig: 0.32 });
  const rnd = rng(3102);
  for (let i = 0; i < 36; i++) o += `<circle cx="${f(rnd() * 400)}" cy="${f(rnd() * 400)}" r="${f(1 + rnd() * 2)}" fill="#fff" opacity="${f(0.2 + rnd() * 0.5)}"/>`;
  o += nyBurst(80, 70, 44, "#FFD36B", 14, 4) + nyBurst(300, 52, 30, "#5FE3FF", 12, 3);
  // the card
  const cx0 = 60, cy0 = 136, cs = 50;
  o += `<g transform="rotate(-6 180 260)">` + ssh(180, 392, 140, 12, 0.4, 10) + slab(cx0 - 12, cy0 - 50, 5 * cs + 24, 5 * cs + 62, 18, "#FFF8E1", "#D9BF7A", 8);
  [..."BINGO"].forEach((ch, i) => { o += T(cx0 + i * cs + cs / 2, cy0 - 24, ch, 26, "#2A2466"); });
  const nums = [[3, 19, 33, 52, 70], [8, 21, 38, 47, 66], [12, 25, 0, 58, 61], [5, 17, 41, 55, 73], [14, 28, 44, 49, 68]];
  const dab = new Set(["0,0", "1,1", "3,3", "4,4", "2,2", "1,3"]);
  nums.forEach((row, r) => row.forEach((n, c) => {
    const x = cx0 + c * cs, y = cy0 + r * cs;
    if (dab.has(`${c},${r}`)) o += `<circle cx="${x + cs / 2}" cy="${y + cs / 2}" r="${cs * 0.4}" fill="#E2B23A" opacity=".9"/>`;
    o += n ? T(x + cs / 2, y + cs / 2 + 3, String(n), 18, "#2A2466") : T(x + cs / 2, y + cs / 2 + 3, "★", 22, "#C99A1E");
  }));
  o += `</g>`;
  // the gold ball, top right
  const bx = 318, by = 150;
  o += ssh(bx, by + 62, 44, 8, 0.35, 6) + `<circle cx="${bx}" cy="${by}" r="52" fill="#E2B23A"/><circle cx="${bx}" cy="${by}" r="30" fill="#FFF8E1"/>` + T(bx, by + 3, "2027".slice(2), 26, "#2A2466") + `<ellipse cx="${bx - 18}" cy="${by - 26}" rx="14" ry="7" fill="#fff" opacity=".45" transform="rotate(-30 ${bx - 18} ${by - 26})"/>`;
  o += sparkle(366, 300, 9, "#FFD36B") + sparkle(30, 360, 7, "#FFFFFF", 0.9);
  return o;
}

/* ---------- New Year's Eve Quiz (variant page): a question card with four answers (one right, in gold) under midnight fireworks ---------- */
function xmasquizNyN() {
  let o = bgFill("#2A2466", "#0D1420", { light: "#5B4FB8", lo: 0.3, lx: 50, ly: 10, vig: 0.32 });
  const rnd = rng(3103);
  for (let i = 0; i < 40; i++) o += `<circle cx="${f(rnd() * 400)}" cy="${f(rnd() * 400)}" r="${f(1 + rnd() * 2)}" fill="#fff" opacity="${f(0.2 + rnd() * 0.5)}"/>`;
  o += nyBurst(332, 62, 44, "#FFD36B", 14, 4) + nyBurst(62, 58, 30, "#FF5FA2", 12, 3);
  o += `<g transform="rotate(-4 200 220)">`;
  // the question card
  o += ssh(200, 186, 150, 10, 0.4, 8) + slab(52, 92, 296, 92, 18, "#3A2A8A", "#1C1850", 8);
  o += `<rect x="70" y="112" width="190" height="11" rx="5.5" fill="#FFFFFF" opacity=".85"/><rect x="70" y="134" width="150" height="11" rx="5.5" fill="#FFFFFF" opacity=".55"/>`;
  o += `<circle cx="306" cy="138" r="24" fill="#FFD36B"/>` + T(306, 141, "?", 30, "#2A2466");
  // four answers, the second one right
  [0, 1, 2, 3].forEach((k) => {
    const y = 206 + k * 44, right = k === 1;
    o += slab(64, y, 272, 34, 12, right ? "#FFD36B" : "#FFF8E1", right ? "#C99A1E" : "#CFC7EA", 4);
    o += `<circle cx="84" cy="${y + 17}" r="9" fill="${right ? "#2A2466" : "#5B4FB8"}" opacity="${right ? 1 : 0.35}"/>`;
    o += `<rect x="102" y="${y + 12}" width="${[120, 90, 140, 104][k]}" height="10" rx="5" fill="#2A2466" opacity="${right ? 0.8 : 0.3}"/>`;
    if (right) o += `<path d="M308 ${y + 17} l8 8 l14 -16" stroke="#2A2466" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  o += `</g>`;
  o += sparkle(366, 330, 9, "#FFD36B") + sparkle(28, 300, 7, "#FFFFFF", 0.9) + sparkle(372, 160, 6, "#FFF6C8", 0.9);
  return o;
}

/* ---------- Christmas Word Scramble (variant page): baubles with letters dropping into cream slots spelling SLEIGH ---------- */
function scrambleXmasN() {
  let o = bgFill("#1E5A45", "#0A2A24", { light: "#FFE7A8", lo: 0.26, lx: 50, ly: 18, vig: 0.34 });
  const rnd = rng(1712);
  for (let i = 0; i < 40; i++) o += `<circle cx="${f(rnd() * 400)}" cy="${f(rnd() * 400)}" r="${f(1 + rnd() * 2.2)}" fill="#fff" opacity="${f(0.2 + rnd() * 0.5)}"/>`;
  // the answer row: S L E filled, three empty slots
  const word = "SLEIGH", sw = 50, gap = 8, x0 = 200 - (6 * sw + 5 * gap) / 2, y0 = 254;
  o += ssh(200, y0 + 78, 170, 10, 0.4, 8);
  [...word].forEach((ch, i) => {
    const x = x0 + i * (sw + gap);
    if (i < 3) {
      o += `<rect x="${x}" y="${y0 + 5}" width="${sw}" height="58" rx="12" fill="#A8916A"/>` + `<rect x="${x}" y="${y0}" width="${sw}" height="58" rx="12" fill="#FFFAF0"/>`;
      o += `<rect x="${x + 4}" y="${y0 + 4}" width="${sw - 8}" height="14" rx="7" fill="#FFFFFF" opacity=".7"/>` + T(x + sw / 2, y0 + 31, ch, 32, "#8A1F2C");
    } else {
      o += `<rect x="${x}" y="${y0}" width="${sw}" height="58" rx="12" fill="#0B2A22" opacity=".55"/><rect x="${x + 1.5}" y="${y0 + 1.5}" width="${sw - 3}" height="55" rx="11" fill="none" stroke="#FFD36B" stroke-width="3" opacity=".45"/>`;
    }
  });
  // three baubles still to place: H, G, I
  const bauble = (cx, cy, r, ch, red, rot) => {
    const [g0, g1] = red ? ["#FF6A74", "#9E1A26"] : ["#FFE9A0", "#B9801A"];
    const id = U("bb");
    return `<g transform="rotate(${rot} ${cx} ${cy})"><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${g0}"/><stop offset="1" stop-color="${g1}"/></radialGradient></defs>` +
      `<line x1="${cx}" y1="${cy - r - 40}" x2="${cx}" y2="${cy - r - 8}" stroke="#E0C27A" stroke-width="2.5"/>` +
      `<rect x="${cx - r * 0.28}" y="${cy - r - 10}" width="${r * 0.56}" height="12" rx="3" fill="#C9A23E"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})"/>` +
      `<ellipse cx="${cx - r * 0.38}" cy="${cy - r * 0.42}" rx="${r * 0.3}" ry="${r * 0.18}" fill="#FFFFFF" opacity=".6" transform="rotate(-30 ${cx - r * 0.38} ${cy - r * 0.42})"/>` +
      T(cx, cy + 2, ch, r * 1.05, red ? "#FFF6E6" : "#5A1018") + `</g>`;
  };
  o += glowAt(200, 120, 120, "#FFD36B", 0.18, 30);
  o += bauble(108, 136, 40, "H", true, -8) + bauble(204, 112, 44, "G", false, 4) + bauble(300, 140, 40, "I", true, 10);
  // holly in the corner and sparkles
  o += `<g transform="translate(372 372) rotate(160)"><path d="M0 0c-18-6-30 4-34 16 10-2 18 2 22 10 4-12 10-20 12-26z" fill="#2E8B57"/><path d="M0 0c18-6 30 4 34 16-10-2-18 2-22 10-4-12-10-20-12-26z" fill="#247548"/><circle cx="-4" cy="4" r="7" fill="#E23B4B"/><circle cx="6" cy="6" r="7" fill="#C72F3E"/></g>`;
  o += sparkle(50, 56, 10, "#FFD36B") + sparkle(356, 56, 8, "#FFF6C8", 0.9) + sparkle(40, 350, 7, "#FFFFFF", 0.8);
  return o;
}

/* ---------- Christmas Drawing Game (variant page): the sketch pad with a snowman doodle on Christmas red, pencil and a guess bubble ---------- */
function hopsketchXmasN() {
  const d = U("dots");
  const K = "#1B1B2F";
  let o = `<defs><pattern id="${d}" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="2.4" fill="#FFFFFF" opacity=".35"/></pattern></defs><rect width="400" height="400" fill="#D7303E"/><rect width="400" height="400" fill="url(#${d})"/>`;
  o += `<g transform="rotate(-6 200 200)"><rect x="78" y="70" width="250" height="250" rx="22" fill="${K}" transform="translate(8 10)"/><rect x="78" y="70" width="250" height="250" rx="22" fill="#FFFDF6" stroke="${K}" stroke-width="8"/>`;
  o += `<g fill="${K}">` + [110, 150, 190, 230, 270, 310].map((x) => `<circle cx="${x}" cy="66" r="7"/>`).join("") + `</g>`;
  // the doodle: a snowman with a top hat, scarf and carrot nose
  o += `<g stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">` +
    `<circle cx="203" cy="248" r="48" fill="#FFFFFF"/><circle cx="203" cy="166" r="34" fill="#FFFFFF"/>` +
    `<rect x="178" y="104" width="50" height="34" rx="4" fill="${K}"/><rect x="166" y="134" width="74" height="10" rx="5" fill="${K}"/><rect x="180" y="124" width="46" height="8" fill="#D7303E" stroke="none"/>` +
    `<path d="M176 194 C190 204 216 204 230 194 L236 214 L222 208" fill="#2E9A63"/>` +
    `<path d="M203 168 L236 176 L203 178Z" fill="#FF8C2B"/>` +
    `<path d="M160 230 L124 206 M246 230 L282 206 M124 206 L116 194 M124 206 L110 210 M282 206 L290 194 M282 206 L296 210" fill="none"/></g>` +
    `<g fill="${K}"><circle cx="191" cy="158" r="4.5"/><circle cx="215" cy="158" r="4.5"/><circle cx="203" cy="232" r="5"/><circle cx="203" cy="254" r="5"/><circle cx="203" cy="276" r="5"/></g>` +
    `<path d="M112 296 c10 -8 20 8 30 0 s20 8 30 0 M240 300 c10 -8 20 8 30 0" stroke="#7FB6E8" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
  // the pencil, striped like a candy cane
  o += `<g transform="rotate(38 300 300)"><rect x="230" y="282" width="150" height="34" rx="6" fill="${K}" transform="translate(5 7)"/><rect x="252" y="282" width="128" height="34" fill="#FFFFFF" stroke="${K}" stroke-width="6"/>` +
    [0, 1, 2, 3].map((k) => `<path d="M${270 + k * 26} 285 l14 0 l-12 28 l-14 0z" fill="#D7303E"/>`).join("") +
    `<rect x="352" y="282" width="28" height="34" fill="#2E9A63" stroke="${K}" stroke-width="6"/><path d="M252 282 L218 299 L252 316Z" fill="#F7D6A5" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M226 295 L218 299 L226 303Z" fill="${K}"/></g>`;
  // a guess bubble with a tick
  o += `<g transform="translate(26 296)"><circle cx="34" cy="38" r="32" fill="${K}"/><circle cx="30" cy="32" r="32" fill="#C8F53B" stroke="${K}" stroke-width="6"/><path d="M16 33 L27 44 L45 22" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  // snowflake sparkles
  o += `<g fill="#FFFDF6" stroke="${K}" stroke-width="4" stroke-linejoin="round"><path d="M340 70 l8 18 18 8 -18 8 -8 18 -8 -18 -18 -8 18 -8z"/><path d="M50 120 l6 13 13 6 -13 6 -6 13 -6 -13 -13 -6 13 -6z"/></g>`;
  return o;
}

/* ---------- Christmas Emoji Quiz (variant page): a speech card spelling a film in emojis, four answer pills ---------- */
function xmasEmojiN() {
  let o = bgFill("#2B3F8C", "#0E1638", { light: "#9FD0FF", lo: 0.28, lx: 50, ly: 22, vig: 0.36 });
  const r = rng(2412);
  for (let i = 0; i < 44; i++) o += `<circle cx="${f(r() * 400)}" cy="${f(r() * 400)}" r="${f(1 + r() * 2.2)}" fill="#FFFFFF" opacity="${f(0.25 + r() * 0.5)}"/>`;
  o += ssh(200, 250, 150, 12, 0.45, 10);
  o += `<g transform="rotate(-5 200 150)">` + slab(62, 62, 276, 150, 30, "#FFFDF6", "#BFC9E0", 9) +
    `<path d="M120 212 L104 252 L156 212Z" fill="#BFC9E0" transform="translate(0 9)"/><path d="M120 210 L104 250 L156 210Z" fill="#FFFDF6"/>` +
    [["🏠", 120], ["👦", 200], ["✈️", 280]].map(([e, x]) => `<text x="${x}" y="140" text-anchor="middle" dominant-baseline="central" font-family="Noto Color Emoji" font-size="62">${e}</text>`).join("") + `</g>`;
  const pill = (x, y, w, on) => (on ? glowAt(x + w / 2, y + 17, 60, "#C8F53B", 0.35, 16) : "") + slab(x, y, w, 34, 17, on ? "#C8F53B" : "#1B2A5E", on ? "#7FA200" : "#0B1436", 5) +
    `<rect x="${x + 18}" y="${y + 13}" width="${w - 36}" height="8" rx="4" fill="${on ? "#0A1F2B" : "#5A6FB0"}" opacity="${on ? 0.5 : 1}"/>`;
  o += pill(62, 282, 132, false) + pill(206, 282, 132, true) + pill(62, 328, 132, false) + pill(206, 328, 132, false);
  o += sparkle(48, 52, 10, "#FFD36B") + sparkle(358, 236, 8, "#FFFFFF", 0.9);
  return o;
}

/* ---------- Christmas Movie Trivia (variant page): a clapperboard with a snowflake, film strip and popcorn ---------- */
function xmasMoviesN() {
  let o = bgFill("#8A1F2C", "#2A0A10", { light: "#FFD9A0", lo: 0.3, lx: 40, ly: 20, vig: 0.38 });
  const r = rng(1993);
  for (let i = 0; i < 40; i++) o += `<circle cx="${f(r() * 400)}" cy="${f(r() * 400)}" r="${f(1 + r() * 2.2)}" fill="#FFFFFF" opacity="${f(0.2 + r() * 0.45)}"/>`;
  // a film strip sweeping behind
  o += `<g transform="rotate(-14 200 200)"><rect x="-20" y="250" width="440" height="74" fill="#14141C"/>` +
    Array.from({ length: 22 }, (_, i) => `<rect x="${-12 + i * 20}" y="256" width="10" height="8" rx="2" fill="#F4E7C8" opacity=".8"/><rect x="${-12 + i * 20}" y="310" width="10" height="8" rx="2" fill="#F4E7C8" opacity=".8"/>`).join("") +
    [0, 1, 2, 3, 4].map((k) => `<rect x="${10 + k * 84}" y="270" width="72" height="34" rx="3" fill="${["#2E9A63", "#FFD36B", "#4FA8E8", "#E94B5A", "#F4E7C8"][k]}" opacity=".85"/>`).join("") + `</g>`;
  o += ssh(180, 248, 120, 12, 0.5, 10);
  // the clapperboard
  o += `<g transform="rotate(-6 180 160)">` + slab(70, 110, 220, 130, 12, "#1E1E28", "#0A0A10", 8) +
    `<g transform="rotate(-12 70 110)">` + slab(70, 76, 220, 32, 6, "#FFFFFF", "#B9B9C4", 5) +
    [0, 1, 2, 3, 4].map((k) => `<path d="M${84 + k * 44} 76 h22 l-14 32 h-22z" fill="#E94B5A"/>`).join("") + `</g>` +
    [0, 1, 2].map((k) => `<rect x="86" y="${134 + k * 30}" width="${[150, 110, 130][k]}" height="8" rx="4" fill="#FFFFFF" opacity=".25"/>`).join("") +
    `<g transform="translate(244 176)" stroke="#BFE6FF" stroke-width="5" stroke-linecap="round" fill="none">` + [0, 60, 120].map((a) => `<g transform="rotate(${a})"><path d="M0 -26 V26"/><path d="M-7 -20 L0 -13 L7 -20 M-7 20 L0 13 L7 20"/></g>`).join("") + `</g></g>`;
  // popcorn bucket
  o += ssh(320, 362, 46, 8, 0.5, 6) +
    `<path d="M282 250 L358 250 L346 356 L294 356Z" fill="#FFFFFF"/>` + [0, 1, 2].map((k) => `<path d="M${292 + k * 22} 250 h12 l-3 106 h-10z" fill="#E94B5A"/>`).join("") +
    [[290, 246], [306, 236], [324, 240], [342, 244], [316, 226], [298, 232], [334, 230], [352, 252], [284, 254]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#FFF3C9"/><circle cx="${x - 3}" cy="${y - 3}" r="5" fill="#FFFFFF"/>`).join("");
  o += sparkle(50, 56, 10, "#FFD36B") + sparkle(360, 70, 8, "#FFFFFF", 0.9);
  return o;
}

/* ---------- Christmas Riddles (variant page): a wrapped present with a "?" gift tag, under a starry sky ---------- */
function xmasRiddlesN() {
  let o = bgFill("#4B2E83", "#160C2E", { light: "#FFC9F0", lo: 0.26, lx: 56, ly: 20, vig: 0.36 });
  const r = rng(777);
  for (let i = 0; i < 46; i++) o += `<circle cx="${f(r() * 400)}" cy="${f(r() * 400)}" r="${f(1 + r() * 2.2)}" fill="#FFFFFF" opacity="${f(0.25 + r() * 0.5)}"/>`;
  o += ssh(180, 352, 130, 12, 0.5, 10);
  // the present
  o += slab(70, 180, 220, 160, 14, "#2E9A63", "#145A3A", 9) + slab(58, 152, 244, 42, 12, "#35B072", "#1A6A44", 7);
  o += `<rect x="166" y="152" width="28" height="197" fill="#E94B5A"/><rect x="166" y="152" width="28" height="197" fill="#000" opacity=".08"/>`;
  o += `<g fill="#E94B5A"><path d="M180 150 C140 104 104 122 118 146 C126 160 160 158 180 150Z"/><path d="M180 150 C220 104 256 122 242 146 C234 160 200 158 180 150Z"/></g><circle cx="180" cy="150" r="14" fill="#C72F3E"/>`;
  // string to the tag
  o += `<path d="M194 152 C240 150 262 128 284 112" fill="none" stroke="#FFD36B" stroke-width="3"/>`;
  o += `<g transform="rotate(16 312 112)">` + slab(272, 66, 92, 104, 10, "#FFF6E0", "#C9B48A", 6) +
    `<circle cx="318" cy="80" r="6" fill="#4B2E83"/>` + T(318, 126, "?", 66, "#C72F3E") + `</g>`;
  o += sparkle(54, 60, 11, "#FFD36B") + sparkle(84, 112, 6, "#FFFFFF", 0.9) + sparkle(356, 260, 9, "#FFF6C8", 0.9);
  return o;
}

/* ---------- Bingo Caller (variant page): the called-numbers board, a ball just drawn and a microphone ---------- */
function bingoCallerN() {
  let o = bgFill("#0F5C6E", "#06222B", { light: "#8FF3EA", lo: 0.26, lx: 40, ly: 20, vig: 0.36 });
  o += ssh(170, 346, 150, 12, 0.5, 10);
  o += `<g transform="rotate(-5 170 220)">` + slab(26, 112, 290, 222, 18, "#0B1E25", "#030C10", 9);
  const called = new Set([3, 7, 12, 18, 21, 25, 33, 38, 41, 44, 52, 55, 58, 61, 66, 70, 73, 79, 84, 88]);
  for (let k = 0; k < 90; k++) {
    const c = k % 10, rr = Math.floor(k / 10), n = k + 1, x = 40 + c * 27, y = 126 + rr * 22;
    const on = called.has(n);
    o += `<rect x="${x}" y="${y}" width="23" height="18" rx="4" fill="${on ? (n === 55 ? "#FFD36B" : "#C8F53B") : "#16343E"}"/>` + T(x + 11.5, y + 9.5, n, 10, on ? "#0A1F2B" : "#4E6E78");
  }
  o += `</g>`;
  // the ball just drawn
  const [ball] = [rg("#FFFFFF", "#F2B93A", 34, 28, 74)];
  o += ball[0] + glowAt(316, 98, 56, "#FFD36B", 0.4, 18) + `<circle cx="316" cy="98" r="52" fill="${ball[1]}"/><circle cx="316" cy="98" r="32" fill="#FFFFFF"/>` + T(316, 100, "55", 30, "#0A1F2B");
  // microphone
  o += `<g transform="translate(340 236) rotate(24)"><rect x="-10" y="20" width="20" height="96" rx="8" fill="#1B1B2F"/><rect x="-5" y="24" width="4" height="80" rx="2" fill="#FFFFFF" opacity=".25"/>` +
    `<circle cx="0" cy="0" r="30" fill="#CBD5D8"/><circle cx="0" cy="0" r="30" fill="none" stroke="#98A6AB" stroke-width="4"/>` +
    [-16, -8, 0, 8, 16].map((d) => `<path d="M${d} -26 V26" stroke="#98A6AB" stroke-width="2"/>`).join("") + `<rect x="-14" y="26" width="28" height="10" rx="4" fill="#E94B5A"/></g>`;
  o += sparkle(48, 60, 10, "#FFD36B") + sparkle(250, 40, 7, "#FFFFFF", 0.9);
  return o;
}

/* ---------- Christmas Solitaire (variant page): three cards fanned on pine felt, the gift-wrapped back, holly ---------- */
function solitaireXmasN() {
  let o = bgFill("#1E5A45", "#0A2A24", { light: "#FFE7A8", lo: 0.26, lx: 50, ly: 20, vig: 0.34 }) + CSHADOW;
  const r = rng(2412);
  for (let i = 0; i < 40; i++) o += `<circle cx="${f(r() * 400)}" cy="${f(r() * 400)}" r="${f(1 + r() * 2.2)}" fill="#fff" opacity="${f(0.2 + r() * 0.5)}"/>`;
  // the Christmas card back, tilted behind
  const bx = 70, by = 96, bw = 120, bh = 168;
  o += `<g transform="rotate(-18 ${bx + bw / 2} ${by + bh / 2})"><rect x="${bx + 3}" y="${by + 7}" width="${bw}" height="${bh}" rx="12" fill="#000" opacity=".35" filter="url(#cshadow)"/>` +
    `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="12" fill="#FFF8EA"/><rect x="${bx + 8}" y="${by + 8}" width="${bw - 16}" height="${bh - 16}" rx="8" fill="#C72F3E"/>` +
    `<rect x="${bx + bw / 2 - 6}" y="${by + 8}" width="12" height="${bh - 16}" fill="#FFD36B"/><rect x="${bx + 8}" y="${by + bh / 2 - 6}" width="${bw - 16}" height="12" fill="#FFD36B"/>` +
    `<circle cx="${bx + bw / 2}" cy="${by + bh / 2}" r="20" fill="#2E9A63" stroke="#FFF8EA" stroke-width="3"/>` +
    `<path d="M${bx + bw / 2} ${by + bh / 2 - 12} l3.6 8 8.6 .4 -6.6 5.6 2.2 8.4 -7.8-4.6 -7.8 4.6 2.2-8.4 -6.6-5.6 8.6-.4z" fill="#FFD36B"/></g>`;
  o += cardR(150, 110, 120, 168, "Ah", -4) + cardR(212, 128, 120, 168, "Ks", 12);
  o += `<g transform="translate(330 330) rotate(160)"><path d="M0 0c-18-6-30 4-34 16 10-2 18 2 22 10 4-12 10-20 12-26z" fill="#2E8B57"/><path d="M0 0c18-6 30 4 34 16-10-2-18 2-22 10-4-12-10-20-12-26z" fill="#247548"/><circle cx="-4" cy="4" r="7" fill="#E23B4B"/><circle cx="6" cy="6" r="7" fill="#C72F3E"/></g>`;
  o += sparkle(56, 60, 10, "#FFD36B") + sparkle(350, 70, 8, "#FFF6C8", 0.9) + sparkle(44, 340, 7, "#FFFFFF", 0.8);
  return o;
}

/* ---------- Christmas Mahjong (variant page): tiles stacked as a Christmas tree with a gold star on top ---------- */
function mahjongXmasN() {
  let o = bgFill("#8A1F2C", "#2A0A10", { light: "#FFD9A0", lo: 0.32, lx: 50, ly: 20, vig: 0.36 });
  const r = rng(1225);
  for (let i = 0; i < 44; i++) o += `<circle cx="${f(r() * 400)}" cy="${f(r() * 400)}" r="${f(1 + r() * 2.2)}" fill="#fff" opacity="${f(0.2 + r() * 0.5)}"/>`;
  const w = 46, h = 60, g = 4;
  // the game's porcelain faces on the Christmas page's red-and-gold tile sides
  const faces = [{ c: 1 }, { b: 3 }, { c: 5 }, { white: 1 }, { b: 2 }, { c: 9 }, { season: 1 }, { c: 4 }, { b: 6 }, { c: 3 }], XS = ["#8A1F2C", "#E0C27A"];
  o += ssh(200, 372, 130, 12, 0.5, 10);
  let k = 0;
  const rowsW = [1, 2, 3, 4];
  rowsW.forEach((n, ri) => {
    const y = 96 + ri * (h - 6);
    const x0 = 200 - (n * w + (n - 1) * g) / 2 - 3;
    for (let c = 0; c < n; c++) o += pfTile(x0 + c * (w + g), y, w, h, faces[k++ % faces.length], false, XS);
  });
  // trunk tiles
  o += pfTile(200 - w / 2 - 3, 96 + 4 * (h - 6), w, h, { b: 2 }, false, XS);
  // the star on top
  o += glowAt(200, 70, 50, "#FFD36B", 0.55, 16);
  o += `<path d="M200 36 L210 60 L236 62 L216 79 L222 104 L200 90 L178 104 L184 79 L164 62 L190 60Z" fill="#FFD36B" stroke="#FFF3C4" stroke-width="3" stroke-linejoin="round"/>`;
  o += sparkle(60, 70, 10, "#FFD36B") + sparkle(340, 110, 8, "#FFF6C8", 0.9) + sparkle(330, 320, 7, "#FFFFFF", 0.8);
  return o;
}

/* ---------- Christmas Bingo (variant page): the bingo card in Christmas colours, a red ball, snowflake free space ---------- */
function bingoXmasN() {
  let o = bgFill("#1E5A45", "#0A2A24", { light: "#FFE7A8", lo: 0.24, lx: 60, ly: 24, vig: 0.36 });
  const rnd = rng(1224);
  for (let i = 0; i < 40; i++) o += `<circle cx="${f(rnd() * 400)}" cy="${f(rnd() * 400)}" r="${f(1 + rnd() * 2.2)}" fill="#fff" opacity="${f(0.2 + rnd() * 0.5)}"/>`;
  o += ssh(190, 356, 140, 14, 0.5, 10);
  o += `<g transform="translate(-14 18) rotate(-8 180 220)">` + slab(62, 118, 236, 236, 22, "#FFFAF0", "#D8C39A", 9);
  "BINGO".split("").forEach((l, i) => (o += T(96 + i * 42, 144, l, 26, "#1F6B4A")));
  const nums = [[7, 19, 33, 52, 70], [3, 21, 38, 47, 66], [12, 25, 0, 58, 61], [9, 17, 41, 55, 73], [14, 28, 44, 49, 68]];
  const dab = new Set(["0,0", "1,1", "4,4", "0,3", "1,4", "3,0"]);
  nums.forEach((row, r) =>
    row.forEach((n, c) => {
      const x = 76 + c * 42, y = 160 + r * 38;
      if (n === 0) {
        o += `<rect x="${x}" y="${y}" width="38" height="34" rx="8" fill="#1F6B4A"/>` + T(x + 19, y + 17, "❄", 18, "#FFFFFF");
        return;
      }
      o += `<rect x="${x}" y="${y}" width="38" height="34" rx="8" fill="#FFFFFF"/>`;
      if (r === 3 && c === 3) o += `<rect x="${x - 3}" y="${y - 3}" width="44" height="40" rx="10" fill="none" stroke="#FFD36B" stroke-width="5"/>` + T(x + 19, y + 17, n, 16, "#173039");
      else if (dab.has(`${r},${c}`)) o += `<circle cx="${x + 19}" cy="${y + 17}" r="15" fill="#C0303E" opacity=".95"/>` + T(x + 19, y + 17, n, 16, "#FFFFFF");
      else o += T(x + 19, y + 17, n, 16, "#173039");
    }),
  );
  o += `</g>`;
  const [ball] = [rg("#FFFFFF", "#D23A48", 34, 28, 74)];
  o += ball[0] + glowAt(318, 92, 56, "#E94B5A", 0.4, 18);
  o += `<circle cx="318" cy="92" r="54" fill="${ball[1]}"/><circle cx="318" cy="92" r="33" fill="#FFFFFF"/>`;
  o += T(318, 80, "G", 15, "#7A1622") + T(318, 101, "55", 26, "#0A1F2B");
  // a Santa hat on the ball
  o += `<path d="M284 58 C292 30 330 22 350 40 C358 48 362 60 362 70 Z" fill="#E94B5A"/><rect x="276" y="52" width="92" height="16" rx="8" fill="#FFFFFF" transform="rotate(-8 322 60)"/><circle cx="366" cy="74" r="9" fill="#FFFFFF"/>`;
  o += sparkle(60, 80, 10, "#FFD36B") + sparkle(356, 230, 8, "#FFF6C8", 0.9);
  return o;
}
/* ---------- Draw Together: one heart painted in two strokes, rose and teal, blending where they meet ---------- */
function drawtogetherN() {
  let o = bgFill("#4B3768", "#1C1430", { light: "#FFB8C9", lo: 0.32, lx: 50, ly: 36, vig: 0.34 });
  const tex = U("tx"), mixB = U("mb"), mixT = U("mt"), soft = U("sf");
  o += `<defs><filter id="${tex}" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="400"><feTurbulence type="fractalNoise" baseFrequency="0.7 0.05" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>` +
    `<linearGradient id="${mixB}" gradientUnits="userSpaceOnUse" x1="150" y1="0" x2="250" y2="0"><stop offset="0" stop-color="#FF8FB1" stop-opacity="0"/><stop offset=".3" stop-color="#FF8FB1"/><stop offset=".5" stop-color="#A99BD0"/><stop offset=".7" stop-color="#1FD1C1"/><stop offset="1" stop-color="#1FD1C1" stop-opacity="0"/></linearGradient>` +
    `<linearGradient id="${mixT}" gradientUnits="userSpaceOnUse" x1="176" y1="0" x2="224" y2="0"><stop offset="0" stop-color="#FF8FB1" stop-opacity="0"/><stop offset=".35" stop-color="#FF8FB1"/><stop offset=".5" stop-color="#A99BD0"/><stop offset=".65" stop-color="#1FD1C1"/><stop offset="1" stop-color="#1FD1C1" stop-opacity="0"/></linearGradient>` +
    `<filter id="${soft}" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="400"><feGaussianBlur stdDeviation="2.4"/></filter></defs>`;
  o += ssh(200, 352, 128, 12, 0.5, 10);
  const left = "M200 318 C150 280 96 238 96 180 C96 142 124 118 156 118 C180 118 194 132 200 150";
  const right = "M200 318 C250 280 304 238 304 180 C304 142 276 118 244 118 C220 118 206 132 200 150";
  const stroke = (d, c, w, extra = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  // depth, then the paint itself
  o += `<g transform="translate(0 8)" opacity=".5">` + stroke(left, "#7E2F55", 54) + stroke(right, "#0B6963", 54) + `</g>`;
  o += `<g filter="url(#${tex})">` + stroke(left, "#FF8FB1", 52) + stroke(right, "#1FD1C1", 52) + `</g>`;
  // wet paint mixing where the two strokes meet
  o += `<g filter="url(#${soft})"><path d="M162 288 C178 300 192 308 200 314 C208 308 222 300 238 288" fill="none" stroke="url(#${mixB})" stroke-width="40" stroke-linecap="butt"/>` +
    `<path d="M182 140 C190 132 197 138 200 150 C203 138 210 132 218 140" fill="none" stroke="url(#${mixT})" stroke-width="34" stroke-linecap="round"/></g>`;
  // bristle marks running along each stroke
  const marks = (d, c, dx, dy, w, dash, op) => stroke(d, c, w, `stroke-dasharray="${dash}" transform="translate(${dx} ${dy})" opacity="${op}"`);
  o += marks(left, "#FFE0EA", -12, -3, 2.5, "90 14 40 22", 0.55) + marks(left, "#D9577F", 11, 5, 2.5, "60 30 80 18", 0.45) + marks(left, "#FFE0EA", 2, 0, 1.6, "30 40 120 20", 0.4);
  o += marks(right, "#D2FFF8", 12, -3, 2.5, "90 14 40 22", 0.55) + marks(right, "#0F9A8E", -11, 5, 2.5, "60 30 80 18", 0.45) + marks(right, "#D2FFF8", -2, 0, 1.6, "30 40 120 20", 0.4);
  // the two brushes that painted it, crossed above the heart
  const brush = (x, y, rot, wet, handle, handleD) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})">` +
    `<g transform="translate(5 7)" opacity=".28"><rect x="-10" y="-96" width="20" height="124" rx="10" fill="#08060f"/><path d="M-13 28 C-15 56 -8 84 0 98 C8 84 15 56 13 28Z" fill="#08060f"/></g>` +
    `<rect x="-10" y="-96" width="20" height="124" rx="10" fill="${handleD}" transform="translate(0 3)"/>` +
    `<rect x="-10" y="-96" width="20" height="124" rx="10" fill="${handle}"/>` +
    `<rect x="-6" y="-90" width="4" height="104" rx="2" fill="#FFFFFF" opacity=".2"/>` +
    `<rect x="-12" y="18" width="24" height="30" rx="4" fill="#CBD5D8"/><rect x="-12" y="18" width="24" height="6" fill="#98A6AB"/><rect x="-7" y="24" width="4" height="22" fill="#FFFFFF" opacity=".55"/>` +
    `<path d="M-13 48 C-15 66 -8 86 0 100 C8 86 15 66 13 48Z" fill="#EBDDC2"/>` +
    `<path d="M-12 66 C-12 80 -6 92 0 100 C6 92 12 80 12 66Z" fill="${wet}"/>` +
    `<path d="M-4 52 C-5 70 -3 86 0 96" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".35"/>` +
    `</g>`;
  o += brush(124, 52, -36, "#D9577F", "#2B6F8A", "#1A4A5E");
  o += brush(276, 52, 36, "#0F9A8E", "#E06A4B", "#A8462E");
  return o;
}

/* ---------- Hopsketch (Guess the Drawing), chosen 12 Nov: its own sticker look (bold outlines, yellow halftone),
   a sketchpad with a doodled rocket, a chunky pencil and a guess bubble filling in letters ---------- */
function hopsketchN() {
  const d = U("dots");
  return `<defs><pattern id="${d}" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="2.2" fill="#F2A900" opacity=".55"/></pattern></defs><rect width="400" height="400" fill="#FFD23F"/><rect width="400" height="400" fill="url(#${d})"/><g transform="rotate(-6 200 200)"><rect x="78" y="70" width="250" height="250" rx="22" fill="#1B1B2F" transform="translate(8 10)"/><rect x="78" y="70" width="250" height="250" rx="22" fill="#FFFDF6" stroke="#1B1B2F" stroke-width="8"/><g fill="#1B1B2F"><circle cx="110" cy="66" r="7"/><circle cx="150" cy="66" r="7"/><circle cx="190" cy="66" r="7"/><circle cx="230" cy="66" r="7"/><circle cx="270" cy="66" r="7"/><circle cx="310" cy="66" r="7"/></g><g stroke="#1B1B2F" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M203 112 C238 140 246 196 230 238 L176 238 C160 196 168 140 203 112Z" fill="#FF4F79"/><circle cx="203" cy="170" r="16" fill="#3EC6FF"/><path d="M176 222 L150 256 L180 248" fill="#FFD23F"/><path d="M230 222 L256 256 L226 248" fill="#FFD23F"/><path d="M188 244 C192 270 214 270 218 244" fill="#FF8C2B"/></g><path d="M120 290 c10 -8 20 8 30 0 s20 8 30 0" stroke="#1B1B2F" stroke-width="4" fill="none" stroke-linecap="round"/></g><g transform="rotate(38 300 300)"><rect x="230" y="282" width="150" height="34" rx="6" fill="#1B1B2F" transform="translate(5 7)"/><rect x="252" y="282" width="128" height="34" fill="#7ED957" stroke="#1B1B2F" stroke-width="6"/><rect x="352" y="282" width="28" height="34" fill="#FF9FB7" stroke="#1B1B2F" stroke-width="6"/><path d="M252 282 L218 299 L252 316Z" fill="#F7D6A5" stroke="#1B1B2F" stroke-width="6" stroke-linejoin="round"/><path d="M226 295 L218 299 L226 303Z" fill="#1B1B2F"/></g><g transform="rotate(8 92 330)"><path d="M30 300 h110 a18 18 0 0 1 18 18 v28 a18 18 0 0 1 -18 18 h-70 l-22 18 v-18 h-18 a18 18 0 0 1 -18 -18 v-28 a18 18 0 0 1 18 -18Z" fill="#1B1B2F" transform="translate(5 6)"/><path d="M30 300 h110 a18 18 0 0 1 18 18 v28 a18 18 0 0 1 -18 18 h-70 l-22 18 v-18 h-18 a18 18 0 0 1 -18 -18 v-28 a18 18 0 0 1 18 -18Z" fill="#3EC6FF" stroke="#1B1B2F" stroke-width="6"/><g fill="#1B1B2F"><rect x="34" y="344" width="15" height="6" rx="3"/><rect x="54" y="344" width="15" height="6" rx="3"/><rect x="74" y="344" width="15" height="6" rx="3"/><rect x="94" y="344" width="15" height="6" rx="3"/><rect x="114" y="344" width="15" height="6" rx="3"/><rect x="134" y="344" width="15" height="6" rx="3"/></g><text x="41" y="335" text-anchor="middle" font-family="Bric" font-weight="800" font-size="30" fill="#FFFDF6" stroke="#1B1B2F" stroke-width="2">R</text></g><g fill="#FF4F79" stroke="#1B1B2F" stroke-width="4" stroke-linejoin="round"><path d="M340 70 l8 18 18 8 -18 8 -8 18 -8 -18 -18 -8 18 -8z"/></g><g fill="#FFFDF6" stroke="#1B1B2F" stroke-width="4" stroke-linejoin="round"><path d="M50 120 l6 13 13 6 -13 6 -6 13 -6 -13 -13 -6 13 -6z"/></g>`;
}
/* ---------- Hopsketch (Guess the Drawing): a sketch pad mid-doodle, a pencil, and the guesses flying in ---------- */
function hopsketchOld() {
  let o = bgFill("#1F5E72", "#0D2A36", { light: "#FFE38A", lo: 0.3, lx: 46, ly: 30, vig: 0.32 });
  const pencilLine = (d, c, w, op = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
  // the pad, tilted, with a soft shadow
  o += ssh(196, 336, 128, 12, 0.45, 10);
  o += `<g transform="rotate(-6 196 214)">` +
    `<rect x="82" y="104" width="228" height="228" rx="16" fill="#0A1F2B" opacity=".35" transform="translate(6 8)"/>` +
    `<rect x="82" y="104" width="228" height="228" rx="16" fill="#FFFDF7"/>` +
    // spiral rings along the top
    Array.from({ length: 7 }, (_, i) => `<rect x="${102 + i * 30}" y="94" width="10" height="24" rx="5" fill="#B9C4C8"/><rect x="${102 + i * 30}" y="94" width="10" height="9" rx="4.5" fill="#E6ECEE"/>`).join("") +
    // the doodle: a house under a sun, drawn in quick strokes
    pencilLine("M128 290 L128 226 L176 186 L224 226 L224 290 Z", "#1B1B1F", 7) +
    pencilLine("M164 290 L164 252 L188 252 L188 290", "#E5383B", 7) +
    pencilLine("M136 300 C170 296 220 302 262 296", "#2A9D5C", 7) +
    `<circle cx="262" cy="160" r="22" fill="#FFB703"/>` +
    pencilLine("M262 124 L262 112 M292 136 L301 128 M298 162 L310 162 M232 136 L223 128", "#FFB703", 6) +
    pencilLine("M226 204 C232 196 238 196 242 204 C246 196 252 196 258 204", "#3A86FF", 5, 0.9) +
    `</g>`;
  // the pencil, leaning on the pad
  o += `<g transform="translate(300 250) rotate(38)">` +
    `<g transform="translate(5 7)" opacity=".3"><rect x="-11" y="-120" width="22" height="130" rx="4" fill="#08121a"/></g>` +
    `<rect x="-11" y="-132" width="22" height="16" rx="4" fill="#FF8FB1"/><rect x="-11" y="-118" width="22" height="10" fill="#CBD5D8"/>` +
    `<rect x="-11" y="-108" width="22" height="104" fill="#FFB703"/><rect x="-11" y="-108" width="7" height="104" fill="#FFD25A"/><rect x="4" y="-108" width="7" height="104" fill="#E09A00"/>` +
    `<path d="M-11 -4 L11 -4 L0 26 Z" fill="#F2D7AE"/><path d="M-4 15 L4 15 L0 26 Z" fill="#1B1B1F"/>` +
    `</g>`;
  // guesses flying in: a question, a near miss, and the right one
  const bubble = (x, y, w, fill, text, tc, tail) =>
    `<g transform="translate(${x} ${y})"><rect x="3" y="5" width="${w}" height="44" rx="22" fill="#08121a" opacity=".25"/>` +
    `<rect width="${w}" height="44" rx="22" fill="${fill}"/><path d="${tail}" fill="${fill}"/>` +
    `<text x="${w / 2}" y="30" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="24" fill="${tc}">${text}</text></g>`;
  o += bubble(40, 52, 64, "#FFFFFF", "?", "#1F5E72", "M18 40 L10 56 L30 42 Z");
  o += bubble(286, 40, 84, "#FFB8C9", "?!", "#7E2F55", "M60 40 L70 56 L48 42 Z");
  o += `<g transform="translate(36 214)"><rect x="3" y="5" width="56" height="56" rx="28" fill="#08121a" opacity=".25"/><circle cx="28" cy="28" r="28" fill="#C8F53B"/>` +
    `<path d="M15 29 L25 39 L42 19" fill="none" stroke="#0A1F2B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return o;
}

/* ---------- Brick Breaker: Sunset Arcade (Nov 2026), a close-up of the ball smashing a chrome brick ---------- */
const BBS = {
  p: ["#FFFFFF", "#FFB0D6", "#FF4FA3", "#8A0E52"],
  y: ["#FFFFFF", "#FFE38A", "#FFB020", "#8A5200"],
  c: ["#FFFFFF", "#9DF7FF", "#22D3EE", "#0A5A6A"],
  v: ["#FFFFFF", "#D4B3FF", "#9B6BFF", "#3A1580"],
  g: ["#FFFFFF", "#D8FF8A", "#9BE22A", "#3A6A06"],
  o: ["#FFFFFF", "#FFB38A", "#FF7A3D", "#8A2A06"],
};
function bbsSky(sunY = 250, horizon = 290) {
  const g = U("sk"), s = U("sn");
  let o = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E0B42"/><stop offset=".45" stop-color="#4E1768"/><stop offset=".72" stop-color="#B23A7C"/><stop offset="1" stop-color="#F06A7E"/></linearGradient>` +
    `<linearGradient id="${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset=".55" stop-color="#FF9A5A"/><stop offset="1" stop-color="#FF4F8F"/></linearGradient></defs>`;
  o += `<rect width="400" height="${horizon + 2}" fill="url(#${g})"/>`;
  for (let i = 0; i < 22; i++) o += `<circle cx="${(i * 89) % 400}" cy="${8 + (i * 53) % 150}" r="${0.8 + (i % 3) * 0.6}" fill="#FFE8F6" opacity="${0.25 + (i % 4) * 0.1}"/>`;
  o += glowAt(200, sunY, 150, "#FF7AA8", 0.45, 30);
  const cp = U("cp");
  o += `<clipPath id="${cp}"><rect x="0" y="0" width="400" height="${horizon}"/></clipPath><g clip-path="url(#${cp})"><circle cx="200" cy="${sunY}" r="118" fill="url(#${s})"/>`;
  for (let i = 0; i < 7; i++) { const y = sunY + 4 + i * 14; o += `<rect x="60" y="${y}" width="280" height="${2 + i * 1.5}" fill="#5A1A6A"/>`; }
  o += `</g>`;
  // the neon grid floor
  o += `<rect y="${horizon}" width="400" height="${400 - horizon}" fill="#1A0830"/>` + `<rect y="${horizon - 2}" width="400" height="4" fill="#FF8AD8"/>` + glowAt(200, horizon, 160, "#FF5AC8", 0.35, 10).replace("<circle", "<ellipse").replace(/r="([\d.]+)"/, 'rx="$1" ry="8"');
  for (let i = 1; i < 9; i++) { const y = horizon + i * i * 1.6; if (y < 400) o += `<path d="M0 ${f(y)} H400" stroke="#FF5AC8" stroke-width="${f(1 + i * 0.25)}" opacity=".55"/>`; }
  for (let i = -9; i <= 9; i++) o += `<path d="M200 ${horizon} L${200 + i * 70} 400" stroke="#FF5AC8" stroke-width="1.6" opacity=".45"/>`;
  return o;
}
function bbsBrick(x, y, w, h, c, r = 7) {
  const [gid, gfill] = lg(c[0], c[2]);
  void gid;
  const id = U("bk");
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".22" stop-color="${c[1]}"/><stop offset=".62" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient></defs>` +
    `<rect x="${f(x)}" y="${f(y + 7)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${c[3]}"/>` +
    `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="url(#${id})"/>` +
    `<rect x="${f(x + 1.5)}" y="${f(y + 1.5)}" width="${f(w - 3)}" height="${f(h - 3)}" rx="${r - 1}" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/>` +
    `<rect x="${f(x + 10)}" y="${f(y + 6)}" width="${f(w * 0.42)}" height="5" rx="2.5" fill="#fff" opacity=".75"/>` + (gfill ? "" : "");
}
function bbsBall(x, y, r, dx, dy) {
  let o = "";
  // a smooth comet tail: a tapered streak with a fading gradient
  const len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, tl = len * 0.75, tid = U("tl");
  const ex = x - ux * tl, ey = y - uy * tl, px = -uy, py = ux;
  o += `<defs><linearGradient id="${tid}" gradientUnits="userSpaceOnUse" x1="${f(x)}" y1="${f(y)}" x2="${f(ex)}" y2="${f(ey)}"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".85"/><stop offset=".5" stop-color="#FF9A5A" stop-opacity=".35"/><stop offset="1" stop-color="#FF5AC8" stop-opacity="0"/></linearGradient></defs>`;
  o += `<path d="M${f(x + px * r)} ${f(y + py * r)} L${f(ex)} ${f(ey)} L${f(x - px * r)} ${f(y - py * r)}Z" fill="url(#${tid})"/>`;
  return o + glowAt(x, y, r * 2.4, "#FFD36A", 0.7, 12) + `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#FFF6D6"/><circle cx="${f(x - r * 0.3)}" cy="${f(y - r * 0.32)}" r="${f(r * 0.38)}" fill="#fff"/>`;
}
/** A: the smash. Big tilted chrome bricks over the sunset; the ball bursts through the middle one. */
function brickbreakerSunA() {
  let o = bbsSky(262, 300);
  o += `<g transform="rotate(-8 200 150)">`;
  const W = 116, H = 50, gap = 8, x0 = -64, y0 = 22;
  const rows = [["p", "y", "c", "v", "p"], ["c", "g", null, "o", "y"], ["v", "p", "y", "c", "g"]];
  rows.forEach((row, r) => row.forEach((k, c) => { if (k) o += bbsBrick(x0 + c * (W + gap) + (r % 2 ? -W / 2 : 0), y0 + r * (H + gap + 4), W, H, BBS[k]); }));
  // the broken brick: shards flying out of the gap
  const bx = x0 + 2 * (W + gap) - W / 2 + W / 2, by = y0 + (H + gap + 4) + H / 2;
  // hairline cracks on the bricks either side of the hit
  const crack = (x, y, s, m) => `<path d="M${f(x)} ${f(y)} l${f(9 * m * s)} ${f(-6 * s)} l${f(6 * m * s)} ${f(7 * s)} l${f(10 * m * s)} ${f(-9 * s)} M${f(x + 15 * m * s)} ${f(y + 1 * s)} l${f(4 * m * s)} ${f(10 * s)}" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>`;
  o += crack(bx - 62, by - 4, 1.1, -1) + crack(bx + 62, by + 2, 1.1, 1);
  // the flash and two shockwave rings
  o += glowAt(bx, by, 96, "#FFB0D6", 0.55, 22) + glowAt(bx, by, 54, "#FFF6D6", 0.95, 12);
  o += `<ellipse cx="${f(bx)}" cy="${f(by)}" rx="78" ry="58" fill="none" stroke="#FFE38A" stroke-width="3" opacity=".55"/>`;
  o += `<ellipse cx="${f(bx)}" cy="${f(by)}" rx="104" ry="78" fill="none" stroke="#FF8AD8" stroke-width="2" stroke-dasharray="14 10" opacity=".45"/>`;
  // impact lines bursting out around the ball
  for (let a = 0; a < 360; a += 24) {
    const t = (a * Math.PI) / 180, long = (a / 24) % 2 === 0;
    o += `<path d="M${f(bx + Math.cos(t) * 30)} ${f(by + Math.sin(t) * 28)} L${f(bx + Math.cos(t) * (long ? 66 : 50))} ${f(by + Math.sin(t) * (long ? 60 : 44))}" stroke="${long ? "#FFFFFF" : "#FFE38A"}" stroke-width="${long ? 5 : 3.5}" stroke-linecap="round" opacity=".92"/>`;
  }
  // chunks of the broken green brick flying out, each with a little motion streak
  const rnd = rng(11), [gdefs, gfill] = lg("#E8FFB0", "#7BC21E");
  o += gdefs;
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.3 + rnd() * 0.35, d = 74 + rnd() * 50, s = 12 + rnd() * 12;
    const x = bx + Math.cos(a) * d, y = by + Math.sin(a) * d * 0.82;
    o += `<path d="M${f(x - Math.cos(a) * 26)} ${f(y - Math.sin(a) * 22)} L${f(x)} ${f(y)}" stroke="#D8FF8A" stroke-width="3" stroke-linecap="round" opacity=".45"/>`;
    o += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rnd() * 360)})"><path d="M${f(-s / 2)} ${f(-s * 0.35)} L${f(s / 2)} ${f(-s * 0.45)} L${f(s * 0.4)} ${f(s * 0.4)} L${f(-s * 0.3)} ${f(s * 0.3)}Z" fill="#3A6A06"/><path d="M${f(-s / 2)} ${f(-s * 0.45)} L${f(s / 2)} ${f(-s * 0.55)} L${f(s * 0.4)} ${f(s * 0.25)} L${f(-s * 0.3)} ${f(s * 0.18)}Z" fill="${gfill}"/><path d="M${f(-s * 0.35)} ${f(-s * 0.4)} L${f(s * 0.2)} ${f(-s * 0.46)}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/></g>`;
  }
  // hot sparks
  for (let i = 0; i < 16; i++) {
    const a = rnd() * Math.PI * 2, d = 40 + rnd() * 90;
    o += `<circle cx="${f(bx + Math.cos(a) * d)}" cy="${f(by + Math.sin(a) * d * 0.8)}" r="${f(1.5 + rnd() * 2.2)}" fill="${i % 2 ? "#FFE38A" : "#FFFFFF"}" opacity="${f(0.7 + rnd() * 0.3)}"/>`;
  }
  // the ball, right in the middle of the impact, coming up from the lower left
  o += bbsBall(bx, by, 21, 130, -230);
  o += `</g>`;
  // a power-up capsule dropping out of the smash
  o += `<g transform="rotate(-14 300 248)">` + glowAt(300, 248, 34, "#9B6BFF", 0.55, 10) + `<rect x="272" y="236" width="56" height="26" rx="13" fill="#5A2DB0"/><rect x="272" y="232" width="56" height="26" rx="13" fill="#9B6BFF"/><rect x="278" y="236" width="44" height="7" rx="3.5" fill="#D4B3FF"/><circle cx="291" cy="248" r="4.5" fill="#fff"/><circle cx="300" cy="248" r="4.5" fill="#fff"/><circle cx="309" cy="248" r="4.5" fill="#fff"/></g>`;
  o += `<path d="M298 214 v-14 M286 218 l-6 -11 M310 218 l6 -11" stroke="#D4B3FF" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
  o += sparkle(346, 186, 13, "#FFFFFF") + sparkle(58, 252, 9, "#FFE38A", 0.95) + sparkle(262, 30, 8, "#FFFFFF", 0.9) + sparkle(120, 196, 6, "#FFB0D6", 0.9);
  return o;
}
/** B: the paddle up close on the grid, ball just leaving it, bricks across the top. */
function brickbreakerSunB() {
  let o = bbsSky(200, 250);
  const W = 108, H = 44;
  ["p", "y", "c", "v"].forEach((k, i) => (o += bbsBrick(-30 + i * (W + 8), 18, W, H, BBS[k])));
  ["c", "g", "o", "p"].forEach((k, i) => { if (i !== 2) o += bbsBrick(24 + i * (W + 8) - W / 2, 74, W, H, BBS[k]); });
  // the paddle: chrome capsule with a neon stripe, glowing on the grid
  o += glowAt(200, 330, 120, "#FF5AC8", 0.5, 20);
  o += `<rect x="70" y="318" width="260" height="44" rx="22" fill="#6A6E90"/><rect x="70" y="306" width="260" height="44" rx="22" fill="#E8ECF8"/><rect x="70" y="328" width="260" height="22" rx="11" fill="#A9AECB"/>`;
  o += `<rect x="110" y="316" width="180" height="9" rx="4.5" fill="#FF5AC8"/><rect x="118" y="317" width="80" height="3" rx="1.5" fill="#fff" opacity=".8"/>`;
  o += `<rect x="60" y="300" width="26" height="56" rx="10" fill="#FF7A3D"/><rect x="314" y="300" width="26" height="56" rx="10" fill="#FF7A3D"/><rect x="64" y="304" width="8" height="40" rx="4" fill="#FFB38A"/><rect x="318" y="304" width="8" height="40" rx="4" fill="#FFB38A"/>`;
  // hit flash on the paddle and the ball heading up to the gap
  for (let a = 200; a <= 340; a += 28) { const t = (a * Math.PI) / 180; o += `<path d="M${f(230 + Math.cos(t) * 22)} ${f(300 + Math.sin(t) * 16)} L${f(230 + Math.cos(t) * 40)} ${f(300 + Math.sin(t) * 30)}" stroke="#FFF6D6" stroke-width="4" stroke-linecap="round" opacity=".9"/>`; }
  o += bbsBall(250, 190, 20, 60, -150);
  o += sparkle(340, 220, 11, "#FFFFFF") + sparkle(56, 170, 8, "#FFE38A", 0.9);
  return o;
}

/* ---------- Briscola cover drafts (Italian deck) ---------- */
const ITAL = { d: "#E9A81C", c: "#C8392B", s: "#2B6CB0", b: "#3F8F3A" };
function suitIcon(s, cx, cy, z) {
  const k = z / 100; let o = `<g transform="translate(${f(cx)} ${f(cy)}) scale(${f(k)})">`;
  if (s === "d") o += `<circle r="44" fill="#B87A0C"/><circle r="41" fill="#F5C842"/><circle r="30" fill="none" stroke="#B87A0C" stroke-width="3"/><path d="M0 -22 L6 -7 L22 -7 L9 3 L14 19 L0 9 L-14 19 L-9 3 L-22 -7 L-6 -7Z" fill="#E9A81C" stroke="#B87A0C" stroke-width="2.5" stroke-linejoin="round"/><circle cx="-16" cy="-24" r="6" fill="#fff" opacity=".5"/>`;
  if (s === "c") o += `<path d="M-38 -36 H38 C38 6 16 20 6 22 V38 H24 V50 H-24 V38 H-6 V22 C-16 20 -38 6 -38 -36Z" fill="#E7B53A" stroke="#8A5A0A" stroke-width="3" stroke-linejoin="round"/><path d="M-38 -36 H38 V-26 H-38Z" fill="#C8392B"/><path d="M-26 -18 C-26 0 -14 10 -4 14" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".55"/>`;
  if (s === "s") o += `<g transform="rotate(35)"><path d="M0 -58 L9 -44 V22 H-9 V-44Z" fill="#CFE0F2" stroke="#4A6C8F" stroke-width="3" stroke-linejoin="round"/><path d="M0 -52 V18" stroke="#fff" stroke-width="3" opacity=".7"/><rect x="-26" y="22" width="52" height="9" rx="4.5" fill="#E9A81C" stroke="#8A5A0A" stroke-width="2.5"/><rect x="-5" y="31" width="10" height="22" rx="4" fill="#8A3B1C"/><circle cy="58" r="7" fill="#E9A81C" stroke="#8A5A0A" stroke-width="2.5"/></g>`;
  if (s === "b") o += `<g transform="rotate(-35)"><path d="M-9 -56 Q0 -64 9 -56 L14 30 Q0 40 -14 30Z" fill="#8A5A2B" stroke="#4E3016" stroke-width="3" stroke-linejoin="round"/><path d="M-9 -30 L-20 -38 M9 -10 L22 -18 M-9 8 L-22 2" stroke="#3F8F3A" stroke-width="7" stroke-linecap="round"/><circle cx="-4" cy="-8" r="4" fill="#B98A52"/><circle cx="3" cy="14" r="3.5" fill="#B98A52"/></g>`;
  return o + `</g>`;
}
const itBack = (x, y, w, rot = 0) => { const h = w * 1.7; return `<g transform="rotate(${rot} ${f(x + w / 2)} ${f(y + h / 2)})"><rect x="${x}" y="${y + 4}" width="${w}" height="${h}" rx="${w * 0.12}" fill="#5A1620"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.12}" fill="#A8283A"/><rect x="${x + w * 0.1}" y="${y + w * 0.1}" width="${w * 0.8}" height="${h - w * 0.2}" rx="${w * 0.08}" fill="none" stroke="#F5C842" stroke-width="2" opacity=".8"/><circle cx="${x + w / 2}" cy="${y + h / 2}" r="${w * 0.22}" fill="none" stroke="#F5C842" stroke-width="2" opacity=".8"/><circle cx="${x + w / 2}" cy="${y + h / 2}" r="${w * 0.08}" fill="#F5C842" opacity=".8"/></g>`; };


const crown = (cx, cy, s, col = "#FFD23B") => `<g transform="translate(${f(cx)} ${f(cy)}) scale(${f(s / 40)})"><path d="M-20 10 L-24 -12 L-10 -2 L0 -18 L10 -2 L24 -12 L20 10Z" fill="${col}" stroke="#8A5A0A" stroke-width="2.5" stroke-linejoin="round"/><rect x="-20" y="8" width="40" height="7" rx="3" fill="${col}" stroke="#8A5A0A" stroke-width="2.5"/><circle cx="0" cy="-18" r="3.5" fill="#D7263D"/><circle cx="-24" cy="-12" r="3" fill="#2B6CB0"/><circle cx="24" cy="-12" r="3" fill="#3F8F3A"/></g>`;
// chunky card: thick edge
function itCard3(x, y, w, s, n, rot = 0, glow = null, d = 8) {
  const h = w * 1.7, r = w * 0.12;
  let o = `<g transform="rotate(${rot} ${f(x + w / 2)} ${f(y + h / 2)})">`;
  if (glow) o += glowAt(x + w / 2, y + h / 2, w * 0.8, glow, 0.55, 18);
  o += `<rect x="${x + 2}" y="${y + d}" width="${w}" height="${h}" rx="${r}" fill="#8F7646"/><rect x="${x + 1}" y="${y + d / 2}" width="${w}" height="${h}" rx="${r}" fill="#D8C08A"/>`;
  o += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#FFF6DE"/><rect x="${x + w * 0.07}" y="${y + w * 0.07}" width="${w * 0.86}" height="${h - w * 0.14}" rx="${r * 0.7}" fill="none" stroke="${ITAL[s]}" stroke-width="1.8" opacity=".55"/>`;
  o += suitIcon(s, x + w / 2, y + h / 2, w * 0.78) + T(x + w * 0.2, y + w * 0.24, n, w * 0.26, ITAL[s]) + `<g transform="rotate(180 ${f(x + w / 2)} ${f(y + h / 2)})">${T(x + w * 0.2, y + w * 0.24, n, w * 0.26, ITAL[s])}</g>`;
  o += `<path d="M${x + w * 0.12} ${y + h * 0.1} Q${x + w * 0.3} ${y + h * 0.05} ${x + w * 0.5} ${y + h * 0.06}" stroke="#fff" stroke-width="${w * 0.04}" stroke-linecap="round" fill="none" opacity=".8"/>`;
  if (glow) o += `<rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="${r + 3}" fill="none" stroke="${glow}" stroke-width="4"/>`;
  return o + `</g>`;
}
const sunsetTable = (sky, felt) => {
  const g = U("bg"), t = U("bt");
  let o = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">${sky.map(([p, c]) => `<stop offset="${p}" stop-color="${c}"/>`).join("")}</linearGradient><linearGradient id="${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${felt[0]}"/><stop offset="1" stop-color="${felt[1]}"/></linearGradient></defs><rect width="400" height="400" fill="url(#${g})"/>`;
  return o;
};
const floor = (y, felt) => { const t = U("ft"); let o = `<defs><linearGradient id="${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${felt[0]}"/><stop offset="1" stop-color="${felt[1]}"/></linearGradient></defs><path d="M0 ${y} H400 V400 H0Z" fill="url(#${t})"/><rect y="${y}" width="400" height="3" fill="#fff" opacity=".35"/>`; for (let i = -5; i <= 5; i++) o += `<path d="M${200 + i * 24} ${y} L${200 + i * 120} 400" stroke="#fff" stroke-width="1.4" opacity=".09"/>`; return o; };


// M: the upset, finished: a tiny crowned trump 2 of coins bowls over the mighty Ace of cups; the deck with the coins trump card lies in the back
function briscolaM() {
  let o = sunsetTable([[0, "#5B3FC4"], [0.45, "#C873B4"], [0.8, "#F7A98C"], [1, "#FFD9A8"]], []);
  o += glowAt(316, 128, 120, "#FFF0C0", 0.75, 30) + `<circle cx="316" cy="132" r="40" fill="#FFF4D2" opacity=".95"/>`;
  o += sparkle(54, 54, 9, "#fff", 0.95) + sparkle(200, 36, 6, "#fff", 0.8) + sparkle(372, 52, 7, "#fff", 0.85);
  o += floor(236, ["#2FA37A", "#0B4A3B"]);
  // far back: the deck with the trump card (7 of coins) tucked crosswise under it
  o += `<g transform="translate(22 214) scale(.4)">` + ssh(70, 150, 90, 12, 0.5, 6) + `<g transform="rotate(90 70 80)">${itCard3(30, 12, 80, "d", "7", 0, null, 5)}</g>`;
  for (let k = 3; k >= 0; k--) o += itBack(36 - k * 2, 0 - k * 3, 70, 0);
  o += `</g>` + glowAt(52, 256, 30, "#FFD23B", 0.4, 10);
  // dust puffs on the felt where the Ace lands
  [[262, 344, 38, 12], [312, 350, 30, 10], [214, 338, 26, 9]].forEach(([x, y, rx, ry]) => { const id = U("dp"); o += `<filter id="${id}"><feGaussianBlur stdDeviation="5"/></filter><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#E8FFF4" opacity=".45" filter="url(#${id})"/>`; });
  // the mighty Ace of cups, knocked over backwards, one corner still up
  o += ssh(276, 352, 118, 12, 0.5, 9);
  o += itCard3(214, 86, 132, "c", "1", 31, null, 11);
  // gold spilling out of the tipped cup
  [[352, 120, 6], [366, 100, 5], [342, 96, 4.5], [380, 84, 3.5], [358, 74, 3], [330, 112, 3.5]].forEach(([x, y, r]) => { o += `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFD23B" stroke="#8A5A0A" stroke-width="1.8"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.3}" fill="#fff" opacity=".8"/>`; });
  // impact: flash and spikes where the little one hits
  o += glowAt(196, 248, 58, "#FFF8DA", 0.9, 14);
  for (let a = 110; a <= 330; a += 22) { const t = (a * Math.PI) / 180, r1 = 30, r2 = a % 44 ? 50 : 62; o += `<path d="M${f(196 + Math.cos(t) * r1)} ${f(248 + Math.sin(t) * r1)} L${f(196 + Math.cos(t) * r2)} ${f(248 + Math.sin(t) * r2)}" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`; }
  // the tiny trump, crowned, charging in with speed lines
  o += `<path d="M30 262 L86 256 M44 292 L92 284 M60 320 L100 312" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>`;
  o += ssh(136, 356, 44, 7, 0.5, 5);
  o += itCard3(100, 222, 66, "d", "2", -18, "#FFD23B", 7);
  o += `<g transform="rotate(-18 133 220)">${crown(133, 206, 38)}</g>`;
  o += sparkle(94, 168, 11, "#FFF6C8", 0.95) + sparkle(176, 190, 6, "#fff", 0.9);
  return o;
}

/* ---------- Ping Pong (Table Tennis): Neon Club close-up, a glowing paddle smashing the ball over a neon table ---------- */
/* Mini Golf (Nov 2026): the 3D Lake Course, Toy Island look: a raised green with cream rails snaking over a
 * bright lake, a windmill, a ? box, the ball with its aim line, and the next island waiting beyond. */
function minigolfLake() {
  const w = U("mw"), st = U("ms"), bl = U("mb"), sk = U("mk");
  let o = `<defs><linearGradient id="${w}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5AD3EA"/><stop offset="1" stop-color="#1D93BD"/></linearGradient>` +
    `<pattern id="${st}" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><rect width="34" height="34" fill="#5FD04F"/><rect width="34" height="17" fill="#6CDB5B"/></pattern>` +
    `<filter id="${bl}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>` +
    `<linearGradient id="${sk}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BDEEFA"/><stop offset="1" stop-color="#5AD3EA"/></linearGradient></defs>`;
  o += `<rect width="400" height="400" fill="url(#${w})"/><rect width="400" height="70" fill="url(#${sk})" opacity=".85"/>`;
  const r = rng(11);
  for (let i = 0; i < 26; i++) { const x = r() * 400, y = 60 + r() * 340, l = 10 + r() * 16; o += `<path d="M${f(x)} ${f(y)} q${f(l / 2)} -4 ${f(l)} 0" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/>`; }
  // the next island far away, and the walkway to it
  o += `<path d="M300 92 L372 70" stroke="#C98A4F" stroke-width="9" stroke-dasharray="5 4" opacity=".9"/>`;
  o += `<path d="M330 40 L392 26" stroke="#B88A5A" stroke-width="30" stroke-linecap="round" transform="translate(0 6)"/><path d="M330 40 L392 26" stroke="#FFF1D6" stroke-width="30" stroke-linecap="round"/><path d="M330 40 L392 26" stroke="#69D959" stroke-width="22" stroke-linecap="round"/>`;
  // lily pads and a palm islet
  const lily = (x, y, s) => `<path d="M${x} ${y} m${s} 0 a${s} ${s * 0.6} 0 1 1 -${f(s * 0.3)} -${f(s * 0.55)} L${x} ${y}Z" fill="#4CBF55"/>`;
  o += lily(60, 120, 16) + lily(84, 140, 10) + lily(352, 300, 14) + lily(40, 330, 12);
  o += `<ellipse cx="350" cy="228" rx="36" ry="13" fill="#03161d" opacity=".18"/><ellipse cx="350" cy="222" rx="34" ry="12" fill="#F6DEA1"/><path d="M352 222 q-4 -40 4 -62" stroke="#8A5A2B" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 5; i++) { const a = -2.6 + i * 0.55; o += `<ellipse cx="${f(356 + Math.cos(a) * 18)}" cy="${f(160 + Math.sin(a) * 9)}" rx="21" ry="7" fill="#3FB24A" transform="rotate(${f((a * 180) / Math.PI)} ${f(356 + Math.cos(a) * 18)} ${f(160 + Math.sin(a) * 9)})"/>`; }
  // the green: shadow, island side, rail, felt
  const path = "M70 420 L96 300 Q104 262 142 250 L250 214 Q292 200 294 158 L298 96";
  o += `<path d="${path}" stroke="#03161d" stroke-opacity=".35" stroke-width="112" fill="none" stroke-linecap="round" stroke-linejoin="round" filter="url(#${bl})" transform="translate(12 22)"/>`;
  o += `<path d="${path}" stroke="#B8834F" stroke-width="104" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 20)"/>`;
  o += `<path d="${path}" stroke="#D9A46B" stroke-width="104" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 12)"/>`;
  o += `<path d="${path}" stroke="#E9D3AE" stroke-width="104" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 5)"/>`;
  o += `<path d="${path}" stroke="#FFF1D6" stroke-width="104" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  o += `<path d="${path}" stroke="#3F9F3A" stroke-width="80" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  o += `<path d="${path}" stroke="url(#${st})" stroke-width="76" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 2)"/>`;
  // bumpers
  const post = (x, y) => ssh(x + 3, y + 7, 13, 5, 0.4, 2) + `<rect x="${x - 11}" y="${y - 14}" width="22" height="14" fill="#B52A37"/><ellipse cx="${x}" cy="${y}" rx="11" ry="5" fill="#B52A37"/><rect x="${x - 11}" y="${y - 10}" width="22" height="4" fill="#fff"/><ellipse cx="${x}" cy="${y - 14}" rx="11" ry="5" fill="#E8414F"/>`;
  o += post(160, 262) + post(214, 236);
  // the cup and flag at the far end
  o += `<ellipse cx="294" cy="122" rx="13" ry="7" fill="#0F2A1D"/><line x1="294" y1="122" x2="294" y2="62" stroke="#fff" stroke-width="4"/><path d="M294 62 l34 9 l-34 11z" fill="#FF4F5E"/>`;
  // the windmill beside the green
  o += ssh(238, 176, 34, 10, 0.35, 4);
  o += `<path d="M216 176 L222 118 L254 118 L260 176Z" fill="#FFF1D6"/><path d="M216 176 L222 118 L234 118 L230 176Z" fill="#E9D3AE"/><rect x="230" y="152" width="16" height="24" rx="8" fill="#2F6FAE"/><path d="M214 120 L238 88 L262 120Z" fill="#E8414F"/>`;
  o += `<g transform="rotate(22 238 112)">`;
  for (let i = 0; i < 4; i++) o += `<g transform="rotate(${i * 90} 238 112)"><rect x="235" y="76" width="6" height="34" fill="#8F5A2C"/><rect x="229" y="78" width="18" height="27" rx="3" fill="#fff" stroke="#E0C9A0" stroke-width="2"/></g>`;
  o += `</g><circle cx="238" cy="112" r="6" fill="#E8414F"/>`;
  // a ? box floating over the green
  o += ssh(124, 300, 16, 5, 0.3, 3) + glowAt(124, 262, 26, "#FFB020", 0.55, 8);
  o += `<g transform="rotate(-10 124 262)"><rect x="106" y="246" width="34" height="34" rx="5" fill="#FF7A3D"/><rect x="106" y="242" width="34" height="34" rx="5" fill="#FFB020"/><rect x="106" y="242" width="34" height="34" rx="5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>${T(123, 260, "?", 26, "#fff")}</g>`;
  // the ball on the tee with its aim line and pull arrow
  o += `<rect x="70" y="352" width="46" height="28" rx="4" fill="#3FA83A" transform="rotate(-8 93 366)"/>`;
  for (let i = 1; i <= 7; i++) { const t = i / 8; o += `<circle cx="${f(92 + (136 - 92) * t * 1.1)}" cy="${f(356 - (356 - 268) * t * 1.05)}" r="${f(4.2 - t * 1.6)}" fill="#fff" opacity="${f(1 - t * 0.5)}"/>`; }
  o += `<path d="M86 372 L74 396" stroke="#FF6B2C" stroke-width="9" stroke-linecap="round"/><path d="M86 372 L74 396" stroke="#FFC93C" stroke-width="3.5" stroke-linecap="round"/>`;
  o += ssh(96, 368, 15, 6, 0.45, 2) + `<ellipse cx="92" cy="364" rx="19" ry="8" fill="none" stroke="#FF4F7B" stroke-width="4"/><circle cx="92" cy="356" r="13" fill="#FFFFFF"/><circle cx="88" cy="351" r="4.5" fill="#fff"/><circle cx="96" cy="360" r="11" fill="#E6EEF2" opacity=".55"/>`;
  o += sparkle(310, 150, 9, "#FFFFFF") + sparkle(60, 230, 7, "#FFF6C8", 0.9);
  return o;
}

function pingpongNeon() {
  const bg = U("pb"), tb = U("pt"), rb = U("pr");
  let o = `<defs><radialGradient id="${bg}" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#3A1270"/><stop offset=".55" stop-color="#18072F"/><stop offset="1" stop-color="#08021A"/></radialGradient>` +
    `<linearGradient id="${tb}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A0E64"/><stop offset="1" stop-color="#170838"/></linearGradient>` +
    `<radialGradient id="${rb}" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#FF7A9A"/><stop offset=".6" stop-color="#D9245C"/><stop offset="1" stop-color="#6A0A2C"/></radialGradient></defs>`;
  o += `<rect width="400" height="400" fill="url(#${bg})"/>`;
  // lasers from the top
  [["#FF3EC8", 60, 0.35], ["#3EE6FF", 330, -0.4], ["#B06BFF", 200, 0.1], ["#3EE6FF", 120, -0.15]].forEach(([c, x, a]) => {
    const ex = x + Math.sin(a) * 520, ey = Math.cos(a) * 520;
    o += `<polygon points="${x - 2},-10 ${x + 2},-10 ${f(ex + 40)},${f(ey)} ${f(ex - 40)},${f(ey)}" fill="${c}" opacity=".1"/><line x1="${x}" y1="-10" x2="${f(ex)}" y2="${f(ey)}" stroke="${c}" stroke-width="1.6" opacity=".55"/>`;
  });
  // crowd glow sticks far away
  for (let i = 0; i < 18; i++) { const x = 6 + i * 23, y = 120 + (i % 3) * 6, c = ["#FF3EC8", "#3EE6FF", "#C8F53B"][i % 3]; o += `<circle cx="${x}" cy="${y}" r="8" fill="#0C0424"/><rect x="${x - 10}" y="${y + 7}" width="20" height="40" rx="8" fill="#0C0424"/>`; if (i % 3 !== 1) o += `<line x1="${x + 7}" y1="${y + 4}" x2="${x + 7 + (i % 2 ? 8 : -6)}" y2="${y - 14}" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>` + glowAt(x + 7, y - 6, 9, c, 0.5, 4); }
  o += `<rect x="0" y="160" width="400" height="60" fill="#0C0424"/>`;
  // the table in perspective, its neon edge and the net
  o += `<polygon points="10,400 390,400 330,215 70,215" fill="url(#${tb})"/>`;
  o += glowAt(200, 300, 10, "#3EE6FF", 0, 1) + `<polygon points="10,400 390,400 330,215 70,215" fill="none" stroke="#3EE6FF" stroke-width="10" opacity=".35"/><polygon points="10,400 390,400 330,215 70,215" fill="none" stroke="#3EE6FF" stroke-width="4"/><polygon points="10,400 390,400 330,215 70,215" fill="none" stroke="#fff" stroke-width="1.2" opacity=".8"/>`;
  o += `<line x1="200" y1="215" x2="200" y2="400" stroke="#FF3EC8" stroke-width="3"/>`;
  o += `<rect x="38" y="262" width="324" height="26" fill="#FF3EC8" opacity=".14"/>`;
  for (let i = 0; i <= 26; i++) o += `<line x1="${38 + i * 12.5}" y1="262" x2="${38 + i * 12.5}" y2="288" stroke="#FF3EC8" stroke-width="1" opacity=".5"/>`;
  o += `<line x1="34" y1="262" x2="366" y2="262" stroke="#FF3EC8" stroke-width="9" opacity=".45"/><line x1="34" y1="262" x2="366" y2="262" stroke="#fff" stroke-width="3"/>`;
  o += `<rect x="30" y="258" width="8" height="34" rx="2" fill="#FF3EC8"/><rect x="362" y="258" width="8" height="34" rx="2" fill="#FF3EC8"/>`;
  // bounce ring on the far side
  o += `<ellipse cx="236" cy="236" rx="22" ry="6" fill="none" stroke="#3EE6FF" stroke-width="2.5" opacity=".8"/><ellipse cx="236" cy="236" rx="36" ry="10" fill="none" stroke="#3EE6FF" stroke-width="1.4" opacity=".4"/>`;
  // the hero: a big paddle mid-swing, lower right, glowing cyan
  o += `<g transform="rotate(-28 270 300)">`;
  o += glowAt(270, 285, 95, "#3EE6FF", 0.5, 20);
  o += `<rect x="252" y="350" width="36" height="88" rx="14" fill="#C8915A"/><rect x="252" y="350" width="36" height="20" fill="#8A5A30"/><rect x="252" y="350" width="9" height="88" rx="4" fill="#3EE6FF"/>`;
  o += `<ellipse cx="270" cy="285" rx="82" ry="76" fill="#06141E"/><ellipse cx="270" cy="281" rx="76" ry="70" fill="url(#${rb})"/><ellipse cx="270" cy="281" rx="76" ry="70" fill="none" stroke="#3EE6FF" stroke-width="6"/>`;
  o += `<ellipse cx="238" cy="248" rx="34" ry="15" fill="#fff" opacity=".22" transform="rotate(-20 238 248)"/>`;
  o += `</g>`;
  // the ball leaving the paddle with a comet trail and sparks
  const bx = 150, by = 170;
  o += `<path d="M232 236 Q 200 200 ${bx} ${by}" stroke="#3EE6FF" stroke-width="22" stroke-linecap="round" fill="none" opacity=".25"/><path d="M232 236 Q 200 200 ${bx} ${by}" stroke="#E8FFFF" stroke-width="7" stroke-linecap="round" fill="none" opacity=".8"/>`;
  for (let a = 0; a < 360; a += 30) { const t = (a * Math.PI) / 180; o += `<line x1="${f(222 + Math.cos(t) * 24)}" y1="${f(232 + Math.sin(t) * 20)}" x2="${f(222 + Math.cos(t) * 42)}" y2="${f(232 + Math.sin(t) * 34)}" stroke="${a % 60 ? "#FF3EC8" : "#FFFFFF"}" stroke-width="3.5" stroke-linecap="round" opacity=".9"/>`; }
  o += glowAt(bx, by, 34, "#3EE6FF", 0.75, 12) + `<circle cx="${bx}" cy="${by}" r="17" fill="#FFFFFF"/><circle cx="${bx - 5}" cy="${by - 5}" r="6" fill="#fff"/>`;
  o += sparkle(320, 70, 11, "#FFFFFF") + sparkle(70, 230, 8, "#3EE6FF", 0.9) + sparkle(110, 90, 7, "#FF3EC8", 0.9);
  return o;
}

// Scopa: the game screen itself. A 7 is lifted out of the hand (lime outline) onto a table holding only a 3 and a 4: 3 + 4 = 7, clear the table = a sweep (the little broom on the side)
function scopa() {
  const id = U("fe");
  let o = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14495A"/><stop offset="1" stop-color="#0A2733"/></linearGradient><radialGradient id="${id}f" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="#34A57C"/><stop offset="1" stop-color="#0E5646"/></radialGradient></defs><rect width="400" height="400" fill="url(#${id})"/>`;
  o += glowAt(200, 150, 190, "#3FD0A0", 0.18, 40);
  // the opponent's hand peeking in from the top
  [[112, -46, -9], [168, -52, 0], [224, -46, 9]].forEach(([x, y, r]) => (o += itBack(x, y, 58, r)));
  // the felt with the deck on the left
  o += `<rect x="20" y="64" width="360" height="182" rx="28" fill="url(#${id}f)"/><rect x="20" y="64" width="360" height="182" rx="28" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="3"/>`;
  for (let k = 3; k >= 0; k--) o += itBack(40 + k * 2, 100 - k * 3, 54, 0);
  // the two table cards the 7 will take, outlined in lime like the game's hint
  o += ssh(214, 218, 96, 9, 0.45, 7);
  o += itCard3(146, 92, 66, "b", "3", -7, "#C8F53B", 7);
  o += itCard3(222, 100, 66, "c", "4", 6, "#C8F53B", 7);
  o += T(214, 226, "3 + 4 = 7", 24, "#FFFFFF", `stroke="#0A3A30" stroke-width="5" paint-order="stroke"`);
  // the little broom leaning on the felt: this is what a sweep is called
  o += `<g transform="translate(352 204) rotate(20) scale(.5)"><rect x="-6" y="-215" width="12" height="222" rx="6" fill="#B5793C"/><rect x="-6" y="-215" width="5" height="222" rx="2.5" fill="#E0A664" opacity=".8"/><path d="M-20 0 L20 0 L50 94 L-50 94Z" fill="#E4B93E" stroke="#8A5A0A" stroke-width="4" stroke-linejoin="round"/>`;
  for (let i = -4; i <= 4; i++) o += `<path d="M${i * 4.5} 6 L${i * 11} 92" stroke="${i % 2 ? "#B8861A" : "#F7D878"}" stroke-width="3" stroke-linecap="round"/>`;
  o += `<rect x="-22" y="-4" width="44" height="13" rx="4" fill="#C8392B" stroke="#7A1A14" stroke-width="3"/><rect x="-26" y="22" width="52" height="9" rx="4" fill="#C8392B" stroke="#7A1A14" stroke-width="3"/></g>`;
  // your hand: the 7 of coins lifted, on its way up between the 3 and the 4
  o += `<path d="M200 268 Q200 252 200 246" stroke="#C8F53B" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M188 252 L200 236 L212 252" stroke="#C8F53B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  o += itCard3(54, 272, 84, "s", "5", -9, null, 9);
  o += itCard3(276, 272, 84, "b", "10", 9, null, 9);
  o += itCard3(158, 262, 84, "d", "7", 0, "#C8F53B", 9);
  o += sparkle(122, 98, 10, "#E8FFB0", 0.95) + sparkle(300, 90, 8, "#fff", 0.9) + sparkle(334, 130, 6, "#E8FFB0", 0.9);
  return o;
}

// Tressette: the game screen. The trick on the felt holds an Ace, a King and a Knave of swords; the 3 of swords arrives crowned and takes it (3 beats 2 beats Ace),
// while your other swords stay lit in the hand (you must follow suit) and the rest of the hand is dimmed
function tressette() {
  const id = U("tr");
  let o = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#173B66"/><stop offset="1" stop-color="#0A1C36"/></linearGradient><radialGradient id="${id}f" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="#2E9C86"/><stop offset="1" stop-color="#0C4A52"/></radialGradient></defs><rect width="400" height="400" fill="url(#${id})"/>`;
  o += glowAt(220, 150, 190, "#4FC3F7", 0.16, 40);
  // Hops' ten cards fanned at the top, like the game
  for (let k = 0; k < 8; k++) o += itBack(100 + k * 24, -52, 40, 0);
  // the deck on the left, the felt beside it
  for (let k = 3; k >= 0; k--) o += itBack(26 + k * 2, 112 - k * 3, 44, 0);
  o += `<rect x="92" y="58" width="288" height="188" rx="26" fill="url(#${id}f)"/><rect x="92" y="58" width="288" height="188" rx="26" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="3"/>`;
  // the trick so far, all swords
  o += ssh(170, 226, 110, 9, 0.45, 7);
  o += itCard3(104, 96, 56, "s", "1", -10, null, 6);
  o += itCard3(148, 90, 56, "s", "10", -2, null, 6);
  o += itCard3(192, 96, 56, "s", "8", 6, null, 6);
  // the 3 comes in crowned and lime-lit, with speed lines
  o += `<path d="M262 86 L304 90 M258 114 L300 118 M264 146 L306 142" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>`;
  o += ssh(322, 232, 80, 9, 0.5, 7);
  o += itCard3(282, 82, 76, "s", "3", 9, "#C8F53B", 9);
  o += `<g transform="rotate(9 320 160)">${crown(320, 74, 38)}</g>`;
  o += T(236, 240, "3 > 2 > A", 20, "#FFFFFF", `stroke="#0A3A40" stroke-width="5" paint-order="stroke"`);
  // your ten cards overlapped: only the swords can follow, so they are lit and the rest dimmed
  const hand = [["d", "5", 0], ["c", "10", 0], ["c", "7", 0], ["s", "2", 1], ["s", "5", 1], ["s", "8", 1], ["b", "1", 0], ["b", "6", 0]];
  const hx = (k) => 10 + k * 44;
  hand.forEach(([su, n, on], k) => {
    if (on) return;
    o += itCard3(hx(k), 286, 68, su, n, 0, null, 8) + `<rect x="${hx(k)}" y="286" width="68" height="115.6" rx="8" fill="#0A1C36" opacity=".5"/>`;
  });
  hand.forEach(([su, n, on], k) => {
    if (on) o += itCard3(hx(k), 270, 68, su, n, 0, "#C8F53B", 8);
  });
  o += sparkle(110, 70, 9, "#E8FFB0", 0.95) + sparkle(366, 90, 8, "#fff", 0.9) + sparkle(372, 134, 6, "#E8FFB0", 0.9);
  return o;
}



/* ---------- Ping Pong, Stadium look (13 Nov 2026): the blue pro table from above under a spotlight, the ball flying past ---------- */
function pingpongStadium() {
  const bg = U("sb"), tp = U("st"), cone = U("sc"), rb = U("sr"), bl = U("sbl");
  let o = `<defs><radialGradient id="${bg}" cx="50%" cy="48%" r="72%"><stop offset="0" stop-color="#1F4472"/><stop offset=".55" stop-color="#132A4C"/><stop offset="1" stop-color="#08142A"/></radialGradient>` +
    `<linearGradient id="${tp}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3175CC"/><stop offset=".55" stop-color="#2160B4"/><stop offset="1" stop-color="#164687"/></linearGradient>` +
    `<radialGradient id="${cone}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#BFDBFF" stop-opacity=".30"/><stop offset="1" stop-color="#BFDBFF" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="${rb}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#FF6B74"/><stop offset=".6" stop-color="#E02B38"/><stop offset="1" stop-color="#8E0F1B"/></radialGradient>` +
    `<radialGradient id="${bl}" cx="35%" cy="32%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#DCE3EC"/></radialGradient></defs>`;
  o += `<rect width="400" height="400" fill="url(#${bg})"/>`;
  // spotlight pool
  o += `<ellipse cx="200" cy="200" rx="230" ry="210" fill="url(#${cone})"/>`;
  const cx = 200, cy = 200, tw = 214, th = 288;
  o += `<g transform="rotate(-8 ${cx} ${cy})">`;
  const x0 = cx - tw / 2, y0 = cy - th / 2;
  // shadow, apron (thickness) and top
  o += ssh(cx + 10, cy + 16, tw * 0.56, th * 0.54, 0.55, 14);
  o += `<rect x="${x0 - 4}" y="${y0 - 4}" width="${tw + 8}" height="${th + 14}" rx="6" fill="#0D2850"/>`;
  o += `<rect x="${x0 - 4}" y="${y0 - 4}" width="${tw + 8}" height="${th + 8}" rx="6" fill="url(#${tp})"/>`;
  o += `<path d="M${x0} ${y0} L${x0 + tw * 0.75} ${y0} L${x0} ${y0 + th * 0.55}Z" fill="#fff" opacity=".07"/>`;
  o += `<rect x="${x0 + 3}" y="${y0 + 3}" width="${tw - 6}" height="${th - 6}" rx="3" fill="none" stroke="#fff" stroke-width="4.5"/>`;
  o += `<path d="M${cx} ${y0 + 5} V${y0 + th - 5}" stroke="#fff" stroke-width="2" opacity=".95"/>`;
  // the net: shadow, mesh, white tape, posts
  o += `<rect x="${x0 - 14}" y="${cy + 3}" width="${tw + 28}" height="8" fill="#000" opacity=".28"/>`;
  o += `<rect x="${x0 - 14}" y="${cy - 5}" width="${tw + 28}" height="9" fill="#0A1428" opacity=".8"/>`;
  for (let x = x0 - 12; x < x0 + tw + 14; x += 5) o += `<path d="M${x} ${cy - 5} l2.5 9" stroke="#fff" stroke-width=".8" opacity=".22"/>`;
  o += `<rect x="${x0 - 14}" y="${cy - 6}" width="${tw + 28}" height="3.2" fill="#fff"/>`;
  o += `<rect x="${x0 - 24}" y="${cy - 11}" width="11" height="22" rx="3" fill="#1B1F27"/><rect x="${x0 + tw + 13}" y="${cy - 11}" width="11" height="22" rx="3" fill="#1B1F27"/>`;
  o += `<rect x="${x0 - 22}" y="${cy - 9}" width="2.5" height="18" fill="#fff" opacity=".25"/><rect x="${x0 + tw + 15}" y="${cy - 9}" width="2.5" height="18" fill="#fff" opacity=".25"/>`;
  // a paddle seen from above: wooden handle, wood edge, rubber face with gloss
  const paddle = (x, y, w, face, up) =>
    ssh(x + 5, y + 8, w * 0.52, 10, 0.45, 4) +
    `<rect x="${x - 7}" y="${up ? y - 30 : y + 6}" width="14" height="30" rx="5" fill="#C8955E"/><rect x="${x - 7}" y="${up ? y - 20 : y + 14}" width="14" height="2.5" fill="#6B3E1B" opacity=".4"/>` +
    `<rect x="${x - w / 2 - 2.5}" y="${y - 10.5}" width="${w + 5}" height="21" rx="10.5" fill="#C8955E"/>` +
    `<rect x="${x - w / 2}" y="${y - 8}" width="${w}" height="16" rx="8" fill="${face}"/>` +
    `<rect x="${x - w / 2 + 8}" y="${y - 5.5}" width="${w - 16}" height="3.5" rx="1.75" fill="#fff" opacity=".42"/>`;
  // far end: the black paddle, just too late
  o += paddle(cx + 52, y0 + 30, 64, "#20242C", true);
  // the ball's path from the red paddle and the bounce mark on the far half
  const px = cx - 30, py = y0 + th - 34;
  const bx = cx - 62, by = y0 + 74;
  o += `<path d="M${px - 4} ${py - 18} Q${cx - 20} ${cy + 10} ${bx + 6} ${by + 22}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 11" opacity=".7"/>`;
  o += `<ellipse cx="${cx - 44}" cy="${y0 + 110}" rx="15" ry="5" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/>`;
  // streak + glow + ball
  o += `<path d="M${bx + 6} ${by + 14} L${bx + 22} ${by + 64}" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity=".10"/><path d="M${bx + 4} ${by + 10} L${bx + 14} ${by + 42}" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".18"/>`;
  o += glowAt(bx, by, 26, "#DCEBFF", 0.6, 10);
  o += ssh(bx + 12, by + 18, 12, 6, 0.4, 3);
  o += `<circle cx="${bx}" cy="${by}" r="13" fill="url(#${bl})"/><circle cx="${bx - 4}" cy="${by - 5}" r="3.4" fill="#fff"/>`;
  // near end: your red paddle, just swung
  o += paddle(px, py, 76, `url(#${rb})`, false);
  o += `<path d="M${px - 52} ${py + 2} q-10 -8 -6 -20 M${px + 50} ${py - 2} q12 -6 10 -20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".45"/>`;
  o += `</g>`;
  o += sparkle(bx + 30, by - 8, 6, "#fff", 0.9);
  return o;
}


/* ---------- Mini Golf, four courses (15 Nov 2026): Hedgerow Park, Neon City, Canyon Mesas and Frost Peak as four
   square-cornered greens around the cup, and two balls knocking into each other in the middle ---------- */
function minigolfCourses() {
  const bg = U("gb"), nb = U("gn"), sn = U("gs"), cn = U("gc"), lw = U("gl"), bl = U("gw"), pk = U("gp");
  let o = `<defs><radialGradient id="${bg}" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#1E4E62"/><stop offset="1" stop-color="#0A2230"/></radialGradient>` +
    `<linearGradient id="${nb}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2A1460"/><stop offset="1" stop-color="#120830"/></linearGradient>` +
    `<linearGradient id="${sn}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DCEAF6"/></linearGradient>` +
    `<linearGradient id="${cn}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2B36E"/><stop offset="1" stop-color="#D98845"/></linearGradient>` +
    `<pattern id="${lw}" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#5CC94C"/><rect width="15" height="30" fill="#6BD65A"/></pattern>` +
    `<radialGradient id="${bl}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D5E0E8"/></radialGradient>` +
    `<radialGradient id="${pk}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#FFA0C4"/><stop offset="1" stop-color="#E23A7C"/></radialGradient></defs>`;
  o += `<rect width="400" height="400" fill="url(#${bg})"/>`;
  // a striped kerb round a rectangle: one colour all round, the other dashed over it
  const kerb = (x, y, w, h, a, b, sw = 9) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${a}" stroke-width="${sw}"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${b}" stroke-width="${sw}" stroke-dasharray="12 12"/>`;
  // a green: its side (depth), its face and its kerb
  const green = (x, y, w, h, face, side, ka, kb) =>
    ssh(x + w / 2 + 6, y + h + 10, w * 0.52, 12, 0.5, 8) +
    `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 22}" fill="${side}"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${face}"/>` + kerb(x, y, w, h, ka, kb);
  const G = 10, X0 = 22, Y0 = 26, W = 173, H = 162;
  o += `<g transform="rotate(-6 200 200)">`;
  // Hedgerow Park (top left): striped lawn, a hedge wall and flower beds
  {
    const x = X0, y = Y0;
    o += green(x, y, W, H, `url(#${lw})`, "#2E6B2A", "#2F7D2E", "#3E9A3A");
    o += `<rect x="${x + 70}" y="${y + 14}" width="18" height="92" rx="4" fill="#1F5E22"/><rect x="${x + 70}" y="${y + 10}" width="18" height="92" rx="4" fill="#2F8A31"/>`;
    for (let i = 0; i < 9; i++) o += `<circle cx="${x + 74 + (i % 3) * 5}" cy="${y + 20 + i * 9.5}" r="3" fill="#43A845"/>`;
    const r = rng(5);
    for (let i = 0; i < 14; i++) o += `<circle cx="${f(x + 120 + r() * 38)}" cy="${f(y + 112 + r() * 34)}" r="4" fill="${["#FF6FA8", "#FFD93D", "#FFFFFF", "#B57BFF"][i % 4]}"/>`;
    o += `<circle cx="${x + 36}" cy="${y + 120}" r="10" fill="#1F5E22"/><circle cx="${x + 36}" cy="${y + 116}" r="10" fill="#3FA03F"/>`;
  }
  // Neon City (top right): night grid, glowing pink and cyan kerb, a laser bar
  {
    const x = X0 + W + G, y = Y0;
    o += ssh(x + W / 2 + 6, y + H + 10, W * 0.52, 12, 0.5, 8) + `<rect x="${x - 4}" y="${y - 4}" width="${W + 8}" height="${H + 22}" fill="#0B0624"/><rect x="${x}" y="${y}" width="${W}" height="${H}" fill="url(#${nb})"/>`;
    for (let i = 1; i < 7; i++) o += `<line x1="${x + i * 25}" y1="${y}" x2="${x + i * 25}" y2="${y + H}" stroke="#7B4DFF" stroke-opacity=".28" stroke-width="1.5"/>`;
    for (let i = 1; i < 7; i++) o += `<line x1="${x}" y1="${y + i * 23}" x2="${x + W}" y2="${y + i * 23}" stroke="#7B4DFF" stroke-opacity=".28" stroke-width="1.5"/>`;
    o += glowAt(x + W / 2, y + H / 2, 70, "#FF3FB4", 0.12, 20);
    o += `<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="none" stroke="#2BE4FF" stroke-width="16" opacity=".22"/>` + kerb(x, y, W, H, "#2BE4FF", "#FF3FB4");
    o += glowAt(x + 108, y + 62, 30, "#FF3FB4", 0.5, 8) + `<rect x="${x + 66}" y="${y + 57}" width="84" height="10" rx="5" fill="#FF3FB4"/><rect x="${x + 66}" y="${y + 59.5}" width="84" height="4" rx="2" fill="#FFE6F4"/>`;
    o += `<rect x="${x + 22}" y="${y + 104}" width="34" height="22" rx="4" fill="#C8F53B" opacity=".2"/><path d="M${x + 30} ${y + 115} l8 -6 v12z M${x + 40} ${y + 115} l8 -6 v12z" fill="#C8F53B"/>`;
  }
  // Canyon Mesas (bottom left): warm rock, red and white kerb, a spinner
  {
    const x = X0, y = Y0 + H + G + 18;
    o += green(x, y, W, H, `url(#${cn})`, "#9A4E22", "#D8452F", "#F4EFE6");
    o += `<rect x="${x + 8}" y="${y + 92}" width="${W - 16}" height="${H - 100}" fill="#E39A57"/><line x1="${x + 8}" y1="${y + 92}" x2="${x + W - 8}" y2="${y + 92}" stroke="#8A3F1A" stroke-width="3" opacity=".5"/>`;
    o += `<g transform="rotate(28 ${x + 62} ${y + 50})"><rect x="${x + 22}" y="${y + 45}" width="80" height="10" rx="5" fill="#8A4A22"/><rect x="${x + 22}" y="${y + 43}" width="80" height="10" rx="5" fill="#C9763A"/></g><circle cx="${x + 62}" cy="${y + 50}" r="8" fill="#5B2E14"/>`;
    o += `<ellipse cx="${x + 132}" cy="${y + 132}" rx="17" ry="12" fill="#8E5A3A"/><ellipse cx="${x + 130}" cy="${y + 128}" rx="15" ry="10" fill="#B07548"/>`;
  }
  // Frost Peak (bottom right): snow with a hump, blue and white kerb, a snowman and an ice sheet
  {
    const x = X0 + W + G, y = Y0 + H + G + 18;
    o += green(x, y, W, H, `url(#${sn})`, "#4F6E8C", "#3D8FD6", "#FFFFFF");
    o += `<rect x="${x + 64}" y="${y + 6}" width="46" height="${H - 12}" fill="#C8DAEA" opacity=".55"/><rect x="${x + 76}" y="${y + 6}" width="22" height="${H - 12}" fill="#B6CDE2" opacity=".45"/>`;
    o += `<rect x="${x + 118}" y="${y + 92}" width="44" height="58" rx="3" fill="#9FDDF5"/><path d="M${x + 124} ${y + 104} l18 -8 M${x + 128} ${y + 132} l24 -12" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>`;
    o += ssh(x + 38, y + 132, 16, 5, 0.3, 3) + `<circle cx="${x + 36}" cy="${y + 118}" r="15" fill="#FFFFFF" stroke="#C8DAEA" stroke-width="2"/><circle cx="${x + 36}" cy="${y + 96}" r="11" fill="#FFFFFF" stroke="#C8DAEA" stroke-width="2"/><path d="M${x + 36} ${y + 97} l9 2 l-9 2z" fill="#FF8A2A"/><circle cx="${x + 32}" cy="${y + 93}" r="1.8" fill="${INK}"/><circle cx="${x + 39}" cy="${y + 93}" r="1.8" fill="${INK}"/><rect x="${x + 27}" y="${y + 82}" width="18" height="5" rx="2" fill="#D8452F"/>`;
    o += ssh(x + 140, y + 54, 14, 5, 0.3, 3) + `<circle cx="${x + 138}" cy="${y + 44}" r="13" fill="#FFFFFF" stroke="#C8DAEA" stroke-width="2"/>`;
  }
  o += `</g>`;
  // the cup and flag where the four meet
  const cx = 214, cy = 206;
  o += `<ellipse cx="${cx + 76}" cy="${cy - 52}" rx="15" ry="7" fill="#05020F"/><ellipse cx="${cx + 76}" cy="${cy - 52}" rx="15" ry="7" fill="none" stroke="#2BE4FF" stroke-width="2"/><line x1="${cx + 76}" y1="${cy - 52}" x2="${cx + 76}" y2="${cy - 118}" stroke="#fff" stroke-width="4"/><path d="M${cx + 76} ${cy - 118} l36 10 l-36 12z" fill="${LIME}"/>`;
  // two balls knocking together: trails from opposite sides, an impact burst between them
  o += `<path d="M64 300 Q120 250 ${cx - 22} ${cy + 8}" stroke="#fff" stroke-width="16" stroke-linecap="round" fill="none" opacity=".16"/><path d="M90 280 Q140 240 ${cx - 22} ${cy + 8}" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 10" fill="none" opacity=".7"/>`;
  o += `<path d="M352 318 Q300 270 ${cx + 22} ${cy + 18}" stroke="#FF5C9D" stroke-width="16" stroke-linecap="round" fill="none" opacity=".18"/><path d="M330 300 Q290 266 ${cx + 22} ${cy + 18}" stroke="#FF9CC4" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 10" fill="none" opacity=".8"/>`;
  o += glowAt(cx, cy + 12, 44, "#FFF6C8", 0.65, 10);
  for (let a = 0; a < 360; a += 30) { const t = (a * Math.PI) / 180; o += `<line x1="${f(cx + Math.cos(t) * 30)}" y1="${f(cy + 12 + Math.sin(t) * 26)}" x2="${f(cx + Math.cos(t) * (a % 60 ? 44 : 54))}" y2="${f(cy + 12 + Math.sin(t) * (a % 60 ? 38 : 48))}" stroke="${a % 60 ? LIME : "#FFFFFF"}" stroke-width="4" stroke-linecap="round"/>`; }
  o += ssh(cx - 18, cy + 34, 22, 7, 0.45, 4) + ssh(cx + 30, cy + 44, 22, 7, 0.45, 4);
  o += `<circle cx="${cx - 22}" cy="${cy + 8}" r="24" fill="url(#${bl})"/><circle cx="${cx - 30}" cy="${cy}" r="7" fill="#fff"/>`;
  o += `<circle cx="${cx + 24}" cy="${cy + 20}" r="24" fill="url(#${pk})"/><circle cx="${cx + 16}" cy="${cy + 12}" r="7" fill="#FFE1EC"/>`;
  for (const [dx, dy] of [[-3, -3], [5, -2], [-4, 6], [6, 6], [0, 1]]) o += `<circle cx="${cx - 22 + dx * 2.6}" cy="${cy + 8 + dy * 2.6}" r="1.5" fill="#B8C6D2" opacity=".6"/><circle cx="${cx + 24 + dx * 2.6}" cy="${cy + 20 + dy * 2.6}" r="1.5" fill="#B92C64" opacity=".4"/>`;
  o += sparkle(cx + 2, cy - 30, 10, "#FFFFFF") + sparkle(60, 70, 7, "#FFF6C8", 0.9) + sparkle(352, 380, 8, "#FFFFFF", 0.8);
  return o;
}

/* Gomoku, Sumi Ink (17 Nov 2026): a washi sheet on a dark ink desk, brush-ink grid, ink and vermilion stones,
   a winning five on the slant with a dotted seal line, a red seal and a resting brush. */
/** Koi-Koi 「漆と金」: a fan of hanafuda cards on black lacquer with gold maki-e lines and a warm light on the sake cup. */
const KOI_CARDS = {"0": "<rect x=\"0\" y=\"0\" width=\"60\" height=\"96\" rx=\"5\" fill=\"#b8302e\"></rect><rect x=\"3\" y=\"3\" width=\"54\" height=\"90\" rx=\"3\" fill=\"#ece3c8\"></rect><svg x=\"3\" y=\"3\" width=\"54\" height=\"90\" viewBox=\"3 3 54 90\" overflow=\"hidden\"><path d=\"M30 18 L11 52 L49 52Z\" fill=\"#2f6b3a\"></path><path d=\"M30 36 L7 74 L53 74Z\" fill=\"#2f6b3a\" opacity=\".9\"></path><rect x=\"27\" y=\"72\" width=\"6\" height=\"18\" fill=\"#6b4423\"></rect><circle cx=\"30\" cy=\"26\" r=\"13\" fill=\"#d9342b\"></circle><path d=\"M18 60 q12 -16 24 0 q-12 8 -24 0Z\" fill=\"#f2efe8\" stroke=\"#2a2420\" stroke-width=\"1.2\"></path></svg><text x=\"53\" y=\"90\" text-anchor=\"end\" font-size=\"8\" fill=\"#5a2318\" opacity=\".6\" font-family=\"system-ui, sans-serif\">1</text>", "8": "<rect x=\"0\" y=\"0\" width=\"60\" height=\"96\" rx=\"5\" fill=\"#b8302e\"></rect><rect x=\"3\" y=\"3\" width=\"54\" height=\"90\" rx=\"3\" fill=\"#f6e6e6\"></rect><svg x=\"3\" y=\"3\" width=\"54\" height=\"90\" viewBox=\"3 3 54 90\" overflow=\"hidden\"><g><circle cx=\"18\" cy=\"30\" r=\"7\" fill=\"#e58fa8\"></circle><circle cx=\"18\" cy=\"30\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><g><circle cx=\"40\" cy=\"42\" r=\"7\" fill=\"#e58fa8\"></circle><circle cx=\"40\" cy=\"42\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><g><circle cx=\"24\" cy=\"60\" r=\"7\" fill=\"#e58fa8\"></circle><circle cx=\"24\" cy=\"60\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><g><circle cx=\"44\" cy=\"72\" r=\"7\" fill=\"#e58fa8\"></circle><circle cx=\"44\" cy=\"72\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><g><circle cx=\"16\" cy=\"82\" r=\"7\" fill=\"#e58fa8\"></circle><circle cx=\"16\" cy=\"82\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><rect x=\"6\" y=\"40\" width=\"48\" height=\"16\" rx=\"2\" fill=\"#b8302e\"></rect><path d=\"M6 48 H54\" stroke=\"#e3bb63\" stroke-width=\"1.5\"></path><circle cx=\"30\" cy=\"24\" r=\"10\" fill=\"#e8b23a\"></circle></svg><text x=\"53\" y=\"90\" text-anchor=\"end\" font-size=\"8\" fill=\"#5a2318\" opacity=\".6\" font-family=\"system-ui, sans-serif\">3</text>", "24": "<rect x=\"0\" y=\"0\" width=\"60\" height=\"96\" rx=\"5\" fill=\"#b8302e\"></rect><rect x=\"3\" y=\"3\" width=\"54\" height=\"90\" rx=\"3\" fill=\"#eee9d6\"></rect><svg x=\"3\" y=\"3\" width=\"54\" height=\"90\" viewBox=\"3 3 54 90\" overflow=\"hidden\"><g><circle cx=\"18\" cy=\"30\" r=\"7\" fill=\"#b4487a\"></circle><circle cx=\"18\" cy=\"30\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><g><circle cx=\"40\" cy=\"42\" r=\"7\" fill=\"#b4487a\"></circle><circle cx=\"40\" cy=\"42\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><g><circle cx=\"24\" cy=\"60\" r=\"7\" fill=\"#b4487a\"></circle><circle cx=\"24\" cy=\"60\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><g><circle cx=\"44\" cy=\"72\" r=\"7\" fill=\"#b4487a\"></circle><circle cx=\"44\" cy=\"72\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><g><circle cx=\"16\" cy=\"82\" r=\"7\" fill=\"#b4487a\"></circle><circle cx=\"16\" cy=\"82\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><circle cx=\"40\" cy=\"58\" r=\"12\" fill=\"none\" stroke=\"#e3bb63\" stroke-width=\"2.4\"></circle><path d=\"M10 92 C18 70 26 60 44 50 M22 92 C26 76 34 68 50 64\" stroke=\"#5a7a3a\" stroke-width=\"2.4\" fill=\"none\"></path><ellipse cx=\"16\" cy=\"76\" rx=\"4.2\" ry=\"2.8\" fill=\"#b4487a\" stroke=\"#5a2318\" stroke-width=\".6\" transform=\"rotate(-30 16 76)\"></ellipse><ellipse cx=\"22\" cy=\"68\" rx=\"4.2\" ry=\"2.8\" fill=\"#b4487a\" stroke=\"#5a2318\" stroke-width=\".6\" transform=\"rotate(-30 22 68)\"></ellipse><ellipse cx=\"30\" cy=\"62\" rx=\"4.2\" ry=\"2.8\" fill=\"#b4487a\" stroke=\"#5a2318\" stroke-width=\".6\" transform=\"rotate(-30 30 62)\"></ellipse><ellipse cx=\"38\" cy=\"56\" rx=\"4.2\" ry=\"2.8\" fill=\"#b4487a\" stroke=\"#5a2318\" stroke-width=\".6\" transform=\"rotate(-30 38 56)\"></ellipse><ellipse cx=\"46\" cy=\"52\" rx=\"4.2\" ry=\"2.8\" fill=\"#b4487a\" stroke=\"#5a2318\" stroke-width=\".6\" transform=\"rotate(-30 46 52)\"></ellipse><ellipse cx=\"30\" cy=\"76\" rx=\"4.2\" ry=\"2.8\" fill=\"#b4487a\" stroke=\"#5a2318\" stroke-width=\".6\" transform=\"rotate(-30 30 76)\"></ellipse><ellipse cx=\"38\" cy=\"70\" rx=\"4.2\" ry=\"2.8\" fill=\"#b4487a\" stroke=\"#5a2318\" stroke-width=\".6\" transform=\"rotate(-30 38 70)\"></ellipse><ellipse cx=\"46\" cy=\"66\" rx=\"4.2\" ry=\"2.8\" fill=\"#b4487a\" stroke=\"#5a2318\" stroke-width=\".6\" transform=\"rotate(-30 46 66)\"></ellipse></svg><text x=\"53\" y=\"90\" text-anchor=\"end\" font-size=\"8\" fill=\"#5a2318\" opacity=\".6\" font-family=\"system-ui, sans-serif\">7</text>", "28": "<rect x=\"0\" y=\"0\" width=\"60\" height=\"96\" rx=\"5\" fill=\"#b8302e\"></rect><rect x=\"3\" y=\"3\" width=\"54\" height=\"90\" rx=\"3\" fill=\"#e9e2cb\"></rect><svg x=\"3\" y=\"3\" width=\"54\" height=\"90\" viewBox=\"3 3 54 90\" overflow=\"hidden\"><path d=\"M0 66 Q30 48 60 66 V96 H0Z\" fill=\"#5c4a2e\"></path><path d=\"M6 64 L20 26 M24 62 L30 20 M40 62 L48 30 M52 62 L56 40\" stroke=\"#b8a46a\" stroke-width=\"2\"></path><circle cx=\"30\" cy=\"24\" r=\"13\" fill=\"#f7f0df\" stroke=\"#c9a24a\" stroke-width=\"2\"></circle></svg><text x=\"53\" y=\"90\" text-anchor=\"end\" font-size=\"8\" fill=\"#5a2318\" opacity=\".6\" font-family=\"system-ui, sans-serif\">8</text>", "32": "<rect x=\"0\" y=\"0\" width=\"60\" height=\"96\" rx=\"5\" fill=\"#b8302e\"></rect><rect x=\"3\" y=\"3\" width=\"54\" height=\"90\" rx=\"3\" fill=\"#f0ead2\"></rect><svg x=\"3\" y=\"3\" width=\"54\" height=\"90\" viewBox=\"3 3 54 90\" overflow=\"hidden\"><g><circle cx=\"18\" cy=\"30\" r=\"7\" fill=\"#d9a521\"></circle><circle cx=\"18\" cy=\"30\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><g><circle cx=\"40\" cy=\"42\" r=\"7\" fill=\"#d9a521\"></circle><circle cx=\"40\" cy=\"42\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><g><circle cx=\"24\" cy=\"60\" r=\"7\" fill=\"#d9a521\"></circle><circle cx=\"24\" cy=\"60\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><g><circle cx=\"44\" cy=\"72\" r=\"7\" fill=\"#d9a521\"></circle><circle cx=\"44\" cy=\"72\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><g><circle cx=\"16\" cy=\"82\" r=\"7\" fill=\"#d9a521\"></circle><circle cx=\"16\" cy=\"82\" r=\"2.4\" fill=\"#f6d36b\"></circle></g><path d=\"M14 50 h32 l-6 16 h-20z\" fill=\"#b8302e\"></path><path d=\"M24 66 h12 v6 h-12z\" fill=\"#8a2420\"></path><text x=\"30\" y=\"61\" text-anchor=\"middle\" font-size=\"9\" fill=\"#e3bb63\" font-family=\"serif\">寿</text></svg><text x=\"53\" y=\"90\" text-anchor=\"end\" font-size=\"8\" fill=\"#5a2318\" opacity=\".6\" font-family=\"system-ui, sans-serif\">9</text>", "36": "<rect x=\"0\" y=\"0\" width=\"60\" height=\"96\" rx=\"5\" fill=\"#b8302e\"></rect><rect x=\"3\" y=\"3\" width=\"54\" height=\"90\" rx=\"3\" fill=\"#f2e1cf\"></rect><svg x=\"3\" y=\"3\" width=\"54\" height=\"90\" viewBox=\"3 3 54 90\" overflow=\"hidden\"><path d=\"M18 15 l3 6 7-2-4 6 6 4-7 1 1 7-6-4-6 4 1-7-7-1 6-4-4-6 7 2Z\" fill=\"#c2452a\"></path><path d=\"M42 25 l3 6 7-2-4 6 6 4-7 1 1 7-6-4-6 4 1-7-7-1 6-4-4-6 7 2Z\" fill=\"#c2452a\"></path><path d=\"M22 43 l3 6 7-2-4 6 6 4-7 1 1 7-6-4-6 4 1-7-7-1 6-4-4-6 7 2Z\" fill=\"#c2452a\"></path><path d=\"M44 55 l3 6 7-2-4 6 6 4-7 1 1 7-6-4-6 4 1-7-7-1 6-4-4-6 7 2Z\" fill=\"#c2452a\"></path><path d=\"M28 73 l3 6 7-2-4 6 6 4-7 1 1 7-6-4-6 4 1-7-7-1 6-4-4-6 7 2Z\" fill=\"#c2452a\"></path><ellipse cx=\"30\" cy=\"62\" rx=\"15\" ry=\"8\" fill=\"#b06a32\"></ellipse><circle cx=\"44\" cy=\"52\" r=\"5\" fill=\"#b06a32\"></circle><path d=\"M44 47 l-3 -9 M44 47 l4 -9 M41 40 l-4 -3 M48 40 l3 -4\" stroke=\"#5a3a1e\" stroke-width=\"1.6\"></path><path d=\"M20 68 v12 M38 68 v12\" stroke=\"#5a3a1e\" stroke-width=\"2.4\"></path></svg><text x=\"53\" y=\"90\" text-anchor=\"end\" font-size=\"8\" fill=\"#5a2318\" opacity=\".6\" font-family=\"system-ui, sans-serif\">10</text>"};
function koikoiLacquer() {
  const bg = U("kbg"), glow = U("kgl"), sh = U("ksh"), gold = U("kgo");
  let o = `<defs>
<radialGradient id="${bg}" cx="50%" cy="42%" r="78%"><stop offset="0" stop-color="#3a1a14"/><stop offset=".55" stop-color="#170b09"/><stop offset="1" stop-color="#070404"/></radialGradient>
<radialGradient id="${glow}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
<linearGradient id="${gold}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc96"/><stop offset=".5" stop-color="#e3bb63"/><stop offset="1" stop-color="#9a7230"/></linearGradient>
<filter id="${sh}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
</defs>`;
  o += `<rect width="400" height="400" fill="url(#${bg})"/>`;
  // gold maki-e: flowing water lines and a few scattered flecks
  for (let k = 0; k < 5; k++) {
    const y = 318 + k * 15;
    o += `<path d="M-10 ${y} C 70 ${y - 26} 130 ${y + 22} 200 ${y - 4} S 330 ${y - 30} 410 ${y - 6}" fill="none" stroke="url(#${gold})" stroke-width="${f(2.2 - k * 0.3)}" opacity="${f(0.55 - k * 0.08)}"/>`;
  }
  for (let k = 0; k < 4; k++) o += `<path d="M${-20 + k * 14} ${40 + k * 12} Q 60 ${10 + k * 10} 120 ${-20 + k * 6}" fill="none" stroke="url(#${gold})" stroke-width="1.6" opacity="${f(0.4 - k * 0.07)}"/>`;
  const R = rng(9);
  for (let k = 0; k < 40; k++) o += `<circle cx="${f(R() * 400)}" cy="${f(R() * 400)}" r="${f(0.5 + R() * 1.3)}" fill="#e3bb63" opacity="${f(0.15 + R() * 0.4)}"/>`;
  // a thin gold frame
  o += `<rect x="16" y="16" width="368" height="368" rx="22" fill="none" stroke="#e3bb63" stroke-width="1.4" opacity=".5"/>`;
  o += `<ellipse cx="200" cy="210" rx="150" ry="120" fill="url(#${glow})"/>`;
  // the fan of five cards
  const W = 92, H = W * 1.6;
  const fan = [[8, -28, 0], [28, -14, 0], [32, 0, 0], [24, 14, 0], [36, 28, 0]];
  for (const [id, a, dy] of fan) {
    const t = `translate(200 ${f(400 + dy)}) rotate(${a}) translate(${f(-W / 2)} ${f(-H - 150)})`;
    o += `<g transform="${t}"><rect x="4" y="8" width="${W}" height="${f(H)}" rx="8" fill="#000" opacity=".6" filter="url(#${sh})"/>`;
    o += `<svg width="${W}" height="${f(H)}" viewBox="0 0 60 96">${KOI_CARDS[id]}</svg></g>`;
  }
  return o;
}

/** Daifugō / President 「ネオン居酒屋」: a fan of cards on a wooden counter under two paper lanterns and a pink neon sign. */
function karutaTatami() {
  const sh = U("ksh"), gl = U("kgl"), mat = U("kmt");
  let o = `<defs>
<linearGradient id="${mat}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c993"/><stop offset="1" stop-color="#bfab72"/></linearGradient>
<radialGradient id="${gl}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f5c242" stop-opacity=".85"/><stop offset="1" stop-color="#f5c242" stop-opacity="0"/></radialGradient>
<filter id="${sh}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
</defs>`;
  o += `<rect width="400" height="400" fill="url(#${mat})"/>`;
  for (let x = 0; x < 400; x += 7) o += `<rect x="${x}" y="0" width="2" height="400" fill="#7a6430" opacity=".13"/>`;
  // brocade borders (heri), purple with gold dashes
  for (const y of [0, 372]) {
    o += `<rect y="${y}" width="400" height="28" fill="#3a2b52"/>`;
    for (let x = 4; x < 400; x += 18) o += `<rect x="${x}" y="${y + 12}" width="5" height="4" fill="#c9a24a"/>`;
  }
  // a torifuda: green edge, cream face, three vertical kana columns (right to left)
  const fuda = (lines, x, y, a, glow) => {
    const w = 84, h = 117;
    let c = `<g transform="translate(${x} ${y}) rotate(${a})">`;
    if (glow) c += `<ellipse cx="0" cy="0" rx="78" ry="96" fill="url(#${gl})"/>`;
    c += `<rect x="${-w / 2 + 3}" y="${-h / 2 + 5}" width="${w}" height="${h}" rx="5" fill="#2a1f08" opacity=".5" filter="url(#${sh})"/>`;
    c += `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="5" fill="#2e6b3c"/>`;
    if (glow) c += `<rect x="${-w / 2 - 3}" y="${-h / 2 - 3}" width="${w + 6}" height="${h + 6}" rx="7" fill="none" stroke="#f5c242" stroke-width="3"/>`;
    c += `<rect x="${-w / 2 + 4}" y="${-h / 2 + 4}" width="${w - 8}" height="${h - 8}" rx="3" fill="#f6efdc"/>`;
    lines.forEach((l, i) => {
      const cx = 22 - i * 22;
      [...l].forEach((ch, k) => (c += `<text x="${cx}" y="${-h / 2 + 24 + k * 17}" text-anchor="middle" font-size="16" fill="#1d1a14" font-family="'Hiragino Mincho ProN','Yu Mincho','Noto Serif CJK JP','Noto Serif JP',serif">${ch}</text>`));
    });
    return c + `</g>`;
  };
  // the reader's card: the poem being read, top left
  o += `<rect x="26" y="48" width="160" height="96" rx="9" fill="#2a1f08" opacity=".35" filter="url(#${sh})"/>`;
  o += `<rect x="24" y="44" width="160" height="96" rx="9" fill="#f4ecdc" stroke="#c7b48a"/>`;
  o += `<text x="38" y="66" font-size="11" fill="#7a6a40" letter-spacing="2" font-family="sans-serif">読み札</text>`;
  o += `<text x="38" y="94" font-size="19" fill="#2a2418" font-family="'Hiragino Mincho ProN','Yu Mincho','Noto Serif CJK JP',serif">あしびきの</text>`;
  o += `<text x="38" y="118" font-size="19" fill="#b9a77f" font-family="'Hiragino Mincho ProN','Yu Mincho','Noto Serif CJK JP',serif">山鳥の尾の…</text>`;
  o += `<rect x="38" y="126" width="132" height="5" rx="2.5" fill="#e4d8bd"/><rect x="38" y="126" width="70" height="5" rx="2.5" fill="#3a2b52"/>`;
  // a top row of Hops' cards, upside down
  o += fuda(["ころもほす", "てふあまの", "かくやま"], 268, 96, 180 + 4, false);
  o += fuda(["わかころも", "てはつゆに", "ぬれつつ"], 352, 102, 180 - 3, false);
  // your cards, the matching one glowing
  o += fuda(["ふしのたか", "ねにゆきは", "ふりつつ"], 78, 278, -6, false);
  o += fuda(["なかなかし", "よをひとり", "かもねむ"], 200, 268, 0, true);
  o += fuda(["みかさのや", "まにいてし", "つきかも"], 322, 278, 6, false);
  return o;
}
function daifugoNeon() {
  const bg = U("dbg"), wood = U("dwd"), glow = U("dgl"), lan = U("dln"), sh = U("dsh");
  let o = `<defs>
<linearGradient id="${bg}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241029"/><stop offset="1" stop-color="#0d0710"/></linearGradient>
<linearGradient id="${wood}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2814"/><stop offset="1" stop-color="#1c0e07"/></linearGradient>
<radialGradient id="${lan}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#ffc66a"/><stop offset=".6" stop-color="#ff7a2f"/><stop offset="1" stop-color="#c9301c"/></radialGradient>
<radialGradient id="${glow}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff2d6f" stop-opacity=".45"/><stop offset="1" stop-color="#ff2d6f" stop-opacity="0"/></radialGradient>
<filter id="${sh}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
</defs>`;
  o += `<rect width="400" height="400" fill="url(#${bg})"/>`;
  o += `<rect y="230" width="400" height="170" fill="url(#${wood})"/>`;
  for (let k = 0; k < 6; k++) o += `<path d="M0 ${f(250 + k * 26)} C 120 ${f(244 + k * 26)} 280 ${f(258 + k * 26)} 400 ${f(250 + k * 26)}" stroke="#2a1508" stroke-width="1.4" fill="none" opacity=".5"/>`;
  o += `<rect y="226" width="400" height="8" fill="#6a3a1c"/>`;
  // lanterns
  for (const [x, ch] of [[70, "酒"], [330, "宴"]]) {
    o += `<circle cx="${x}" cy="70" r="70" fill="url(#${glow})" opacity=".55"/>`;
    o += `<line x1="${x}" y1="0" x2="${x}" y2="26" stroke="#2a1508" stroke-width="2"/>`;
    o += `<rect x="${x - 24}" y="26" width="48" height="70" rx="24" fill="url(#${lan})"/>`;
    for (let k = 1; k < 5; k++) o += `<path d="M${x - 23} ${26 + k * 14} H${x + 23}" stroke="#a52714" stroke-width="1" opacity=".5"/>`;
    o += `<text x="${x}" y="70" text-anchor="middle" font-size="22" font-weight="800" fill="#3a0c06" font-family="sans-serif">${ch}</text>`;
  }
  // neon sign
  o += `<ellipse cx="200" cy="78" rx="110" ry="46" fill="url(#${glow})"/>`;
  o += `<rect x="128" y="52" width="144" height="54" rx="12" fill="none" stroke="#ff5c8a" stroke-width="3" opacity=".9"/>`;
  o += `<text x="200" y="93" text-anchor="middle" font-size="34" font-weight="900" fill="#ffd0de" stroke="#ff2d6f" stroke-width="1.2" font-family="sans-serif" style="filter:drop-shadow(0 0 6px #ff2d6f)">大富豪</text>`;
  // the fan
  const card = (r, su, x, y, a, joker) => {
    const red = su === "♥" || su === "♦";
    const ink = joker ? "#7a3db8" : red ? "#c8283a" : "#1d1d22";
    let c = `<g transform="translate(${x} ${y}) rotate(${a})">`;
    c += `<rect x="-36" y="-50" width="76" height="106" rx="9" fill="#000" opacity=".55" filter="url(#${sh})"/>`;
    c += `<rect x="-38" y="-54" width="76" height="106" rx="9" fill="#fbf8f1"/>`;
    if (joker) c += `<text x="0" y="-8" text-anchor="middle" font-size="13" font-weight="800" fill="${ink}" font-family="sans-serif">JOKER</text><text x="0" y="30" text-anchor="middle" font-size="34" fill="${ink}">★</text>`;
    else c += `<text x="-30" y="-30" font-size="22" font-weight="800" fill="${ink}" font-family="sans-serif">${r}</text><text x="-30" y="-10" font-size="17" fill="${ink}">${su}</text><text x="30" y="42" text-anchor="end" font-size="40" fill="${ink}">${su}</text>`;
    return c + `</g>`;
  };
  const fan = [["8", "♣", -30], ["J", "♠", -15], ["J", "♥", 0], ["2", "♠", 15], ["", "", 30]];
  fan.forEach(([r, su, a], i) => {
    const rad = (a * Math.PI) / 180;
    o += card(r, su, f(200 + Math.sin(rad) * 150), f(400 - Math.cos(rad) * 150 - 40), a, i === 4);
  });
  o += `<circle cx="200" cy="230" r="150" fill="url(#${glow})" opacity=".25"/>`;
  return o;
}

function gomokuSumi() {
  const bg = U("gbg"), pap = U("gpa"), ink = U("gin"), red = U("gre"), bam = U("gba"), fib = U("gfi"), blur = U("gbl"), cl = U("gcl");
  let o = `<defs>
<radialGradient id="${bg}" cx="50%" cy="38%" r="80%"><stop offset="0" stop-color="#3a322b"/><stop offset=".6" stop-color="#211c18"/><stop offset="1" stop-color="#110e0c"/></radialGradient>
<linearGradient id="${pap}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf6ea"/><stop offset=".55" stop-color="#f3ead7"/><stop offset="1" stop-color="#e6d9bf"/></linearGradient>
<radialGradient id="${ink}" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#5a524a"/><stop offset=".4" stop-color="#1d1a16"/><stop offset="1" stop-color="#070605"/></radialGradient>
<radialGradient id="${red}" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#f08070"/><stop offset=".42" stop-color="#c8392d"/><stop offset="1" stop-color="#7d221b"/></radialGradient>
<linearGradient id="${bam}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c98a"/><stop offset=".5" stop-color="#c79a52"/><stop offset="1" stop-color="#8a6230"/></linearGradient>
<filter id="${fib}"><feTurbulence type="fractalNoise" baseFrequency=".9 .04" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .38  0 0 0 0 .28  0 0 0 .22 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<filter id="${blur}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
<clipPath id="${cl}"><path d="M40 52 L362 38 L366 362 L36 368 Z"/></clipPath>
</defs>`;
  o += `<rect width="400" height="400" fill="url(#${bg})"/>`;
  // ink splashes on the desk
  const R = rng(17);
  for (let k = 0; k < 26; k++) {
    const a = R() * Math.PI * 2, d = 175 + R() * 40;
    o += `<circle cx="${f(200 + Math.cos(a) * d)}" cy="${f(200 + Math.sin(a) * d)}" r="${f(0.8 + R() * 3.4)}" fill="#0a0807" opacity="${f(0.4 + R() * 0.5)}"/>`;
  }
  // the sheet: soft shadow, paper, fibres, a deckled edge
  o += `<path d="M46 66 L370 50 L374 374 L42 380 Z" fill="#000" opacity=".55" filter="url(#${blur})"/>`;
  o += `<path d="M40 52 L362 38 L366 362 L36 368 Z" fill="url(#${pap})"/>`;
  o += `<path d="M40 52 L362 38 L366 362 L36 368 Z" fill="#fff" filter="url(#${fib})" opacity=".9"/>`;
  // board: 9 lines a side on the sheet, drawn as a slightly skewed grid (the sheet lies a little turned)
  const P = (u, v) => {
    // bilinear map of the sheet's inner square
    const x0 = 72 + (330 - 72) * u, y0 = 82 + (70 - 82) * u;
    const x1 = 68 + (334 - 68) * u, y1 = 340 + (330 - 340) * u;
    return [x0 + (x1 - x0) * v, y0 + (y1 - y0) * v];
  };
  let g = "";
  for (let k = 0; k <= 8; k++) {
    const t = k / 8;
    const [a1, b1] = P(t, 0), [a2, b2] = P(t, 1), [c1, d1] = P(0, t), [c2, d2] = P(1, t);
    g += `<path d="M${f(a1)} ${f(b1)} L${f(a2)} ${f(b2)}M${f(c1)} ${f(d1)} L${f(c2)} ${f(d2)}"/>`;
  }
  o += `<g clip-path="url(#${cl})" stroke="#2a251f" stroke-width="2.1" stroke-linecap="round" opacity=".88">${g}</g>`;
  for (const [u, v] of [[2, 2], [6, 2], [4, 4], [2, 6], [6, 6]]) {
    const [x, y] = P(u / 8, v / 8);
    o += `<circle cx="${f(x)}" cy="${f(y)}" r="3.6" fill="#2a251f"/>`;
  }
  const stone = (u, v, isInk, glow) => {
    const [x, y] = P(u / 8, v / 8);
    let s = `<ellipse cx="${f(x + 2)}" cy="${f(y + 5)}" rx="15.5" ry="12" fill="#2b1d10" opacity=".28"/>`;
    if (glow) s += glowAt(x, y, 22, "#ffcf9a", 0.35, 8);
    s += `<path d="M${f(x - 15.2)} ${f(y)} C${f(x - 15.4)} ${f(y - 9)} ${f(x - 8)} ${f(y - 15.6)} ${f(x + 0.6)} ${f(y - 15.3)} C${f(x + 9.6)} ${f(y - 15)} ${f(x + 15.6)} ${f(y - 8)} ${f(x + 15.2)} ${f(y + 0.6)} C${f(x + 14.8)} ${f(y + 9.4)} ${f(x + 8)} ${f(y + 15.4)} ${f(x - 0.4)} ${f(y + 15.2)} C${f(x - 9)} ${f(y + 15)} ${f(x - 15)} ${f(y + 8.6)} ${f(x - 15.2)} ${f(y)}Z" fill="url(#${isInk ? ink : red})"/>`;
    s += `<ellipse cx="${f(x - 5)}" cy="${f(y - 6)}" rx="5" ry="3" fill="#fff" opacity="${isInk ? 0.22 : 0.3}" transform="rotate(-30 ${f(x - 5)} ${f(y - 6)})"/>`;
    return s;
  };
  const five = [[1, 6], [2, 5], [3, 4], [4, 3], [5, 2]];
  const reds = [[2, 4], [3, 5], [4, 4], [5, 3], [3, 3], [6, 4], [2, 3]];
  const inks = [[4, 5], [5, 5], [6, 3], [1, 4]];
  // a vermilion brush band under the winning five
  const [sx, sy] = P(0.55 / 8, 6.45 / 8), [ex, ey] = P(5.45 / 8, 1.55 / 8);
  o += `<path d="M${f(sx)} ${f(sy)} L${f(ex)} ${f(ey)}" stroke="#d23b2e" stroke-width="40" stroke-linecap="round" opacity=".2"/>`;
  o += `<path d="M${f(sx)} ${f(sy)} L${f(ex)} ${f(ey)}" stroke="#d23b2e" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 12" opacity=".8"/>`;
  for (const [u, v] of reds) o += stone(u, v, false, false);
  for (const [u, v] of inks) o += stone(u, v, true, false);
  for (const [u, v] of five) o += stone(u, v, true, true);
  // the seal: a vermilion square with five carved dots
  o += `<g transform="rotate(-6 318 92)"><rect x="292" y="66" width="52" height="52" rx="5" fill="#c2352b" opacity=".93"/>`;
  o += `<rect x="297" y="71" width="42" height="42" rx="3" fill="none" stroke="#f6dccf" stroke-width="2.4" opacity=".85"/>`;
  o += `<path d="M304 79 H332 M318 79 L313 101 M309 90 H327 L325 104 M302 105 H335" stroke="#f6dccf" stroke-width="4" fill="none" stroke-linecap="square" opacity=".92"/>`;
  o += `</g>`;
  // the brush resting across the bottom right corner
  o += `<g transform="rotate(-38 290 300) translate(-10 -38)"><ellipse cx="292" cy="345" rx="96" ry="9" fill="#000" opacity=".35" filter="url(#${blur})"/>`;
  o += `<rect x="214" y="320" width="150" height="15" rx="7" fill="url(#${bam})"/>`;
  for (const x of [250, 300, 340]) o += `<rect x="${x}" y="320" width="3" height="15" fill="#7a5426" opacity=".6"/>`;
  o += `<rect x="358" y="318" width="20" height="19" rx="4" fill="#2b2420"/>`;
  o += `<path d="M214 320 C196 318 168 322 150 327.5 C168 333 196 337 214 335 Z" fill="#0d0b09"/><path d="M202 323 C186 323 168 325 156 327.5" stroke="#4a423b" stroke-width="1.5" fill="none" opacity=".7"/></g>`;
  o += sparkle(108, 288, 7, "#fff1d6", 0.7);
  return o;
}

/* ---------- Word Guess "Letterpress Café" (18 Nov 2026): the game's own look. Cream paper, letterpress tiles in
   Fraunces (sage = right spot, ochre = wrong spot, greige = not in the word), a cup of coffee and its rings, and the
   top of the keyboard. The answer is BLOOM: the last row turning over. ---------- */
function wgCafeTile(x, y, s, ch, k, sy = 1) {
  const P = {
    g: ["#7F9C71", "#6F8C62", "#fffaf2"],
    y: ["#E0AA4E", "#D29A3C", "#fffaf2"],
    x: ["#D3C8B7", "#C9BDAB", "#fffaf2"],
    t: ["#FFFBF4", "#FFF7EC", "#2D2A26"],
    e: ["#FBF5EB", "#F6EEE1", "#2D2A26"],
  }[k];
  const [d, u] = lg(P[0], P[1]);
  const h = s * sy, yy = y + (s - h) / 2, r = s * 0.16;
  let o = d;
  if (k === "e") return o + `<rect x="${f(x)}" y="${f(yy)}" width="${f(s)}" height="${f(h)}" rx="${f(r)}" fill="${u}" stroke="#2D2A26" stroke-opacity=".2" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  if (k === "t") o += `<rect x="${f(x)}" y="${f(yy + 3)}" width="${f(s)}" height="${f(h)}" rx="${f(r)}" fill="#2D2A26" opacity=".16"/>`;
  o += `<rect x="${f(x)}" y="${f(yy)}" width="${f(s)}" height="${f(h)}" rx="${f(r)}" fill="${u}"${k === "t" ? ` stroke="#2D2A26" stroke-width="2.4"` : ""}/>`;
  // pressed into the paper: a soft inner shade along the top edge
  if (k !== "t") o += `<rect x="${f(x + 1.5)}" y="${f(yy + 1.5)}" width="${f(s - 3)}" height="${f(Math.max(2, h * 0.14))}" rx="${f(r * 0.8)}" fill="#000" opacity=".1"/>`;
  if (sy > 0.4 && ch)
    o += `<g transform="translate(0 ${f(yy + h / 2)}) scale(1 ${f(sy)}) translate(0 ${f(-(y + s / 2))})"><text x="${f(x + s / 2)}" y="${f(y + s / 2 + s * 0.02)}" text-anchor="middle" dominant-baseline="central" font-family="Fraunces" font-weight="700" font-size="${f(s * 0.56)}" fill="${P[2]}">${ch}</text></g>`;
  if (k === "y") o += `<circle cx="${f(x + s * 0.82)}" cy="${f(yy + h * 0.82)}" r="${f(s * 0.06)}" fill="#6B4410" opacity=".45"/>`;
  return o;
}
function wordguessCafe() {
  let o = bgFill("#FBF6EE", "#E8D9C2", { light: "#FFFFFF", lo: 0.7, lx: 40, ly: 20, vig: 0.16 });
  // paper grain
  const gid = U("pg");
  o += `<filter id="${gid}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .45 0 0 0 0 .32 0 0 0 0 .2 0 0 0 .07 0"/></filter><rect width="400" height="400" filter="url(#${gid})"/>`;
  // coffee rings left on the paper
  const ring = (cx, cy, r, o2) => `<path d="M${cx} ${cy - r} A${r} ${r} 0 1 1 ${f(cx - r * 0.7)} ${f(cy - r * 0.72)}" stroke="#8A5A2B" stroke-width="5" fill="none" stroke-linecap="round" opacity="${o2}"/><circle cx="${cx}" cy="${cy}" r="${r - 5}" stroke="#8A5A2B" stroke-width="1.2" fill="none" opacity="${o2 * 0.6}"/>`;
  o += ring(36, 70, 40, 0.1) + ring(372, 300, 46, 0.08);
  // the cup from above, on its saucer, top right
  o += `<g transform="translate(338 36) scale(.72) translate(-334 -66)">`;
  o += ssh(338, 74, 74, 70, 0.22, 10);
  o += `<circle cx="334" cy="66" r="70" fill="#FFFDF8"/><circle cx="334" cy="66" r="70" fill="none" stroke="#E6DACB" stroke-width="2"/><circle cx="334" cy="66" r="56" fill="none" stroke="#EFE5D8" stroke-width="3"/>`;
  o += `<path d="M300 112 q-6 22 -26 26" stroke="#FFFDF8" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  o += `<circle cx="334" cy="66" r="44" fill="#FFFDF8" stroke="#E2D4C2" stroke-width="2"/>`;
  const [cd, cu] = rg("#9A6436", "#5B3418", 45, 40, 70);
  o += cd + `<circle cx="334" cy="66" r="36" fill="${cu}"/>`;
  // latte art: a little leaf in the crema
  o += `<path d="M334 46 C322 52 318 66 334 86 C350 66 346 52 334 46Z" fill="#EBD3B0" opacity=".9"/><path d="M334 52 V82 M334 60 l-7 4 M334 60 l7 4 M334 70 l-8 4 M334 70 l8 4" stroke="#B98552" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`;
  o += `<ellipse cx="320" cy="50" rx="10" ry="4" fill="#fff" opacity=".18" transform="rotate(-30 320 50)"/></g>`;
  // the board: CRANE, TOAST, BROOK and BLOOM turning over
  const s = 52, g = 8, x0 = (400 - (5 * 52 + 4 * 8)) / 2, y0 = 104;
  const rows = [["CRANE", "xxxxx"], ["TOAST", "xyxxx"], ["BROOK", "gxggx"]];
  o += `<g transform="rotate(-3 180 220)">`;
  o += ssh(x0 + 150, y0 + 4 * (s + g) + 4, 160, 10, 0.12, 8);
  rows.forEach(([w, k], j) => [...w].forEach((ch, i) => { o += wgCafeTile(x0 + i * (s + g), y0 + j * (s + g), s, ch, k[i]); }));
  // the cup's ring overlaps the top row a little: it was put down on the board
  const y = y0 + 3 * (s + g), sy = [1, 1, 1, 0.5, 1];
  [..."BLOOM"].forEach((ch, i) => { o += wgCafeTile(x0 + i * (s + g), y, s, ch, i === 4 ? "t" : "g", sy[i]); });
  o += `</g>`;
  // the top of the keyboard, cut off by the bottom edge
  const keys = "QWERTYUIOP", kw = 34, kg = 5, kx = (400 - (10 * kw + 9 * kg)) / 2;
  const kst = { O: "g", B: "g", R: "x", T: "x", E: "x", A: "x", C: "x", N: "x", S: "x", K: "x", W: "", Q: "", Y: "", U: "", I: "", P: "" };
  [...keys].forEach((ch, i) => {
    const st = kst[ch], x = kx + i * (kw + kg), fill = st === "g" ? "#6F8C62" : st === "x" ? "#DDD3C5" : "#FFFAF2", ink = st === "g" ? "#FFFAF2" : st === "x" ? "#8F8273" : "#2D2A26";
    o += `<rect x="${x}" y="368" width="${kw}" height="48" rx="8" fill="#2D2A26" opacity=".12"/><rect x="${x}" y="364" width="${kw}" height="48" rx="8" fill="${fill}" stroke="#2D2A26" stroke-opacity=".1"/>`;
    o += `<text x="${x + kw / 2}" y="384" text-anchor="middle" dominant-baseline="central" font-family="Bric" font-weight="800" font-size="16" fill="${ink}">${ch}</text>`;
  });
  return o;
}

/* ---------- Mahjong "Porcelain & Peony" (18 Nov 2026): the game's own look. Glazed ivory tiles painted like
   blue-and-white porcelain stacked on a blush tea-house wall, a peony in the corner, and the matched pair (the
   peony flower tiles) lifted up in a pink glow. Faces are the same drawings as src/games/mahjong/Tile.tsx. ---------- */
const PB = "#2F4F8F", PD = "#1F3567", PR = "#B8322F", PG = "#3C7A55", PI = "#FFFDF6";
const PF_DOTS = {
  1: [[20, 27, 12]],
  3: [[11, 13, 5.6], [20, 26, 5.6], [29, 39, 5.6]],
  4: [[12, 16, 6.2], [28, 16, 6.2], [12, 37, 6.2], [28, 37, 6.2]],
  5: [[11, 13, 5.4], [29, 13, 5.4], [20, 26, 5.4], [11, 39, 5.4], [29, 39, 5.4]],
  9: [[10, 13, 4.6], [20, 13, 4.6], [30, 13, 4.6], [10, 26, 4.6], [20, 26, 4.6], [30, 26, 4.6], [10, 39, 4.6], [20, 39, 4.6], [30, 39, 4.6]],
};
const PF_STICKS = { 2: [[20, 15], [20, 38]], 3: [[20, 15], [12, 38], [28, 38]], 6: [[11, 15], [20, 15], [29, 15], [11, 38], [20, 38], [29, 38]] };
function pfFace(t) {
  if (t.c) return PF_DOTS[t.c].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${PB}"/><circle cx="${x}" cy="${y}" r="${f(r * 0.66)}" fill="${PI}"/><circle cx="${x}" cy="${y}" r="${f(r * 0.38)}" fill="${t.c === 1 || (t.c > 4 && i % 2 === 0) ? PR : PD}"/>`).join("");
  if (t.b) return PF_STICKS[t.b].map(([x, y]) => `<rect x="${x - 2.3}" y="${y - 8.5}" width="4.6" height="17" rx="2.3" fill="${PG}"/><path d="M${x - 2.3} ${y}H${x + 2.3}" stroke="${PI}" stroke-width=".9"/>`).join("");
  if (t.white) return `<rect x="8" y="9" width="24" height="34" rx="3" fill="none" stroke="${PB}" stroke-width="2.4"/><rect x="12" y="13" width="16" height="26" rx="1.5" fill="none" stroke="${PB}" stroke-dasharray="2.5 2"/>`;
  if (t.season) return `<g transform="translate(4 8) scale(1.33)" stroke="${PB}" fill="none" stroke-width="1.5" stroke-linecap="round">${[0, 60, 120].map((r) => `<path d="M12 3V21M12 6L9.5 4M12 6L14.5 4M12 18L9.5 20M12 18L14.5 20" transform="rotate(${r} 12 12)"/>`).join("")}</g>`;
  if (t.flower) {
    let p = `<path d="M20 44C20 38 19 33 20 28M20 38C15 35 11 36 9 39C13 41 17 40 20 38Z M20 35C25 32 29 33 31 36C27 38 23 37 20 35Z" fill="${PG}" stroke="${PG}"/>`;
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2, cx = 20 + Math.cos(a) * 6, cy = 20 + Math.sin(a) * 6;
      p += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="5.4" ry="4.6" transform="rotate(${f((a * 180) / Math.PI + 90)} ${f(cx)} ${f(cy)})" fill="#F2A9BF" stroke="#C76A88" stroke-width=".7"/>`;
    }
    return p + `<circle cx="20" cy="20" r="3.2" fill="#F3D27A"/>`;
  }
  return "";
}
function pfTile(x, y, w, h, t, glow = false, sides = ["#B9A68A", "#DCCDB5"]) {
  const d = w * 0.13, r = w * 0.15;
  let o = `<rect x="${f(x + d)}" y="${f(y + d)}" width="${f(w)}" height="${f(h)}" rx="${f(r)}" fill="${sides[0]}"/>`;
  o += `<rect x="${f(x + d * 0.55)}" y="${f(y + d * 0.55)}" width="${f(w)}" height="${f(h)}" rx="${f(r)}" fill="${sides[1]}"/>`;
  const [gd, gu] = lg(glow ? "#FFF6F9" : "#FFFEFA", glow ? "#FBDDE7" : "#F4ECDF", 0.6, 1);
  o += gd + `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(r)}" fill="${gu}" stroke="${glow ? "#E27399" : "#2F4F8F"}" stroke-opacity="${glow ? 1 : 0.22}" stroke-width="${glow ? 3 : 1.2}"/>`;
  o += `<rect x="${f(x + w * 0.1)}" y="${f(y + w * 0.07)}" width="${f(w * 0.8)}" height="${f(w * 0.07)}" rx="${f(w * 0.035)}" fill="#fff" opacity=".95"/>`;
  const k = w / 40;
  return o + `<g transform="translate(${f(x)} ${f(y + (h - 52 * k) / 2)}) scale(${f(k)})"><g transform="translate(4 5.2) scale(.8)">${pfFace(t)}</g></g>`;
}
function pfPeony(cx, cy, s, rot = 0) {
  let o = `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">`;
  o += `<path d="M-6 30 C-30 40 -54 30 -62 14 C-40 12 -20 18 -6 30Z M8 32 C30 46 56 40 66 26 C44 20 24 24 8 32Z" fill="#7FA77F"/><path d="M-6 30 C-26 30 -44 22 -58 15 M8 32 C28 34 46 30 62 26" stroke="#5E8A62" stroke-width="1.6" fill="none"/>`;
  const ring = (n, r, rx, ry, c1, c2, off) => {
    let p = "";
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + off, x = Math.cos(a) * r, y = Math.sin(a) * r;
      p += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${rx}" ry="${ry}" transform="rotate(${f((a * 180) / Math.PI + 90)} ${f(x)} ${f(y)})" fill="${c1}" stroke="${c2}" stroke-width="1"/>`;
    }
    return p;
  };
  o += ring(8, 26, 17, 22, "#F7C6D4", "#E19AB2", 0.2) + ring(7, 15, 13, 16, "#F2A9BF", "#D7809E", 0.6) + ring(5, 7, 9, 11, "#E8869F", "#C76A88", 1.1);
  o += `<circle r="5" fill="#F3D27A"/><circle r="2" fill="#E0A93C"/></g>`;
  return o;
}
function mahjongPorcelain() {
  let o = bgFill("#F8EFE9", "#E2D0C7", { light: "#FFFFFF", lo: 0.75, lx: 55, ly: 18, vig: 0.18 });
  o += glowAt(30, 360, 120, "#E895AD", 0.28, 40) + glowAt(370, 40, 100, "#9CC6A0", 0.22, 40);
  // a bamboo stem painted faintly in blue down the right edge
  o += pfPeony(20, 360, 1.15, -18) + pfPeony(392, 150, 0.7, 30);
  const w = 72, h = 94, gx = 6, X = 47, Y = 176;
  const T0 = [{ c: 5 }, { b: 3 }, { white: 1 }, { c: 3 }, { b: 6 }, { c: 9 }, { season: 1 }, { b: 2 }];
  o += ssh(206, Y + 2 * (h + gx) + 6, 160, 14, 0.25, 12);
  let k = 0;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) o += pfTile(X + c * (w + gx), Y + r * (h + gx), w, h, T0[k++]);
  // second layer: two tiles raised up and to the left, so their sides show
  o += ssh(X + (w + gx) + w, Y + h * 0.5 + 10, w + 20, 8, 0.2, 7);
  o += pfTile(X + (w + gx) + w / 2 - 12, Y + h / 2 - 22, w, h, { c: 4 }) + pfTile(X + 2 * (w + gx) + w / 2 - 12, Y + h / 2 - 22, w, h, { c: 1 });
  // the matched pair lifted up top, glowing pink
  o += glowAt(208, 84, 96, "#F2A9BF", 0.6, 22);
  o += `<g transform="rotate(-9 150 84)">${pfTile(110, 22, w * 0.92, h * 0.92, { flower: 1 }, true)}</g>`;
  o += `<g transform="rotate(10 266 84)">${pfTile(226, 18, w * 0.92, h * 0.92, { flower: 1 }, true)}</g>`;
  o += sparkle(208, 50, 10, "#FFFFFF") + sparkle(96, 54, 6, "#FFFFFF", 0.9) + sparkle(334, 128, 6, "#FFFFFF", 0.85);
  return o;
}


/* ---------- 2048 "Terrazzo" (18 Nov 2026): the game's own look. Speckled stone tiles on a slate board under a warm
   lamp, the 1024s about to merge into the brass 2048. ---------- */
const TZ = {
  2: ["#ECE4D6", "#C9B9A0", "#4A4036"], 4: ["#E6D3B6", "#B8956A", "#4A3A2A"], 8: ["#E3A978", "#A86A40", "#2C1D14"],
  16: ["#D6845D", "#8E4A2F", "#FFF4EA"], 32: ["#B8603F", "#E9C3A4", "#FFF4EA"], 64: ["#8F9A6A", "#D9DCC0", "#FFFAF0"],
  128: ["#4F8A83", "#BFE0DA", "#F4FFFD"], 256: ["#4D6B94", "#C3D3EA", "#F4F8FF"], 512: ["#4A4A8A", "#C9C7F0", "#F6F5FF"],
  1024: ["#6E4A7E", "#E2C9EC", "#FFF6FF"], 2048: ["#D6A54E", "#FFF0C4", "#2A2008"],
};
function tzTile(x, y, s, v, seed = 1) {
  const [face, chip, ink] = TZ[v], r = rng(seed * 97 + v);
  let o = `<rect x="${f(x)}" y="${f(y + 4)}" width="${s}" height="${s}" rx="${f(s * 0.15)}" fill="#000" opacity=".35"/>`;
  o += `<rect x="${f(x)}" y="${f(y)}" width="${s}" height="${s}" rx="${f(s * 0.15)}" fill="${face}"/>`;
  for (let i = 0; i < 9; i++) o += `<circle cx="${f(x + s * (0.12 + r() * 0.76))}" cy="${f(y + s * (0.12 + r() * 0.76))}" r="${f(s * (0.015 + r() * 0.03))}" fill="${chip}" opacity=".7"/>`;
  o += `<rect x="${f(x)}" y="${f(y + s * 0.9)}" width="${s}" height="${f(s * 0.1)}" rx="${f(s * 0.05)}" fill="#000" opacity=".14"/>`;
  o += `<rect x="${f(x + s * 0.1)}" y="${f(y + s * 0.06)}" width="${f(s * 0.5)}" height="${f(s * 0.06)}" rx="${f(s * 0.03)}" fill="#fff" opacity=".22"/>`;
  const fs = s * (v >= 1000 ? 0.3 : v >= 100 ? 0.38 : 0.46);
  return o + `<text x="${f(x + s / 2)}" y="${f(y + s / 2)}" text-anchor="middle" dominant-baseline="central" font-family="Grotesk" font-weight="700" font-size="${f(fs)}" letter-spacing="-1" fill="${ink}">${v}</text>`;
}
function g2048Terrazzo() {
  let o = bgFill("#3A4656", "#151A22", { light: "#FFD9A0", lo: 0.22, lx: 26, ly: 14, vig: 0.4 });
  o += glowAt(80, 40, 160, "#E0A458", 0.22, 50);
  const s = 62, g = 8, B = 4 * s + 5 * g, X = (400 - B) / 2, Y = 100;
  o += `<g transform="rotate(-4 200 230)">`;
  o += ssh(200, Y + B + 10, 170, 16, 0.5, 12);
  o += `<rect x="${X}" y="${Y}" width="${B}" height="${B}" rx="22" fill="#2B3441"/><rect x="${X}" y="${Y}" width="${B}" height="${B}" rx="22" fill="none" stroke="#fff" stroke-opacity=".06"/>`;
  const grid = [[2, 4, 8, 16], [4, 0, 32, 64], [256, 128, 64, 0], [512, 1024, 1024, 0]];
  grid.forEach((row, r) => row.forEach((v, c) => {
    const x = X + g + c * (s + g), y = Y + g + r * (s + g);
    o += v ? tzTile(x, y, s, v, r * 4 + c) : `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="11" fill="#F2ECE2" opacity=".05"/>`;
  }));
  o += `</g>`;
  // the brass 2048 rising out of the merge
  o += glowAt(312, 48, 64, "#E8B469", 0.6, 18);
  o += `<g transform="rotate(8 312 48)">${tzTile(274, 10, 76, 2048, 7)}</g>`;
  o += sparkle(232, 30, 9, "#FFF0C4") + sparkle(362, 112, 7, "#FFF0C4", 0.9) + sparkle(60, 340, 6, "#FFFFFF", 0.6);
  return o;
}

/* ---------- Star Battle: Moonlit Chapel (a solved 6×6 board under a chapel window) ---------- */
function starbattleChapel() {
  const bg = U("sbg"), moon = U("smo"), glass = U("sgl"), blur = U("sbl"), gl = U("sgw"), star = U("sst");
  let o = `<defs>
<radialGradient id="${bg}" cx="50%" cy="22%" r="85%"><stop offset="0" stop-color="#26304e"/><stop offset=".55" stop-color="#121729"/><stop offset="1" stop-color="#07080d"/></radialGradient>
<radialGradient id="${moon}" cx=".4" cy=".38" r=".7"><stop offset="0" stop-color="#fffbe9"/><stop offset=".7" stop-color="#f0e2b6"/><stop offset="1" stop-color="#cdb57a"/></radialGradient>
<linearGradient id="${glass}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2850"/><stop offset="1" stop-color="#0b1022"/></linearGradient>
<radialGradient id="${star}" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff8dc"/><stop offset=".55" stop-color="#f2c25a"/><stop offset="1" stop-color="#b9861d"/></radialGradient>
<filter id="${blur}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10"/></filter>
<filter id="${gl}" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="5"/></filter>
</defs>`;
  o += `<rect width="400" height="400" fill="url(#${bg})"/>`;
  // the chapel window: pointed arch with tracery, the moon behind it
  const arch = "M110 250 V122 Q110 40 200 18 Q290 40 290 122 V250 Z";
  o += `<path d="${arch}" fill="url(#${glass})"/>`;
  o += glowAt(232, 82, 70, "#f6e6b0", 0.35, 22);
  o += `<circle cx="232" cy="82" r="30" fill="url(#${moon})"/><circle cx="222" cy="74" r="5" fill="#d8c48e" opacity=".5"/><circle cx="242" cy="94" r="3.4" fill="#d8c48e" opacity=".45"/>`;
  const R = rng(9);
  for (let k = 0; k < 22; k++) o += `<circle cx="${f(118 + R() * 164)}" cy="${f(40 + R() * 150)}" r="${f(0.5 + R() * 1.3)}" fill="#fff" opacity="${f(0.35 + R() * 0.6)}"/>`;
  o += `<g fill="none" stroke="#3a3548" stroke-width="7"><path d="${arch}"/><path d="M200 22 V250 M110 150 H290"/><path d="M155 150 Q155 96 200 72 Q245 96 245 150" stroke-width="4"/></g>`;
  o += `<g fill="none" stroke="#6c6680" stroke-width="1.6" opacity=".7"><path d="${arch}"/></g>`;
  // stone sill and light spilling onto the board
  o += `<path d="M150 250 L250 250 L330 400 L70 400Z" fill="#cfe0ff" opacity=".06"/>`;
  // the board: a solved puzzle, slight perspective
  const reg = [0,1,1,1,1,4,0,0,1,1,1,4,2,2,2,1,1,4,2,2,3,3,4,4,5,5,3,4,4,4,5,5,5,5,4,4];
  const sol = new Set([0, 10, 13, 21, 29, 32]);
  const C = [["#ef6a80", "#b02a45"], ["#6aa3f0", "#2d5fb0"], ["#f2c25a", "#b98314"], ["#5fd09f", "#22895e"], ["#a888ec", "#6440b4"], ["#f29464", "#bd5326"]];
  const P = (u, v) => {
    const top = 214 + v * 0, w0 = 196, w1 = 300; // trapezoid: narrower at the back
    const y = 214 + v * 168, w = w0 + (w1 - w0) * v;
    return [200 - w / 2 + u * w, y + top * 0];
  };
  const quad = (u0, v0, u1, v1) => { const a = P(u0, v0), b = P(u1, v0), c = P(u1, v1), d = P(u0, v1); return `M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])} L${f(c[0])} ${f(c[1])} L${f(d[0])} ${f(d[1])}Z`; };
  o += `<path d="${quad(-0.04, -0.04, 1.04, 1.04)}" transform="translate(0 10)" fill="#000" opacity=".6" filter="url(#${blur})"/>`;
  o += `<path d="${quad(-0.035, -0.035, 1.035, 1.035)}" fill="#0b0d14"/>`;
  for (let i = 0; i < 36; i++) {
    const r = Math.floor(i / 6), c = i % 6, [hi, lo] = C[reg[i]];
    const g = U("sc");
    const [x0, y0] = P(c / 6, r / 6), [, y1] = P(c / 6, (r + 1) / 6);
    o += `<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(y0)}" x2="0" y2="${f(y1)}"><stop offset="0" stop-color="${hi}"/><stop offset="1" stop-color="${lo}"/></linearGradient>`;
    o += `<path d="${quad(c / 6 + 0.006, r / 6 + 0.006, (c + 1) / 6 - 0.006, (r + 1) / 6 - 0.006)}" fill="url(#${g})"/>`;
    void x0;
  }
  // thick lines between regions
  let walls = "";
  for (let i = 0; i < 36; i++) {
    const r = Math.floor(i / 6), c = i % 6;
    if (c < 5 && reg[i] !== reg[i + 1]) { const a = P((c + 1) / 6, r / 6), b = P((c + 1) / 6, (r + 1) / 6); walls += `M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])}`; }
    if (r < 5 && reg[i] !== reg[i + 6]) { const a = P(c / 6, (r + 1) / 6), b = P((c + 1) / 6, (r + 1) / 6); walls += `M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])}`; }
  }
  o += `<path d="${walls}" stroke="#0b0d14" stroke-width="6.5" stroke-linecap="round"/>`;
  // dots on ruled-out cells, stars on the answer
  for (let i = 0; i < 36; i++) {
    const r = Math.floor(i / 6), c = i % 6;
    const [x, y] = P((c + 0.5) / 6, (r + 0.5) / 6), sz = 0.62 + 0.38 * ((r + 0.5) / 6);
    if (sol.has(i)) {
      o += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(16 * sz)}" fill="#fff3c4" opacity=".55" filter="url(#${gl})"/>`;
      const pts = [];
      for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, rr = (k % 2 ? 6.6 : 15) * sz; pts.push(`${f(x + Math.cos(a) * rr)},${f(y + Math.sin(a) * rr)}`); }
      o += `<polygon points="${pts.join(" ")}" fill="url(#${star})" stroke="#7a5410" stroke-width="1.2" stroke-linejoin="round"/>`;
    } else if ((i * 7) % 5 < 2) o += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(3.2 * sz)}" fill="#0b0d14" opacity=".55"/>`;
  }
  // candle on the left
  o += glowAt(54, 236, 44, "#ffb347", 0.5, 16);
  o += `<rect x="44" y="246" width="20" height="74" rx="3" fill="#efe4cc"/><rect x="44" y="246" width="7" height="74" fill="#fff" opacity=".35"/><path d="M38 318 H70 L66 330 H42Z" fill="#a98a52"/>`;
  o += `<path d="M54 242 C49 232 52 224 54 216 C57 224 60 232 54 242Z" fill="#ffd27a"/><path d="M54 240 C52 234 53 229 54 225 C56 229 57 234 54 240Z" fill="#fff6d8"/>`;
  o += sparkle(330, 60, 8, "#fff3c4", 0.9) + sparkle(88, 96, 5, "#fff3c4", 0.7) + sparkle(352, 178, 4, "#fff3c4", 0.6);
  return o;
}

/* ---------- Word Hive: honey at night (seven gold hexes, a word rising) ---------- */
function wordhiveNight() {
  const bg = U("hbg"), gold = U("hgo"), cream = U("hcr"), blur = U("hbl"), drip = U("hdr");
  let o = `<defs>
<radialGradient id="${bg}" cx="50%" cy="45%" r="80%"><stop offset="0" stop-color="#3a2a10"/><stop offset=".55" stop-color="#1c150b"/><stop offset="1" stop-color="#0c0a07"/></radialGradient>
<radialGradient id="${gold}" cx=".4" cy=".32" r=".8"><stop offset="0" stop-color="#ffe08a"/><stop offset=".5" stop-color="#f2a900"/><stop offset="1" stop-color="#b06d00"/></radialGradient>
<linearGradient id="${cream}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f3e2bb"/></linearGradient>
<linearGradient id="${drip}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc93c"/><stop offset="1" stop-color="#d98a00"/></linearGradient>
<filter id="${blur}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>
</defs>`;
  o += `<rect width="400" height="400" fill="url(#${bg})"/>`;
  // faint comb in the backdrop
  const hex = (cx, cy, r) => { let d = ""; for (let k = 0; k < 6; k++) { const a = (Math.PI / 3) * k; d += `${k ? "L" : "M"}${f(cx + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r)}`; } return d + "Z"; };
  let comb = "";
  for (let r = -1; r < 9; r++) for (let c = -1; c < 10; c++) comb += hex(c * 45 + (r % 2 ? 0 : 22.5) * 0 + (c % 2 ? 0 : 0), r * 52 + (c % 2 ? 26 : 0), 28);
  o += `<path d="${comb}" fill="none" stroke="#f2a900" stroke-width="1.4" opacity=".09"/>`;
  // honey drip from the top edge
  o += `<path d="M0 0 H400 V26 C380 26 372 34 370 52 C368 70 352 70 350 52 C348 34 330 30 300 30 C270 30 262 38 258 74 C255 100 236 100 233 74 C230 46 214 34 180 34 C150 34 140 42 136 58 C132 74 116 74 114 58 C112 40 90 30 60 30 C36 30 26 36 24 46 C22 58 8 58 6 46 C5 36 3 30 0 30Z" fill="url(#${drip})"/>`;
  o += `<path d="M24 22 C80 18 160 26 230 24 C300 22 350 18 392 20" stroke="#fff3c2" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>`;
  // the hive: centre + six around, flat-topped
  const R = 49, cx = 200, cy = 206, gap = 6;
  const cells = [[0, 0, "A"], [0, -1, "P"], [0.866, -0.5, "L"], [0.866, 0.5, "N"], [0, 1, "E"], [-0.866, 0.5, "T"], [-0.866, -0.5, "S"]];
  const hexF = (x, y, r) => { let d = ""; for (let k = 0; k < 6; k++) { const a = (Math.PI / 3) * k; d += `${k ? "L" : "M"}${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}`; } return d + "Z"; };
  o += `<ellipse cx="${cx}" cy="${cy + 136}" rx="140" ry="16" fill="#000" opacity=".5" filter="url(#${blur})"/>`;
  for (const [u, v, ch] of cells) {
    const x = cx + (u / 0.866) * (R * 1.5 + gap * 0.9), y = cy + v * (R * 1.732 + gap);
    const centre = !u && !v;
    o += `<path d="${hexF(x, y + 6, R - gap / 2)}" fill="${centre ? "#8a5400" : "#cbb48a"}"/>`;
    if (centre) o += glowAt(x, y, R + 10, "#ffb000", 0.45, 14);
    o += `<path d="${hexF(x, y, R - gap / 2)}" fill="url(#${centre ? gold : cream})"/>`;
    o += `<path d="${hexF(x, y, R - gap / 2 - 6)}" fill="none" stroke="${centre ? "#fff1b8" : "#fff"}" stroke-width="1.6" opacity="${centre ? 0.55 : 0.7}"/>`;
    o += `<text x="${f(x)}" y="${f(y + 2)}" text-anchor="middle" dominant-baseline="central" font-family="Fraunces" font-weight="800" font-size="42" fill="#3b2606">${ch}</text>`;
  }
  // the word being made, floating over the hive
  o += `<g transform="translate(200 368)"><rect x="-96" y="-23" width="192" height="46" rx="25" fill="#141210" stroke="#f2a900" stroke-width="2.5"/>`;
  o += `<text x="0" y="2" text-anchor="middle" dominant-baseline="central" font-family="Fraunces" font-weight="800" font-size="30" letter-spacing="4" fill="#fff1cf">PLANETS</text></g>`;
  o += sparkle(316, 74, 9, "#ffe08a", 0.95) + sparkle(84, 112, 6, "#ffe08a", 0.75) + sparkle(334, 330, 6, "#ffe08a", 0.6) + sparkle(62, 340, 5, "#ffe08a", 0.5);
  return o;
}

/* ---------- Tangram: Paper Craft (the seven pieces fill a square, one lifted) ---------- */
function tangramPaper() {
  const bg = U("tbg"), fib = U("tfi"), blur = U("tbl"), soft = U("tso");
  let o = `<defs>
<radialGradient id="${bg}" cx="45%" cy="40%" r="80%"><stop offset="0" stop-color="#ead8b6"/><stop offset=".6" stop-color="#d9c5a2"/><stop offset="1" stop-color="#b9a07a"/></radialGradient>
<filter id="${fib}"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .26  0 0 0 0 .16  0 0 0 .16 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<filter id="${blur}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="${soft}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
</defs>`;
  o += `<rect width="400" height="400" fill="url(#${bg})"/><rect width="400" height="400" fill="#fff" filter="url(#${fib})"/>`;
  // a card on the desk
  o += `<rect x="58" y="52" width="290" height="300" rx="10" fill="#000" opacity=".28" filter="url(#${blur})" transform="translate(4 8)"/>`;
  o += `<rect x="58" y="52" width="290" height="300" rx="10" fill="#f7efe1" transform="rotate(-3 203 202)"/>`;
  // the classic square, 4 × 4 units
  const S = 52, ox = 96, oy = 98;
  const pc = [
    ["#ef6f50", [[0, 0], [4, 0], [2, 2]]],
    ["#f2b134", [[0, 0], [2, 2], [0, 4]]],
    ["#8a5cc2", [[4, 0], [4, 2], [3, 1]]],
    ["#3cae84", [[2, 2], [3, 1], [4, 2], [3, 3]]],
    ["#e85a8f", [[2, 2], [3, 3], [1, 3]]],
    ["#3a8fd6", [[4, 2], [4, 4], [2, 4]]],
  ];
  const par = [[0, 4], [1, 3], [3, 3], [2, 4]];
  const pts = (q, dx = 0, dy = 0, rot = 0, cx = 0, cy = 0) => q.map(([u, v]) => {
    let x = ox + u * S, y = oy + v * S;
    if (rot) { const c = Math.cos(rot), s = Math.sin(rot), X = x - cx, Y = y - cy; x = cx + X * c - Y * s; y = cy + X * s + Y * c; }
    return `${f(x + dx)},${f(y + dy)}`;
  }).join(" ");
  const g = `rotate(-3 203 202)`;
  o += `<g transform="${g}">`;
  // the empty slot of the parallelogram: shape colour with a dashed edge
  o += `<polygon points="${pts(par)}" fill="#9c8462" opacity=".55"/><polygon points="${pts(par)}" fill="none" stroke="#6f5b43" stroke-width="2" stroke-dasharray="6 5"/>`;
  for (const [c, q] of pc) {
    o += `<polygon points="${pts(q, 1.5, 3)}" fill="#3a2c1e" opacity=".22" filter="url(#${soft})"/>`;
    o += `<polygon points="${pts(q)}" fill="${c}" stroke="#f7efe1" stroke-width="3" stroke-linejoin="round"/>`;
    o += `<polygon points="${pts(q)}" fill="#fff" filter="url(#${fib})" opacity=".55"/>`;
  }
  o += `</g>`;
  // the parallelogram lifted, on its way in
  const lift = (dx, dy) => pts(par, dx, dy, -0.22, ox + 1.5 * S, oy + 3.5 * S);
  o += `<polygon points="${lift(132, 72)}" fill="#3a2c1e" opacity=".3" filter="url(#${blur})"/>`;
  o += `<polygon points="${lift(112, 46)}" fill="#ffcf3f" stroke="#fff6dc" stroke-width="3" stroke-linejoin="round"/>`;
  o += `<polygon points="${lift(112, 46)}" fill="#fff" filter="url(#${fib})" opacity=".5"/>`;
  // a pencil across the corner
  o += `<g transform="translate(78 -282) rotate(-36 330 330)"><rect x="236" y="322" width="150" height="14" rx="2" fill="#2f6fb3"/><rect x="236" y="322" width="150" height="5" fill="#5a95d4"/><path d="M236 322 L212 329 L236 336Z" fill="#e9c99a"/><path d="M219 327 L212 329 L219 331Z" fill="#3a2c1e"/><rect x="380" y="322" width="16" height="14" fill="#c9c2b6"/></g>`;
  o += sparkle(318, 82, 7, "#fffaf0", 0.85);
  return o;
}

/* ---------- Fruit Merge: Picnic Crate (two cherries meeting, a watermelon on top) ---------- */
function fruitmergeCrate() {
  const cloth = U("fcl"), wood = U("fwo"), blur = U("fbl");
  let o = `<defs>
<pattern id="${cloth}" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="#fffaf1"/><rect width="24" height="48" fill="#d63e3e" opacity=".22"/><rect width="48" height="24" fill="#d63e3e" opacity=".22"/></pattern>
<linearGradient id="${wood}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6b678"/><stop offset="1" stop-color="#d69a58"/></linearGradient>
<filter id="${blur}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>
</defs>`;
  o += `<rect width="400" height="400" fill="url(#${cloth})"/>`;
  o += `<rect x="62" y="96" width="276" height="290" rx="12" fill="#5a2e10" opacity=".35" filter="url(#${blur})" transform="translate(0 12)"/>`;
  // the crate
  o += `<rect x="62" y="96" width="276" height="290" rx="12" fill="url(#${wood})"/>`;
  for (const y of [168, 240, 312]) o += `<rect x="62" y="${y - 1.5}" width="276" height="3" fill="#5c3412" opacity=".28"/>`;
  o += `<rect x="62" y="96" width="276" height="290" rx="12" fill="none" stroke="#b9783d" stroke-width="20"/>`;
  o += `<rect x="73" y="107" width="254" height="268" rx="4" fill="none" stroke="#8f5426" stroke-width="3"/>`;
  o += `<rect x="73" y="107" width="254" height="22" fill="#5a2e10" opacity=".18"/>`;
  // the line along the top
  o += `<path d="M80 150 H320" stroke="#d6423a" stroke-width="3" stroke-dasharray="10 8" opacity=".8"/>`;
  const fruit = (x, y, r, hi, lo, face = true, leaf = false, stripes = false) => {
    const g = U("fg");
    let s = `<radialGradient id="${g}" cx=".38" cy=".32" r=".78"><stop offset="0" stop-color="${hi}"/><stop offset="1" stop-color="${lo}"/></radialGradient>`;
    s += `<ellipse cx="${f(x + r * 0.08)}" cy="${f(y + r * 0.9)}" rx="${f(r * 0.85)}" ry="${f(r * 0.18)}" fill="#5a2e10" opacity=".22"/>`;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#${g})"/>`;
    const cp = U("fc");
    if (stripes) s += `<clipPath id="${cp}"><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/></clipPath><g clip-path="url(#${cp})">`;
    if (stripes) for (let k = -2; k <= 2; k++) s += `<path d="M${f(x + k * r * 0.36)} ${f(y - r * 0.96)} Q${f(x + k * r * 0.52)} ${f(y)} ${f(x + k * r * 0.36)} ${f(y + r * 0.96)}" stroke="#1f5c1d" stroke-width="${f(r * 0.12)}" fill="none" opacity=".55"/>`;
    if (stripes) s += `</g>`;
    s += `<ellipse cx="${f(x - r * 0.36)}" cy="${f(y - r * 0.4)}" rx="${f(r * 0.24)}" ry="${f(r * 0.14)}" fill="#fff" opacity=".55" transform="rotate(-35 ${f(x - r * 0.36)} ${f(y - r * 0.4)})"/>`;
    if (leaf) s += `<path d="M${f(x)} ${f(y - r * 0.92)} q${f(r * 0.05)} ${f(-r * 0.4)} ${f(r * 0.22)} ${f(-r * 0.5)}" stroke="#5a3a18" stroke-width="${f(r * 0.1)}" fill="none" stroke-linecap="round"/><path d="M${f(x + r * 0.12)} ${f(y - r * 1.2)} q${f(r * 0.4)} ${f(-r * 0.25)} ${f(r * 0.6)} ${f(r * 0.05)} q${f(-r * 0.3)} ${f(r * 0.25)} ${f(-r * 0.6)} ${f(-r * 0.05)}Z" fill="#4fae3c"/>`;
    if (face) {
      const e = r * 0.2;
      s += `<circle cx="${f(x - e)}" cy="${f(y - r * 0.02)}" r="${f(r * 0.07)}" fill="#3a1a08"/><circle cx="${f(x + e)}" cy="${f(y - r * 0.02)}" r="${f(r * 0.07)}" fill="#3a1a08"/>`;
      s += `<path d="M${f(x - r * 0.12)} ${f(y + r * 0.14)} Q${f(x)} ${f(y + r * 0.28)} ${f(x + r * 0.12)} ${f(y + r * 0.14)}" stroke="#3a1a08" stroke-width="${f(r * 0.06)}" fill="none" stroke-linecap="round"/>`;
      s += `<circle cx="${f(x - r * 0.34)}" cy="${f(y + r * 0.12)}" r="${f(r * 0.08)}" fill="#ff8a8a" opacity=".55"/><circle cx="${f(x + r * 0.34)}" cy="${f(y + r * 0.12)}" r="${f(r * 0.08)}" fill="#ff8a8a" opacity=".55"/>`;
    }
    return s;
  };
  // the pile, bottom up
  o += fruit(122, 330, 42, "#ffe06a", "#e0a313"); // pineapple-yellow
  o += fruit(206, 322, 50, "#d8f39a", "#83bd4a"); // melon
  o += fruit(286, 334, 38, "#ffd0b5", "#f0866a"); // peach
  o += fruit(150, 262, 32, "#ffb24a", "#e2700c", true, true); // orange
  o += fruit(258, 262, 34, "#ff7466", "#c3221f", true, true); // apple
  o += fruit(206, 232, 24, "#fff27a", "#e3b512", true, true); // lemon
  o += fruit(116, 208, 20, "#b585ef", "#5b2a98"); // grape
  o += fruit(298, 210, 22, "#e3f07a", "#9fb52a", true, true); // pear
  // two cherries meeting: a pop
  o += glowAt(206, 188, 30, "#fff1a8", 0.7, 10);
  o += `<g stroke="#fff4c4" stroke-width="3.5" stroke-linecap="round" opacity=".95">`;
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + 0.2; o += `<path d="M${f(206 + Math.cos(a) * 26)} ${f(188 + Math.sin(a) * 26)} L${f(206 + Math.cos(a) * 38)} ${f(188 + Math.sin(a) * 38)}"/>`; }
  o += `</g>`;
  o += fruit(190, 190, 14, "#ff5a6a", "#b3122a", false, true) + fruit(222, 190, 14, "#ff5a6a", "#b3122a", false, true);
  // the watermelon waiting to drop
  o += `<path d="M200 22 V44" stroke="#8f5426" stroke-width="2" stroke-dasharray="4 4" opacity=".6"/>`;
  o += fruit(200, 84, 46, "#6ccf5e", "#2c7f2a", true, false, true);
  o += sparkle(318, 58, 8, "#fffbe8", 0.95) + sparkle(84, 74, 6, "#fffbe8", 0.8);
  return o;
}

/* ---------- Water Sort "Perfume Atelier" (18 Nov 2026): the game's own look. Crystal flacons with gold collars on a white glass
   shelf in a blush atelier under a gold arch; one flacon tipped, pouring rose into its twin, the finished one glowing gold. ---------- */
const PA = { rose: ["#F9CDD9", "#E895AD", "#C76A88"], lav: ["#DDD2F6", "#B6A0E2", "#8D74C4"], peach: ["#FCD9BF", "#F3AD80", "#D98656"], sage: ["#D6ECD6", "#9CC6A0", "#6F9F77"], champ: ["#F8ECC4", "#E7CF86", "#C4A656"] };
function flacon(x, y, w, h, layers, opts = {}) {
  const r = w * 0.26, rb = w * 0.36, lh = (h - 10) / 4, cid = U("fc");
  let o = `<g transform="translate(${f(x)} ${f(y)})${opts.rot ? ` rotate(${opts.rot} ${f(w / 2)} 0)` : ""}">`;
  o += ssh(w / 2, h + 4, w * 0.6, 6, 0.25, 4);
  if (opts.glow) o += glowAt(w / 2, h / 2, w * 0.9, "#E7CF86", 0.55, 14);
  // the cap: crystal stopper, gold collar, neck
  const sw = w * 0.36, cw = w * 0.46, nw = w * 0.32;
  const [sd, su] = lg(opts.gold ? "#FFF7DC" : "#FFFFFF", opts.gold ? "#C9A46A" : "#D9C0CC", 1, 1);
  o += sd + `<rect x="${f((w - sw) / 2)}" y="${f(-w * 0.58)}" width="${f(sw)}" height="${f(w * 0.32)}" rx="5" fill="${su}" stroke="#fff"/>`;
  const [gd, gu] = lg("#ECD6A4", "#A8834D");
  o += gd + `<rect x="${f((w - cw) / 2)}" y="${f(-w * 0.26)}" width="${f(cw)}" height="${f(w * 0.11)}" rx="2" fill="${gu}"/>`;
  o += `<rect x="${f((w - nw) / 2)}" y="${f(-w * 0.15)}" width="${f(nw)}" height="${f(w * 0.15)}" fill="#fff" opacity=".55" stroke="#fff" stroke-width="1.5"/>`;
  // body
  const body = `M${f(r)} 0H${f(w - r)}Q${f(w)} 0 ${f(w)} ${f(r)}V${f(h - rb)}Q${f(w)} ${f(h)} ${f(w - rb)} ${f(h)}H${f(rb)}Q0 ${f(h)} 0 ${f(h - rb)}V${f(r)}Q0 0 ${f(r)} 0Z`;
  o += `<defs><clipPath id="${cid}"><path d="${body}"/></clipPath></defs>`;
  o += `<path d="${body}" fill="#fff" opacity=".35"/>`;
  o += `<g clip-path="url(#${cid})">`;
  layers.forEach((c, k) => {
    const [ld, lu] = lg(c[0], c[2]);
    // a tipped flacon's scent runs to the neck
    const ly = opts.top ? 4 + k * lh : h - 5 - (k + 1) * lh;
    o += ld + `<rect x="0" y="${f(ly)}" width="${w}" height="${f(lh + 0.6)}" fill="${lu}"/><rect x="0" y="${f(ly)}" width="${w}" height="2" fill="#fff" opacity=".45"/>`;
  });
  o += `<rect x="${f(w * 0.14)}" y="${f(h * 0.08)}" width="${f(w * 0.1)}" height="${f(h * 0.7)}" rx="3" fill="#fff" opacity=".7"/></g>`;
  o += `<path d="${body}" fill="none" stroke="${opts.glow ? "#C9A46A" : "#fff"}" stroke-width="${opts.glow ? 2.5 : 2}"/>`;
  return o + `</g>`;
}
function watersortAtelier() {
  let o = bgFill("#FBF3EF", "#E8CFCB", { light: "#FFFFFF", lo: 0.8, lx: 50, ly: 16, vig: 0.14 });
  o += glowAt(30, 380, 120, "#E895AD", 0.25, 40) + glowAt(380, 40, 110, "#C9A46A", 0.2, 40);
  o += `<path d="M58 400V170A142 142 0 0 1 342 170V400" fill="#fff" fill-opacity=".35" stroke="#C9A46A" stroke-opacity=".55" stroke-width="2"/>`;
  // the shelf
  o += `<rect x="30" y="326" width="340" height="14" rx="7" fill="#fff"/><rect x="30" y="333" width="340" height="7" rx="3.5" fill="#D9C6C1"/>`;
  o += ssh(200, 346, 170, 8, 0.25, 8);
  const w = 62, h = 132, y = 190;
  o += flacon(40, y, w, h, [PA.sage, PA.lav, PA.peach]);
  o += flacon(120, y, w, h, [PA.champ, PA.champ, PA.champ, PA.champ], { glow: 1, gold: 1 });
  o += flacon(218, y, w, h, [PA.rose, PA.rose, PA.rose]);
  o += flacon(298, y, w, h, [PA.lav, PA.peach, PA.sage, PA.rose]);
  // the stream from the tipped flacon above into the rose one
  o += flacon(254 - 27, 92, 54, 112, [PA.rose, PA.lav], { rot: -118, top: 1 });
  o += `<path d="M246 116 C248 130 249 140 249 150" stroke="#E895AD" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M245 118 C247 130 248 140 248 150" stroke="#fff" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>`;
  o += sparkle(150, 160, 10, "#FFFFFF") + sparkle(96, 120, 7, "#FFF6C8", 0.9) + sparkle(352, 150, 7, "#FFFFFF", 0.9) + sparkle(178, 360, 6, "#FFFFFF", 0.8);
  return o;
}

/** Apple Game: the orchard crate seen from above, a gold box round 3 + 7 just picked, its apples hopping out. */
function applegameCrate() {
  const wood = U("awo"), blur = U("abl");
  let o = `<defs>
<linearGradient id="${wood}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c88b4b"/><stop offset="1" stop-color="#a96c33"/></linearGradient>
<filter id="${blur}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
</defs>`;
  o += `<rect width="400" height="400" fill="#efdfbf"/>`;
  for (let i = 0; i < 400; i += 8) o += `<path d="M${i} 0 V400" stroke="#d9c39a" stroke-width="1" opacity=".35"/>`;
  o += `<rect x="18" y="40" width="364" height="330" rx="18" fill="#4a2a12" opacity=".35" filter="url(#${blur})" transform="translate(0 14)"/>`;
  o += `<rect x="18" y="40" width="364" height="330" rx="18" fill="url(#${wood})"/>`;
  for (let x = 18 + 72; x < 382; x += 72) o += `<rect x="${x - 1.5}" y="40" width="3" height="330" fill="#5c3412" opacity=".25"/>`;
  o += `<rect x="18" y="40" width="364" height="330" rx="18" fill="none" stroke="#8d5526" stroke-width="16"/>`;
  o += `<rect x="28" y="50" width="344" height="310" rx="8" fill="none" stroke="#6e3f17" stroke-width="3"/>`;
  // 6 × 5 apples; the picked pair (row 2, columns 2 and 3) sits in the gold box
  const nums = [
    [4, 1, 6, 2, 8, 3],
    [2, 5, 9, 3, 1, 7],
    [6, 4, 3, 7, 5, 2],
    [1, 8, 2, 6, 4, 9],
    [3, 7, 5, 1, 2, 6],
  ];
  const cell = 54, x0 = 47, y0 = 68;
  const apple = (cx, cy, n, gold = false, r = 23, lift = 0) => {
    const g = U("ag");
    const [hi, mid, lo] = gold ? ["#fff3b0", "#f2c230", "#b78414"] : ["#ff9a90", "#e3262e", "#a5121a"];
    let s = `<radialGradient id="${g}" cx=".34" cy=".3" r=".8"><stop offset="0" stop-color="${hi}"/><stop offset=".45" stop-color="${mid}"/><stop offset="1" stop-color="${lo}"/></radialGradient>`;
    s += `<ellipse cx="${f(cx + 2)}" cy="${f(cy + r * 0.92 + lift)}" rx="${f(r * 0.8)}" ry="${f(r * 0.2)}" fill="#3a1a08" opacity="${lift ? 0.18 : 0.28}"/>`;
    s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="url(#${g})"/>`;
    s += `<ellipse cx="${f(cx - r * 0.38)}" cy="${f(cy - r * 0.42)}" rx="${f(r * 0.24)}" ry="${f(r * 0.13)}" fill="#fff" opacity=".6" transform="rotate(-35 ${f(cx - r * 0.38)} ${f(cy - r * 0.42)})"/>`;
    s += `<path d="M${f(cx)} ${f(cy - r * 0.9)} q${f(r * 0.04)} ${f(-r * 0.3)} ${f(r * 0.18)} ${f(-r * 0.42)}" stroke="#5a3a18" stroke-width="${f(r * 0.12)}" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M${f(cx + r * 0.1)} ${f(cy - r * 1.12)} q${f(r * 0.4)} ${f(-r * 0.24)} ${f(r * 0.62)} ${f(r * 0.06)} q${f(-r * 0.32)} ${f(r * 0.24)} ${f(-r * 0.62)} ${f(-r * 0.06)}Z" fill="#4fae3c"/>`;
    s += `<text x="${f(cx)}" y="${f(cy + r * 0.12)}" text-anchor="middle" dominant-baseline="central" font-family="Lilita" font-size="${f(r * 1.05)}" fill="${gold ? "#4a2a12" : "#fff"}" stroke="${gold ? "none" : "#7b0a10"}" stroke-width="${gold ? 0 : 1.2}" paint-order="stroke">${n}</text>`;
    return s;
  };
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 6; c++) {
      if (r === 2 && (c === 2 || c === 3)) continue;
      if ((r === 0 && c === 4) || (r === 3 && c === 0) || (r === 4 && c === 5)) continue; // already picked
      o += apple(x0 + c * cell + cell / 2, y0 + r * cell + cell / 2, nums[r][c], r === 4 && c === 1);
    }
  // the gold box and the two apples hopping out of it
  const bx = x0 + 2 * cell - 4, by = y0 + 2 * cell - 4;
  o += `<rect x="${bx}" y="${by}" width="${cell * 2 + 8}" height="${cell + 8}" rx="12" fill="#ffd34d" opacity=".28" stroke="#ffd34d" stroke-width="4"/>`;
  o += apple(x0 + 2.5 * cell - 4, y0 + 2.5 * cell - 12, 3, false, 26, 12);
  o += apple(x0 + 3.5 * cell + 4, y0 + 2.5 * cell - 16, 7, false, 26, 16);
  // the total chip
  o += `<g transform="translate(${bx + cell - 35} ${by + cell + 2}) rotate(-4)"><rect x="0" y="0" width="78" height="40" rx="20" fill="#ffd34d"/><rect x="0" y="4" width="78" height="40" rx="20" fill="#c99a14" opacity=".55" transform="translate(0 0)"/><rect x="0" y="0" width="78" height="40" rx="20" fill="#ffd34d"/><text x="39" y="21" text-anchor="middle" dominant-baseline="central" font-family="Lilita" font-size="25" fill="#4a2a12">= 10</text></g>`;
  return o;
}

function reactionLab() {
  const glow = U("rgl"), panel = U("rpa"), blur = U("rbl");
  let o = `<defs>
<radialGradient id="${glow}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#5dffa8"/><stop offset=".55" stop-color="#22d27a"/><stop offset="1" stop-color="#0c7a43"/></radialGradient>
<linearGradient id="${panel}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2330"/><stop offset="1" stop-color="#0d1118"/></linearGradient>
<filter id="${blur}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
</defs>`;
  o += `<rect width="400" height="400" fill="url(#${panel})"/>`;
  for (let y = 20; y < 400; y += 20) o += `<path d="M0 ${y} H400" stroke="#ffffff" stroke-width="1" opacity=".03"/>`;
  // the big green lamp with its rings
  o += `<circle cx="200" cy="178" r="120" fill="#22d27a" opacity=".35" filter="url(#${blur})"/>`;
  for (const [r, a] of [[150, 0.08], [128, 0.14], [106, 0.22]]) o += `<circle cx="200" cy="178" r="${r}" fill="none" stroke="#3bf09a" stroke-width="3" opacity="${a}"/>`;
  o += `<circle cx="200" cy="178" r="86" fill="url(#${glow})"/>`;
  o += `<ellipse cx="172" cy="146" rx="30" ry="16" fill="#fff" opacity=".35" transform="rotate(-30 172 146)"/>`;
  o += `<path d="M214 118 L170 190 H198 L184 240 L232 162 H204 Z" fill="#06331c" opacity=".9"/>`;
  // the red lamp it came from, dimmed, top left; a stopwatch tick bar below
  o += `<circle cx="64" cy="62" r="22" fill="#4a1418" stroke="#7a2026" stroke-width="3"/>`;
  o += `<circle cx="64" cy="62" r="12" fill="#a8232c" opacity=".55"/>`;
  // the reading
  o += `<rect x="96" y="296" width="208" height="66" rx="16" fill="#0a0e14" stroke="#2a3446" stroke-width="2"/>`;
  o += `<text x="200" y="331" text-anchor="middle" dominant-baseline="central" font-family="Grotesk" font-weight="700" font-size="44" fill="#eafff3" letter-spacing="1">187<tspan font-size="24" fill="#5dffa8" dx="6">ms</tspan></text>`;
  // five try dots
  for (let i = 0; i < 5; i++) o += `<circle cx="${152 + i * 24}" cy="380" r="6" fill="${i < 4 ? "#22d27a" : "#2a3446"}"/>`;
  return o;
}

function typingDesk() {
  const blur = U("tbl");
  let o = `<defs><filter id="${blur}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10"/></filter></defs>`;
  o += `<rect width="400" height="400" fill="#dfe9e2"/>`;
  // the sheet of paper, a little turned, with a typed line (green), a mistake (red), the caret and the rest (grey)
  o += `<g transform="rotate(-4 200 150)">`;
  o += `<rect x="46" y="48" width="308" height="196" rx="12" fill="#1f3a33" opacity=".25" filter="url(#${blur})" transform="translate(0 12)"/>`;
  o += `<rect x="46" y="48" width="308" height="196" rx="12" fill="#fffdf7"/>`;
  for (let y = 96; y < 240; y += 36) o += `<path d="M66 ${y + 14} H334" stroke="#c9d7cd" stroke-width="1.5"/>`;
  const bars = (y, segs) => {
    let x = 70;
    for (const [w, col] of segs) {
      if (col) o += `<rect x="${x}" y="${y}" width="${w}" height="14" rx="7" fill="${col}"/>`;
      x += w + 8;
    }
  };
  bars(90, [[46, "#2a8a5f"], [30, "#2a8a5f"], [58, "#2a8a5f"], [22, "#d63a3a"], [40, "#a8b8ae"]]);
  o += `<path d="M228 110 q3 3 5.5 0 t5.5 0 t5.5 0 t5.5 0" stroke="#d63a3a" stroke-width="2" fill="none"/>`;
  o += `<rect x="252" y="84" width="4" height="26" rx="2" fill="#1f3a33"/>`;
  bars(126, [[64, "#a8b8ae"], [38, "#a8b8ae"], [52, "#a8b8ae"], [44, "#a8b8ae"]]);
  bars(162, [[30, "#a8b8ae"], [70, "#a8b8ae"], [40, "#a8b8ae"]]);
  bars(198, [[56, "#d5ded8"], [34, "#d5ded8"]]);
  o += `</g>`;
  // the keyboard: three rows of keys with a coloured edge per finger, the home keys with their bumps, the next key lit
  const fing = ["#f39aa5", "#f7c58b", "#9dd6a8", "#9cc4f2", "#9cc4f2", "#9cc4f2", "#9cc4f2", "#9dd6a8", "#f7c58b", "#f39aa5"];
  o += `<rect x="20" y="262" width="360" height="124" rx="18" fill="#1f3a33"/>`;
  for (let r = 0; r < 3; r++) {
    const n = 10 - r;
    const kw = 30, gap = 4.5;
    const x0 = 200 - (n * kw + (n - 1) * gap) / 2;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * (kw + gap), y = 274 + r * 36;
      const next = r === 0 && i === 6;
      o += `<rect x="${x}" y="${y + 3}" width="${kw}" height="${kw - 2}" rx="6" fill="${next ? "#c9971a" : "#b5c8bb"}"/>`;
      o += `<rect x="${x}" y="${y}" width="${kw}" height="${kw - 2}" rx="6" fill="${next ? "#ffcf4a" : "#fff"}"/>`;
      o += `<rect x="${x + 4}" y="${y + kw - 6}" width="${kw - 8}" height="3" rx="1.5" fill="${fing[Math.min(i + (r === 2 ? 1 : 0), 9)]}"/>`;
      if (r === 1 && (i === 3 || i === 6)) o += `<rect x="${x + kw / 2 - 5}" y="${y + 18}" width="10" height="2.5" rx="1.25" fill="#1f3a33" opacity=".5"/>`;
    }
  }
  return o;
}

function wordchainHanji() {
  // hanji cards tied with red string, the end letter of the last card in red, red seals with points, an incense stick
  const sh = U("wcs");
  let o = `<defs><filter id="${sh}" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#5a3e1a" flood-opacity=".35"/></filter></defs>`;
  o += `<rect width="400" height="400" fill="#ead9b6"/>`;
  for (let i = 0; i < 40; i++) o += `<path d="M0 ${i * 10 + 3} H400" stroke="#dcc69b" stroke-width="1" opacity=".45"/>`;
  const cards = [[70, 64, -5, "사과", 0], [196, 150, 3, "과자", 0], [86, 238, -3, "자동차", 1]];
  o += `<path d="M126 108 C160 120 190 140 238 170 M238 214 C200 240 170 250 150 282" stroke="#b3261e" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  for (const [x, y, r, w, last] of cards) {
    o += `<g transform="rotate(${r} ${x + 70} ${y + 40})" filter="url(#${sh})"><rect x="${x}" y="${y}" width="${w.length * 40 + 40}" height="78" rx="10" fill="#fffbf2"/>`;
    const chars = [...w];
    chars.forEach((ch, k) => {
      const red = last && k === chars.length - 1;
      o += `<text x="${x + 22 + k * 40}" y="${y + 54}" font-family="Noto Sans KR, sans-serif" font-size="36" font-weight="800" fill="${red ? "#b3261e" : "#2b2118"}">${ch}</text>`;
    });
    o += `<rect x="${x + w.length * 40 + 22}" y="${y - 12}" width="32" height="30" rx="5" fill="#b3261e" transform="rotate(10 ${x + w.length * 40 + 38} ${y + 3})"/>`;
    o += `<text x="${x + w.length * 40 + 38}" y="${y + 9}" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="800" fill="#fff4e6" transform="rotate(10 ${x + w.length * 40 + 38} ${y + 3})">${w.length * 10}</text></g>`;
  }
  // the incense stick and its smoke
  o += `<rect x="40" y="352" width="250" height="8" rx="4" fill="#8a5a2b"/><circle cx="290" cy="356" r="7" fill="#ff7a2a" opacity=".9"/><circle cx="290" cy="356" r="14" fill="#ffb84a" opacity=".25"/>`;
  o += `<path d="M292 344 C300 320 280 300 296 276 C310 254 292 236 304 214" stroke="#8a7a68" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>`;
  return o;
}

function yutnoriMat() {
  // the game's own "Seollal Courtyard": a straw mat, the ink board on hanji with red corner circles, 오방색 pieces, the four sticks and the call
  const sh = U("yns");
  let o = `<defs><filter id="${sh}" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="7" stdDeviation="7" flood-color="#3a250c" flood-opacity=".42"/></filter></defs>`;
  o += `<rect width="400" height="400" fill="#c49e57"/>`;
  for (let i = 0; i < 67; i++) o += `<rect x="${i * 6}" y="0" width="3" height="400" fill="#bf9a52"/>`;
  for (let i = 0; i < 18; i++) o += `<rect x="0" y="${i * 24 + 20}" width="400" height="2" fill="#7a5a26" opacity=".18"/>`;
  // the board, a little turned
  o += `<g transform="rotate(-5 160 180)" filter="url(#${sh})">`;
  const X = (v) => 30 + v * 2.45, Y = (v) => 44 + v * 2.45;
  o += `<rect x="${X(-4)}" y="${Y(-4)}" width="${108 * 2.45}" height="${108 * 2.45}" rx="10" fill="#fbf1da" stroke="#b3261e" stroke-width="2"/>`;
  o += `<path d="M${X(8)} ${Y(8)}L${X(92)} ${Y(92)}M${X(92)} ${Y(8)}L${X(8)} ${Y(92)}M${X(8)} ${Y(8)}H${X(92)}V${Y(92)}H${X(8)}Z" fill="none" stroke="#3a2a17" stroke-width="1.8" stroke-dasharray="3 3.6"/>`;
  const pts = [];
  const m = 8, e = 92, k = (e - m) / 5;
  for (let i = 0; i <= 5; i++) pts.push([e, e - k * i]);
  for (let i = 1; i <= 5; i++) pts.push([e - k * i, m]);
  for (let i = 1; i <= 5; i++) pts.push([m, m + k * i]);
  for (let i = 1; i <= 4; i++) pts.push([m + k * i, e]);
  const c = [50, 50];
  for (const [a, b] of [[[e, m], c], [[m, m], c], [c, [m, e]], [c, [e, e]]]) for (const t of [1 / 3, 2 / 3]) pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  pts.push(c);
  pts.forEach(([x, y], i) => {
    const big = i === 0 || i === 5 || i === 10 || i === 15 || i === pts.length - 1;
    o += `<circle cx="${X(x)}" cy="${Y(y)}" r="${big ? 13 : 8}" fill="${big ? "#fff" : "#fbf1da"}" stroke="${big ? "#b3261e" : "#3a2a17"}" stroke-width="${big ? 2.6 : 1.7}"/>`;
    if (big) o += `<circle cx="${X(x)}" cy="${Y(y)}" r="8.5" fill="none" stroke="#b3261e" stroke-width="1"/>`;
  });
  const tok = (i, col, n) => {
    const [x, y] = pts[i];
    let t = `<circle cx="${X(x)}" cy="${Y(y) + 2.5}" r="11" fill="#0005"/><circle cx="${X(x)}" cy="${Y(y)}" r="11" fill="${col}" stroke="#fff" stroke-width="2.4"/><circle cx="${X(x) - 3.4}" cy="${Y(y) - 3.4}" r="3.4" fill="#fff" opacity=".45"/>`;
    if (n > 1) t += `<text x="${X(x)}" y="${Y(y) + 5}" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="800" fill="#fff">${n}</text>`;
    return t;
  };
  o += tok(3, "#1f4f8f", 1) + tok(8, "#c8302c", 2) + tok(pts.length - 1, "#1f4f8f", 1) + tok(17, "#e0a91a", 1) + tok(21, "#c8302c", 1);
  o += `</g>`;
  // four sticks on the mat, flat sides up for 윷, the marked one with its ✕
  const sticks = [[318, 118, -12], [342, 128, 7], [364, 112, -4], [384, 126, 13]];
  sticks.forEach(([x, y, r], i) => {
    o += `<g transform="rotate(${r} ${x} ${y + 70})" filter="url(#${sh})"><rect x="${x - 10}" y="${y}" width="20" height="140" rx="9" fill="#c0904f" stroke="#8a6430" stroke-width="1.6"/><path d="M${x} ${y + 26}V${y + 114}" stroke="#3a250c" stroke-width="2.4"/>`;
    if (i === 0) o += `<text x="${x}" y="${y + 76}" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="900" fill="#b3261e">✕</text>`;
    o += `</g>`;
  });
  o += `<g filter="url(#${sh})"><rect x="290" y="292" width="100" height="76" rx="18" fill="#b3261e"/><rect x="290" y="362" width="100" height="8" rx="4" fill="#7a1712"/>`;
  o += `<text x="340" y="347" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="50" font-weight="800" fill="#fff">윷!</text></g>`;
  return o;
}

function janggiWood() {
  // the game's own "Honey Wood": a corner of the burnt-in board with the palace, octagonal pieces with carved 楚 / 漢 hanja, on a dark desk
  const sh = U("jgs");
  const wd = U("jgw");
  let o = `<defs><filter id="${sh}" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity=".5"/></filter>`;
  o += `<linearGradient id="${wd}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2cf8c"/><stop offset=".5" stop-color="#e5b96f"/><stop offset="1" stop-color="#d9a85b"/></linearGradient></defs>`;
  o += `<rect width="400" height="400" fill="#1d140d"/><circle cx="200" cy="120" r="320" fill="#3a2a1c" opacity=".55"/>`;
  o += `<g transform="rotate(-8 200 210)" filter="url(#${sh})"><rect x="30" y="40" width="340" height="340" rx="10" fill="url(#${wd})"/>`;
  for (let i = 0; i < 20; i++) o += `<path d="M30 ${50 + i * 17} Q 200 ${45 + i * 17 + (i % 3) * 2} 370 ${52 + i * 17}" fill="none" stroke="#b88645" stroke-width=".8" opacity=".45"/>`;
  const c = 56, ox = 60, oy = 72;
  o += `<g stroke="#5a3614" stroke-width="1.6">`;
  for (let r = 0; r < 6; r++) o += `<line x1="${ox}" y1="${oy + r * c}" x2="${ox + 5 * c}" y2="${oy + r * c}"/>`;
  for (let f = 0; f < 6; f++) o += `<line x1="${ox + f * c}" y1="${oy}" x2="${ox + f * c}" y2="${oy + 5 * c}"/>`;
  o += `<line x1="${ox + c}" y1="${oy}" x2="${ox + 3 * c}" y2="${oy + 2 * c}"/><line x1="${ox + 3 * c}" y1="${oy}" x2="${ox + c}" y2="${oy + 2 * c}"/></g>`;
  const oct = (x, y, r) => [...Array(8)].map((_, k) => { const a = Math.PI / 8 + k * Math.PI / 4; return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(" ");
  const piece = (f, r, ch, red, R) => {
    const x = ox + f * c, y = oy + r * c, col = red ? "#b3261e" : "#1f6b45";
    return `<polygon points="${oct(x, y + 4, R)}" fill="#5a3614" opacity=".55"/><polygon points="${oct(x, y, R)}" fill="#f7ecd3" stroke="#8a6a3d" stroke-width="1.4"/><polygon points="${oct(x, y, R * .82)}" fill="none" stroke="${col}" stroke-width="1.2"/><text x="${x}" y="${y + R * .38}" text-anchor="middle" font-family="Noto Serif KR, Noto Serif CJK KR, serif" font-weight="900" font-size="${R * 1.05}" fill="${col}">${ch}</text>`;
  };
  o += `<rect x="${ox + 2 * c - 26}" y="${oy + 4 * c - 26}" width="52" height="52" fill="#ffd36b" opacity=".45" rx="4"/>`;
  o += piece(2, 1, "漢", true, 32) + piece(1, 0, "士", true, 23) + piece(4, 0, "車", true, 27) + piece(0, 2, "包", true, 27);
  o += piece(2, 4, "車", false, 27) + piece(4, 3, "馬", false, 27) + piece(3, 5, "卒", false, 23) + piece(0, 4, "包", false, 27);
  o += `<circle cx="${ox + 2 * c}" cy="${oy + 2 * c}" r="7" fill="#1f6b45" opacity=".8"/><circle cx="${ox + 2 * c}" cy="${oy + 3 * c}" r="7" fill="#1f6b45" opacity=".8"/>`;
  o += `</g>`;
  return o;
}

function shogiKaya() {
  // the game's own 「榧と墨」: a kaya board in its golden frame on washi, pentagon pieces with ink kanji (a red と), a green move square and a komadai with captured pieces
  const sh = U("sgs");
  const kw = U("sgk");
  const fr = U("sgf");
  let o = `<defs><filter id="${sh}" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#503214" flood-opacity=".38"/></filter>`;
  o += `<linearGradient id="${kw}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#efc67e"/><stop offset=".55" stop-color="#e9bd73"/><stop offset="1" stop-color="#e0ae62"/></linearGradient>`;
  o += `<linearGradient id="${fr}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7b86c"/><stop offset="1" stop-color="#d29a4a"/></linearGradient>`;
  o += `<pattern id="${sh}d" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#785a32" opacity=".12"/></pattern></defs>`;
  o += `<rect width="400" height="400" fill="#efe6d4"/><rect width="400" height="400" fill="url(#${sh}d)"/>`;
  o += `<g transform="rotate(-7 210 190)" filter="url(#${sh})"><rect x="40" y="20" width="330" height="330" rx="8" fill="url(#${fr})"/><rect x="55" y="35" width="300" height="300" fill="url(#${kw})"/>`;
  for (let i = 0; i < 16; i++) o += `<path d="M55 ${44 + i * 19} Q 205 ${40 + i * 19 + (i % 3) * 2} 355 ${46 + i * 19}" fill="none" stroke="#c99550" stroke-width=".8" opacity=".45"/>`;
  const c = 60, ox = 55, oy = 35;
  o += `<rect x="${ox + 2 * c}" y="${oy + 2 * c}" width="${c}" height="${c}" fill="rgba(80,180,120,.32)"/><rect x="${ox + 2 * c}" y="${oy + 3 * c}" width="${c}" height="${c}" fill="rgba(80,180,120,.32)"/><rect x="${ox + 3 * c}" y="${oy + 1 * c}" width="${c}" height="${c}" fill="rgba(240,170,60,.38)"/>`;
  o += `<g stroke="#6b4416" stroke-width="1.6"><rect x="${ox}" y="${oy}" width="300" height="300" fill="none" stroke-width="2.4"/>`;
  for (let k = 1; k < 5; k++) o += `<line x1="${ox + k * c}" y1="${oy}" x2="${ox + k * c}" y2="${oy + 300}"/><line x1="${ox}" y1="${oy + k * c}" x2="${ox + 300}" y2="${oy + k * c}"/>`;
  o += `</g><circle cx="${ox + 3 * c}" cy="${oy + 3 * c}" r="3.5" fill="#6b4416"/>`;
  const PATH = "M28 2 L48.16 12.4 L53.76 60 L2.24 60 L7.84 12.4Z";
  const piece = (f, r, ch, up, red, k = 1) => {
    const x = ox + f * c + 30, y = oy + r * c + 30;
    const t = `translate(${x} ${y}) scale(${k}) ${up ? "" : "rotate(180)"} translate(-28 -31)`;
    return `<g transform="${t}"><path d="${PATH}" fill="#7a4d1e" opacity=".35" transform="translate(0 3)"/><path d="${PATH}" fill="#f0cf8e" stroke="#8a5a28" stroke-width="1.6"/><text x="28" y="43" text-anchor="middle" font-family="Noto Serif CJK JP, Noto Serif CJK KR, serif" font-weight="700" font-size="28" fill="${red ? "#b8302e" : "#2a1a0e"}">${ch}</text></g>`;
  };
  o += piece(1, 0, "王", false, false) + piece(0, 0, "香", false, false) + piece(2, 0, "金", false, false) + piece(1, 1, "銀", false, false) + piece(0, 1, "歩", false, false);
  o += piece(3, 1, "と", true, true) + piece(2, 4, "飛", true, false) + piece(4, 3, "角", true, false) + piece(3, 4, "歩", true, false) + piece(4, 4, "金", true, false);
  o += `</g>`;
  // komadai with the pieces in hand
  o += `<g transform="rotate(-7 300 360)"><rect x="236" y="318" width="150" height="66" rx="8" fill="#d9a960" stroke="#8a5a28" stroke-width="2"/>`;
  const hp = (x, ch) => `<g transform="translate(${x} 326) scale(.82)"><path d="${PATH}" fill="#f0cf8e" stroke="#8a5a28" stroke-width="1.8"/><text x="28" y="43" text-anchor="middle" font-family="Noto Serif CJK JP, Noto Serif CJK KR, serif" font-weight="700" font-size="28" fill="#2a1a0e">${ch}</text></g>`;
  o += hp(248, "銀") + hp(294, "桂") + hp(340, "歩");
  o += `<circle cx="378" cy="378" r="10" fill="#1f1a14"/><text x="378" y="382.5" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="12" fill="#fbf6ea">2</text></g>`;
  return o;
}

function goCeladon() {
  // the game's own 「白磁と青磁」: a pale paulownia board on celadon hanji, flat matte stones in a fight, the last move ringed in
  // celadon, a celadon bowl of white stones and a black stone about to land
  const sh = U("gos");
  const bd = U("gob");
  const bs = U("gobs");
  const ws = U("gows");
  let o = `<defs><filter id="${sh}" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="12" stdDeviation="12" flood-color="#28463a" flood-opacity=".28"/></filter>`;
  o += `<linearGradient id="${bd}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2dfb6"/><stop offset="1" stop-color="#e6cb95"/></linearGradient>`;
  o += `<radialGradient id="${bs}" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#3a3d3f"/><stop offset="1" stop-color="#1c1f20"/></radialGradient>`;
  o += `<radialGradient id="${ws}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fdfdfb"/><stop offset="1" stop-color="#e6e5df"/></radialGradient>`;
  o += `<pattern id="${sh}d" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#3c5a46" opacity=".1"/></pattern></defs>`;
  o += `<rect width="400" height="400" fill="#eef1ea"/><rect width="400" height="400" fill="url(#${sh}d)"/>`;
  const c = 36, n = 9, ox = 52, oy = 40;
  o += `<g transform="rotate(-6 200 200)"><g filter="url(#${sh})"><rect x="${ox - 22}" y="${oy - 22}" width="${c * (n - 1) + 44}" height="${c * (n - 1) + 44}" rx="14" fill="url(#${bd})"/></g>`;
  for (let i = 0; i < 40; i++) o += `<path d="M${ox - 22} ${oy - 20 + i * 8.6} Q ${ox + 144} ${oy - 23 + i * 8.6 + (i % 5) * 0.7} ${ox + 310} ${oy - 19 + i * 8.6}" fill="none" stroke="#d8bd86" stroke-width=".7" opacity=".45"/>`;
  o += `<g stroke="#7a6142" stroke-width="1.3">`;
  for (let k = 0; k < n; k++) o += `<line x1="${ox}" y1="${oy + k * c}" x2="${ox + (n - 1) * c}" y2="${oy + k * c}"/><line x1="${ox + k * c}" y1="${oy}" x2="${ox + k * c}" y2="${oy + (n - 1) * c}"/>`;
  o += `</g>`;
  for (const [r, q] of [[2, 2], [2, 6], [4, 4], [6, 2], [6, 6]]) o += `<circle cx="${ox + q * c}" cy="${oy + r * c}" r="3.6" fill="#7a6142"/>`;
  const stone = (r, q, w) =>
    `<circle cx="${ox + q * c + 2}" cy="${oy + r * c + 3}" r="16.6" fill="#000" opacity=".24"/><circle cx="${ox + q * c}" cy="${oy + r * c}" r="16.6" fill="url(#${w ? ws : bs})" stroke="${w ? "#c9c8c1" : "#111"}" stroke-width=".8"/>`;
  const B = [[2, 2], [3, 2], [2, 6], [3, 5], [4, 4], [5, 3], [6, 6], [5, 6], [6, 3], [2, 4]];
  const W = [[3, 3], [4, 3], [3, 6], [4, 5], [5, 4], [5, 5], [6, 2], [4, 6], [2, 7]];
  for (const [r, q] of B) o += stone(r, q, false);
  for (const [r, q] of W) o += stone(r, q, true);
  o += `<circle cx="${ox + 4 * c}" cy="${oy + 4 * c}" r="7" fill="none" stroke="#3f8f73" stroke-width="2.6"/>`;
  // territory marks along the bottom-left
  for (const [r, q] of [[7, 0], [8, 0], [8, 1], [7, 1], [8, 2]]) o += `<rect x="${ox + q * c - 4.5}" y="${oy + r * c - 4.5}" width="9" height="9" rx="1.5" fill="#fdfdfb" stroke="#9a998f" stroke-width=".8"/>`;
  for (const [r, q] of [[0, 2], [0, 3], [1, 3], [0, 4], [1, 4]]) o += `<rect x="${ox + q * c - 4.5}" y="${oy + r * c - 4.5}" width="9" height="9" rx="1.5" fill="#1c1f20"/>`;
  o += `</g>`;
  // the celadon bowl of white stones, bottom right
  o += `<g transform="translate(262 300)"><ellipse cx="60" cy="58" rx="72" ry="40" fill="#5f8c78" opacity=".35"/><ellipse cx="60" cy="50" rx="70" ry="40" fill="#7fa794"/><ellipse cx="60" cy="40" rx="70" ry="34" fill="#a9c7b8"/><ellipse cx="60" cy="38" rx="56" ry="23" fill="#7fa794" opacity=".55"/>`;
  for (const [x, y] of [[28, 36], [46, 30], [64, 34], [84, 30], [38, 44], [58, 44], [78, 42], [96, 38]]) o += `<ellipse cx="${x}" cy="${y}" rx="12" ry="8" fill="url(#${ws})" stroke="#b9b8b0" stroke-width=".8"/>`;
  o += `</g>`;
  // a black stone about to land, with its shadow on the board
  o += `<ellipse cx="292" cy="236" rx="18" ry="7" fill="#1d2a24" opacity=".18"/><circle cx="306" cy="196" r="19" fill="url(#${bs})" stroke="#111" stroke-width=".8"/><ellipse cx="300" cy="189" rx="6" ry="3.5" fill="#fff" opacity=".12"/>`;
  return o;
}

function mazeGarden() {
  // a hedge maze at night (the game's own "Lantern Garden"): gravel paths, the glowing trail, the lantern, the moon gate, fireflies
  const cols = 8, rows = 8, cell = 40, ox = 40, oy = 40, wall = cell * 0.34;
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const open = new Array(cols * rows).fill(0);
  const seen = new Array(cols * rows).fill(false);
  const st = [0];
  seen[0] = true;
  const nb = (c) => {
    const x = c % cols, y = (c / cols) | 0, out = [];
    if (y > 0) out.push([c - cols, 1, 4]);
    if (x < cols - 1) out.push([c + 1, 2, 8]);
    if (y < rows - 1) out.push([c + cols, 4, 1]);
    if (x > 0) out.push([c - 1, 8, 2]);
    return out;
  };
  while (st.length) {
    const c = st[st.length - 1];
    const n = nb(c).filter(([k]) => !seen[k]);
    if (!n.length) { st.pop(); continue; }
    const [k, a, b] = n[(rnd() * n.length) | 0];
    open[c] |= a; open[k] |= b; seen[k] = true; st.push(k);
  }
  const prev = { 0: -1 }, q = [0];
  while (q.length) { const c = q.shift(); for (const [k, a] of nb(c)) if (open[c] & a && !(k in prev)) { prev[k] = c; q.push(k); } }
  const way = []; for (let c = cols * rows - 1; c !== -1; c = prev[c]) way.unshift(c);
  const mid = (c) => [ox + (c % cols) * cell + cell / 2, oy + ((c / cols) | 0) * cell + cell / 2];
  const glow = U("mzg"), lamp = U("mzl"), sky = U("mzs");
  let o = `<defs><filter id="${glow}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>`;
  o += `<radialGradient id="${lamp}"><stop offset="0" stop-color="#ffd98a" stop-opacity=".6"/><stop offset=".5" stop-color="#ffb84a" stop-opacity=".2"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient>`;
  o += `<radialGradient id="${sky}" cx=".3" cy=".2" r=".9"><stop offset="0" stop-color="#1d3a2b"/><stop offset="1" stop-color="#08120d"/></radialGradient></defs>`;
  o += `<rect width="400" height="400" fill="url(#${sky})"/>`;
  o += `<rect x="${ox - wall}" y="${oy - wall}" width="${cols * cell + wall * 2}" height="${rows * cell + wall * 2}" rx="12" fill="#1f4a32"/>`;
  for (let i = 0; i < 260; i++) o += `<circle cx="${ox - wall + rnd() * (cols * cell + wall * 2)}" cy="${oy - wall + rnd() * (rows * cell + wall * 2)}" r="${1.5 + rnd() * 2}" fill="${rnd() < 0.5 ? "#173d29" : "#28583b"}"/>`;
  o += `<g fill="#d9c9a3">`;
  for (let c = 0; c < cols * rows; c++) {
    const x = ox + (c % cols) * cell, y = oy + ((c / cols) | 0) * cell;
    o += `<rect x="${x + wall / 2}" y="${y + wall / 2}" width="${cell - wall}" height="${cell - wall}"/>`;
    if (open[c] & 2) o += `<rect x="${x + cell - wall / 2 - 0.5}" y="${y + wall / 2}" width="${wall + 1}" height="${cell - wall}"/>`;
    if (open[c] & 4) o += `<rect x="${x + wall / 2}" y="${y + cell - wall / 2 - 0.5}" width="${cell - wall}" height="${wall + 1}"/>`;
  }
  o += `</g>`;
  const pts = way.slice(0, Math.ceil(way.length * 0.62)).map((c) => mid(c).join(",")).join(" ");
  o += `<polyline points="${pts}" fill="none" stroke="#ffd36b" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".55" filter="url(#${glow})"/>`;
  o += `<polyline points="${pts}" fill="none" stroke="#ffd36b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>`;
  o += `<polyline points="${pts}" fill="none" stroke="#fff3c4" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ends = []; for (let c = 1; c < cols * rows - 1; c++) { const d = (open[c] & 1) + ((open[c] >> 1) & 1) + ((open[c] >> 2) & 1) + ((open[c] >> 3) & 1); if (d === 1 && !way.includes(c)) ends.push(c); }
  for (const c of ends.slice(0, 4)) { const [x, y] = mid(c); o += `<circle cx="${x}" cy="${y}" r="15" fill="#d8ff7a" opacity=".18"/><circle cx="${x}" cy="${y}" r="5" fill="#d8ff7a"/>`; }
  const [gx, gy] = mid(cols * rows - 1);
  o += `<circle cx="${gx}" cy="${gy}" r="30" fill="#ffe3a1" opacity=".2"/><circle cx="${gx}" cy="${gy}" r="14" fill="none" stroke="#ffe3a1" stroke-width="4.5"/>`;
  const [sx, sy] = mid(0);
  o += `<rect x="${sx - 8}" y="${sy - 8}" width="16" height="16" rx="3" fill="#8a8f86"/>`;
  const [lx, ly] = mid(way[Math.ceil(way.length * 0.62) - 1]);
  o += `<circle cx="${lx}" cy="${ly}" r="95" fill="url(#${lamp})"/>`;
  o += `<circle cx="${lx}" cy="${ly}" r="12" fill="#fff7d6" stroke="#e0a93d" stroke-width="3.5"/>`;
  return o;
}

const COVERS = {
  starbattle: starbattleChapel,
  wordhive: wordhiveNight,
  tangram: tangramPaper,
  fruitmerge: fruitmergeCrate,
  applegame: applegameCrate,
  reaction: reactionLab,
  typing: typingDesk,
  maze: mazeGarden,
  wordchain: wordchainHanji,
  yutnori: yutnoriMat,
  janggi: janggiWood,
  shogi: shogiKaya,
  go: goCeladon,
  gomoku: gomokuSumi,
  koikoi: koikoiLacquer,
  karuta: karutaTatami,
  daifugo: daifugoNeon,
  mapquiz,
  scopa,
  tressette,
  briscola: briscolaM,
  minesweeper, sudoku: sudokuB, wordsearch: wordsearchN, crossword: crosswordN, tictactoe: tictactoeN, connect4: connect4N, snake: snakeB, chess: chessN,
  solitaire: solitaireN, spider: spiderN, freecell: freecellN, mahjong: mahjongPorcelain, 2048: g2048Terrazzo, battleship, wordguess: wordguessCafe, wordquad, flags, blockpuzzle, checkers: checkersN,
  bubbleshooter: bubbleshooterMid, jigsaw: jigsawN, ludo, reversi: reversiN, watersort: watersortAtelier, nonograms: nonogramsB, dominoes: dominoesN,
  spacerocks,
  minigolf: minigolfCourses,
  brickbreaker: brickbreakerSunA,
  pinball,
  whackamole,
  airhockey,
  dinorun,
  pingpong: pingpongStadium,
  tabletennis: pingpongNeon,
  mancala,
  scramble,
  groups,
  wordladder: wordladderN,
  hearts,
  spades,
  pyramid,
  belote,
  klaverjassen,
  toepen,
  plump,
  chinesecheckers,
  batak,
  pinochle,
  burraco,
  machiavelli,
  scala40,
  crazyeights,
  farkle,
  okey,
  golf,
  tripeaks,
  backgammon,
  hangman,
  yatzy,
  dotsandboxes,
  cribbage,
  memory: memoryN,
  shutthebox,
  morris,
  truco,
  thisorthat: thisorthatN,
  drawtogether: drawtogetherN,
  hopsketch: hopsketchN,
  xmasquiz: xmasquizN,
  bingo: bingoN,
  "wordsearch-christmas": wordsearchXmasN,
  "bingo-christmas": bingoXmasN,
  "scramble-christmas": scrambleXmasN,
  "hopsketch-christmas": hopsketchXmasN,
  "xmasquiz-emoji": xmasEmojiN,
  "xmasquiz-movies": xmasMoviesN,
  "xmasquiz-riddles": xmasRiddlesN,
  "bingo-caller": bingoCallerN,
  "solitaire-christmas": solitaireXmasN,
  "mahjong-christmas": mahjongXmasN,
  "crossword-christmas": crosswordXmasN,
  "wordsearch-newyear": wordsearchNyN,
  "wordsearch-valentine": wordsearchValN,
  "crossword-valentine": crosswordValN,
  "bingo-newyear": bingoNyN,
  "xmasquiz-newyear": xmasquizNyN,
  rivercrossing,
  ...(window.COUPLE_COVERS || {}),
  // the card games in their card-room frame (cardroom.js) replace the older covers above
  ...(window.ROOM_COVERS || {}),
};
// other Truco cover options, for comparing: add them to COVERS to render (trucoB, trucoC)
// earlier designs kept for reference, and drafts not yet chosen
void mahjongN, void wordguessN, void g2048N, void watersortN, void wordsearch, void crossword, void tictactoe, void connect4, void chess, void solitaire, void spider, void freecell, void mahjong, void g2048, void wordguess, void bubbleshooter, void jigsaw, void reversi, void watersort, void dominoes, void memory, void snake, void snakeN, void nonograms, void wordladder;
void checkers;
void hopsketchOld;
void airhockeyLake;
void bubbleshooterN;
void brickbreakerLake, void brickbreakerSunB, void heartsOld, void spadesOld, void beloteOld, void pinochleOld, void batakOld, void batakB, void batakC, void batakD, void burracoA, void burracoB, void burracoC, void burracoD, void burracoE, void trucoB, void trucoC, void chessB, void solitaireB, void chessC, void chessD, void solitaireC, void solitaireD, void sudoku;

const q = new URLSearchParams(location.search);
if (q.has("render")) document.body.classList.add("render");
const only = q.get("id");
document.getElementById("out").innerHTML = Object.entries(COVERS)
  .filter(([id]) => !only || id === only)
  .map(([id, fn]) => `<figure data-id="${id}">${tile(fn())}<figcaption>${id}</figcaption></figure>`)
  .join("");
