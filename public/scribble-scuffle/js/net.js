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
    NET.seats = []; NET.say = []; PADR = 0; document.documentElement.classList.remove('net');
    resize(); goStart();
    return;
  }
  ME = clamp(o.me | 0, 0, 5);
  if (NET.on && NET.gen === o.round) return;
  document.documentElement.classList.add('net');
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
  if (ink < 40 && !auto) { message(Lx('drawSomething')); return; }
  let packed = '', z = 1;
  if (ink >= 40 && analyze(S.strokes)) {
    // a stamp picked from the stampbook goes as it is (its own size); a fresh drawing becomes a new stamp first
    if (S.reuse) z = S.reuseZ || 1;
    else { z = clamp(Math.max(x1 - x0, y1 - y0) / (0.6 * Math.min(W, H - HHB)), 0.45, 1.7); S.stampId = keepFighter(S.strokes, z); }
    S.reuse = false;
    const st = BOOK.stamps.find(x => x.id === S.stampId);
    let s = st ? st.s : [];
    packed = packStrokes(s);
    while (packed.length > 19000 && s.length > 1) { s = s.slice(0, -1); packed = packStrokes(s); }
  } else message(Lx('emptyNet'));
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
  if (w === ME) { head = Lx(n > 2 ? 'wonBrawl' : 'youWin'); reason = Lx(n > 2 ? 'lastStanding' : 'tookPage'); }
  else if (w >= 0) { head = Lx('xWins', { n: nmT(nm(w)) }); reason = Lx(F[ME] && F[ME].ko ? 'fellApartYou' : 'theyMoreHp'); }
  else { head = Lx('tie'); reason = Lx('nobodyTop'); }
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
  const done = NET.got.filter((_, i) => seatDone(i)).length, n = NET.got.length || NET.n;
  wrap(Lx('waitOthers'), Math.min(CW - 40, 620), 30).forEach((l, i) => text(l, CW / 2, H * 0.38 + i * 34, 30, INK, 'center', true));
  text(Lx('doneOf', { a: done, b: n, s: Math.ceil(S.drawT) }), CW / 2, H * 0.38 + 96, 26, PENCIL, 'center', true);
}

/* ---------------- online HUD (approved layout C2, 29 Nov 2026): everyone's pencil name tag in the top strip, speech bubbles
   under them, the round and its clock beside ready!, chat / reactions / table menu bottom left. The GameLake page sends the
   seats (`scribbleSeats`), what people say (`scribbleSay`), whether this table has typed chat (`scribbleChat`) and the chat
   notepad's width (`scribblePad`); taps on the three buttons go back as `{scribble: 'chat' | 'emote' | 'table'}`. ---------------- */
NET.seats = []; NET.say = []; NET.chat = false; NET.unread = 0; NET.tags = [];
// one soft colour per seat for the avatar discs (ink stays black and blue for the doodles)
const SEAT_TINT = ['#b9a6ff', '#ffb86b', '#c8f53b', '#8fd3ff', '#7fe3c9', '#ff9f8a'];
addEventListener('message', e => {
  if (e.origin !== location.origin || e.source !== window.parent || !e.data) return;
  const m = e.data;
  if (m.scribbleSeats) { NET.seats = Array.isArray(m.scribbleSeats.list) ? m.scribbleSeats.list.slice(0, 6) : []; }
  if (m.scribbleSay && typeof m.scribbleSay.text === 'string') {
    NET.say = NET.say.filter(b => b.seat !== m.scribbleSay.seat);
    NET.say.push({ seat: m.scribbleSay.seat | 0, text: m.scribbleSay.text.slice(0, 90), t0: performance.now() });
  }
  if (m.scribbleChat) { NET.chat = !!m.scribbleChat.on; NET.unread = Math.max(0, m.scribbleChat.n | 0); document.documentElement.classList.toggle('nochat', !NET.chat); }
  if (typeof m.scribblePad === 'number' && m.scribblePad !== PADR) { PADR = Math.max(0, Math.min(420, m.scribblePad)); resize(); }
});
const netAsk = (what, el) => {
  if (!FRAMED) return;
  const r = el.getBoundingClientRect();
  window.parent.postMessage({ scribble: what, x: r.left + r.width / 2, y: r.top }, location.origin);
};
$('nChat').onclick = () => netAsk('chat', $('nChat'));
$('nEmote').onclick = () => netAsk('emote', $('nEmote'));
$('nTable').onclick = () => netAsk('table', $('nTable'));
function netLabels() {
  const set = (id, key, label) => { const el = $(id); if (!el) return; if (key) el.textContent = Lx(key); if (label) el.setAttribute('aria-label', Lx(label)); };
  set('nChat', 'chat', 'chatLabel'); set('nEmote', null, 'emoteLabel'); set('nTable', null, 'tableLabel');
}
netLabels();

