'use strict';
// Scribble Scuffle: turns a drawing into a fighter blueprint. By Shoaib.

function analyze(raw) {
  const src = raw.filter(s => s.pts.length > 0);
  if (!src.length) return null;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const s of src) for (const q of s.pts) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; }
  const sc = SIZE / Math.max(x1 - x0, y1 - y0, 60);
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const touch = clamp(12 * sc, 9, 24);
  const st = src.map(s => { const p = s.pts.map(q => [(q[0] - mx) * sc, (q[1] - my) * sc]); return { color: s.color, p, b: bbox(p), len: pathLen(p) }; });
  let ink = 0;
  for (const s of st) {
    ink += s.len;
    const d = s.b.d;
    s.tiny = d < 18;
    const gap = s.p.length > 2 ? dist(s.p[0], s.p[s.p.length - 1]) : 1e9;
    s.closed = !s.tiny && s.b.w > 8 && s.b.h > 8 && gap < Math.max(16, 0.25 * d) && polyArea(s.p) > 0.2 * s.b.w * s.b.h;
    s.dense = !s.tiny && !s.closed && s.len / Math.max(d, 1) > 5;
    s.solid = s.closed || s.dense;
    if (s.solid) { s.poly = s.closed ? s.p : hull(s.p); s.area = polyArea(s.poly); }
  }
  const solids = st.filter(s => s.solid);
  for (const s of st) {
    let best = null;
    for (const t of solids) {
      if (t === s || t.area <= (s.solid ? s.area * 1.6 : 0)) continue;
      if (!s.solid && s.b.d > 0.9 * t.b.d) continue;
      if (s.b.x0 < t.b.x0 - 4 || s.b.x1 > t.b.x1 + 4 || s.b.y0 < t.b.y0 - 4 || s.b.y1 > t.b.y1 + 4) continue;
      let ins = 0; for (const q of s.p) if (pip(q, t.poly)) ins++;
      if (ins >= 0.8 * s.p.length && (!best || t.area < best.area)) best = t;
    }
    s.dec = best;
  }
  const root = s => { let r = s, n = 0; while (r.dec && n++ < 64) r = r.dec; return r; };
  let pieces = [];
  const decorQ = [];
  for (const s of st) {
    if (s.dec) decorQ.push([s, root(s)]);
    else if (s.tiny) decorQ.push([s, null]);
    else pieces.push({ s, kind: s.solid ? 'body' : 'limb', color: s.color, decor: [] });
  }
  if (!pieces.length) {
    let bi = 0; decorQ.forEach((d, i) => { if (d[0].len > decorQ[bi][0].len) bi = i; });
    const s = decorQ.splice(bi, 1)[0][0];
    pieces.push({ s, kind: 'limb', color: s.color, decor: [] });
  }
  if (pieces.length > 16) {
    const limbs = pieces.filter(p => p.kind === 'limb').sort((a, b) => a.s.len - b.s.len);
    while (pieces.length > 16 && limbs.length) { const l = limbs.shift(); pieces = pieces.filter(p => p !== l); decorQ.push([l.s, null]); }
  }
  for (const pc of pieces) geo(pc);
  // decorations
  for (const [s, r] of decorQ) {
    let host = r ? pieces.find(p => p.s === r) : null;
    if (!host) {
      const c = mean(s.p); let bd = 60;
      for (const p of pieces) { if (p.loose) continue; for (const q of p.geom) { const d = dist(q, c); if (d < bd) { bd = d; host = p; } } }
    }
    if (host) host.decor.push({ color: s.color, p: s.p });
    else { const pc = { s, kind: 'limb', color: s.color, decor: [], loose: true }; geo(pc); pieces.push(pc); }
  }
  // joints
  const joints = [];
  const deg = pieces.map(() => 0);
  for (let i = 0; i < pieces.length; i++) for (let j = i + 1; j < pieces.length; j++) {
    const A = pieces[i], B = pieces[j];
    if (A.b.x0 > B.b.x1 + touch || B.b.x0 > A.b.x1 + touch || A.b.y0 > B.b.y1 + touch || B.b.y0 > A.b.y1 + touch) continue;
    let md = 1e18, ma = null, mb = null;
    for (const qa of A.geom) for (const qb of B.geom) {
      const d = (qa[0] - qb[0]) ** 2 + (qa[1] - qb[1]) ** 2; if (d < md) { md = d; ma = qa; mb = qb; }
    }
    if (Math.sqrt(md) >= touch) continue;
    let ja, jb;
    const inside = (L, Bd) => { let n = 0; for (const q of L.pts) if (pip(q, Bd.s.poly)) n++; return n; };
    if (A.kind === 'body' && B.kind === 'limb' && inside(B, A) >= 2) { ja = 0; jb = nearestIdx(B.pts, A.pts[0]); }
    else if (B.kind === 'body' && A.kind === 'limb' && inside(A, B) >= 2) { jb = 0; ja = nearestIdx(A.pts, B.pts[0]); }
    else { const m = [(ma[0] + mb[0]) / 2, (ma[1] + mb[1]) / 2]; ja = nearestIdx(A.pts, m, A.kind === 'body'); jb = nearestIdx(B.pts, m, B.kind === 'body'); }
    joints.push({ a: i, ja, b: j, jb }); deg[i]++; deg[j]++;
  }
  // torso = most "central" big solid, else longest limb
  let torso = -1, best = -1;
  pieces.forEach((p, i) => { if (p.kind === 'body') { const sc2 = p.s.area * (1 + 1.5 * deg[i]); if (sc2 > best) { best = sc2; torso = i; } } });
  if (torso < 0) pieces.forEach((p, i) => { const sc2 = p.s.len * (1 + deg[i]); if (sc2 > best) { best = sc2; torso = i; } });
  // connectivity
  const adj = pieces.map(() => []);
  for (const j of joints) { adj[j.a].push(j.b); adj[j.b].push(j.a); }
  const q = [torso]; pieces[torso].inMain = true;
  while (q.length) { const i = q.pop(); for (const n of adj[i]) if (!pieces[n].inMain) { pieces[n].inMain = true; q.push(n); } }
  // spikes
  const spikes = [];
  pieces.forEach((p, i) => {
    const cs = corners(p.s.closed ? p.s.p : p.s.p, p.s.closed).slice(0, 3);
    for (const c of cs) spikes.push([i, nearestIdx(p.pts, c, p.kind === 'body'), c]);
  });
  // render data
  for (const p of pieces) {
    if (p.kind === 'body') {
      const c = p.pts[0];
      const rel = a => a.map(q => [q[0] - c[0], q[1] - c[1]]);
      p.rel = rel(p.s.p); p.fillRel = rel(p.s.poly); p.ringRel = rel(p.pts.slice(1));
      p.decorR = p.decor.map(d => ({ color: d.color, pts: rel(d.p) }));
    } else {
      p.map = mapPts(p.s.p, p.pts);
      p.decorR = p.decor.map(d => ({ color: d.color, map: mapPts(d.p, p.pts) }));
    }
    p.tint = hexA(p.color, 0.09);
  }
  let maxY = -1e9, minY = 1e9;
  for (const p of pieces) for (let k = 0; k < p.pts.length; k++) { maxY = Math.max(maxY, p.pts[k][1] + p.r[k]); minY = Math.min(minY, p.pts[k][1] - p.r[k]); }
  const hp = Math.round(clamp(100 + ink * 0.03, 110, 240));
  const speed = clamp(1.35 - ink / 5000, 0.6, 1.3);
  const massF = clamp(0.7 + ink / 3000, 0.8, 2.2);
  const bp = { pieces, joints, torso, spikes, ink, hp, speed, massF, maxY, minY, head: torso };
  assignRoles(bp, null);
  return bp;
}
function geo(pc) {
  const s = pc.s;
  if (pc.kind === 'body') {
    const poly = s.poly, c = centroid(poly);
    const per = pathLen(poly) + dist(poly[poly.length - 1], poly[0]);
    const sp = Math.max(16, per / 18);
    let ring = resample(poly, sp, true);
    if (ring.length < 5) ring = resample(poly, Math.max(2, per / 6), true);
    pc.pts = [c].concat(ring);
    pc.r = [8].concat(ring.map(() => Math.max(8, sp * 0.55)));
    pc.geom = resample(poly, 5, true);
  } else {
    const sp = Math.max(13, s.len / 22);
    pc.pts = resample(s.p, sp, false);
    pc.r = pc.pts.map(() => 6.5);
    pc.geom = s.p.length > 1 ? resample(s.p, 5, false) : [s.p[0].slice()];
  }
  pc.c = pc.kind === 'body' ? pc.pts[0] : mean(pc.pts);
  pc.b = bbox(pc.geom.concat(pc.pts));
}
// how long and how thin a part is (principal axes of its outline)
function elong(p) {
  const G = p.geom; let mx = 0, my = 0;
  for (const q of G) { mx += q[0]; my += q[1]; } mx /= G.length; my /= G.length;
  let a = 0, b = 0, c = 0;
  for (const q of G) { const x = q[0] - mx, y = q[1] - my; a += x * x; b += x * y; c += y * y; }
  const t = (a + c) / 2, d = Math.sqrt(((a - c) / 2) ** 2 + b * b);
  return { L: 4 * Math.sqrt((t + d) / G.length), Wd: 4 * Math.sqrt(Math.max(t - d, 1e-6) / G.length) };
}
function assignRoles(bp, forced) {
  const P = bp.pieces, T = P[bp.torso];
  let head = -1;
  if (forced != null && P[forced] && P[forced].inMain) head = forced;
  else {
    let best = -1e9;
    if (!T.decor.length) P.forEach((p, i) => {   // a body with drawn-on eyes is already a face
      if (i === bp.torso || !p.inMain || p.kind !== 'body' || p.c[1] > T.c[1] - 0.15 * T.b.h) return;
      const per = pathLen(p.s.poly) + dist(p.s.poly[0], p.s.poly[p.s.poly.length - 1]);
      const round = 4 * Math.PI * p.s.area / (per * per || 1);
      if (round < 0.5) return;          // swords, spikes and wings are not heads
      if (p.c[0] < T.b.x0 - 0.15 * T.b.w || p.c[0] > T.b.x1 + 0.15 * T.b.w) return;   // a head sits on top, not out at the side (shields)
      const e = elong(p); if (e.L > 3 * e.Wd) return;
      const sc = round * 2 + (T.c[1] - p.c[1]) / SIZE;
      if (sc > best) { best = sc; head = i; }
    });
    if (head < 0) head = bp.torso;
  }
  let yMin = 1e9, yMax = -1e9;
  for (const p of P) if (p.inMain) for (const q of p.pts) { yMin = Math.min(yMin, q[1]); yMax = Math.max(yMax, q[1]); }
  const Ht = Math.max(1, yMax - yMin);
  const legs = [], arms = [], wings = [];
  let loose = 0;
  P.forEach((p, i) => {
    if (!p.inMain) { loose++; return; }
    if (i === bp.torso || i === head) return;
    let my = -1e9, mi = 0, fd = -1, fi = 0;
    p.pts.forEach((q, k) => { if (q[1] > my) { my = q[1]; mi = k; } const d = dist(q, T.c); if (d > fd) { fd = d; fi = k; } });
    if (my >= yMax - 0.25 * Ht && p.c[1] > T.c[1]) legs.push({ pc: i, tip: mi });
    else if (p.b.d >= 0.5 * T.b.d && p.c[1] < T.c[1] - 0.1 * T.b.h) wings.push({ pc: i, tip: fi });
    else arms.push({ pc: i, tip: fi });
  });
  // puppet tree from the torso: each part hangs from one parent at one pin
  const nb = P.map(() => []);
  for (const j of bp.joints) { nb[j.a].push([j.b, j.jb]); nb[j.b].push([j.a, j.ja]); }
  const parent = P.map(() => -1), pivot = P.map(() => 0), order = [bp.torso], seen = P.map(() => false);
  seen[bp.torso] = true;
  for (let qi = 0; qi < order.length; qi++) for (const [n, jn] of nb[order[qi]]) if (!seen[n] && P[n].inMain) { seen[n] = true; parent[n] = order[qi]; pivot[n] = jn; order.push(n); }
  const role = P.map(() => 'part');
  role[bp.torso] = 'torso'; if (head !== bp.torso) role[head] = 'head';
  for (const l of legs) role[l.pc] = 'leg';
  for (const l of arms) role[l.pc] = 'arm';
  // hair, hats and antennae: things sitting on top in the middle just ride along
  for (const l of arms.concat(wings)) { const q = P[l.pc]; if (q.c[1] < T.c[1] - 0.3 * T.b.h && Math.abs(q.c[0] - T.c[0]) < 0.2 * T.b.w) l.top = true; }
  for (const l of wings) { const e = elong(P[l.pc]); role[l.pc] = P[l.pc].kind === 'limb' && e.L > 5 * e.Wd ? 'arm' : 'wing'; }
  // an "arm" that carries legs or arms is really the spine (stick figures)
  for (const i of order) if (role[i] === 'arm' && order.some(k => parent[k] === i && role[k] === 'leg')) role[i] = 'spine';
  // weapons: long thin things held in a hand, or thin outlines (swords, spears, bats)
  for (const l of arms.concat(wings)) if (l.top) role[l.pc] = 'part';
  const Td = T.b.d;
  for (const i of order) {
    if (i === bp.torso || i === head) continue;
    const pr = role[parent[i]];
    if (pr === 'weapon') { role[i] = 'weapon'; continue; }
    const e = elong(P[i]), thin = e.L > 3.2 * e.Wd && e.L > 0.28 * Td;
    const outline = P[i].kind === 'body' || (P[i].s.p.length > 4 && dist(P[i].s.p[0], P[i].s.p[P[i].s.p.length - 1]) < 0.3 * P[i].b.d);
    if (thin && (pr === 'arm' || (outline && e.L > 4 * e.Wd))) role[i] = 'weapon';
    else if (pr === 'arm' && role[i] !== 'leg') role[i] = e.L > 0.3 * Td ? 'weapon' : 'part';   // shields, hammers, hands: carried by the arm
  }
  for (const i of order) if (role[i] === 'arm' && order.filter(k => parent[k] === i && role[k] === 'arm').length >= 2) role[i] = 'spine';
  const keep = (L, r) => L.filter(l => role[l.pc] === r);
  bp.parent = parent; bp.pivot = pivot; bp.order = order; bp.role = role;
  bp.head = head; bp.legs = keep(legs, 'leg'); bp.arms = keep(arms.concat(wings), 'arm'); bp.wings = keep(wings, 'wing'); bp.loose = loose;
  bp.weapons = order.filter(i => role[i] === 'weapon' && role[parent[i]] !== 'weapon');
  // googly eyes when the head has no drawn details
  const hp = P[head];
  bp.eyes = null;
  if (hp.decor.length === 0) {
    if (hp.kind === 'body') {
      const bb = bbox(hp.fillRel), r = clamp(0.15 * Math.min(bb.w, bb.h), 6, 20);
      const ey = bb.cy - 0.12 * bb.h, ex = Math.min(0.22 * bb.w, bb.w / 2 - r);
      bp.eyes = Math.min(bb.w, bb.h) < 4.5 * r ? [{ x: bb.cx, y: ey, r }] : [{ x: bb.cx - ex, y: ey, r }, { x: bb.cx + ex, y: ey, r }];
    } else bp.eyes = [{ limbEnd: true, r: 11 }];
  }
}
