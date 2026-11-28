'use strict';
// Scribble Scuffle: goofy factors that sway each fight. By Shoaib.

const PERSONAS = [
  ['sneezy', 'allergic to fighting'], ['hiccup', 'has the hiccups'], ['dancer', 'loves to dance'],
  ['snacker', 'brought snacks'], ['grumpy', 'short temper'], ['lucky', 'lucky socks'],
];
function giveQuirks(f) {
  const bp = f.bp, q = [];
  if (bp.legs.length >= 4) q.push(['trip', 'too many legs']);
  else if (!bp.legs.length) q.push(['wiggle', 'no legs, just wiggles']);
  if (bp.wings.length) q.push(['flap', 'scaredy flapper']);
  if (bp.spikes.length >= 3) q.push(['pointy', 'dangerously pointy']);
  if (bp.massF >= 1.5) q.push(['chonk', 'absolute unit']);
  else if (bp.massF < 0.95) q.push(['zippy', 'tiny & zippy']);
  const hd = bp.pieces[bp.head];
  if (bp.head !== bp.torso && hd.b.d > SIZE * 0.5) q.push(['bighead', 'big head energy']);
  const keep = q.slice(0, 2);
  keep.push(pick(PERSONAS));
  f.quirks = keep;
  f.qx = {}; for (const k of keep) f.qx[k[0]] = true;
  f.onAttack = f.qx.pointy ? me => {
    if (Math.random() < 0.12 && !me.ko) {
      me.hp = Math.max(0, me.hp - 3); say(me, 'ouch! own spike', 34);
      if (me.hp <= 0) { me.cause = 'self'; knockOut(me); }
    }
  } : null;
}
function aiInput(f, e) {
  let I = botInput(f, e);
  if (f.qx.flap && f.hp < f.maxHp * 0.35 && (f.panicT = (f.panicT || 0) + 1) < 240) {   // panics for 4 s, then gets back to fighting
    if (!f.panicked) { f.panicked = true; say(f, 'nope nope nope!', 42); comment('it\'s flying away! coward!', 2); }
    I = { l: e.cx > f.cx, r: e.cx < f.cx, j: (S.frame % 16) < 8, a: false };
  }
  return I;
}
function quirkTick(f, e) {
  if (f.ko || S.over) return;
  if (!f.rage && f.hp < f.maxHp * (f.qx.grumpy ? 0.5 : 0.3)) { f.rage = true; say(f, 'RAGE MODE!', 50); SFX.boing(); comment(pick(COMM.rage), 2); }
  if (f.dance > 0) { f.dance--; if (f.dance % 10 === 0) { const s = (f.dance / 10) & 1 ? 1 : -1; for (const p of f.headPs) addVel(p, s * 3.5, -1); } }
  if (f.qx.trip && --f.tripT <= 0) {
    f.tripT = rnd(360, 700);
    if (f.groundT < 6) {
      const d = Math.sign(e.cx - f.cx) || 1;
      f.stun = 50;
      for (const p of f.headPs) addVel(p, d * 6, 2);
      for (const t of f.legTips) addVel(t, -d * 4, -2);
      say(f, 'tripped!'); SFX.boing(); comment('tripped over its own legs!', 1);
    }
  }
  if (--f.evT <= 0) {
    const P = f.quirks[f.quirks.length - 1][0];
    f.evT = rnd(300, 560);
    if (P === 'sneezy') { const d = Math.sign(f.cx - e.cx) || 1; for (const p of f.main) addVel(p, d * 7, -4); f.stun = 35; say(f, 'ACHOO!', 50); SFX.whoosh(); comment('bless you!', 1); }
    else if (P === 'hiccup') { f.evT = rnd(110, 220); for (const p of f.main) addVel(p, 0, -6); say(f, 'hic!', 34); SFX.pop(); }
    else if (P === 'dancer') { f.stun = 70; f.dance = 70; say(f, 'dance break!', 42); comment('it\'s dancing... in the middle of a fight?', 1); }
    else if (P === 'snacker') { f.evT = rnd(420, 700); if (f.hp < f.maxHp) { const h = Math.min(8, Math.round(f.maxHp - f.hp)); f.hp += h; say(f, 'snack! +' + h, 38); SFX.pop(); comment('a mid-fight snack. rude.', 1); } }
  }
}
