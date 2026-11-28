'use strict';
// Scribble Scuffle: puppet fighters, dropped scribbles, AI, hits and knockouts. By Shoaib.

// slot: 0 = you, 1..5 = other doodles. opt: { sc: scale, x, y: world centre (props), prop: true, massF, life }
// Every drawn part is a rigid puppet piece, pinned to its parent part; poses bend the pins.
function spawn(bp, slot, n, opt) {
  opt = opt || {};
  const sc = opt.sc || 1;
  const f = {
    side: slot, bp, sc, prop: !!opt.prop, life: opt.life || 0, parts: [], main: [], cons: [], pcs: [],
    hp: bp.hp, maxHp: bp.hp, speed: bp.speed, massF: opt.massF || bp.massF,
    ko: false, stun: 0, rage: false, dance: 0, evT: 200 + Math.random() * 240, tripT: 300 + Math.random() * 300, quirks: [], qx: {}, cause: '', ox: 0, oy: 0, fric: 0.72, hitCd: 0, atkCd: 0, attackT: 0, atkDir: 1, groundT: 99, flaps: 0, phase: 0, hopT: 0, flash: 0,
    pj: false, pa: false, pend: null, cx: 0, cy: 0, vx: 0, vy: 0, top: 0, eyes: [], ai: { t: 0, i: { l: false, r: false, j: false, a: false }, stuck: 0 },
  };
  let ox, oy;
  if (opt.x != null) { ox = opt.x; oy = opt.y; }
  else { const t = n <= 2 ? (slot ? 0.72 : 0.28) : 0.1 + 0.8 * slot / (n - 1); ox = view.w * t; oy = view.gy - bp.maxY * sc - 3; }
  f.ox = ox; f.oy = oy;
  const rk = Math.max(sc, 0.75), role = bp.role || [];
  let li = 0;
  bp.pieces.forEach((pc, i) => {
    const R = f.prop ? 'prop' : role[i] || 'part', wpn = R === 'weapon';
    const ps = pc.pts.map((q, k) => ({
      x: ox + q[0] * sc, y: oy + q[1] * sc, px: ox + q[0] * sc, py: oy + q[1] * sc, r: Math.max(4.5, pc.r[k] * rk),
      im: 1 / (f.massF * (pc.kind === 'body' && k === 0 ? 2 : 1)), f, head: i === bp.head, spike: false, m: !!pc.inMain, weapon: wpn, arm: R === 'arm',
    }));
    let cx = 0, cy = 0; for (const q of pc.pts) { cx += q[0]; cy += q[1]; } cx /= pc.pts.length; cy /= pc.pts.length;
    const P = { pc, ps, kind: pc.kind, ang: 0, pose: 0, fast: false, role: R, idx: i, li: R === 'leg' ? li++ : 0,
      rest: pc.pts.map(q => [(q[0] - cx) * sc, (q[1] - cy) * sc]), rc: [cx * sc, cy * sc], parent: bp.parent ? bp.parent[i] : -1, pivot: bp.pivot ? bp.pivot[i] : 0, sub: null };
    f.pcs.push(P);
    for (const p of ps) { f.parts.push(p); if (pc.inMain) f.main.push(p); }
  });
  if (!f.main.length) f.main = f.parts.slice();
  for (const [pi, k] of bp.spikes) f.pcs[pi].ps[k].spike = true;
    // each piece's subtree (it and everything hanging off it), and the posing order from the torso out
  f.order = (bp.order || []).map(i => f.pcs[i]).filter(P => P.parent >= 0);
  for (const P of f.order) {
    const Q = f.pcs[P.parent], pv = P.pc.pts[P.pivot] || P.pc.pts[0];
    P.parentRole = Q.role; P.aRel = [pv[0] * sc - Q.rc[0], pv[1] * sc - Q.rc[1]];
  }
  for (const P of f.pcs) { const sub = [P]; for (let q = 0; q < sub.length; q++) for (const C of f.order) if (C.parent === sub[q].idx && !sub.includes(C)) sub.push(C); P.sub = sub; }
  f.torsoP = f.pcs[bp.torso] || f.pcs[0];
  f.legTips = bp.legs.map(l => f.pcs[l.pc].ps[l.tip]);
  f.armTips = bp.arms.map(l => ({ ps: f.pcs[l.pc].ps, k: l.tip }));
  f.wingTips = bp.wings.map(l => f.pcs[l.pc].ps[l.tip]);
  f.headPs = f.pcs[bp.head].ps;
  f.maxFlaps = bp.wings.length ? 3 + bp.wings.length : 0;
  f.eyes = (!f.prop && bp.eyes || []).map(() => ({ ox: 0, oy: 0, pvx: 0, pvy: 0 }));
  return f;
}
const addVel = (p, vx, vy) => { p.px -= vx; p.py -= vy; };
function measure(f) {
  let x = 0, y = 0, vx = 0, vy = 0, top = 1e9;
  for (const p of f.main) { x += p.x; y += p.y; vx += p.x - p.px; vy += p.y - p.py; if (p.y - p.r < top) top = p.y - p.r; }
  const n = f.main.length; f.cx = x / n; f.cy = y / n; f.vx = vx / n; f.vy = vy / n; f.top = top;
}
// the closest doodle still standing
function foe(f) {
  let best = null, bd = 1e18;
  for (const o of S.fighters) { if (o === f || o.ko || o.hidden) continue; const d = Math.abs(o.cx - f.cx) + Math.abs(o.cy - f.cy) * 0.5; if (d < bd) { bd = d; best = o; } }
  return best || f;
}
function control(f, I, e) {
  f.atkCd--; f.attackT--; f.hitCd--; f.flash--; f.jumpCd = (f.jumpCd || 0) - 1;
  if (f.ko) return;
  if (f.stun > 0) { f.stun--; f.fric = 0.72; f.pj = I.j; f.pa = I.a; return; }
  const dir = (I.r ? 1 : 0) - (I.l ? 1 : 0), sp = f.speed * (f.rage ? 1.25 : 1), grounded = f.groundT < 6;
  f.fric = dir ? 0.94 : 0.72;
  if (dir) {
    if (dir * f.vx < 5 * sp) for (const p of f.main) addVel(p, dir * 0.3 * sp, 0);
    if (grounded) {
      f.phase += 0.25 * sp;
      f.legTips.forEach((t, i) => { const s = Math.sin(f.phase + i * Math.PI); if (s > 0) addVel(t, dir * 0.7 * s, -1.1 * s); });
      if (!f.legTips.length && --f.hopT <= 0 && f.jumpCd <= 0) { f.hopT = 26; for (const p of f.main) addVel(p, dir * 1.4, -4.5); }
    }
  }
  if (I.j && !f.pj) {
    if (grounded && f.jumpCd <= 0) { for (const p of f.main) addVel(p, 0, -11); f.flaps = f.maxFlaps; f.groundT = 99; f.jumpCd = 70; SFX.boing(); }
    else if (f.flaps > 0 && f.groundT < 150) {
      f.flaps--;
      for (const p of f.main) { const vy = p.y - p.py; p.py = p.y - (Math.min(vy, 0) * 0.5 - 7); }
      for (const t of f.wingTips) addVel(t, 0, 9);
      SFX.flap();
    }
  }
  if (I.a && !f.pa && f.atkCd <= 0 && e !== f) {
    f.atkCd = f.rage ? 26 : 45; f.attackT = 18; f.hitDone = false; if (f.onAttack) f.onAttack(f);
    const td = Math.sign(e.cx - f.cx) || (f.side ? -1 : 1);
    f.atkDir = td;
    for (const p of f.main) addVel(p, td * 4 * sp, grounded ? -2.5 : 0);
    if (!f.armTips.length && !f.bp.weapons.length) for (const p of f.headPs) addVel(p, td * 6, -1);
    SFX.whoosh();
  }
  f.pj = I.j; f.pa = I.a;
}
function botInput(f, e) {
  const ai = f.ai;
  if (--ai.t > 0) return ai.i;
  ai.t = 5 + (Math.random() * 6 | 0);
  const dx = e.cx - f.cx, d = Math.abs(dx), I = { l: false, r: false, j: false, a: false };
  if (e === f) { ai.i = I; return I; }
  if (d > 150) { if (dx > 0) I.r = true; else I.l = true; }
  else if (d < 70 && Math.random() < 0.3) { if (dx > 0) I.l = true; else I.r = true; }
  else if (Math.random() < 0.5) { if (dx > 0) I.r = true; else I.l = true; }
  if (d < 240 && f.atkCd <= 0 && Math.random() < 0.3) I.a = true;
  if (Math.abs(f.vx) < 0.4 && (I.l || I.r) && f.groundT < 6 && f.legTips.length) ai.stuck++; else ai.stuck = 0;
  if (ai.stuck > 6 || Math.random() < 0.025) { I.j = true; ai.stuck = 0; }
  if (f.groundT > 6 && f.maxFlaps && e.cy < f.cy - 40 && Math.random() < 0.5) I.j = !ai.i.j;
  ai.i = I; return I;
}
// pin each part to the exact spot on its parent where it was drawn (both sides move, by weight)
function attach(f) {
  for (const P of f.order) {
    const Q = f.pcs[P.parent], qs = Q.ps;
    let cx = 0, cy = 0; for (const p of qs) { cx += p.x; cy += p.y; } cx /= qs.length; cy /= qs.length;
    const c = Math.cos(Q.ang), s = Math.sin(Q.ang), pv = P.ps[P.pivot] || P.ps[0];
    const ex = cx + P.aRel[0] * c - P.aRel[1] * s - pv.x, ey = cy + P.aRel[0] * s + P.aRel[1] * c - pv.y;
    const mp = P.ps.length, mq = qs.length * (Q.kind === 'body' ? 2 : 1), wp = mq / (mp + mq), wq = 1 - wp;
    for (const p of P.ps) { p.x += ex * wp; p.y += ey * wp; }
    for (const p of qs) { p.x -= ex * wq; p.y -= ey * wq; }
  }
}
const wrapA = a => a > Math.PI ? a - 2 * Math.PI : a < -Math.PI ? a + 2 * Math.PI : a;
// snap a piece back to its drawn shape (best-fit rotation), so lines never go floppy
function rigid(P) {
  const ps = P.ps, n = ps.length, R = P.rest;
  let cx = 0, cy = 0;
  for (const p of ps) { cx += p.x; cy += p.y; }
  cx /= n; cy /= n;
  let num = 0, den = 0;
  for (let i = 0; i < n; i++) { const x = ps[i].x - cx, y = ps[i].y - cy; num += R[i][0] * y - R[i][1] * x; den += R[i][0] * x + R[i][1] * y; }
  const a = n > 1 ? Math.atan2(num, den) : P.ang, c = Math.cos(a), s = Math.sin(a);
  P.ang = a;
  for (let i = 0; i < n; i++) { const p = ps[i]; p.x = cx + R[i][0] * c - R[i][1] * s; p.y = cy + R[i][0] * s + R[i][1] * c; }
}
function turn(list, ox, oy, d) {
  const c = Math.cos(d), s = Math.sin(d);
  for (const P of list) { P.ang += d; for (const p of P.ps) { const x = p.x - ox, y = p.y - oy; p.x = ox + x * c - y * s; p.y = oy + x * s + y * c; } }
}
// what each part should be doing this step: walk cycle, wind-up and strike, idle sway, flapping
function animate(f) {
  const t = S.frame, moving = Math.abs(f.vx) > 0.5 && f.groundT < 6, sw = f.attackT > 0 ? 18 - f.attackT : -1, d = f.atkDir;
  for (const P of f.order) {
    let pose = 0, fast = false;
    if (P.role === 'leg') pose = moving ? Math.sin(f.phase + P.li * Math.PI) * 0.5 : 0;
    else if (P.role === 'arm' || (P.role === 'weapon' && P.parentRole !== 'arm' && P.parentRole !== 'weapon')) {
      if (sw >= 0) { fast = true; pose = sw < 6 ? -d * 0.9 * sw / 6 : sw < 12 ? d * 1.7 : d * 1.7 * f.attackT / 6; }
      else pose = Math.sin(t * 0.07 + P.idx) * 0.12 + (moving ? Math.sin(f.phase + P.idx) * 0.25 : 0);
    } else if (P.role === 'wing') pose = f.groundT > 6 ? Math.sin(t * 0.45 + P.idx) * 0.7 : Math.sin(t * 0.05 + P.idx) * 0.1;
    else if (P.role === 'head') pose = moving ? Math.sin(f.phase * 2) * 0.06 : 0;
    if (f.dance > 0) pose += Math.sin(t * 0.3 + P.idx) * 0.5;
    P.pose = pose; P.fast = fast;
  }
}
// bend each pin toward its pose, then keep the whole doodle standing up
function pose(f) {
  const loose = f.stun > 0, M = f.main;
  let bx = 0, by = 0; for (const p of M) { bx += p.x; by += p.y; }
  for (const P of f.order) {
    const Q = f.pcs[P.parent], piv = P.ps[P.pivot] || P.ps[0];
    const err = wrapA(wrapA(P.ang - Q.ang) - P.pose), k = loose ? 0.04 : P.role === 'leg' ? 0.3 : 0.22, cl = P.fast ? 0.075 : 0.045;
    const dd = clamp(-err * k, -cl, cl);
    if (Math.abs(dd) > 1e-5) turn(P.sub, piv.x, piv.y, dd);
  }
  // posing is internal: it must never move the doodle as a whole (that made doodles fly off)
  let ax = 0, ay = 0; for (const p of M) { ax += p.x; ay += p.y; }
  const sx = (bx - ax) / M.length, sy = (by - ay) / M.length;
  if (sx || sy) for (const p of M) { p.x += sx; p.y += sy; }
  const T = f.torsoP, ku = loose ? 0.004 : f.groundT < 6 ? 0.035 : 0.012, du = clamp(-wrapA(T.ang) * ku, -0.03, 0.03);
  if (Math.abs(du) > 1e-5) {
    let cx = 0, cy = 0; for (const p of f.main) { cx += p.x; cy += p.y; } cx /= f.main.length; cy /= f.main.length;
    turn(f.pcs.filter(P => P.pc.inMain), cx, cy, du);
  }
}
function solve(c) {
  const a = c.a, b = c.b;
  let dx = b.x - a.x, dy = b.y - a.y;
  const d = Math.sqrt(dx * dx + dy * dy) || 1e-6, w = a.im + b.im;
  const k = (d - c.rest) / (d * w) * c.k;
  dx *= k; dy *= k;
  a.x += dx * a.im; a.y += dy * a.im; b.x -= dx * b.im; b.y -= dy * b.im;
}
function bounds(f) {
  const gy = view.gy, wR = view.w;
  for (const p of f.parts) {
    if (p.y > gy - p.r) { p.y = gy - p.r; p.px = p.x - (p.x - p.px) * f.fric; if (p.m) f.touch = true; }
    if (p.x < p.r) { const vx = p.x - p.px; p.x = p.r; p.px = p.x + vx * 0.4; }
    else if (p.x > wR - p.r) { const vx = p.x - p.px; p.x = wR - p.r; p.px = p.x + vx * 0.4; }
    if (p.y < p.r + 10) { p.y = p.r + 10; if (p.py < p.y) p.py = p.y; }
  }
}
function boxOf(e) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const p of e.parts) { if (p.x < x0) x0 = p.x; if (p.x > x1) x1 = p.x; if (p.y < y0) y0 = p.y; if (p.y > y1) y1 = p.y; }
  e.bb = [x0 - 20, y0 - 20, x1 + 20, y1 + 20];
}
function collidePair(A, B, measureHits) {
  const ba = A.bb, bb = B.bb;
  if (ba[0] > bb[2] || bb[0] > ba[2] || ba[1] > bb[3] || bb[1] > ba[3]) return;
  const scoring = measureHits && !(A.prop && B.prop);
  for (const a of A.parts) {
    if (a.x < bb[0] || a.x > bb[2] || a.y < bb[1] || a.y > bb[3]) continue;
    for (const b of B.parts) {
      const dx = a.x - b.x, dy = a.y - b.y, rr = a.r + b.r, d2 = dx * dx + dy * dy;
      if (d2 >= rr * rr || d2 < 1e-8) continue;
      const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, pen = rr - d, wa = a.im / (a.im + b.im);
      if (scoring) {
        const avx = a.x - a.px, avy = a.y - a.py, bvx = b.x - b.px, bvy = b.y - b.py;
        const rel = (bvx - avx) * nx + (bvy - avy) * ny;
        if (rel > 5) {
          if (avx * avx + avy * avy > bvx * bvx + bvy * bvy) hit(a, b, rel); else hit(b, a, rel);
        }
      }
      a.x += nx * pen * wa; a.y += ny * pen * wa; b.x -= nx * pen * (1 - wa); b.y -= ny * pen * (1 - wa);
    }
  }
}
// a solid body's inside is solid too: thin limbs that slip between its outline points get pushed back out
function pushOut(A, B) {
  for (const P of A.pcs) {
    if (P.kind !== 'body' || P.ps.length < 4) continue;
    const ring = P.ps, n = ring.length;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 1; i < n; i++) { const p = ring[i]; if (p.x < x0) x0 = p.x; if (p.x > x1) x1 = p.x; if (p.y < y0) y0 = p.y; if (p.y > y1) y1 = p.y; }
    for (const q of B.parts) {
      if (q.x < x0 || q.x > x1 || q.y < y0 || q.y > y1) continue;
      let inside = false;
      for (let i = 1, j = n - 1; i < n; j = i++) { const a = ring[i], b = ring[j]; if ((a.y > q.y) !== (b.y > q.y) && q.x < (b.x - a.x) * (q.y - a.y) / (b.y - a.y) + a.x) inside = !inside; }
      if (!inside) continue;
      let bd = 1e18, bx = 0, by = 0;
      for (let i = 1; i < n; i++) {
        const a = ring[i], b = ring[i === n - 1 ? 1 : i + 1], dx = b.x - a.x, dy = b.y - a.y, L = dx * dx + dy * dy || 1;
        const t = clamp(((q.x - a.x) * dx + (q.y - a.y) * dy) / L, 0, 1), ex = a.x + dx * t, ey = a.y + dy * t, d = (q.x - ex) ** 2 + (q.y - ey) ** 2;
        if (d < bd) { bd = d; bx = ex; by = ey; }
      }
      const c = ring[0], ox = bx - c.x, oy = by - c.y, ol = Math.hypot(ox, oy) || 1;
      const tx = bx + ox / ol * q.r - q.x, ty = by + oy / ol * q.r - q.y, w = q.im / (q.im + c.im);
      q.x += tx * w; q.y += ty * w;
      const k = (1 - w) / n; for (const p of ring) { p.x -= tx * k; p.y -= ty * k; }
    }
  }
}
function collide(measureHits) {
  const E = S.ents;
  for (const e of E) boxOf(e);
  for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length; j++) {
    if (E[i].hidden || E[j].hidden) continue;
    collidePair(E[i], E[j], measureHits);
    if (E[i].ko || E[j].ko) continue;
    pushOut(E[i], E[j]); pushOut(E[j], E[i]);
  }
}
function hit(att, tgt, rel) {
  const fa = att.f, ft = tgt.f;
  if (ft.prop || ft.ko || fa.ko) return;
  let dmg;
  if (fa.prop) {   // a dropped scribble landing on someone (your own drops hurt you too)
    if (rel < 7) return;
    dmg = Math.min(30, (rel - 5) * 1.3 * Math.sqrt(fa.massF) * (tgt.head ? 1.4 : 1));
  } else {
    if (rel < THR) return;
    const swing = fa.attackT > 0 && !fa.hitDone;
    if (!swing && rel < 22) return;
    dmg = (swing ? 0.55 : 0.45) * (2 + (rel - THR) * 0.7) * Math.sqrt(fa.massF) * (att.spike ? 1.5 : 1) * (att.weapon ? 1.3 : 1) * (tgt.head ? 1.6 : 1) * (att.head && fa.qx.bighead ? 1.4 : 1) * (!swing && fa.qx.chonk ? 1.6 : 1);
    dmg = Math.min(dmg, 18);
  }
  if (!ft.pend || dmg > ft.pend.dmg) ft.pend = { dmg, att: fa, prop: fa.prop, kind: fa.kindName, x: (att.x + tgt.x) / 2, y: (att.y + tgt.y) / 2, spike: (att.spike || att.weapon) && !fa.prop, head: tgt.head, dir: Math.sign(tgt.x - att.x) || 1 };
}
const WORDS = ['BONK!', 'WHAM!', 'BOOP!', 'SPLAT!', 'POW!', 'THWACK!', 'BOING!', 'OOF!'];
function applyHits() {
  for (const f of S.fighters) {
    const h = f.pend; f.pend = null;
    if (!h || f.hitCd > 0 || f.ko || S.over) continue;
    const dmg = Math.round(h.dmg);
    if (dmg < 1) continue;
    if (f.qx.lucky && Math.random() < 0.2) { f.hitCd = 20; say(f, 'missed me!', 36); comment(pick(COMM.lucky), 2); continue; }
    f.hp = Math.max(0, f.hp - dmg); f.lastHit = h; f.cause = h.prop ? 'prop' : 'hit'; f.hitCd = 20; f.flash = 5; h.att.hitDone = true;
    const air = f.groundT > 6;   // no juggling: hits in the air only push sideways
    for (const p of f.main) addVel(p, h.dir * Math.min(9, dmg * 0.22), air ? 0 : -Math.min(4, 1 + dmg * 0.1));
    const big = dmg >= 14;
    addFx(h.x, h.y - 20, (h.head ? 'HEADSHOT! ' : h.spike ? 'STAB! ' : '') + (big ? pick(WORDS) : '') + ' -' + dmg, big ? 58 : 40, TEAM[h.att.side] || INK, 45);
    stars(h.x, h.y, big ? 10 : 5);
    S.shake = Math.min(18, S.shake + dmg * 0.6); S.hitStop = Math.max(S.hitStop || 0, big ? 6 : 2);
    SFX.bonk(dmg);
    if (h.prop) comment(pick(COMM.propHit), 3);
    else if (h.head) comment(pick(COMM.head), 2);
    else if (big) comment(pick(COMM.big), 2);
    if (f.hp <= 0) knockOut(f);
  }
}
function knockOut(f) {
  if (f.ko) return;
  f.ko = true; f.hp = 0;

  for (const P of f.pcs) { const vx = rnd(-9, 9), vy = rnd(-14, -6); for (const p of P.ps) addVel(p, vx, vy); }
  S.koOrder.push(f.side);
  const alive = S.fighters.filter(x => !x.ko);
  if (alive.length <= 1) {
    addFx(view.w / 2, view.h * 0.35, 'K.O.!', 120, INK, 110);
    S.shake = 26; SFX.ko();
    comment(pick(COMM.ko), 5);
    endRound(alive.length ? alive[0].side : -2);
  } else {
    addFx(f.cx, Math.max(90, f.top - 30), 'K.O.!', 64, INK, 80);
    SFX.ko(); S.shake = 14;
    comment((f.side === 0 ? 'you\'re out! ' : nameOf(f.side) + ' is out! ') + alive.length + ' doodles left', 4);
  }
}
// banana peels: a flat scribble on the ground
function peelTick() {
  for (const pl of S.peels) {
    pl.life--;
    for (const f of S.fighters) {
      if (f.ko || pl.hit.has(f) || f.groundT > 4 || Math.abs(f.vx) < 0.6) continue;
      if (f.cx < pl.x0 - 15 || f.cx > pl.x1 + 15) continue;
      pl.hit.add(f); f.stun = 48;
      const d = Math.sign(f.vx) || 1;
      for (const p of f.headPs) addVel(p, d * 7, -2);
      for (const t of f.legTips) addVel(t, d * 4, -7);
      for (const p of f.main) addVel(p, 0, -4);
      say(f, 'whoa!', 40); SFX.boing();
      comment(pick(COMM.peel), 3);
    }
  }
  S.peels = S.peels.filter(p => p.life > 0);
}
function step() {
  const F = S.fighters;
  S.props = S.props.filter(p => p.life > 0);
  const E = S.ents = F.concat(S.props);
  for (const f of E) { measure(f); f.touch = false; }
  if (S.mode === 'fight') {
    for (const f of F) { const e = f.ko ? f : foe(f); control(f, f.ko ? NOI : aiInput(f, e), e); if (!f.ko) quirkTick(f, e); }
    peelTick();
  } else for (const f of F) { f.atkCd--; f.attackT--; f.hitCd--; f.flash--; }
  for (const p of S.props) p.life--;
  // what goes up must come down: long air time pulls harder, and nothing launches faster than a jump
  for (const f of F) {
    if (f.ko) continue;
    const gx = f.groundT > 90 ? G * 1.2 : 0, cap = f.vy < -11.5 ? -11.5 - f.vy : 0;
    if (gx || cap) for (const p of f.parts) p.py -= gx + cap;
  }
  for (const f of E) for (const p of f.parts) {
    let vx = (p.x - p.px) * 0.995, vy = (p.y - p.py) * 0.995;
    const v2 = vx * vx + vy * vy; if (v2 > 1600) { const s = 40 / Math.sqrt(v2); vx *= s; vy *= s; }
    p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + G;
  }
  for (const f of F) if (!f.ko) animate(f);
  for (let it = 0; it < 8; it++) {
    for (const f of E) { if (!f.ko && !f.prop) { attach(f); pose(f); } for (const P of f.pcs) rigid(P); }
    if (it === 3 || it === 7) { collide(it === 3); for (const f of E) bounds(f); }
  }
  for (const f of E) f.groundT = f.touch ? 0 : f.groundT + 1;
  // nobody gets to stand on someone's head for long: slide off sideways
  for (const f of F) {
    if (f.ko || f.groundT < 20 || Math.abs(f.vy) > 1.5) continue;
    for (const o of F) if (o !== f && !o.ko && Math.abs(o.cx - f.cx) < 90 && o.cy > f.cy) { const d = Math.sign(f.cx - o.cx) || (f.side ? 1 : -1); for (const p of f.main) addVel(p, d * 0.6, 0); break; }
  }
  applyHits();
  for (const f of F) for (const e of f.eyes) { e.ox *= 0.86; e.oy *= 0.86; }
}

const NOI = { l: false, r: false, j: false, a: false };
