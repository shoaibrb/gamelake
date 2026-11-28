'use strict';
// Scribble Scuffle: constants, helpers and words shared by the page and the online table (the table runs the same fight).
// By Shoaib. No DOM here: scripts/scribble/sim.mjs copies this file into the table server.

const PAPER = '#f6f1e4', INK = '#1f1a17', BLUE = '#1d4ed8', PENCIL = '#5f584e';
const COLORS = [INK, BLUE];
const TEAM = [BLUE, INK];   // filled with each fighter's ink at fight start
const SIZE = 260, LW = 4.6, G = 0.55, ROUND_TIME = 45, PARTY_TIME = 60, DRAW_TIME = 20, THR = 7;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[(Math.random() * a.length) | 0];
function srand(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ---------------- commentary lines ---------------- */
const COMM = {
  start: ['and they\'re off!', 'doodles ready... scuffle!', 'pencils out, gloves on!'],
  head: ['right on the noggin!', 'headshot! that\'ll leave a smudge', 'bonk! straight to the head'],
  big: ['what a wallop!', 'the whole page felt that one', 'somebody fetch the eraser!'],
  propHit: ['a scribble from the sky!', 'nobody saw that coming!', 'dropped like a ton of pencil!'],
  peel: ['banana peel! a classic', 'whoops, slippery!', 'down goes the doodle!'],
  lucky: ['lucky socks save the day!', 'missed by a pencil hair!'],
  rage: ['uh oh, somebody\'s angry', 'rage mode! run!'],
  ko: ['K.O.! that doodle is done', 'and it falls to pieces!', 'erased from the page!'],
};

/* ---------------- drawings packed small (stampbook, account copy, online table) ---------------- */
// a point is two coordinates of two characters each (0–4095); a stroke is its colour digit and its points; strokes split by '.'
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', CLOUD_MAX = 46000;
const enc2 = v => B64[(v >> 6) & 63] + B64[v & 63];
const packStrokes = st => st.map(x => x.c + x.p.map(q => enc2(clamp(q[0] | 0, 0, 4095)) + enc2(clamp(q[1] | 0, 0, 4095))).join('')).join('.');
function unpackStrokes(t) {
  if (typeof t !== 'string' || t.length > 40000 || !/^[01][A-Za-z0-9_.-]*$/.test(t)) return null;
  const out = [];
  for (const part of t.split('.').slice(0, 40)) {
    if (part.length < 1 || (part.length - 1) % 4 || (part[0] !== '0' && part[0] !== '1')) return null;
    const p = [];
    for (let i = 1; i < part.length && p.length < 120; i += 4) {
      const d = j => B64.indexOf(part[j]);
      p.push([d(i) * 64 + d(i + 1), d(i + 2) * 64 + d(i + 3)]);
    }
    out.push({ c: +part[0], p });
  }
  return out.length ? out : null;
}
const mineStrokes = m => m.map(s => ({ color: COLORS[s.c ? 1 : 0], pts: s.p }));
