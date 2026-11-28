'use strict';
// Scribble Scuffle: stampbook (every doodle you drew, with its wins and losses), rival ladder and the daily drawing prompt. By Shoaib.

const BOOK_KEY = 'scribble-scuffle-book-v1', MAX_STAMPS = 30, GONE_MAX = 120;
const BOOK = (() => {
  let b = null;
  try { b = JSON.parse(localStorage.getItem(BOOK_KEY) || 'null'); } catch (_) {}
  if (!b || typeof b !== 'object') b = {};
  const ok = st => Array.isArray(st) && st.every(x => x && Array.isArray(x.p) && (x.c === 0 || x.c === 1));
  b.stamps = Array.isArray(b.stamps) ? b.stamps.filter(x => x && ok(x.s)).slice(0, MAX_STAMPS) : [];
  if (Array.isArray(b.mine)) { for (const m of b.mine) if (ok(m) && b.stamps.length < MAX_STAMPS) b.stamps.push({ id: Math.random().toString(36).slice(2, 10), s: m, w: 0, l: 0 }); delete b.mine; }
  for (const x of b.stamps) { x.w = x.w | 0; x.l = x.l | 0; x.t = +x.t || 0; x.z = clamp(+x.z || 1, 0.45, 1.7); x.id = String(x.id).slice(0, 12); }
  delete b.beaten;
  // stamps deleted here: their ids stay a while so the account's copy can't bring them back
  b.gone = Array.isArray(b.gone) ? b.gone.filter(x => typeof x === 'string' && /^[a-z0-9]{1,16}$/.test(x)).slice(-GONE_MAX) : [];
  b.best = b.best | 0; b.dailyDone = typeof b.dailyDone === 'string' ? b.dailyDone : '';
  return b;
})();
function saveBook() {
  try { localStorage.setItem(BOOK_KEY, JSON.stringify(BOOK)); } catch (_) {}
  // on GameLake the page keeps a copy on the player's account, so the stampbook follows them to every device
  if (window.parent !== window) window.parent.postMessage({ scribble: 'book', data: packBook() }, location.origin);
}

