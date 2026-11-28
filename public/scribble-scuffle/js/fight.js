'use strict';
// Scribble Scuffle: setting up a fight and dropping scribbles into it. Shared by the page and the online table. By Shoaib.

// every blueprint on the page: one size for crowded fights, the boss bigger, drawings keep the size they were drawn at
function spawnAll(bps, boss) {
  const n = bps.length, sc = n <= 2 ? 1 : n <= 4 ? 0.75 : 0.62;
  const F = bps.map((bp, i) => spawn(bp, i, n, { sc: (boss ? (i ? 1.3 : 1) : sc) * (bp.size || 1) }));
  for (const f of F) { measure(f); giveQuirks(f); }
  return F;
}
// the blueprint of a player's drawing (a stamp: strokes packed in a 260 box) at the size it was drawn
function playerBlueprint(strokes, z) {
  const bp = analyze(mineStrokes(strokes));
  if (!bp) return null;
  let ink = 0, blue = 0;
  for (const s of strokes) { const L = pathLen(s.p); ink += L; if (s.c) blue += L; }
  z = clamp(+z || 1, 0.45, 1.7);
  bp.size = z;
  bp.hp = Math.round(bp.hp * (0.7 + 0.3 * z));
  bp.massF *= Math.pow(z, 0.8);
  bp.speed *= clamp(1 / Math.sqrt(z), 0.8, 1.3);
  bp.eyes = null;   // players' doodles look exactly as drawn: no added googly eyes
  bp.mainInk = blue * 2 > ink ? BLUE : INK;
  return bp;
}
// a scribble drawn during the fight (world points): a flat line on the ground is a banana peel, anything else drops from the sky
function dropAt(wp, color) {
  if (wp.length < 2 || pathLen(wp) < 18) return false;
  const b = bbox(wp);
  if (b.h < 34 && b.w > 50 && b.y1 > view.gy - 80) {
    const y = view.gy - 3;
    S.peels.push({ pts: [[b.x0, y], [(b.x0 + b.x1) / 2, y - 6], [b.x1, y]], x0: b.x0, x1: b.x1, life: 720, hit: new Set(), color });
    comment('is that a banana peel?', 3); SFX.pop(); return true;
  }
  const p = makeProp(wp, color);
  if (!p) return false;
  S.props.push(p);
  const kind = p.kindName, cx = p.ox, cy = p.oy;
  addFx(cx, Math.max(80, cy - 50), kind + '!', 40, color, 50);
  comment('here comes a ' + kind + '!', 3); SFX.whoosh();
  return true;
}
// a dropped scribble as a falling thing (pebble, brick or anvil by how much ink): the online page builds the table's props with it too
function makeProp(wp, color) {
  const bp = analyze([{ color, pts: wp }]);
  if (!bp) return null;
  bp.eyes = null;
  const b = bbox(wp), sc = Math.max(b.w, b.h, 60) / SIZE, L = pathLen(wp);
  const kind = L < 150 ? 'pebble' : L < 400 ? 'brick' : 'anvil', massF = kind === 'pebble' ? 0.9 : kind === 'brick' ? 1.6 : 2.6;
  const cx = b.cx, cy = Math.min(b.cy, view.gy - (bp.maxY * sc) - 4);
  const p = spawn(bp, 0, 1, { sc, x: cx, y: cy, prop: true, massF, life: 540 });
  p.kindName = kind; measure(p);
  return p;
}
// the doodle with the most HP left, or -2 for a tie
function bestByHp() {
  const alive = S.fighters.filter(f => !f.ko).sort((a, b) => b.hp / b.maxHp - a.hp / a.maxHp);
  if (!alive.length) return -2;
  if (alive.length > 1 && Math.abs(alive[0].hp / alive[0].maxHp - alive[1].hp / alive[1].maxHp) < 0.005) return -2;
  return alive[0].side;
}
