'use strict';
// Scribble Scuffle: game state, round flow, main loop and input. By Shoaib.

const S = {
  mode: 'start', prev: 'start', code: '', teach: false, strokes: [], cur: null, color: 1, drawT: DRAW_TIME, started: false, hintI: 0, hintT: 0,
  bps: [], names: ['you'], tags: ['you'], shape: '', wins: [0, 0], party: 0, seats: 4, streak: 0, boss: false,
  fighters: [], props: [], peels: [], ents: [], koOrder: [], scrib: 0, scribCur: null, comm: null, lowTime: false,
  fx: [], clock: ROUND_TIME, shake: 0, endT: 0, winner: -1, over: false, timeout: false, t: 0, introT: 0,
  msg: null, result: null, frame: 0,
};

/* ---------------- commentary ---------------- */
function comment(txt, pri) {
  const c = S.comm;
  if (c && c.t < 110 && (pri || 0) < c.pri) return;
  if (c && c.txt === txt && c.t < 190) return;
  S.comm = { txt, pri: pri || 0, t: 0 };
}
const nameOf = side => side === ME ? 'you' : S.names[side];

/* ---------------- screens ---------------- */
function say(f, txt, size) { addFx(f.cx, Math.max(70, f.top - 46), txt, size || 40, TEAM[f.side], 70); }
function message(txt) { S.msg = { txt, t: 0 }; }
function makeCode() { const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = new Uint32Array(4); crypto.getRandomValues(r); let c = ''; for (let i = 0; i < 4; i++) c += A[r[i] % A.length]; return c; }
const inviteLink = () => 'https://gamelake.com/games/scribble-scuffle/';
const PANELS = { start: 'startui', lobby: 'lobbyui', draw: 'drawui', book: 'bookui', result: 'again' };
function show(mode) { for (const k in PANELS) $(PANELS[k]).classList.toggle('hide', k !== mode); $('menu').classList.toggle('hide', mode === 'start'); }
// Menu: back to the start screen from anywhere (a round in progress is dropped; online, the page leaves the table and that brings us back)
function goMenu() {
  if (NET.on) { if (FRAMED) window.parent.postMessage({ scribble: 'leave' }, location.origin); return; }
  S.bookDel = null; S.cur = null; S.scribCur = null; S.msg = null; S.comm = null; S.reuse = false;
  goStart();
}
function goStart() { S.mode = 'start'; S.party = 0; S.fighters = []; S.props = []; S.peels = []; S.fx = []; if (!S.code) S.code = makeCode(); show('start'); }
function goLobby() { S.mode = 'lobby'; S.fighters = []; S.fx = []; show('lobby'); }
function goBook() {
  // the draw screen opens it too: tap a stamp to send that fighter instead of drawing (online, until your drawing is in)
  const ok = ['start', 'lobby', 'result'].includes(S.mode) && !NET.on || S.mode === 'draw' && !S.cur && !(NET.on && NET.sent);
  if (!ok) { message(Lx(NET.on ? 'bookWhen' : 'bookAfter')); return; }
  S.prev = S.mode; S.mode = 'book'; show('book'); if (window.parent !== window) window.parent.postMessage({ scribble: 'bookOpen' }, location.origin);
}
function closeBook() { S.bookDel = null; S.mode = S.prev; show(S.mode); }
// tap a stamp to send that doodle into a new fight
function fightWithStamp(id) {
  const st = BOOK.stamps.find(x => x.id === id); if (!st) return;
  const strokes = mineStrokes(st.s).map(x => ({ color: x.color, pts: x.pts.map(q => q.slice()) }));
  if (S.prev === 'draw') { S.mode = 'draw'; show('draw'); }
  else { if (S.prev !== 'lobby') S.party = 0; beginDraw(); }
  S.strokes = strokes; S.cur = null;
  S.reuse = true; S.stampId = id; S.reuseZ = st.z || 1;
  ready(false);
}
async function copyInvite(intro) {
  let ok = false;
  try { await navigator.clipboard.writeText(inviteLink()); ok = true; } catch (_) {}
  message(Lx('playOnline', { m: ok ? Lx(intro ? 'inviteCopied' : 'linkCopied') : Lx('codeIs', { c: S.code }) }));
}
function beginDraw() {
  S.mode = 'draw'; S.strokes = []; S.cur = null; S.drawT = DRAW_TIME; S.started = false; S.hintI = 0; S.hintT = 0;
  S.fighters = []; S.props = []; S.peels = []; S.fx = []; S.comm = null;
  show('draw');
  buildSwatches();
}
function buildSwatches() {
  const sw = $('sw'); sw.textContent = '';
  [Lx('inkBlack'), Lx('inkBlue')].forEach((name, i) => {
    const b = document.createElement('button'); b.className = 'pb'; b.dataset.k = 'ink' + i; b.textContent = name;
    b.setAttribute('aria-pressed', i === S.color ? 'true' : 'false');
    b.onclick = () => { S.color = i; buildSwatches(); };
    sw.appendChild(b);
  });
}

