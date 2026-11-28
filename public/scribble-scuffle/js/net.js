'use strict';
// Scribble Scuffle online: the GameLake page keeps the table, this page draws it. By Shoaib.
// Everyone draws at once; the table builds every doodle and runs the fight with the same code (fight.js, physics.js) and
// sends each piece's centre and angle 20 times a second. This page builds the same doodles from the table's shapes and only
// moves them (eased between snapshots), plays the table's pop-up words, stars, commentary and sounds, and sends its
// drawing and its two mid-fight scribbles. Messages go through the parent page: `{scribble:'net', d}` out, `{scribbleLive}` in.

const NET = { on: false, gen: -1, n: 2, sent: false, built: false, asked: 0, props: new Map(), ph: '', scored: -1, at: 0, got: [] };
NET.send = d => { if (FRAMED) window.parent.postMessage({ scribble: 'net', d }, location.origin); };
const outText = f => f.side === ME ? 'you\'re out! ' : nm(f.side) + ' is out! ';

addEventListener('message', e => {
  if (e.origin !== location.origin || e.source !== window.parent || !e.data) return;
  const m = e.data;
  if (m.scribbleNet) netSeat(m.scribbleNet);
  else if (m.scribbleLive && NET.on) netSnap(m.scribbleLive);
});

// the table seated this page (a new round) or the page left the table
function netSeat(o) {
  if (!o.on) {
    if (!NET.on) return;
    NET.on = false; ME = 0; netWorld = false; NET.gen = -1;
    resize(); goStart();
    return;
  }
  ME = clamp(o.me | 0, 0, 5);
  if (NET.on && NET.gen === o.round) return;
  NET.on = true; NET.gen = o.round; NET.n = clamp(o.n | 0, 2, 6); NET.sent = false; NET.built = false; NET.props.clear(); NET.ph = 'draw';
  netWorld = true;
  S.party = NET.n > 2 ? NET.n : 0; S.boss = false; S.reuse = false; S.stampId = null;
  beginDraw();
  S.started = true; S.drawT = DRAW_TIME;
}

// my drawing goes to the table as a stamp (it also lands in my stampbook)
function netReady(auto) {
  if (NET.sent) return;
  let ink = 0, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const s of S.strokes) { ink += pathLen(s.pts); for (const q of s.pts) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; } }
  if (ink < 40 && !auto) { message('draw something first!'); return; }
  let packed = '', z = 1;
  if (ink >= 40 && analyze(S.strokes)) {
    // a stamp picked from the stampbook goes as it is (its own size); a fresh drawing becomes a new stamp first
    if (S.reuse) z = S.reuseZ || 1;
    else { z = clamp(Math.max(x1 - x0, y1 - y0) / (0.6 * Math.min(W, H - HH)), 0.45, 1.7); S.stampId = keepFighter(S.strokes, z); }
    S.reuse = false;
    const st = BOOK.stamps.find(x => x.id === S.stampId);
    let s = st ? st.s : [];
    packed = packStrokes(s);
    while (packed.length > 19000 && s.length > 1) { s = s.slice(0, -1); packed = packStrokes(s); }
  } else message('empty page! a doodle fights for you this time');
  NET.sent = true; S.cur = null;
  NET.send({ k: 'd', s: packed, z: Math.round(z * 100) / 100 });
  SFX.pop();
  S.mode = 'netwait'; show('none');
}

