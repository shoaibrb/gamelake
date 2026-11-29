'use strict';
// Scribble Scuffle: pencil-style rendering. By Shoaib.

function addFx(x, y, txt, size, color, life) { S.fx.push({ x: clamp(x, size * 2.6, view.w - size * 2.6), y, vy: -1.2, txt, size, color, t: 0, life, rot: rnd(-0.15, 0.15) }); }
function stars(x, y, n) { for (let i = 0; i < n; i++) { const a = rnd(0, Math.PI * 2), s = rnd(3, 9); S.fx.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, star: true, t: 0, life: rnd(20, 34), rot: rnd(0, 6) }); } }
function updFx() {
  for (const e of S.fx) { e.t++; if (e.star) { e.x += e.vx; e.y += e.vy; e.vy += 0.4; e.rot += 0.2; } else { e.y += e.vy; e.vy *= 0.95; } }
  S.fx = S.fx.filter(e => e.t < e.life);
}

/* ---------------- sketch helpers ---------------- */
function pathPts(pts, closed) {
  g.beginPath();
  g.moveTo(pts[0][0], pts[0][1]);
  if (pts.length === 1) g.lineTo(pts[0][0] + 0.01, pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  if (closed) g.closePath();
}
function pathMap(ps, map, sc) {
  sc = sc || 1;
  g.beginPath();
  for (let i = 0; i < map.length; i++) {
    const m = map[i], lx = m.lx * sc, ly = m.ly * sc; let x, y;
    if (m.k < 0 || ps.length < 2) { x = ps[0].x + lx; y = ps[0].y + ly; }
    else {
      const a = ps[m.k], b = ps[m.k + 1], dx = b.x - a.x, dy = b.y - a.y, L = Math.sqrt(dx * dx + dy * dy) || 1e-6, ux = dx / L, uy = dy / L;
      x = a.x + ux * lx - uy * ly; y = a.y + uy * lx + ux * ly;
    }
    if (i) g.lineTo(x, y); else { g.moveTo(x, y); if (map.length === 1) g.lineTo(x + 0.01, y); }
  }
}
// wobbly pencil line between two points, stable per seed
function skLine(x0, y0, x1, y1, r, amp) {
  const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / 28)), nx = -(y1 - y0) / (L || 1), ny = (x1 - x0) / (L || 1);
  g.moveTo(x0 + (r() - 0.5) * amp, y0 + (r() - 0.5) * amp);
  for (let i = 1; i <= n; i++) { const t = i / n, o = (r() - 0.5) * amp; g.lineTo(x0 + (x1 - x0) * t + nx * o, y0 + (y1 - y0) * t + ny * o); }
}
function skRect(x, y, w, h, seed, color, lw) {
  const r = srand(seed);
  g.strokeStyle = color; g.lineCap = 'round'; g.lineJoin = 'round';
  for (let pass = 0; pass < 2; pass++) {
    g.lineWidth = pass ? lw * 0.5 : lw; g.globalAlpha = pass ? 0.5 : 1;
    const o = pass ? 2.5 : 0;
    g.beginPath();
    skLine(x - 3 + o, y + o, x + w + 4, y - 1 + o, r, 2.2);
    skLine(x + w + o, y - 3, x + w + 1 - o, y + h + 3, r, 2.2);
    skLine(x + w + 3, y + h - o, x - 2, y + h + 1, r, 2.2);
    skLine(x + 1 - o, y + h + 3, x - 1 + o, y - 3, r, 2.2);
    g.stroke();
  }
  g.globalAlpha = 1;
}
function skCircle(cx, cy, rx, ry, seed, color, lw) {
  const r = srand(seed);
  g.strokeStyle = color; g.lineWidth = lw; g.lineCap = 'round';
  g.beginPath();
  const a0 = r() * 6, n = 40;
  for (let i = 0; i <= n + 6; i++) {
    const a = a0 + i / n * Math.PI * 2, k = 1 + (r() - 0.5) * 0.06 + i * 0.002;
    const x = cx + Math.cos(a) * rx * k, y = cy + Math.sin(a) * ry * k;
    i ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.stroke();
}
function hatch(x, y, w, h, color, gap, lw) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.strokeStyle = color; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath();
  for (let s = x - h; s < x + w + h; s += gap) { g.moveTo(s, y + h + 2); g.lineTo(s + h + 4, y - 2); }
  g.stroke(); g.restore();
}
function text(t, x, y, size, color, align, halo) {
  g.font = `${size}px ${FONT}`; g.textAlign = align || 'center';
  if (halo) { g.lineWidth = Math.max(3, size / 6); g.strokeStyle = PAPER; g.lineJoin = 'round'; g.strokeText(t, x, y); }
  g.fillStyle = color; g.fillText(t, x, y);
}
function starPath(x, y, r, rot) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2 + (rot || 0), rr = i & 1 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); }
function drawEye(x, y, r, ox, oy) {
  g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 2.5;
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.stroke();
  const m = r * 0.45, l = Math.hypot(ox, oy) || 1, s = Math.min(1, m / l);
  g.fillStyle = INK; g.beginPath(); g.arc(x + ox * s, y + oy * s, r * 0.5, 0, Math.PI * 2); g.fill();
}