/* ---------------- a round ---------------- */
function ready(auto) {
  if (S.mode !== 'draw') return;
  if (NET.on) return netReady(auto);
  let ink = 0, blue = 0;
  for (const s of S.strokes) { const L = pathLen(s.pts); ink += L; if (s.color === BLUE) blue += L; }
  if (ink < 40) {
    message(Lx(auto ? 'emptyAgain' : 'drawSomething'));
    S.started = false; S.drawT = DRAW_TIME; return;
  }
  const bp = analyze(S.strokes);
  if (!bp) { message(Lx('drawSomething')); return; }
  // drawn size matters: a tiny doodle stays tiny (quick, fragile), a giant stays giant (heavy, tanky, slow)
  let z = S.reuseZ;
  if (!S.reuse) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const s of S.strokes) for (const q of s.pts) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; }
    z = clamp(Math.max(x1 - x0, y1 - y0) / (0.6 * Math.min(W, H - HHB)), 0.45, 1.7);
    S.stampId = keepFighter(S.strokes, z);
  }
  S.reuse = false;
  bp.size = z;
  bp.hp = Math.round(bp.hp * (0.7 + 0.3 * z));
  bp.massF *= Math.pow(z, 0.8);
  bp.speed *= clamp(1 / Math.sqrt(z), 0.8, 1.3);
  bp.eyes = null;   // players' doodles look exactly as drawn: no added googly eyes
  bp.mainInk = blue * 2 > ink ? BLUE : INK;
  const other = bp.mainInk === BLUE ? INK : BLUE, n = S.party || 2, used = [];
  S.bps = [bp]; S.names = ['you']; S.tags = ['you']; TEAM.length = 0; TEAM.push(bp.mainInk);
  S.boss = !S.party && isBossRound();
  for (let i = 1; i < n; i++) {
    const o = botBlueprint(other, used.length ? used : S.shape); used.push(o.name);
    if (S.boss) { o.bp.hp = Math.round(o.bp.hp * 1.6); o.bp.massF *= 1.4; o.bp.speed *= 0.9; }
    S.bps.push(o.bp); S.names.push('the ' + (S.boss ? 'giant ' : '') + o.name); S.tags.push(o.name); TEAM.push(other);
  }
  S.shape = used[0];
  S.cur = null;
  SFX.pop();
  startFight();
}
function startFight() {
  resize();
  const n = S.bps.length;
  S.fighters = spawnAll(S.bps, S.boss);
  for (let i = 0; i < n; i++) if (i !== ME) S.fighters[i].hidden = true;
  S.props = []; S.peels = []; S.ents = S.fighters.slice(); S.koOrder = []; S.scrib = 2; S.scribCur = null; S.comm = null; S.lowTime = false;
  S.hitStop = 0; S.fx = []; S.clock = S.party ? PARTY_TIME : ROUND_TIME; S.winner = -1; S.over = false; S.timeout = false; S.endT = 0; S.introT = 0; S.result = null;
  show('none');
  S.mode = 'intro';
}
function endRound(w) {
  if (S.over) return;
  S.over = true; S.winner = w; S.endT = 0;
  if (w === 0) S.wins[0]++; else if (w > 0) S.wins[1]++;
  S.dailyNow = false;
  if (w >= 0 || S.fighters.length > 2) scoreStamp(S.stampId, w === 0);
  if (!S.party) {
    if (w === 0) {
      S.streak++; BOOK.best = Math.max(BOOK.best, S.streak);
      const d = daily(); if (!d.done && d.test(S.bps[0])) { BOOK.dailyDone = today(); S.dailyNow = true; }
      saveBook();
    } else { S.lostStreak = S.streak; S.streak = 0; }
  }
  S.mode = 'ko';
  // the page records it: a ladder win sends the streak so far (the "Best win streak" board); party rounds are practice
  if (window.parent !== window) window.parent.postMessage({ scribble: 'round', won: w === 0, streak: !S.party && w === 0 ? S.streak : 0 }, location.origin);
}
function placeOfYou() {
  const F = S.fighters, n = F.length;
  if (S.winner === 0) return 1;
  if (!F[0].ko) { // time ran out with you still up: rank the survivors by HP
    const alive = F.filter(f => !f.ko).sort((a, b) => b.hp / b.maxHp - a.hp / a.maxHp);
    return alive.indexOf(F[0]) + 1;
  }
  return n - S.koOrder.indexOf(0);
}
function whyOut(l) {
  const F = S.fighters[l], h = F.lastHit, you = l === 0;
  const why = (k, v) => you ? Lx(k + 'You', v) : Lx(k, Object.assign({ n: nmT(nameOf(l)) }, v));
  if (F.cause === 'self') return why('whySelf');
  if (h && h.prop) return why('whyFlat', { k: nmT(h.kind || 'rock') });
  if (h && h.head) return why('whyHead');
  if (h && h.spike) return why('whyPoke');
  return why(pick(['whySquash', 'whyApart', 'whyStars', 'whyErase']));
}
function showResult() {
  const w = S.winner, F = S.fighters, n = F.length;
  let head, reason = '', extra = '', xp = '';
  if (n > 2) {
    const place = placeOfYou();
    head = w === 0 ? Lx('wonBrawl') : Lx('finished', { p: place, n });
    if (w === 0) reason = Lx(S.timeout ? 'mostHp' : 'lastStanding');
    else { const r = F[0].ko ? whyOut(0) : Lx('timeRanOut'); reason = w > 0 ? Lx('otherWon', { n: nmT(nameOf(w)), r }) : Lx('nobodyWon', { r }); }
  } else if (w < 0) { head = Lx('tie'); reason = Lx('tieWhy'); }
  else {
    const l = 1 - w;
    head = w === 0 ? Lx(S.boss ? 'bossBeaten' : 'youWin') : Lx('xWins', { n: nmT(nm(1)) });
    reason = S.timeout ? (w === 0 ? Lx('mostHp') : Lx('hadMoreHp', { n: nmT(nm(w)) })) : whyOut(l);
  }
  if (w >= 0) { const q = pick(F[w].quirks); if (q) extra = Lx('secret', { q: tr(q[1]) }); }
  if (!S.party) {
    if (w === 0) { xp = Lx('streak', { n: S.streak }); if (isBossRound()) xp = Lx('nextBoss', { s: xp }); if (S.dailyNow) xp = Lx('dailyDone', { s: xp }); }
    else xp = [S.lostStreak ? Lx('streakOver', { n: S.lostStreak }) : '', BOOK.best ? Lx('bestEver', { n: BOOK.best }) : ''].filter(Boolean).join(' · ');
  }
  S.result = { head, reason, extra, xp, color: w < 0 ? INK : TEAM[w] };
  S.mode = 'result';
  $('again').textContent = Lx(!S.party && w === 0 ? 'nextRival' : 'again');
  show('result');
  if (w === 0) SFX.win();
}
const nm = side => side === ME ? 'you' : S.names[side];