// the doodles, built from the table's shapes exactly as the table built them
function netBuild(d) {
  NET.props.clear(); TEAM.length = 0;
  const bps = [], defs = d.f || [];
  S.names = []; S.tags = []; NET.myName = String((d.names || [])[ME] || '');
  defs.forEach((x, i) => {
    let bp = null;
    if (typeof x.s === 'string' && x.s) { const st = unpackStrokes(x.s); bp = st && playerBlueprint(st, x.z); }
    else if (Array.isArray(x.b)) bp = bpOf(x.b.map(f => { const o = []; for (let k = 0; k + 1 < f.length; k += 2) o.push([f[k], f[k + 1]]); return o; }), COLORS[x.c ? 1 : 0]);
    if (!bp) bp = analyze([{ color: INK, pts: [[100, 100], [160, 100], [160, 160], [100, 160], [100, 100]] }]);
    bps.push(bp); TEAM.push(COLORS[x.c ? 1 : 0]);
    const nm0 = String(x.name || 'a doodle').slice(0, 24);
    S.names.push(i === ME ? 'you' : nm0); S.tags.push(i === ME ? 'you' : String(x.tag || nm0).slice(0, 24));
  });
  const n = bps.length;
  S.fighters = bps.map((bp, i) => spawn(bp, i, n, { sc: (defs[i] && +defs[i].sc) || 1 }));
  S.fighters.forEach((f, i) => {
    measure(f);
    const x = defs[i] || {};
    if (+x.hp > 0) f.hp = f.maxHp = +x.hp;
    f.quirks = (Array.isArray(x.q) ? x.q : []).slice(0, 3).map(t => ['', String(t).slice(0, 40)]);
    f.qx = {};
    if (i !== ME) f.hidden = true;
    for (const P of f.pcs) P.nx = null;
  });
  for (const p of d.p || []) netProp(p);
  S.props = []; S.peels = []; S.ents = S.fighters.slice(); S.koOrder = []; S.scrib = 2; S.scribCur = null; S.comm = null; S.lowTime = false;
  S.hitStop = 0; S.fx = []; S.clock = n > 2 ? PARTY_TIME : ROUND_TIME; S.winner = -1; S.over = false; S.timeout = false; S.endT = 0; S.introT = 0; S.result = null;
  NET.built = true;
  resize(); show('none');
  S.mode = 'intro';
}
function netProp(e) {
  const id = e[1], flat = e[2], c = COLORS[e[3] ? 1 : 0];
  if (NET.props.has(id) || !Array.isArray(flat)) return;
  const wp = []; for (let k = 0; k + 1 < flat.length && wp.length < 400; k += 2) wp.push([+flat[k], +flat[k + 1]]);
  const p = makeProp(wp, c);
  if (p) { for (const P of p.pcs) P.nx = null; NET.props.set(id, p); }
}
// where each piece should be: the table's centre and angle (×10, ×1000)
function netTarget(f, row, o) {
  for (let j = 0; j < f.pcs.length; j++) {
    const P = f.pcs[j], k = o + j * 3;
    if (k + 2 >= row.length) break;
    P.tx = row[k] / 10; P.ty = row[k + 1] / 10; P.ta = row[k + 2] / 1000;
    if (P.nx == null) { P.nx = P.tx; P.ny = P.ty; P.na = P.ta; }
  }
}

function netSnap(m) {
  if (m.g !== NET.gen) return;
  if (m.k === 'd') {
    NET.got = m.got || [];
    if (S.mode === 'draw' || S.mode === 'netwait') S.drawT = Math.min(S.drawT, Math.max(0, m.t / 1000));
    return;
  }
  if (m.k !== 's') return;
  if (m.d) netBuild(m.d);
  if (!NET.built) { const now = performance.now(); if (now - NET.asked > 1500) { NET.asked = now; NET.send({ k: 'full' }); } return; }
  NET.at = performance.now();
  const ph = m.ph;
  for (const e of m.e || []) netEvent(e);
  (m.f || []).forEach((row, i) => {
    const f = S.fighters[i]; if (!f) return;
    f.hp = row[0]; f.ko = !!(row[1] & 1); f.flash = row[1] & 2 ? 4 : 0; f.rage = !!(row[1] & 4);
    netTarget(f, row, 2);
  });
  S.props = [];
  for (const row of m.p || []) { const p = NET.props.get(row[0]); if (!p) continue; p.life = row[1]; netTarget(p, row, 2); S.props.push(p); }
  const gy = view.gy - 3;
  S.peels = (m.pl || []).map(r => ({ pts: [[r[0], gy], [(r[0] + r[1]) / 2, gy - 6], [r[1], gy]], x0: r[0], x1: r[1], color: COLORS[r[2] ? 1 : 0], life: r[3] }));
  S.shake = +m.sh || 0;
  const t = Math.max(0, (+m.t || 0) / 1000);
  if (ph === 'intro') { S.mode = 'intro'; S.introT = Math.max(S.introT, 4 - t); }
  else if (ph === 'fight') { if (S.mode === 'intro') for (const f of S.fighters) f.hidden = false; S.mode = 'fight'; S.clock = t; if (t < 10 && !S.lowTime) { S.lowTime = true; comment('10 seconds left! hurry up, doodles!', 3); } }
  else if (ph === 'ko' && S.mode !== 'ko' && S.mode !== 'result') { S.mode = 'ko'; S.over = true; }
  else if (ph === 'over' && S.mode !== 'result') netOver(m.w);
  NET.ph = ph;
}
function netEvent(e) {
  if (!Array.isArray(e)) return;
  const k = e[0];
  if (k === 'x') addFx(+e[1], +e[2], String(e[3]).slice(0, 60), +e[4] || 40, COLORS[e[5] ? 1 : 0], +e[6] || 60);
  else if (k === '*') stars(+e[1], +e[2], Math.min(14, e[3] | 0));
  else if (k === 'c') comment(String(e[1]).replace(/^(.+?) is out! /, (a, n) => netOutName(n)).slice(0, 90), +e[2] || 0);
  else if (k === 's') { const f = SFX[e[1]]; if (typeof f === 'function' && e[1] !== 'unlock') f(+e[2] || 0); }
  else if (k === 'P') netProp(e);
}
// the table names everyone by their seat's name; this page says "you" for its own doodle
function netOutName(n) { return n === NET.myName ? 'you\'re out! ' : n + ' is out! '; }

