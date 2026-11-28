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
const PAPER = '#f6f1e4', INK = '#1f1a17', BLUE = '#1d4ed8', PENCIL = '#5f584e';
const COLORS = [INK, BLUE];
const TEAM = [BLUE, INK];   // filled with each fighter's ink at fight start
const FONT = '"Patrick Hand","Comic Sans MS",cursive';
const SIZE = 260, LW = 4.6, G = 0.55, ROUND_TIME = 45, PARTY_TIME = 60, DRAW_TIME = 20, THR = 7;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[(Math.random() * a.length) | 0];
function srand(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

let W = 0, H = 0, DPR = 1, HH = 58;   // HH: height of the game's own paper header
let isTouch = matchMedia('(pointer: coarse)').matches;
const view = { s: 1, w: 1100, h: 900, gy: 790 };
let paperCache = null, groundPts = [], hatchPts = [];

function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = innerWidth; H = innerHeight;
  cv.width = inkCanvas.width = Math.round(W * DPR); cv.height = inkCanvas.height = Math.round(H * DPR);
  HH = W < 520 ? 50 : 58; document.documentElement.style.setProperty('--hh', HH + 'px');
  if (!grainPattern) grainPattern = makeGrain();
  layoutWorld();
  const r = srand(11);
  groundPts = []; hatchPts = [];
  for (let x = -20; x <= view.w + 40; x += 36) groundPts.push([x, view.gy + Math.sin(x * 0.04) * 2 + (r() - 0.5) * 3]);
  for (let x = -10; x < view.w + 30; x += 22 + r() * 14) hatchPts.push([x, view.gy + 12 + r() * 6, 14 + r() * 16]);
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
  const s = Math.min(W / (W < H ? 700 : 1100), H / 900);
  view.s = s; view.w = W / s; view.h = H / s;
  view.gy = view.h - 110;
}
let drawBarH = 0;
addEventListener('resize', resize);
resize();
if (document.fonts && document.fonts.load) document.fonts.load('30px "Patrick Hand"');