/* ---------------- scribbles you drop mid-fight ---------------- */
function dropScribble(st) {
  const s = view.s, pts = st.pts;
  if (pts.length < 2 || pathLen(pts) < 18 || S.scrib <= 0) return;
  const wp = pts.map(q => [(q[0] - view.ox) / s, (q[1] - view.oy) / s]);
  if (NET.on) { NET.send({ k: 'p', c: st.color === BLUE ? 1 : 0, p: wp.slice(0, 400).map(q => [Math.round(q[0]), Math.round(q[1])]) }); S.scrib--; return; }
  if (dropAt(wp, st.color)) S.scrib--;
}

/* ---------------- loop ---------------- */
let last = 0, acc = 0;
// the page's "turn your phone sideways" card is up: an offline round waits behind it (online can't wait)
let held = false;
addEventListener('message', e => { if (e.origin === location.origin && e.data && typeof e.data.scribbleHold === 'boolean') held = e.data.scribbleHold; });
function frame(t) {
  requestAnimationFrame(frame);
  const dt = held && !NET.on ? 0 : Math.min(0.1, (t - last) / 1000 || 0); last = t; S.t += dt;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, inkCanvas.width, inkCanvas.height);
  const m = S.mode;
  if (m === 'start') { drawStart(dt); drawMessage(dt, $('copy').getBoundingClientRect().bottom + 36); }
  else if (m === 'lobby') { drawLobby(); drawMessage(dt, $('lGo').getBoundingClientRect().top - 30); }
  else if (m === 'book') { drawBook(); if (S.prev === 'draw' && NET.on) { S.drawT -= dt; if (S.drawT <= 0) { closeBook(); ready(true); } } }
  else if (m === 'draw') {
    if (S.started) { S.drawT -= dt; if (S.drawT <= 0) { S.drawT = 0; ready(true); } }
    if (S.mode === 'draw') { drawDrawScreen(dt); drawMessage(dt, H * 0.62); }
  } else if (m === 'netwait') { S.drawT = Math.max(0, S.drawT - dt); drawNetWait(); drawMessage(dt, H * 0.62); }
  else frameGame(dt);
  drawHeader();
  drawButtons();
  drawNetHud();
  // pencil grain: the paper's tooth eats into every line, then the sheet gets a faint doubled sketch
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = grainPattern; g.fillRect(0, 0, inkCanvas.width, inkCanvas.height);
  g.globalCompositeOperation = 'source-over';
  screenCtx.setTransform(1, 0, 0, 1, 0, 0);
  screenCtx.drawImage(paperCache, 0, 0);
  screenCtx.globalAlpha = 0.2; screenCtx.drawImage(inkCanvas, 1.4 * DPR, 1 * DPR); screenCtx.globalAlpha = 1;
  screenCtx.drawImage(inkCanvas, 0, 0);
}
function frameGame(dt) {
  const m = S.mode;
  if (S.comm) { S.comm.t += dt * 60; if (S.comm.t > 190) S.comm = null; }
  if (NET.on) netFrame(dt);
  else if (m === 'intro') {
    S.introT += dt;
    if (S.introT > 4) { S.mode = 'fight'; addFx(view.w / 2, view.h * 0.42, 'FIGHT!', 120, INK, 70); SFX.boing(); comment(pick(COMM.start), 1); }
  } else {
    acc += dt;
    let n = 0;
    while (acc >= 1 / 60 && n < 4) { if (S.hitStop > 0) { S.hitStop--; acc -= 1 / 60; n++; continue; } S.frame++; step(); updFx(); acc -= 1 / 60; n++; S.shake *= 0.86; if (S.shake < 0.3) S.shake = 0; }
    if (n === 4) acc = 0;
    if (m === 'fight') {
      S.clock -= dt;
      if (S.clock < 10 && !S.lowTime) { S.lowTime = true; comment('10 seconds left! hurry up, doodles!', 3); }
      if (S.clock <= 0) {
        addFx(view.w / 2, view.h * 0.42, 'TIME!', 120, INK, 110);
        S.timeout = true;
        endRound(bestByHp());
      }
    } else if (m === 'ko') {
      S.endT += dt;
      if (S.endT > 2) { S.endT = 0; showResult(); }
    }
  }
  drawWorld();
  drawHud();
  drawComment();
  drawFightExtras();
  if (S.mode === 'result') drawResult();
}