function netOver(w) {
  w = typeof w === 'number' ? w : -2;
  S.over = true; S.winner = w; S.endT = 0;
  if (NET.scored !== NET.gen && S.stampId) { NET.scored = NET.gen; scoreStamp(S.stampId, w === ME); }
  const F = S.fighters, n = F.length;
  let head, reason;
  if (w === ME) { head = n > 2 ? 'you won the brawl!' : 'you win!'; reason = n > 2 ? 'last doodle standing!' : 'your doodle took the page'; }
  else if (w >= 0) { head = nm(w) + ' wins!'; reason = F[ME] && F[ME].ko ? 'your doodle fell apart into scribbles' : 'they had more HP when time ran out'; }
  else { head = 'it\'s a tie!'; reason = 'nobody came out on top this time'; }
  S.result = { head, reason, extra: '', xp: '', color: w >= 0 ? TEAM[w] : INK };
  S.mode = 'result'; show('none');
  if (w === ME) SFX.win();
}

// every frame: ease each piece toward where the table has it and lay the drawn piece there
function netFrame(dt) {
  const k = 1 - Math.exp(-dt * 18);
  for (const list of [S.fighters, S.props]) for (const f of list) {
    for (const P of f.pcs) {
      if (P.nx == null || P.tx == null) continue;
      const dx = P.tx - P.nx, dy = P.ty - P.ny;
      if (dx * dx + dy * dy > 160 * 160) { P.nx = P.tx; P.ny = P.ty; P.na = P.ta; }
      else { P.nx += dx * k; P.ny += dy * k; P.na += wrapA(P.ta - P.na) * k; }
      const c = Math.cos(P.na), s = Math.sin(P.na), R = P.rest;
      P.ang = P.na;
      for (let i = 0; i < P.ps.length; i++) { const p = P.ps[i]; p.px = p.x; p.py = p.y; p.x = P.nx + R[i][0] * c - R[i][1] * s; p.y = P.ny + R[i][0] * s + R[i][1] * c; }
    }
    measure(f);
  }
  acc += dt;
  let n = 0;
  while (acc >= 1 / 60 && n < 4) { updFx(); acc -= 1 / 60; n++; S.shake *= 0.86; if (S.shake < 0.3) S.shake = 0; }
  if (n === 4) acc = 0;
  if (S.mode === 'intro') S.introT += dt;
  else if (S.mode === 'fight') S.clock = Math.max(0, S.clock - dt);
  for (const f of S.fighters) for (const e of f.eyes) { e.ox *= 0.86; e.oy *= 0.86; }
}
// my drawing is in: wait for the others (the table builds the doodles once everyone is done or the clock runs out)
function drawNetWait() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  const done = NET.got.filter(Boolean).length, n = NET.got.length || NET.n;
  wrap('your doodle is ready! waiting for the others to finish drawing', Math.min(W - 40, 620), 30).forEach((l, i) => text(l, W / 2, H * 0.38 + i * 34, 30, INK, 'center', true));
  text(done + ' of ' + n + ' done · ' + Math.ceil(S.drawT) + ' s', W / 2, H * 0.38 + 96, 26, PENCIL, 'center', true);
}