/* ---------------- rendering ---------------- */
function fighterBody(f) {
  const bp = f.bp, sc = f.sc, lw = LW / sc;
  f.pcs.forEach((P, pi) => {
    const pc = P.pc;
    if (P.kind === 'body') {
      const c = P.ps[0]; let num = 0, den = 0;
      for (let k = 1; k < P.ps.length; k++) { const r0 = pc.ringRel[k - 1], rx = P.ps[k].x - c.x, ry = P.ps[k].y - c.y; num += r0[0] * ry - r0[1] * rx; den += r0[0] * rx + r0[1] * ry; }
      const ang = Math.atan2(num, den); P.ang = ang;
      g.save(); g.translate(c.x, c.y); g.rotate(ang); if (sc !== 1) g.scale(sc, sc);
      pathPts(pc.fillRel, true); hatchFill(pc.fb || (pc.fb = bbox(pc.fillRel)), pc.color);
      pathPts(pc.rel, pc.s.closed); g.strokeStyle = pc.color; g.lineWidth = lw; g.stroke();
      g.lineWidth = lw * 0.75;
      for (const d of pc.decorR) { pathPts(d.pts, false); g.strokeStyle = d.color; g.stroke(); }
      if (pi === bp.head && f.eyes.length && !bp.eyes[0].limbEnd) {
        const cs = Math.cos(-ang), sn = Math.sin(-ang);
        bp.eyes.forEach((e, i) => { const st = f.eyes[i]; const gx = st.ox, gy = st.oy + e.r; drawEye(e.x, e.y, e.r, gx * cs - gy * sn, gx * sn + gy * cs); });
      }
      g.restore();
    } else {
      pathMap(P.ps, pc.map, sc); g.strokeStyle = pc.color; g.lineWidth = LW; g.stroke();
      g.lineWidth = LW * 0.75;
      for (const d of pc.decorR) { pathMap(P.ps, d.map, sc); g.strokeStyle = d.color; g.stroke(); }
      if (pi === bp.head && f.eyes.length && bp.eyes[0].limbEnd) { const p = P.ps[0], st = f.eyes[0], er = 11 * Math.max(sc, 0.7); drawEye(p.x, p.y - er - 1, er, st.ox, st.oy + er); }
    }
  });
}
function drawFighter(f) {
  g.lineCap = 'round'; g.lineJoin = 'round';
  if (f.prop) { g.globalAlpha = clamp(f.life / 60, 0, 1); fighterBody(f); g.globalAlpha = 1; return; }
  if (f.flash > 0) { g.save(); g.globalAlpha = 0.3; g.translate(rnd(-7, 7), rnd(-5, 5)); fighterBody(f); g.restore(); }
  fighterBody(f);
  if (!f.eyes.length) return;
  const hc = f.headPs[0], vx = hc.x - hc.px, vy = hc.y - hc.py;
  for (const e of f.eyes) { e.ox -= (vx - e.pvx) * 1.6; e.oy -= (vy - e.pvy) * 1.6; e.pvx = vx; e.pvy = vy; }
}
function drawGround() {
  g.strokeStyle = PENCIL; g.globalAlpha = 0.55; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath();
  for (const [x, y, l] of hatchPts) { g.moveTo(x, y); g.lineTo(x - l * 0.7, y + l); }
  g.stroke(); g.globalAlpha = 1;
  g.strokeStyle = INK; g.lineWidth = 3.6; g.lineJoin = 'round';
  g.beginPath(); groundPts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke();
  g.lineWidth = 2; g.globalAlpha = 0.5; g.beginPath(); groundPts.forEach((q, i) => i ? g.lineTo(q[0] + 3, q[1] + 4) : g.moveTo(q[0] + 3, q[1] + 4)); g.stroke(); g.globalAlpha = 1;
}
// opponent being sketched in, stroke by stroke
function sketchIn(f, prog) {
  if (!f.strokeList) {
    f.strokeList = []; let tot = 0;
    for (const pc of f.bp.pieces) {
      const add = (p, color, closed, w) => { const pts = closed ? p.concat([p[0]]) : p, L = pathLen(pts); f.strokeList.push({ pts, color, L, w }); tot += L; };
      add(pc.s.p, pc.color, pc.s.closed, LW);
      for (const d of pc.decor) add(d.p, d.color, false, LW * 0.75);
    }
    f.inkTotal = tot;
  }
  g.save(); g.translate(f.ox, f.oy); g.scale(f.sc, f.sc); g.lineCap = 'round'; g.lineJoin = 'round';
  let budget = f.inkTotal * prog, tip = null;
  for (const s of f.strokeList) {
    if (budget <= 0) break;
    g.strokeStyle = s.color; g.lineWidth = s.w / f.sc; g.beginPath(); g.moveTo(s.pts[0][0], s.pts[0][1]);
    let used = 0;
    for (let i = 1; i < s.pts.length; i++) {
      const seg = dist(s.pts[i - 1], s.pts[i]);
      if (used + seg > budget) { const t = (budget - used) / seg, a = s.pts[i - 1], b = s.pts[i]; tip = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; g.lineTo(tip[0], tip[1]); used = budget; break; }
      used += seg; g.lineTo(s.pts[i][0], s.pts[i][1]);
    }
    if (s.pts.length === 1) g.lineTo(s.pts[0][0] + 0.01, s.pts[0][1]);
    g.stroke(); budget -= s.L;
  }
  if (tip) { // the pencil doing the drawing
    g.save(); g.translate(tip[0], tip[1]); g.scale(1 / f.sc, 1 / f.sc); g.rotate(-0.6);
    g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(10, -18); g.lineTo(18, -14); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.rect(10, -78, 9, 62); g.fill(); g.stroke();
    g.restore();
  }
  g.restore();
}
function introLabels(f, a, title) {
  if (a <= 0) return;
  g.globalAlpha = Math.min(1, a);
  if (S.fighters.length > 2) {
    const y = Math.max((HH + 150 - view.oy) / view.s, f.top - 22);
    text(f.bp.hp + ' HP', f.cx, y, 34, TEAM[f.side], 'center', true);
    text(nmT(S.tags[f.side]), f.cx, y - 34, 24, PENCIL, 'center', true);
    g.globalAlpha = 1; return;
  }
  const x = f.cx, minY = (110 + HH - view.oy) / view.s + (title ? 44 : 0);
  const lines = f.quirks.map(q => q[1]);
  let y = Math.max(minY + 46 + lines.length * 28, f.top - 24 - lines.length * 28);
  const hy = y - lines.length * 28 - 14;
  if (title) text(title, x, hy - 50, 36, TEAM[f.side], 'center', true);
  text(f.bp.hp + ' HP', x, hy, 48, TEAM[f.side], 'center', true);
  lines.forEach((l, i) => text('· ' + tr(l) + ' ·', x, y - (lines.length - 1 - i) * 28, 26, PENCIL, 'center', true));
  g.globalAlpha = 1;
}
function drawWorld() {
  const s = view.s;
  const sx = S.shake ? rnd(-S.shake, S.shake) : 0, sy = S.shake ? rnd(-S.shake, S.shake) : 0;
  g.setTransform(DPR * s, 0, 0, DPR * s, (sx + view.ox) * DPR, (sy + view.oy) * DPR);
  drawGround();
  drawPeels();
  for (const f of S.fighters) if (!f.hidden) drawFighter(f);
  for (const p of S.props) drawFighter(p);
  if (S.mode === 'intro') {
    const F = S.fighters, t = S.introT, party = F.length > 2;
    introLabels(F[ME], (t - 0.3) * 3);
    for (let i = 0; i < F.length; i++) {
      if (i === ME) continue;
      const O = F[i];
      if (O.hidden) sketchIn(O, clamp((t - 1.0) / 1.5, 0, 1));
      if (t > 2.5) { O.hidden = false; introLabels(O, (t - 2.5) * 3, party ? '' : S.boss ? Lx('bossIs', { n: nmT(S.names[1]) }) : Lx('itsX', { n: nmT(S.names[i]) })); }
    }
  }
  // name tags with a little hand-drawn arrow
  const showTags = S.mode === 'fight' || S.mode === 'ko', ts = S.fighters.length > 2 ? 23 : 28;
  if (showTags) for (const f of S.fighters) {
    if (f.ko) continue;
    const t = nmT(S.tags[f.side]);
    const y = Math.max((HH + (S.fighters.length > 3 && W < 520 ? 120 : 80) - view.oy) / view.s, f.top - 34);
    text(t, f.cx, y, ts, TEAM[f.side], 'center', true);
    g.strokeStyle = TEAM[f.side]; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath();
    g.moveTo(f.cx - 2, y + 6); g.quadraticCurveTo(f.cx + 5, y + 14, f.cx, y + 22); g.moveTo(f.cx - 6, y + 16); g.lineTo(f.cx, y + 23); g.lineTo(f.cx + 6, y + 17); g.stroke();
  }
  for (const e of S.fx) {
    const a = 1 - e.t / e.life;
    g.globalAlpha = Math.max(0, a);
    if (e.star) { g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 2.5; starPath(e.x, e.y, 8, e.rot); g.fill(); g.stroke(); g.globalAlpha = 1; continue; }
    g.save(); g.translate(e.x, e.y); g.rotate(e.rot);
    const sc = Math.min(1, e.t / 6) * (1 + 0.15 * Math.sin(e.t * 0.5) * a);
    g.scale(sc, sc);
    text(tr(e.txt), 0, 0, e.size, e.color, 'center', true);
    g.restore(); g.globalAlpha = 1;
  }
}
function drawPeels() {
  for (const pl of S.peels) {
    g.globalAlpha = clamp(pl.life / 60, 0, 1);
    g.strokeStyle = pl.color; g.lineWidth = LW; g.lineCap = 'round'; g.lineJoin = 'round';
    pathPts(pl.pts, false); g.stroke();
    text(Lx('bananaPeel'), (pl.x0 + pl.x1) / 2, view.gy + 34, 20, PENCIL, 'center', true);
    g.globalAlpha = 1;
  }
}
// the commentator, scribbling in the band under the ground line
function drawComment() {
  const c = S.comm; if (!c) return;
  const a = clamp(Math.min(c.t / 8, (190 - c.t) / 30), 0, 1);
  if (a <= 0) return;
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  const y = Math.min(H - 16, (view.gy + 64) * view.s + view.oy);
  g.globalAlpha = a;
  text('\u201c' + tr(c.txt) + '\u201d', W / 2, y, W < 520 ? 21 : 26, INK, 'center', true);
  g.globalAlpha = 1;
}
function drawFightExtras() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  const c = S.scribCur;
  if (c && c.pts.length) { g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 4.2; g.strokeStyle = c.color; pathPts(c.pts, false); g.stroke(); }
  if (S.mode === 'fight' && S.scrib > 0 && !S.comm) text(Lx('scribLeft', { n: S.scrib }), W / 2, Math.min(H - 14, (view.gy + 64) * view.s + view.oy), W < 520 ? 17 : 20, PENCIL, 'center', true);
}
function winsText() { return Lx('winsLine', { a: S.wins[0], b: S.wins[1] }); }
function drawHud() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (S.fighters.length > 2) return drawPartyHud();
  const top = HH + 2, mid = CW < 520 ? 92 : 130, bw = (CW - mid - 32) / 2, bh = 22, by = top + 30;
  for (const f of S.fighters) {
    const rt = f.side !== ME, x = rt ? CW - 16 - bw : 16, hpShown = S.mode === 'intro' && f.hidden ? 0 : f.hp;
    const ratio = clamp(hpShown / f.maxHp, 0, 1), col = TEAM[f.side];
    text(nmT(S.names[f.side]), rt ? x + bw : x, top + 22, CW < 520 ? 21 : 25, col, rt ? 'right' : 'left', false);
    const fw = bw * ratio;
    if (fw > 0.5) hatch(rt ? x + bw - fw : x, by, fw, bh, col, 6, 2.2);
    skRect(x, by, bw, bh, 17 + f.side * 31, INK, 2.5);
    if (hpShown > 0) text(Math.ceil(f.hp) + ' HP', x + bw / 2, by + bh - 4, 19, INK, 'center', true);
  }
  text(S.mode === 'intro' ? String(ROUND_TIME) : String(Math.max(0, Math.ceil(S.clock))), CW / 2, top + 34, 40, INK, 'center', false);
  if (NET.on) return;
  if (W >= 520) text(winsText(), CW / 2, top + 56, 17, PENCIL, 'center', false);
  else text(winsText(), CW / 2, by + bh + 22, 17, PENCIL, 'center', true);
}
function drawPartyHud() {
  const F = S.fighters, n = F.length, top = HH + 2, rows = CW < 520 && n > 3 ? 2 : 1, cols = Math.ceil(n / rows), gap = 10;
  const bw = (CW - 32 - gap * (cols - 1)) / cols, bh = 14, fs = CW < 520 ? 16 : 19;
  F.forEach((f, i) => {
    const r = (i / cols) | 0, c = i % cols, x = 16 + c * (bw + gap), by = top + 26 + r * 40;
    const hpShown = S.mode === 'intro' && f.hidden ? 0 : f.hp, col = TEAM[f.side], ratio = clamp(hpShown / f.maxHp, 0, 1);
    let t = nmT(S.tags[f.side]); g.font = `${fs}px ${FONT}`;
    while (t.length > 3 && g.measureText(t).width > bw) t = t.slice(0, -2) + '.';
    text(t, x, by - 4, fs, col, 'left', false);
    if (bw * ratio > 0.5) hatch(x, by, bw * ratio, bh, col, 5, 2);
    skRect(x, by, bw, bh, 17 + i * 31, INK, 2.2);
    if (f.ko) { g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x + 4, by + bh + 2); g.lineTo(x + bw - 4, by - 2); g.stroke(); }
  });
  if (S.mode === 'result') return;
  const cy = top + 26 + rows * 40 + 30;
  text(S.mode === 'intro' ? String(PARTY_TIME) : String(Math.max(0, Math.ceil(S.clock))), CW / 2, cy, 36, INK, 'center', true);
  if (S.mode === 'intro' && S.introT > 2.5) { g.globalAlpha = clamp((S.introT - 2.5) * 3, 0, 1); wrap(Lx('partyIntro'), CW - 30, 28).forEach((l, i) => text(l, CW / 2, cy + 40 + i * 30, 28, INK, 'center', true)); g.globalAlpha = 1; }
}
function wrap(t, maxW, size) {
  g.font = `${size}px ${FONT}`;
  const out = []; let line = '';
  // Japanese has no spaces: it breaks between any two characters
  const cjk = LANG === 'ja', sep = cjk ? '' : ' ';
  for (const w of cjk ? Array.from(t) : t.split(' ')) { const tryL = line ? line + sep + w : w; if (g.measureText(tryL).width > maxW && line) { out.push(line); line = w; } else line = tryL; }
  if (line) out.push(line);
  return out;
}
const TIPS = ['tip0', 'tip1', 'tip2', 'tip3', 'tip4'];
function drawDrawScreen(dt) {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 4.2;
  for (const s of S.strokes) { g.strokeStyle = s.color; pathPts(s.pts, false); g.stroke(); }
  // timer
  const left = Math.max(0, S.drawT), n = Math.ceil(left), urgent = S.started && left <= 5;
  const jx = urgent ? rnd(-2, 2) : 0, size = urgent ? 74 + (1 - (left % 1)) * 10 : 64;
  // online the clock sits in the round pill beside ready! (drawRoundPill), so the hints move up
  const ty = NET.on ? HH + 40 : HH + 54;
  if (!NET.on) {
    text(String(n), CW / 2 + jx, ty, size, urgent ? BLUE : INK, 'center', true);
    skCircle(CW / 2, ty - size * 0.3, size * 0.62, size * 0.52, 9, PENCIL, 2);
  }
  // hints under the timer
  let hint;
  if (S.teach) hint = Lx('hopsSays', { t: teachTip() });
  else if (!S.started) hint = Lx('drawFirst');
  else { S.hintT += dt; if (S.hintT > 4.5) { S.hintT = 0; S.hintI = (S.hintI + 1) % TIPS.length; } hint = Lx(TIPS[S.hintI]); }
  const lines = wrap(hint, Math.min(CW - 40, 640), 22);
  lines.forEach((l, i) => text(l, CW / 2, ty + 34 + i * 24, 22, S.teach ? BLUE : PENCIL, 'center', true));
  const dl = daily(), sub = NET.on ? Lx('onlineDraw') : S.party ? Lx('partyN', { n: S.party }) : isBossRound() ? Lx('rivalBoss', { n: S.streak + 1 }) : Lx('rival', { n: S.streak + 1 });
  wrap(NET.on ? sub : Lx(dl.done ? 'todayDone' : 'today', { s: sub, d: dl.text }), Math.min(CW - 30, 640), 18).forEach((l, i) => text(l, CW / 2, ty + 40 + (lines.length + i) * 22, 18, dl.done ? PENCIL : BLUE, 'center', true));
  if (!S.strokes.length) {
    text(Lx('drawAny'), CW / 2, H / 2 + 20, Math.max(32, Math.min(W, H) * 0.07), 'rgba(95,88,78,.5)', 'center', false);
    if (BOOK.stamps.length) text(Lx(W < 560 ? 'pickShort' : 'pickLong'), CW / 2, H / 2 + 56, W < 560 ? 17 : 20, PENCIL, 'center', true);
  }
}
function drawResult() {
  const r = S.result; if (!r) return;
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  const a = clamp(S.endT * 3, 0, 1); S.endT += 1 / 60;
  g.globalAlpha = a;
  g.save(); g.translate(CW / 2, H * 0.3); g.rotate(-0.05);
  text(r.head, 0, 0, fitSize(r.head, Math.min(84, W * 0.14), CW - 40), r.color, 'center', true);
  g.restore();
  const lines = wrap(r.reason, Math.min(CW - 40, 700), 28);
  lines.forEach((l, i) => text(l, CW / 2, H * 0.3 + 46 + i * 30, 28, INK, 'center', true));
  if (r.extra) wrap(r.extra, Math.min(CW - 40, 700), 23).forEach((l, i) => text(l, CW / 2, H * 0.3 + 56 + lines.length * 30 + i * 25, 23, PENCIL, 'center', true));
  // GameLake's end-card extras (XP, streak) and the quiet problem link, in pencil
  if (r.xp) text(r.xp, CW / 2, $('again').getBoundingClientRect().top - 22, fitSize(r.xp, 24, CW - 30), INK, 'center', true);
  if (r.report) text(r.report, CW - 14, H - 12, 17, PENCIL, 'right', true);
  g.globalAlpha = 1;
}

