'use strict';
// Scribble Scuffle: shape maths (paths, hulls, corners). By Shoaib.

function pathLen(p) { let L = 0; for (let i = 1; i < p.length; i++) L += dist(p[i - 1], p[i]); return L; }
function bbox(p) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const q of p) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; }
  const w = x1 - x0, h = y1 - y0;
  return { x0, y0, x1, y1, w, h, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, d: Math.hypot(w, h) };
}
function resample(p, sp, closed) {
  if (p.length < 2) return [p[0].slice()];
  const pts = closed ? p.concat([p[0]]) : p;
  const out = [pts[0].slice()];
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    let a = pts[i - 1]; const b = pts[i]; let seg = dist(a, b);
    while (acc + seg >= sp && seg > 0) {
      const t = (sp - acc) / seg;
      const n = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      out.push(n); a = n; seg = dist(a, b); acc = 0;
    }
    acc += seg;
  }
  if (closed) { if (out.length > 2 && dist(out[out.length - 1], out[0]) < sp * 0.5) out.pop(); }
  else {
    const last = pts[pts.length - 1];
    if (dist(out[out.length - 1], last) > sp * 0.35) out.push(last.slice()); else if (out.length > 1) out[out.length - 1] = last.slice();
  }
  return out;
}
function polyArea(p) { let a = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) a += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return Math.abs(a / 2); }
function centroid(p) {
  let a = 0, cx = 0, cy = 0;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const cr = p[j][0] * p[i][1] - p[i][0] * p[j][1]; a += cr; cx += (p[j][0] + p[i][0]) * cr; cy += (p[j][1] + p[i][1]) * cr;
  }
  if (Math.abs(a) < 1e-3) return mean(p);
  a *= 0.5; return [cx / (6 * a), cy / (6 * a)];
}
function mean(p) { let x = 0, y = 0; for (const q of p) { x += q[0]; y += q[1]; } return [x / p.length, y / p.length]; }
function pip(q, poly) {
  let ins = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a[1] > q[1]) !== (b[1] > q[1]) && q[0] < (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1]) + a[0]) ins = !ins;
  }
  return ins;
}
function hull(pts) {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (p.length < 3) return p;
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  up.pop(); lo.pop(); return lo.concat(up);
}
function nearestIdx(pts, q, skip0) {
  let bi = skip0 && pts.length > 1 ? 1 : 0, bd = 1e18;
  for (let i = bi; i < pts.length; i++) { const d = (pts[i][0] - q[0]) ** 2 + (pts[i][1] - q[1]) ** 2; if (d < bd) { bd = d; bi = i; } }
  return bi;
}
function corners(p, closed) {
  const P = pathLen(p) + (closed ? dist(p[0], p[p.length - 1]) : 0);
  if (P < 40 || p.length < 3) return [];
  const sp = 4, q = resample(p, sp, closed), n = q.length;
  const k = Math.max(2, Math.round(clamp(0.07 * P, 8, 28) / sp));
  if (n < 2 * k + 1) return [];
  const t = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let ia = i - k, ib = i + k;
    if (closed) { ia = (ia + n) % n; ib %= n; } else if (ia < 0 || ib >= n) continue;
    const ax = q[i][0] - q[ia][0], ay = q[i][1] - q[ia][1], bx = q[ib][0] - q[i][0], by = q[ib][1] - q[i][1];
    t[i] = Math.abs(Math.atan2(ax * by - ay * bx, ax * bx + ay * by));
  }
  const out = [], TH = 100 * Math.PI / 180;
  for (let i = 0; i < n; i++) {
    if (t[i] < TH) continue;
    let m = true;
    for (let j = -k; j <= k && m; j++) {
      if (!j) continue;
      let ii = i + j; if (closed) ii = (ii + n) % n; else if (ii < 0 || ii >= n) continue;
      if (t[ii] > t[i] || (t[ii] === t[i] && j < 0)) m = false;
    }
    if (m && !out.some(o => dist(o, q[i]) < k * sp * 1.5)) out.push(q[i]);
  }
  return out;
}
function mapPts(pts, chain) {
  const out = [];
  for (const q of pts) {
    if (chain.length < 2) { out.push({ k: -1, lx: q[0] - chain[0][0], ly: q[1] - chain[0][1] }); continue; }
    let bk = 0, bd = 1e18;
    for (let k = 0; k < chain.length - 1; k++) {
      const a = chain[k], b = chain[k + 1], dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1e-6;
      const t = clamp(((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L2, 0, 1);
      const d = (a[0] + dx * t - q[0]) ** 2 + (a[1] + dy * t - q[1]) ** 2;
      if (d < bd) { bd = d; bk = k; }
    }
    const a = chain[bk], b = chain[bk + 1], L = dist(a, b) || 1e-6, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
    const rx = q[0] - a[0], ry = q[1] - a[1];
    out.push({ k: bk, lx: rx * ux + ry * uy, ly: ux * ry - uy * rx });
  }
  return out;
}
function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}