/* ---------------- account copy: packed small (the account keeps at most 48,000 characters; packStrokes in base.js) ---------------- */
function packBook() {
  const st = []; let n = 0;
  for (const x of BOOK.stamps) {
    const row = [x.id, Math.round(x.t / 1000), x.w, x.l, Math.round(x.z * 100), packStrokes(x.s)];
    n += row[5].length + 40;
    if (n > CLOUD_MAX) break;
    st.push(row);
  }
  return { v: 1, best: BOOK.best, daily: BOOK.dailyDone, st, gone: BOOK.gone };
}
// the account's copy and this browser's put together: every stamp from both, wins and losses never go down
function mergeBook(d) {
  if (d && typeof d === 'object' && d.v === 1 && Array.isArray(d.st)) {
    // a stamp deleted on either side stays deleted
    if (Array.isArray(d.gone)) for (const id of d.gone.slice(-GONE_MAX)) if (typeof id === 'string' && /^[a-z0-9]{1,16}$/.test(id) && !BOOK.gone.includes(id)) BOOK.gone.push(id);
    BOOK.gone = BOOK.gone.slice(-GONE_MAX);
    BOOK.stamps = BOOK.stamps.filter(x => !BOOK.gone.includes(x.id));
    const have = new Map(BOOK.stamps.map(x => [x.id, x]));
    for (const r of d.st.slice(0, MAX_STAMPS)) {
      if (!Array.isArray(r) || typeof r[0] !== 'string' || !/^[a-z0-9]{1,16}$/.test(r[0])) continue;
      if (BOOK.gone.includes(r[0])) continue;
      const mine = have.get(r[0]);
      if (mine) { mine.w = Math.max(mine.w, r[2] | 0); mine.l = Math.max(mine.l, r[3] | 0); continue; }
      const s = unpackStrokes(r[5]); if (!s) continue;
      const x = { id: r[0], t: (+r[1] || 0) * 1000, w: Math.max(0, r[2] | 0), l: Math.max(0, r[3] | 0), z: clamp((+r[4] || 100) / 100, 0.45, 1.7), s };
      BOOK.stamps.push(x); have.set(x.id, x);
    }
    BOOK.stamps.sort((a, b) => b.t - a.t); BOOK.stamps = BOOK.stamps.slice(0, MAX_STAMPS);
    BOOK.best = Math.max(BOOK.best, d.best | 0);
    if (typeof d.daily === 'string' && d.daily === today()) BOOK.dailyDone = d.daily;
  }
  saveBook();
}
addEventListener('message', e => { if (e.origin === location.origin && e.source === window.parent && e.data && 'scribbleBook' in e.data) mergeBook(e.data.scribbleBook); });
// every drawing becomes a stamp: strokes squeezed into a 260 box, whole numbers only, plus its wins and losses.
// Long strokes are thinned evenly along their whole length (never cut short: a scribbled body kept only its first
// loops and came back broken), to at most STAMP_PTS a stroke and STAMP_TOTAL a stamp, so stamps stay small to send.
const STAMP_PTS = 240, STAMP_TOTAL = 900, STAMP_STEP = 4;
function keepFighter(strokes, z) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const s of strokes) for (const q of s.pts) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; }
  const k = SIZE / Math.max(x1 - x0, y1 - y0, 60);
  const scaled = strokes.slice(0, 40).filter(s => s.pts.length).map(s => ({ c: s.color === BLUE ? 1 : 0, p: s.pts.map(q => [(q[0] - x0) * k, (q[1] - y0) * k]) }));
  let total = 0; for (const s of scaled) total += pathLen(s.p);
  const room = Math.max(STAMP_TOTAL - 2 * scaled.length, scaled.length);
  const step0 = Math.max(STAMP_STEP, total / room);
  const out = scaled.map(s => ({ c: s.c, p: thinPath(s.p, Math.max(step0, pathLen(s.p) / (STAMP_PTS - 1))) }));
  const r = new Uint32Array(2); crypto.getRandomValues(r);
  const st = { id: (r[0].toString(36) + r[1].toString(36)).slice(0, 12), t: Date.now(), s: out, w: 0, l: 0, z: Math.round(z * 100) / 100 };
  BOOK.stamps.unshift(st); BOOK.stamps = BOOK.stamps.slice(0, MAX_STAMPS); saveBook();
  return st.id;
}
// points every `step` along the path (first and last kept, so a closed outline stays closed), rounded to whole numbers
function thinPath(p, step) {
  const out = [[Math.round(p[0][0]), Math.round(p[0][1])]];
  let since = 0;   // path length walked since the last point kept
  for (let i = 1; i < p.length; i++) {
    const a = p[i - 1], b = p[i], d = dist(a, b);
    let t = step - since;
    while (t <= d && out.length < STAMP_PTS - 1) { const f = t / d; out.push([Math.round(a[0] + (b[0] - a[0]) * f), Math.round(a[1] + (b[1] - a[1]) * f)]); t += step; }
    since = d - (t - step);
  }
  const last = p[p.length - 1], end = [Math.round(last[0]), Math.round(last[1])], prev = out[out.length - 1];
  if (out.length < 2 || end[0] !== prev[0] || end[1] !== prev[1]) out.push(end);
  return out;
}
function deleteStamp(id) {
  const n = BOOK.stamps.length;
  BOOK.stamps = BOOK.stamps.filter(x => x.id !== id);
  if (BOOK.stamps.length === n) return;
  BOOK.gone.push(id); BOOK.gone = BOOK.gone.slice(-GONE_MAX);
  saveBook();
}
function scoreStamp(id, won) {
  const st = BOOK.stamps.find(x => x.id === id); if (!st) return;
  if (won) st.w++; else st.l++;
  saveBook();
}

/* ---------------- daily prompt ---------------- */
const DAILIES = [
  ['something with wings', bp => bp.wings.length > 0],
  ['something with 4 or more legs', bp => bp.legs.length >= 4],
  ['something with 3 or more pointy bits', bp => bp.spikes.length >= 3],
  ['something with no legs at all', bp => bp.legs.length === 0],
  ['something with 2 arms', bp => bp.arms.length >= 2],
  ['something with a giant head', bp => bp.head !== bp.torso && bp.pieces[bp.head].b.d > SIZE * 0.5],
  ['a chonky doodle (lots of ink)', bp => bp.massF >= 1.5],
  ['a tiny zippy doodle (very little ink)', bp => bp.massF < 0.95],
];
const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
function daily() {
  const t = today(); let h = 7; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const d = DAILIES[h % DAILIES.length];
  return { text: Lx('daily' + (h % DAILIES.length)), test: d[1], done: BOOK.dailyDone === t };
}

/* ---------------- ladder: a boss every 5th rival ---------------- */
const isBossRound = () => (S.streak + 1) % 5 === 0;
