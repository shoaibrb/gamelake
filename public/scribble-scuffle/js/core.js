'use strict';
// Scribble Scuffle: constants, canvas setup and screen layout. By Shoaib.

const $ = id => document.getElementById(id);
const cv = $('c'), screenCtx = cv.getContext('2d');
// Everything is drawn on an ink layer first; the paper's tooth then eats into it like graphite.
const inkCanvas = document.createElement('canvas'), g = inkCanvas.getContext('2d');
let grainPattern = null;
function makeGrain() {
  const n = 192, c = document.createElement('canvas'); c.width = c.height = n;
  const x = c.getContext('2d'), im = x.createImageData(n, n), r = srand(5);
  for (let i = 3; i < im.data.length; i += 4) { const v = r(); im.data[i] = v < 0.55 ? 60 + 170 * (1 - v / 0.55) : 0; }
  x.putImageData(im, 0, 0);
  return screenCtx.createPattern(c, 'repeat');
}
const FONT = '"Patrick Hand","Comic Sans MS",cursive';

let W = 0, H = 0, DPR = 1, HH = 58, HHB = 58;   // HH: room the game's own paper header takes now (0 while hidden), HHB: its height
let isTouch = matchMedia('(pointer: coarse)').matches;
const view = { s: 1, w: 1100, h: 900, gy: 790, ox: 0, oy: 0 };
// online fights happen on one page size for everyone (the table runs them), drawn centred on each screen
const NET_W = 820, NET_H = 900;
let netWorld = false, ME = 0;   // ME: this page's seat (0 off the table)
// online: the GameLake page's chat notepad covers the right PADR px; the drawing and the fight keep to the room left (CW)
let PADR = 0, CW = 0;
let paperCache = null, groundPts = [], hatchPts = [];

function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = innerWidth; H = innerHeight; CW = Math.max(200, W - PADR);
  cv.width = inkCanvas.width = Math.round(W * DPR); cv.height = inkCanvas.height = Math.round(H * DPR);
  HHB = W < 520 ? 50 : 58; HH = document.documentElement.classList.contains('nobar') ? 0 : HHB;
  document.documentElement.style.setProperty('--hh', HH + 'px');
  if (!grainPattern) grainPattern = makeGrain();
  layoutWorld();
  const r = srand(11);
  groundPts = []; hatchPts = [];
  for (let x = -20 - view.ox / view.s; x <= view.w + 40 + view.ox / view.s; x += 36) groundPts.push([x, view.gy + Math.sin(x * 0.04) * 2 + (r() - 0.5) * 3]);
  for (let x = -10 - view.ox / view.s; x < view.w + 30 + view.ox / view.s; x += 22 + r() * 14) hatchPts.push([x, view.gy + 12 + r() * 6, 14 + r() * 16]);
  paperCache = document.createElement('canvas');
  paperCache.width = cv.width; paperCache.height = cv.height;
  const p = paperCache.getContext('2d');
  p.fillStyle = PAPER; p.fillRect(0, 0, cv.width, cv.height);
  // faint paper grain
  const n = (cv.width * cv.height / 900) | 0;
  for (let i = 0; i < n; i++) { p.fillStyle = r() < 0.5 ? 'rgba(120,100,70,.05)' : 'rgba(255,255,255,.35)'; p.fillRect(r() * cv.width, r() * cv.height, DPR, DPR); }
  drawBarH = 0;
}
function layoutWorld() {
  if (netWorld) {
    const s = Math.min(CW / NET_W, H / NET_H);
    view.s = s; view.w = NET_W; view.h = NET_H; view.gy = NET_H - 110; view.ox = (CW - NET_W * s) / 2; view.oy = Math.max(0, H - NET_H * s);
    return;
  }
  const s = Math.min(W / (W < H ? 700 : 1100), H / 900);
  view.s = s; view.w = W / s; view.h = H / s; view.ox = 0; view.oy = 0;
  view.gy = view.h - 110;
}
let drawBarH = 0;
addEventListener('resize', resize);
resize();
if (document.fonts && document.fonts.load) document.fonts.load('30px "Patrick Hand"');