/* ---------------- pencil shading, header, buttons, start screen ---------------- */
function hatchFill(bb, color) {
  g.save(); g.clip();
  g.strokeStyle = color; g.globalAlpha = 0.3; g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath();
  const h = bb.h + 8;
  for (let x = bb.x0 - h; x < bb.x1 + 4; x += 7) { g.moveTo(x, bb.y1 + 4); g.lineTo(x + h, bb.y0 - 4); }
  g.stroke(); g.restore();
}
function drawMessage(dt, y) {
  if (!S.msg) return;
  S.msg.t += dt;
  const a = clamp(2.8 - S.msg.t, 0, 1);
  if (a <= 0) { S.msg = null; return; }
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.globalAlpha = a; g.save(); g.translate(CW / 2, y); g.rotate(-0.03);
  wrap(S.msg.txt, Math.min(CW - 40, 620), 30).forEach((l, i) => text(l, 0, i * 32, 30, BLUE, 'center', true));
  g.restore(); g.globalAlpha = 1;
}
// Hops, sketched in coloured pencil (lime face, teal shell) instead of the flat logo tile
function drawHopsSketch(x, y, sz, on) {
  const k = sz / 400, r = srand(21);
  g.save(); g.translate(x, y); g.scale(k, k); g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.roundRect ? g.roundRect(8, 8, 384, 384, 90) : g.rect(8, 8, 384, 384);
  g.save(); g.clip();
  g.lineWidth = 9; g.beginPath(); g.strokeStyle = 'rgba(140,190,20,.55)';
  for (let i = -400; i < 420; i += 26) { g.moveTo(i, 400); g.lineTo(i + 400, 0); }
  g.stroke();
  g.beginPath(); g.moveTo(-20, -20); g.lineTo(420, -20); g.lineTo(420, 150); g.bezierCurveTo(360, 40, 40, 40, -20, 150); g.closePath();
  g.save(); g.clip(); g.strokeStyle = 'rgba(15,143,134,.75)'; g.lineWidth = 11; g.beginPath();
  for (let i = -300; i < 460; i += 20) { g.moveTo(i, 0); g.lineTo(i - 160, 160); }
  g.stroke(); g.restore(); g.restore();
  g.strokeStyle = INK; g.lineWidth = 14;
  g.beginPath(); g.moveTo(-6, 150); g.bezierCurveTo(50, 50, 350, 50, 406, 150); g.stroke();
  g.beginPath(); g.roundRect ? g.roundRect(8 + r() * 4, 8, 384, 384 + r() * 4, 92) : g.rect(8, 8, 384, 384); g.lineWidth = 16; g.stroke();
  for (const ex of [126, 274]) {
    g.beginPath(); g.arc(ex, 212, 62, 0, Math.PI * 2); g.fillStyle = PAPER; g.fill(); g.lineWidth = 12; g.stroke();
    g.beginPath(); g.arc(ex + 14, on ? 222 : 232, 27, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
    if (!on) { g.beginPath(); g.moveTo(ex - 64, 200); g.quadraticCurveTo(ex, 214, ex + 64, 200); g.lineWidth = 12; g.stroke(); }
  }
  g.lineWidth = 16;
  g.beginPath(); g.moveTo(78, 132); g.quadraticCurveTo(126, on ? 108 : 122, 172, 140); g.moveTo(322, 126); g.quadraticCurveTo(274, on ? 104 : 116, 228, 138); g.stroke();
  g.beginPath(); if (on) { g.moveTo(150, 318); g.quadraticCurveTo(206, 360, 262, 318); } else { g.moveTo(158, 328); g.quadraticCurveTo(206, 334, 246, 340); } g.stroke();
  g.restore();
}
function iconSound(cx, cy, on) {
  g.save(); g.translate(cx - 12, cy - 12); g.strokeStyle = INK; g.lineWidth = 2.4; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(4, 9); g.lineTo(8, 9); g.lineTo(13, 4.5); g.lineTo(13, 19.5); g.lineTo(8, 15); g.lineTo(4, 15); g.closePath(); g.stroke();
  g.beginPath();
  if (on) { g.arc(13, 12, 5, -0.8, 0.8); g.moveTo(17.8, 5.4); g.arc(13, 12, 8.5, -0.8, 0.8); }
  else { g.moveTo(17, 9); g.lineTo(22, 15); g.moveTo(22, 9); g.lineTo(17, 15); }
  g.stroke(); g.restore();
}
function iconFull(cx, cy, on) {
  g.save(); g.translate(cx - 12, cy - 12); g.strokeStyle = INK; g.lineWidth = 2.4; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
  const c = on ? [[9, 4, 9, 9, 4, 9], [15, 4, 15, 9, 20, 9], [9, 20, 9, 15, 4, 15], [15, 20, 15, 15, 20, 15]]
               : [[4, 9, 4, 4, 9, 4], [20, 9, 20, 4, 15, 4], [4, 15, 4, 20, 9, 20], [20, 15, 20, 20, 15, 20]];
  for (const q of c) { g.moveTo(q[0], q[1]); g.lineTo(q[2], q[3]); g.lineTo(q[4], q[5]); }
  g.stroke(); g.restore();
}
function iconBook(cx, cy) {
  g.save(); g.translate(cx - 12, cy - 12); g.strokeStyle = INK; g.lineWidth = 2.2; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(6, 3); g.lineTo(20, 3.5); g.lineTo(19.5, 21); g.lineTo(6, 21); g.closePath(); g.stroke();
  g.beginPath(); for (const y of [6.5, 11.5, 16.5]) { g.moveTo(3, y); g.lineTo(8, y); } g.moveTo(10, 8); g.lineTo(17, 8); g.moveTo(10, 12); g.lineTo(16, 12); g.stroke();
  g.restore();
}
function iconMenu(cx, cy) {
  g.save(); g.translate(cx - 12, cy - 12); g.strokeStyle = INK; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath();
  for (const y of [6.5, 12, 17.5]) { g.moveTo(5, y); g.lineTo(19, y + (y === 12 ? 0.6 : -0.4)); }
  g.stroke(); g.restore();
}
function iconEye(cx, cy, off) {
  g.save(); g.translate(cx - 12, cy - 12); g.strokeStyle = INK; g.lineWidth = 2.2; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
  g.moveTo(2.5, 12); g.quadraticCurveTo(12, 3, 21.5, 12); g.quadraticCurveTo(12, 21, 2.5, 12); g.stroke();
  g.beginPath(); g.arc(12, 12, 3.2, 0, Math.PI * 2); g.stroke();
  if (off) { g.beginPath(); g.moveTo(4, 20); g.lineTo(20, 4); g.stroke(); }
  g.restore();
}
function drawHeader() {
  if (!HH) return;
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  const hb = $('hops').getBoundingClientRect(), cy = HH / 2;
  drawHopsSketch(hb.left + 3, hb.top + 3, hb.width - 6, S.teach);
  if (NET.on) return;   // online the name tags take the title's place (drawNetHud)
  let ts = W < 520 ? 28 : 36;
  const room = $('book').getBoundingClientRect().left - hb.right - 18;
  g.font = `${ts}px ${FONT}`; const tw = g.measureText('Scribble Scuffle').width;
  if (room < 70) return;   // full screen on a narrow phone: the eye takes the title's place
  if (tw > room) ts = Math.max(16, ts * room / tw);
  g.save(); g.translate(hb.right + 10, cy + ts * 0.32); g.rotate(-0.025);
  g.font = `${ts}px ${FONT}`; g.textAlign = 'left'; g.fillStyle = INK; g.fillText('Scribble', 0, 0);
  const w1 = g.measureText('Scribble ').width; g.fillStyle = BLUE; g.fillText('Scuffle', w1, 0);
  g.restore();
}
let hoverEl = null, keyNav = false;
addEventListener('pointermove', e => { const t = e.target; hoverEl = t && t.classList && t.classList.contains('pb') ? t : null; }, { passive: true });
addEventListener('keydown', e => { if (e.key === 'Tab') keyNav = true; });
addEventListener('pointerdown', () => { keyNav = false; }, { passive: true });
const BTNS = [...document.querySelectorAll('.pb')];
// a label's size so it fits its box (other languages' words run longer than the English ones the buttons were sized for)
function fitSize(t, fs, maxW) {
  g.font = `${fs}px ${FONT}`; const w = g.measureText(t).width;
  return w > maxW ? Math.max(12, Math.floor(fs * maxW / w)) : fs;
}
function drawButtons() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  let i = 0;
  for (const el of BTNS.concat([...document.querySelectorAll('#sw .pb')])) {
    i++;
    if (!el.getClientRects().length) continue;   // hidden (display:none)
    const b = el.getBoundingClientRect(), k = el.dataset.k || 'small', cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    const hot = el === hoverEl, label = el.textContent.trim();
    g.save(); g.translate(cx, cy); if (hot) { g.rotate(-0.03); g.scale(1.04, 1.04); } g.translate(-cx, -cy);
    if (k === 'hops') { /* drawn with the header */ }
    else if (k === 'sound') { skCircle(cx, cy, 19, 18, 31, INK, 2); iconSound(cx, cy, SFX.on); }
    else if (k === 'menu') { skCircle(cx, cy, 19, 18, 29, INK, 2); iconMenu(cx, cy); }
    else if (k === 'dnd') { skCircle(cx, cy, 19, 18, 33, INK, 2); iconEye(cx, cy, true); }
    else if (k === 'eye') {
      // see-through so it never hides the fight; fades back after a moment
      const a = clamp(1 - (performance.now() - eyeAt - 2600) / 400, 0.4, 1);
      g.globalAlpha = hot ? 1 : a; g.beginPath(); g.arc(cx, cy, 19, 0, Math.PI * 2); g.fillStyle = 'rgba(246,241,228,.75)'; g.fill();
      skCircle(cx, cy, 19, 18, 35, INK, 2); iconEye(cx, cy, false); g.globalAlpha = 1;
    }
    else if (k === 'chat' || k === 'emote' || k === 'table') drawNetButton(k, b, cx, cy);
    else if (k === 'book') { skCircle(cx, cy, 19, 18, 43, INK, 2); iconBook(cx, cy); }
    else if (k === 'full') { skCircle(cx, cy, 19, 18, 37, INK, 2); iconFull(cx, cy, !!document.fullscreenElement || (typeof pageFull !== 'undefined' && pageFull)); }
    else if (k === 'ink0' || k === 'ink1') {
      const col = k === 'ink0' ? INK : BLUE;
      g.beginPath(); g.arc(cx, cy, 10, 0, Math.PI * 2); g.fillStyle = col; g.fill();
      if (el.getAttribute('aria-pressed') === 'true') skCircle(cx, cy, 18, 17, 40 + i, col, 2.2);
    } else if (k === 'link') {
      const lf = fitSize(label, 22, b.width + 30);
      text(label, cx, cy + 7, lf, PENCIL, 'center', false);
      g.strokeStyle = PENCIL; g.lineWidth = 1.6; g.beginPath(); skLine(cx - 44, cy + 12, cx + 44, cy + 11, srand(8), 1.5); g.stroke();
    } else {
      const big = k === 'big', pad = 4;
      if (big) hatch(b.left + pad, b.top + pad, b.width - pad * 2, b.height - pad * 2, 'rgba(29,78,216,.5)', 7, 1.8);
      skRect(b.left + pad, b.top + pad, b.width - pad * 2, b.height - pad * 2, 50 + i * 7, INK, big ? 3 : 2.4);
      const fs = fitSize(label, big ? Math.min(40, b.height * 0.56) : k === 'mid' ? 30 : 23, b.width - 14);
      text(label, cx, cy + fs * 0.32, fs, INK, 'center', big);
    }
    if (keyNav && document.activeElement === el) { g.setLineDash([6, 6]); g.strokeStyle = BLUE; g.lineWidth = 2.5; g.strokeRect(b.left - 2, b.top - 2, b.width + 4, b.height + 4); g.setLineDash([]); }
    g.restore();
  }
}
function drawStaticBp(bp, k, ox, oy) {
  g.setTransform(DPR * k, 0, 0, DPR * k, DPR * ox, DPR * oy);
  g.lineCap = 'round'; g.lineJoin = 'round';
  bp.pieces.forEach((pc, i) => {
    if (pc.kind === 'body') { pathPts(pc.s.poly, true); hatchFill(pc.b, pc.color); }
    pathPts(pc.s.p, pc.s.closed); g.strokeStyle = pc.color; g.lineWidth = LW; g.stroke();
    g.lineWidth = LW * 0.75;
    for (const d of pc.decor) { pathPts(d.p, false); g.strokeStyle = d.color; g.stroke(); }
    if (i === bp.head && bp.eyes && !bp.eyes[0].limbEnd) { const c = pc.pts[0]; for (const e of bp.eyes) drawEye(c[0] + e.x, c[1] + e.y, e.r, 0, e.r * 0.4); }
  });
}
let startDoodles = null;
function drawStart(dt) {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  const A = H - HH, sub = Math.min(30, W * 0.075);
  wrap(Lx('tagline'), W - 40, sub).forEach((l, i) => text(l, W / 2, HH + A * 0.15 + i * sub * 1.1, sub, PENCIL, 'center', true));
  if (!FRAMED) codeBox($('invite').getBoundingClientRect().bottom + 46);
  if (S.wins[0] + S.wins[1] > 0) text(winsText(), W / 2, H - 18, 18, PENCIL, 'center', true);
  if (W >= 340 && H >= 520) {
    if (!startDoodles) startDoodles = [analyze(BOTS[0].s().map(p => ({ color: BLUE, pts: jit(p) }))), analyze(BOTS[6].s().map(p => ({ color: INK, pts: jit(p) })))];
    const k = Math.min(W, H) * (W > H ? 0.26 : 0.2) / SIZE, t = S.t;
    startDoodles.forEach((bp, i) => {
      const ox = i ? W - SIZE * k * 0.62 : SIZE * k * 0.62;
      drawStaticBp(bp, k, ox, H - 14 - bp.maxY * k - Math.abs(Math.sin(t * 3 + i * 1.7)) * 8);
    });
  }
}
function teachTip() {
  if (!S.strokes.length) return Lx('teach0');
  if (!S.tipBp || S.tipN !== S.strokes.length || S.cur) { if (!S.cur) { S.tipBp = analyze(S.strokes); S.tipN = S.strokes.length; } }
  const bp = S.tipBp; if (!bp) return Lx('teach1');
  if (!bp.pieces.some(p => p.kind === 'body')) return Lx('teach2');
  if (bp.loose) return Lx('teach3');
  if (!bp.legs.length) return Lx('teach4');
  if (!bp.spikes.length) return Lx('teach5');
  return Lx('teach6');
}