/* ---------------- input ---------------- */
const MAXPTS = 8000;
let totalPts = 0;
cv.addEventListener('pointerdown', e => {
  SFX.unlock();
  if (S.mode === 'book') {
    for (const r of S.stampHits || []) if (e.clientX >= r.x && e.clientX <= r.x + r.w && e.clientY >= r.y && e.clientY <= r.y + r.h) { r.go(); return; }
    S.bookDel = null;
    return;
  }
  if (S.mode === 'fight' && S.scrib > 0 && !S.scribCur) {
    try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    S.scribCur = { id: e.pointerId, color: COLORS[S.color], pts: [[e.clientX, e.clientY]] };
    return;
  }
  if (S.mode !== 'draw' || S.cur || S.strokes.length >= 200) return;
  if (!S.started) { S.started = true; S.drawT = DRAW_TIME; }
  totalPts = S.strokes.reduce((n, s) => n + s.pts.length, 0);
  try { cv.setPointerCapture(e.pointerId); } catch (_) {}
  S.cur = { id: e.pointerId, color: COLORS[S.color], pts: [[e.clientX, e.clientY]] };
  S.strokes.push(S.cur);
});
cv.addEventListener('pointermove', e => {
  const c = S.cur || S.scribCur; if (!c || c.id !== e.pointerId) return;
  if (c === S.cur && S.mode !== 'draw') return;
  const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e], cap = c === S.scribCur ? 400 : MAXPTS;
  for (const ev of (evs.length ? evs : [e])) {
    const l = c.pts[c.pts.length - 1];
    if (Math.hypot(ev.clientX - l[0], ev.clientY - l[1]) > 2.5 && (c === S.scribCur ? c.pts.length : totalPts) < cap) { c.pts.push([ev.clientX, ev.clientY]); if (c === S.cur) totalPts++; }
  }
});
const endStroke = e => {
  if (S.cur && S.cur.id === e.pointerId) S.cur = null;
  if (S.scribCur && S.scribCur.id === e.pointerId) { const st = S.scribCur; S.scribCur = null; if (S.mode === 'fight') dropScribble(st); }
};
cv.addEventListener('pointerup', endStroke);
cv.addEventListener('pointercancel', e => { if (S.scribCur && S.scribCur.id === e.pointerId) S.scribCur = null; endStroke(e); });
cv.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => {
  if (S.mode === 'draw' && (e.ctrlKey || e.metaKey) && e.code === 'KeyZ') { e.preventDefault(); undo(); }
  else if (S.mode === 'draw' && e.code === 'Enter') ready(false);
  else if (S.mode === 'result' && e.code === 'Enter' && !NET.on) beginDraw();
  else if (S.mode === 'book' && e.code === 'Escape') closeBook();
});
function undo() { S.cur = null; S.strokes.pop(); }
$('dUndo').onclick = undo;
$('dClear').onclick = () => { S.cur = null; S.strokes = []; };
$('ready').onclick = () => { SFX.unlock(); ready(false); };
$('again').onclick = beginDraw;
SFX.on = false;   // GameLake rule: sound and music start off
$('mute').onclick = () => { SFX.unlock(); SFX.on = !SFX.on; $('mute').setAttribute('aria-pressed', SFX.on ? 'true' : 'false'); if (SFX.on) SFX.pop(); };
$('hops').onclick = () => { S.teach = !S.teach; $('hops').setAttribute('aria-pressed', S.teach ? 'true' : 'false'); if (S.teach && S.mode === 'start') message(Lx('hopsStart')); };
const FRAMED = window.parent !== window;
let pageFull = false;
$('full').onclick = () => {
  if (FRAMED) { window.parent.postMessage({ scribble: 'full' }, location.origin); return; }
  try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (_) {}
};
addEventListener('message', e => { if (e.origin === location.origin && e.data && typeof e.data.scribbleFull === 'boolean') pageFull = e.data.scribbleFull; });
if (!FRAMED && !document.fullscreenEnabled) $('full').classList.add('hide');
$('menu').onclick = goMenu;
// distraction-free (full screen only): hide the header, the eye on the right edge brings it back; leaving full screen shows it again
let eyeAt = 0;
function setBar(hide) {
  const root = document.documentElement;
  if (root.classList.contains('nobar') === hide) return;
  root.classList.toggle('nobar', hide); eyeAt = performance.now(); resize();
  (hide ? $('eye') : $('dnd')).focus({ preventScroll: true });
}
function syncFull() {
  const on = !!document.fullscreenElement || pageFull;
  document.documentElement.classList.toggle('fs', on);
  if (!on) setBar(false);
}
$('dnd').onclick = () => setBar(true);
$('eye').onclick = () => setBar(false);
addEventListener('message', e => { if (e.origin === location.origin && e.data && typeof e.data.scribbleFull === 'boolean') syncFull(); });
document.addEventListener('fullscreenchange', syncFull);
$('book').onclick = () => S.mode === 'book' ? closeBook() : goBook();
$('bBack').onclick = closeBook;
$('play').onclick = () => { SFX.unlock(); S.party = 0; beginDraw(); };
// on GameLake the page opens its online card (invite a friend, post a challenge, or type a code); the party lobby is for doodles only
$('invite').onclick = () => { SFX.unlock(); if (FRAMED) window.parent.postMessage({ scribble: 'online' }, location.origin); else { goLobby(); copyInvite(true); } };
if (FRAMED) $('lCopy').classList.add('hide');
relabel();
// the language's words arrived (i18n.js): buttons and the ink swatches take them
function relabelAll() { relabel(); if (typeof netLabels === 'function') netLabels(); if ($('sw').children.length) buildSwatches(); if (S.mode === 'result') $('again').textContent = Lx(!S.party && S.winner === 0 ? 'nextRival' : 'again'); }
$('copy').onclick = () => { if (FRAMED) { S.seats = Math.max(3, S.seats); goLobby(); } else copyInvite(false); };
$('lCopy').onclick = () => copyInvite(false);
$('lBack').onclick = goStart;
$('lLess').onclick = () => { S.seats = Math.max(2, S.seats - 1); };
$('lMore').onclick = () => { S.seats = Math.min(6, S.seats + 1); };
$('lGo').onclick = () => { SFX.unlock(); S.party = S.seats > 2 ? S.seats : 0; beginDraw(); };
goStart();
// The first frame waits for every script (net.js loads after this file): a frame drawn in between hit NET / drawNetHud
// before they existed ("NET is not defined", seen on phones).
addEventListener('DOMContentLoaded', () => requestAnimationFrame(frame), { once: true });
