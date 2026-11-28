'use strict';
// Scribble Scuffle: stampbook (every doodle you drew, with its wins and losses), rival ladder and the daily drawing prompt. By Shoaib.

const BOOK_KEY = 'scribble-scuffle-book-v1', MAX_STAMPS = 30;
const BOOK = (() => {
  let b = null;
  try { b = JSON.parse(localStorage.getItem(BOOK_KEY) || 'null'); } catch (_) {}
  if (!b || typeof b !== 'object') b = {};
  const ok = st => Array.isArray(st) && st.every(x => x && Array.isArray(x.p) && (x.c === 0 || x.c === 1));
  b.stamps = Array.isArray(b.stamps) ? b.stamps.filter(x => x && ok(x.s)).slice(0, MAX_STAMPS) : [];
  if (Array.isArray(b.mine)) { for (const m of b.mine) if (ok(m) && b.stamps.length < MAX_STAMPS) b.stamps.push({ id: Math.random().toString(36).slice(2, 10), s: m, w: 0, l: 0 }); delete b.mine; }
  for (const x of b.stamps) { x.w = x.w | 0; x.l = x.l | 0; x.t = +x.t || 0; x.z = clamp(+x.z || 1, 0.45, 1.7); x.id = String(x.id).slice(0, 12); }
  delete b.beaten;
  b.best = b.best | 0; b.dailyDone = typeof b.dailyDone === 'string' ? b.dailyDone : '';
  return b;
})();
function saveBook() {
  try { localStorage.setItem(BOOK_KEY, JSON.stringify(BOOK)); } catch (_) {}
  // on GameLake the page keeps a copy on the player's account, so the stampbook follows them to every device
  if (window.parent !== window) window.parent.postMessage({ scribble: 'book', data: packBook() }, location.origin);
}

/* ---------------- account copy: packed small (the account keeps at most 48,000 characters) ---------------- */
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
function packBook() {
  const st = []; let n = 0;
  for (const x of BOOK.stamps) {
    const row = [x.id, Math.round(x.t / 1000), x.w, x.l, Math.round(x.z * 100), packStrokes(x.s)];
    n += row[5].length + 40;
    if (n > CLOUD_MAX) break;
    st.push(row);
  }
  return { v: 1, best: BOOK.best, daily: BOOK.dailyDone, st };
}
// the account's copy and this browser's put together: every stamp from both, wins and losses never go down
function mergeBook(d) {
  if (d && typeof d === 'object' && d.v === 1 && Array.isArray(d.st)) {
    const have = new Map(BOOK.stamps.map(x => [x.id, x]));
    for (const r of d.st.slice(0, MAX_STAMPS)) {
      if (!Array.isArray(r) || typeof r[0] !== 'string' || !/^[a-z0-9]{1,16}$/.test(r[0])) continue;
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
// every drawing becomes a stamp: strokes squeezed into a 260 box, whole numbers only, plus its wins and losses
function keepFighter(strokes, z) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const s of strokes) for (const q of s.pts) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; }
  const k = SIZE / Math.max(x1 - x0, y1 - y0, 60);
  const out = strokes.slice(0, 40).map(s => {
    const pts = []; let last = null;
    for (const q of s.pts) { const p = [Math.round((q[0] - x0) * k), Math.round((q[1] - y0) * k)]; if (!last || Math.abs(p[0] - last[0]) + Math.abs(p[1] - last[1]) >= 5) { pts.push(p); last = p; } }
    return { c: s.color === BLUE ? 1 : 0, p: pts.slice(0, 120) };
  });
  const r = new Uint32Array(2); crypto.getRandomValues(r);
  const st = { id: (r[0].toString(36) + r[1].toString(36)).slice(0, 12), t: Date.now(), s: out, w: 0, l: 0, z: Math.round(z * 100) / 100 };
  BOOK.stamps.unshift(st); BOOK.stamps = BOOK.stamps.slice(0, MAX_STAMPS); saveBook();
  return st.id;
}
function scoreStamp(id, won) {
  const st = BOOK.stamps.find(x => x.id === id); if (!st) return;
  if (won) st.w++; else st.l++;
  saveBook();
}
const mineStrokes = m => m.map(s => ({ color: COLORS[s.c ? 1 : 0], pts: s.p }));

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
  return { text: d[0], test: d[1], done: BOOK.dailyDone === t };
}

/* ---------------- ladder: a boss every 5th rival ---------------- */
const isBossRound = () => (S.streak + 1) % 5 === 0;