// a pencil pill (rounded ends) with a second, lighter pass like the rest of the page
function skPill(x, y, w, h, color, lw, dashed, fill) {
  const r = h / 2;
  g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2); g.lineTo(x + r, y + h); g.arc(x + r, y + r, r, Math.PI / 2, Math.PI * 1.5); g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  g.strokeStyle = color; g.lineWidth = lw; g.setLineDash(dashed ? [7, 5] : []); g.stroke();
  g.globalAlpha = 0.45; g.lineWidth = lw * 0.5; g.translate(1.5, 1); g.stroke(); g.translate(-1.5, -1); g.globalAlpha = 1; g.setLineDash([]);
}
function iconChat(cx, cy) {
  g.strokeStyle = INK; g.lineWidth = 2.2; g.lineJoin = 'round'; g.beginPath();
  g.moveTo(cx - 9, cy - 7); g.lineTo(cx + 9, cy - 7); g.lineTo(cx + 9, cy + 4); g.lineTo(cx - 2, cy + 4); g.lineTo(cx - 7, cy + 9); g.lineTo(cx - 6, cy + 4); g.lineTo(cx - 9, cy + 4); g.closePath(); g.stroke();
}
function iconSmile(cx, cy) {
  g.strokeStyle = INK; g.lineWidth = 2.2; g.beginPath(); g.arc(cx, cy, 9, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(cx, cy + 1, 4.5, 0.2, Math.PI - 0.2); g.stroke();
  g.fillStyle = INK; g.fillRect(cx - 4, cy - 4, 2.2, 2.2); g.fillRect(cx + 2, cy - 4, 2.2, 2.2);
}
function iconDots(cx, cy) { g.fillStyle = INK; for (const dx of [-6, 0, 6]) { g.beginPath(); g.arc(cx + dx, cy, 1.9, 0, Math.PI * 2); g.fill(); } }
// the three buttons (drawButtons calls this for data-k chat / emote / table)
function drawNetButton(k, b, cx, cy) {
  if (k === 'chat') {
    skPill(b.left + 2, b.top + 4, b.width - 4, b.height - 8, INK, 2, false, NET.unread ? 'rgba(29,78,216,.07)' : null);
    if (b.width > 70) { iconChat(b.left + 24, cy); text(Lx('chat'), b.left + 40, cy + 7, fitSize(Lx('chat'), 21, b.width - 48), INK, 'left', false); }
    else iconChat(cx, cy);
    if (NET.unread) {
      const bx = b.right - 6, by = b.top + 6;
      g.beginPath(); g.arc(bx, by, 10, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
      g.font = `bold 12px system-ui,sans-serif`; g.fillStyle = PAPER; g.textAlign = 'center'; g.fillText(String(Math.min(NET.unread, 9)), bx, by + 4);
    }
  } else if (k === 'emote') { skCircle(cx, cy, 19, 18, 51, INK, 2); iconSmile(cx, cy); }
  else if (k === 'table') { skCircle(cx, cy, 19, 18, 57, INK, 2); iconDots(cx, cy); }
}

// someone else's drawing shows as in only a few seconds into the round: the table hands empty seats (filler players)
// their doodle at once, and five ticks at 0:00 would give them away. Your own shows the moment you send it.
function seatDone(i) {
  if (!NET.got[i]) return false;
  if (i === ME) return true;
  const into = DRAW_TIME - S.drawT, wait = 4 + ((i * 7 + NET.gen * 3) % 11);
  return into >= wait;
}
// everyone at the table as pencil name tags in the header, between Hops and the stampbook
function drawSeatTags() {
  NET.tags = [];
  const list = NET.seats; if (!list.length || !HH) return;
  const hb = $('hops').getBoundingClientRect(), bk = $('book').getBoundingClientRect();
  const x0 = hb.right + 12, x1 = bk.left - 12, room = x1 - x0; if (room < 120) return;
  const h = Math.min(42, HH - 12), cy = HH / 2, av = h - 10;
  const drawing = NET.ph === 'draw';
  // names when they fit (smaller and cut shorter before they go), else just the faces and scores
  const nameOf = i => (i === ME ? Lx('you') : nmT(list[i].n || '')) || '…';
  const fit = (fs, cut, gap) => {
    g.font = `21px ${FONT}`;
    const tags = list.map((_, i) => {
      g.font = `${fs}px ${FONT}`; let nm = '';
      if (fs) { nm = nameOf(i); while (nm.length > 3 && g.measureText(nm).width > cut) nm = nm.slice(0, -2) + '.'; }
      const nw = nm ? g.measureText(nm).width + 5 : 0;
      g.font = `21px ${FONT}`;
      return { nm, fs, w: 4 + av + 5 + nw + g.measureText(String(list[i].sc | 0)).width + 11 };
    });
    return { tags, gap, total: tags.reduce((a, t) => a + t.w, 0) + gap * (tags.length - 1) };
  };
  let f = fit(W < 700 ? 17 : 19, 92, 8);
  for (const [fs, cut, gap] of [[17, 72, 6], [15, 54, 5], [0, 0, 5]]) if (f.total > room) f = fit(fs, cut, gap);
  const tags = f.tags, gap = f.gap, total = f.total;
  let x = x0 + Math.max(0, (room - total) / 2);
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  tags.forEach((t, i) => {
    const s = list[i], y = cy - h / 2, done = !drawing || seatDone(i);
    if (i === ME) { g.save(); g.translate(3, 3); skPill(x, y, t.w, h, INK, 0.1, false, INK); g.restore(); }
    skPill(x, y, t.w, h, s.gone ? PENCIL : INK, 2, !done, '#fffdf6');
    const ax = x + 4 + av / 2;
    g.beginPath(); g.arc(ax, cy, av / 2, 0, Math.PI * 2); g.fillStyle = SEAT_TINT[i % SEAT_TINT.length]; g.fill();
    g.strokeStyle = INK; g.lineWidth = 2; g.setLineDash(done ? [] : [4, 3]); g.stroke(); g.setLineDash([]);
    text((nameOf(i)[0] || '?').toUpperCase(), ax, cy + av * 0.22, Math.round(av * 0.62), INK, 'center', false);
    if (drawing && seatDone(i)) {
      const tx = ax + av / 2 - 2, ty = cy + av / 2 - 2;
      g.beginPath(); g.arc(tx, ty, 7, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
      g.strokeStyle = PAPER; g.lineWidth = 1.8; g.beginPath(); g.moveTo(tx - 3, ty); g.lineTo(tx - 1, ty + 2.4); g.lineTo(tx + 3.2, ty - 2.4); g.stroke();
    }
    let tx = ax + av / 2 + 5;
    if (t.nm) { text(t.nm, tx, cy + t.fs * 0.33, t.fs, s.gone ? PENCIL : INK, 'left', false); g.font = `${t.fs}px ${FONT}`; tx += g.measureText(t.nm).width + 5; }
    text(String(s.sc | 0), tx, cy + 7, 21, INK, 'left', false);
    NET.tags[i] = { x, w: t.w, y: y + h };
    x += t.w + gap;
  });
}
// what someone just said (chat while the notepad is shut, or a quick reaction), under their tag for 3.5 s
function drawSayBubbles() {
  const now = performance.now();
  NET.say = NET.say.filter(b => now - b.t0 < 3500);
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  for (const b of NET.say) {
    const tg = NET.tags[b.seat]; if (!tg) continue;
    const a = clamp((3500 - (now - b.t0)) / 300, 0, 1); g.globalAlpha = a;
    const fs = 19; g.font = `${fs}px ${FONT}`;
    let t = b.text; while (t.length > 4 && g.measureText(t).width > Math.min(320, CW - 40)) t = t.slice(0, -2) + '…';
    const w = g.measureText(t).width + 24, h = 32;
    const tip = tg.x + Math.min(30, tg.w / 2), x = clamp(tip - 26, 8, CW - w - 8), y = tg.y + 12;
    g.beginPath(); g.moveTo(x + 10, y); g.lineTo(tip - 7, y); g.lineTo(tip, y - 9); g.lineTo(tip + 7, y); g.lineTo(x + w - 10, y);
    g.quadraticCurveTo(x + w, y, x + w, y + 10); g.lineTo(x + w, y + h - 10); g.quadraticCurveTo(x + w, y + h, x + w - 10, y + h);
    g.lineTo(x + 10, y + h); g.quadraticCurveTo(x, y + h, x, y + h - 10); g.lineTo(x, y + 10); g.quadraticCurveTo(x, y, x + 10, y); g.closePath();
    g.fillStyle = '#fffdf6'; g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
    text(t, x + 12, y + 22, fs, INK, 'left', false);
    g.globalAlpha = 1;
  }
}
// the round and its clock, in a pencil pill just left of ready!
function drawRoundPill() {
  const rb = $('ready').getBoundingClientRect(); if (!rb.width) return;
  const left = Math.max(0, S.drawT), n = Math.ceil(left), urgent = S.started && left <= 5;
  const t = `${Lx('roundN', { n: Math.max(1, NET.gen) })} · 0:${String(n).padStart(2, '0')}`;
  const fs = W < 700 ? 18 : 21; g.font = `${fs}px ${FONT}`;
  const w = g.measureText(t).width + 24, h = 36, x = rb.left - 12 - w, y = rb.top + rb.height / 2 - h / 2;
  const ub = $('dClear').getBoundingClientRect(); if (x < ub.right + 8) return;
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  skPill(x, y, w, h, urgent ? BLUE : INK, 2, false, '#fffdf6');
  text(t, x + 12, y + h / 2 + fs * 0.33, fs, urgent ? BLUE : INK, 'left', false);
}
function drawNetHud() {
  if (!NET.on) return;
  drawSeatTags();
  if (S.mode === 'draw') drawRoundPill();
  drawSayBubbles();
}