/* ---------------- party lobby and stampbook page ---------------- */
function codeBox(cy) {
  text(Lx('yourCode'), W / 2, cy - 14, 19, PENCIL, 'center', true);
  g.setLineDash([7, 7]); skRect(W / 2 - 82, cy - 4, 164, 52, 77, PENCIL, 2); g.setLineDash([]);
  g.save(); g.translate(W / 2, cy + 38); g.rotate(-0.02);
  g.font = `44px ${FONT}`; g.textAlign = 'center'; g.fillStyle = BLUE;
  g.fillText(S.code.split('').join(' '), 0, 0); g.restore();
}
function drawLobby() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  text(Lx('partyTitle'), W / 2, HH + 40, 34, INK, 'center', true);
  if (!FRAMED) codeBox(HH + 76);
  const sb = $('lLess').getBoundingClientRect();
  text(Lx('nDoodles', { n: S.seats }), W / 2, sb.top + 32, 30, INK, 'center', true);
  const gb = $('lGo').getBoundingClientRect(), top = sb.bottom + 18, bot = gb.top - 52;
  const cols = W < 520 ? 2 : 3, rows = Math.ceil(S.seats / cols), gap = 12;
  const cw = Math.min(220, (W - 32 - gap * (cols - 1)) / cols), ch = Math.min(96, (bot - top - gap * (rows - 1)) / rows);
  const x0 = (W - cols * cw - gap * (cols - 1)) / 2;
  for (let i = 0; i < S.seats; i++) {
    const r = (i / cols) | 0, c = i % cols, x = x0 + c * (cw + gap), y = top + r * (ch + gap);
    if (i) g.setLineDash([6, 6]);
    skRect(x, y, cw, ch, 90 + i * 13, i ? PENCIL : BLUE, 2.2); g.setLineDash([]);
    text(i ? Lx('openSeat') : Lx('you'), x + cw / 2, y + ch / 2 + 2, i ? 24 : 30, i ? PENCIL : BLUE, 'center', true);
    if (i) text(Lx('fillsIn'), x + cw / 2, y + ch / 2 + 24, 16, PENCIL, 'center', true);
  }
  if (!S.msg) wrap(Lx(FRAMED ? 'lobbyFramed' : 'lobbyNote'), Math.min(W - 40, 560), 18)
    .forEach((l, i) => text(l, W / 2, gb.top - 32 + i * 20, 18, PENCIL, 'center', true));
}
// postage-stamp edge: a pencil outline with little perforation bites along every side
function stampEdge(x, y, w, h) {
  const r = 4.5, step = 15;
  g.beginPath(); g.moveTo(x, y);
  const side = (x0, y0, x1, y1) => {
    const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / step)), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    for (let i = 1; i < n; i++) { const cx = x0 + ux * L * i / n, cy = y0 + uy * L * i / n, a = Math.atan2(uy, ux); g.lineTo(cx - ux * r, cy - uy * r); g.arc(cx, cy, r, a + Math.PI, a, true); }
    g.lineTo(x1, y1);
  };
  side(x, y, x + w, y); side(x + w, y, x + w, y + h); side(x + w, y + h, x, y + h); side(x, y + h, x, y);
  g.closePath();
}
const stampBps = new Map(), DEL = '#b22222';
function drawBook() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  const st = BOOK.stamps, hits = S.stampHits = [];
  text(Lx('book'), W / 2, HH + 40, 34, INK, 'center', true);
  if (!st.length) {
    wrap(Lx('bookEmpty'), Math.min(W - 40, 520), 24).forEach((l, i) => text(l, W / 2, H * 0.45 + i * 28, 24, PENCIL, 'center', true));
    return;
  }
  const tot = st.reduce((a, x) => [a[0] + x.w, a[1] + x.l], [0, 0]);
  const pick = S.prev === 'draw' ? (NET.on ? Lx('pickThisNet', { s: Math.max(0, Math.ceil(S.drawT)) }) : Lx('pickThis')) : Lx('pickAgain');
  const statL = wrap(Lx(st.length === 1 ? 'bookStat1' : 'bookStat', { n: st.length, w: tot[0], l: tot[1], p: pick }), W - 110, 19);
  statL.forEach((l, i) => text(l, W / 2, HH + 68 + i * 21, 19, PENCIL, 'center', true));
  // the stamps start under the last line of that note (longer languages wrap to three lines)
  const cols = W < 520 ? 3 : W < 900 ? 4 : 6, top = Math.max(HH + 112, HH + 68 + statL.length * 21 + 18), gap = 14;
  const cw = Math.min(150, (W - 24 - gap * (cols - 1)) / cols), ch = cw * 1.22;
  const rows = Math.max(1, Math.floor((H - top - 54) / (ch + gap))), per = rows * cols, pages = Math.ceil(st.length / per);
  S.bookPage = clamp(S.bookPage || 0, 0, pages - 1);
  const x0 = (W - cols * cw - gap * (cols - 1)) / 2;
  st.slice(S.bookPage * per, S.bookPage * per + per).forEach((m, i) => {
    const r = (i / cols) | 0, c = i % cols, x = x0 + c * (cw + gap), y = top + r * (ch + gap);
    g.save(); g.translate(x + cw / 2, y + ch / 2); g.rotate(((m.id.charCodeAt(0) % 7) - 3) * 0.008); g.translate(-x - cw / 2, -y - ch / 2);
    stampEdge(x, y, cw, ch); g.strokeStyle = INK; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke();
    g.strokeStyle = PENCIL; g.lineWidth = 1.2; g.strokeRect(x + 9, y + 9, cw - 18, ch - 40);
    let bp = stampBps.get(m.id);
    if (bp === undefined) { bp = analyze(mineStrokes(m.s)); if (bp) bp.eyes = null; stampBps.set(m.id, bp); }
    if (bp) {
      const k = Math.min(cw - 30, ch - 52) / SIZE;
      g.save(); drawStaticBp(bp, k, x + cw / 2, y + 9 + (ch - 40) / 2); g.restore();
      g.setTransform(DPR, 0, 0, DPR, 0, 0);
      g.translate(x + cw / 2, y + ch / 2); g.rotate(((m.id.charCodeAt(0) % 7) - 3) * 0.008); g.translate(-x - cw / 2, -y - ch / 2);
    }
    text(Lx('winL', { n: m.w }), x + cw / 2 - 6, y + ch - 10, 21, BLUE, 'right', false);
    text('·', x + cw / 2, y + ch - 10, 21, PENCIL, 'center', false);
    text(Lx('lossL', { n: m.l }), x + cw / 2 + 6, y + ch - 10, 21, INK, 'left', false);
    g.restore();
    // the × in the corner asks first; the stamp's own tap then answers (delete / keep), it never starts a fight
    if (S.bookDel === m.id) {
      g.fillStyle = 'rgba(246,241,228,0.93)'; stampEdge(x, y, cw, ch); g.fill();
      wrap(Lx('delAsk'), cw - 16, 19).forEach((l, j) => text(l, x + cw / 2, y + ch * 0.3 + j * 21, 19, INK, 'center', false));
      const bw = cw - 28, bh = Math.min(34, ch * 0.2), bx = x + 14;
      const btn = (by, label, red, go) => {
        g.lineWidth = 2; g.strokeStyle = red ? DEL : INK; g.fillStyle = red ? 'rgba(178,34,34,0.12)' : 'rgba(31,26,23,0.05)';
        g.beginPath(); g.rect(bx, by, bw, bh); g.fill(); g.stroke();
        text(label, x + cw / 2, by + bh * 0.68, fitSize(label, 18, bw - 8), red ? DEL : INK, 'center', false);
        hits.push({ x: bx, y: by, w: bw, h: bh, go });
      };
      btn(y + ch * 0.52, Lx('delYes'), true, () => { S.bookDel = null; stampBps.delete(m.id); deleteStamp(m.id); SFX.pop(); });
      btn(y + ch * 0.52 + bh + 8, Lx('delNo'), false, () => { S.bookDel = null; });
      hits.push({ x, y, w: cw, h: ch, go: () => { S.bookDel = null; } });
    } else {
      const r2 = 13, cx = x + cw - 6, cy = y + 6;
      g.fillStyle = PAPER; g.strokeStyle = PENCIL; g.lineWidth = 1.6;
      g.beginPath(); g.arc(cx, cy, r2, 0, Math.PI * 2); g.fill(); g.stroke();
      g.strokeStyle = INK; g.lineWidth = 2; g.lineCap = 'round';
      g.beginPath(); g.moveTo(cx - 5, cy - 5); g.lineTo(cx + 5, cy + 5); g.moveTo(cx + 5, cy - 5); g.lineTo(cx - 5, cy + 5); g.stroke();
      hits.push({ x: cx - 20, y: cy - 20, w: 40, h: 40, go: () => { S.bookDel = m.id; } });
      hits.push({ x, y, w: cw, h: ch, go: () => { if (S.bookDel) { S.bookDel = null; return; } fightWithStamp(m.id); } });
    }
  });
  if (pages > 1) {
    const y = H - 26;
    text(Lx('pageOf', { a: S.bookPage + 1, b: pages }), W / 2, y + 6, 19, PENCIL, 'center', true);
    const arrow = (dx, d, ok) => { if (!ok) return; text(Lx(d < 0 ? 'prevPage' : 'nextPage'), W / 2 + dx, y + 6, 22, INK, 'center', true); hits.push({ x: W / 2 + dx - 40, y: y - 18, w: 80, h: 34, go: () => { S.bookPage += d; } }); };
    arrow(-120, -1, S.bookPage > 0); arrow(120, 1, S.bookPage < pages - 1);
  }
}
