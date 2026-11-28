'use strict';
// Scribble Scuffle: opponent doodles and names. By Shoaib.

const jit = p => p.map(q => [q[0] + rnd(-1.2, 1.2), q[1] + rnd(-1.2, 1.2)]);
function circ(cx, cy, r) { const o = [], n = Math.max(18, Math.round(r * 0.8)); for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2 - Math.PI / 2; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; }
function lin(...pts) { const o = []; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], n = Math.max(2, Math.ceil(dist(a, b) / 6)); for (let k = i === 1 ? 0 : 1; k <= n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } return o; }
const shape = (...p) => lin(...p, p[0]);
function lumpy(cx, cy, r, f) { const o = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2; const rr = r * f(a); o.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return o; }
function star(cx, cy, R, r) { const o = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i & 1 ? r : R; o.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return shape(...o); }
function ell(cx, cy, rx, ry) { const o = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2 - Math.PI / 2; o.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return o; }
function wave(x0, y0, x1, y1, amp, n) { const o = []; for (let i = 0; i <= 24; i++) { const t = i / 24; o.push([x0 + (x1 - x0) * t + Math.sin(t * Math.PI * n) * amp, y0 + (y1 - y0) * t]); } return o; }
const BOTS = [
  { name: 'stick man', s: () => [circ(150, 60, 30), lin([150, 90], [150, 190]), lin([150, 120], [100, 165]), lin([150, 120], [205, 150]), lin([150, 190], [112, 262]), lin([150, 190], [190, 262])] },
  { name: 'blob', s: () => [circ(150, 165, 70), circ(150, 70, 31), lin([112, 222], [100, 272]), lin([188, 222], [200, 272]), lin([216, 172], [258, 150], [290, 172])] },
  { name: 'bat', s: () => [circ(150, 150, 30), shape([124, 140], [42, 96], [64, 136], [32, 160], [84, 168], [122, 162]), shape([176, 140], [258, 96], [236, 136], [268, 160], [216, 168], [178, 162]), lin([140, 122], [134, 100], [148, 120]), lin([158, 120], [166, 100], [162, 122])] },
  { name: 'noodle worm', s: () => { const w = []; for (let x = 20; x <= 236; x += 8) w.push([x, 215 + Math.sin(x / 24) * 18]); return [w, shape([234, 184], [296, 210], [234, 238]), lin(w[0], [6, 196], [-8, 222], [-20, 200])]; } },
  { name: 'table dog', s: () => [shape([88, 120], [222, 120], [222, 172], [88, 172]), lin([100, 172], [96, 240]), lin([130, 172], [132, 240]), lin([182, 172], [180, 240]), lin([210, 172], [216, 240]), circ(246, 96, 30), lin([88, 128], [52, 92])] },
  { name: 'spiky star', s: () => [star(150, 130, 72, 32), lin([108, 186], [100, 252]), lin([192, 186], [200, 252])] },
  { name: 'potato', s: () => [lumpy(150, 150, 62, a => 1 + 0.13 * Math.sin(3 * a) + 0.08 * Math.sin(5 * a + 1)), lin([126, 208], [120, 248]), lin([174, 208], [180, 248]), lin([210, 150], [244, 132])] },
  { name: 'cat', s: () => [ell(150, 175, 70, 42), circ(232, 118, 30), lin([214, 96], [218, 70], [232, 90]), lin([238, 90], [250, 68], [256, 100]), lin([100, 208], [96, 262]), lin([128, 214], [126, 262]), lin([172, 214], [174, 262]), lin([200, 208], [206, 262]), lin([80, 170], [46, 140], [40, 104])] },
  { name: 'ghost', s: () => [lin(...Array.from({ length: 17 }, (_, i) => [150 - 62 * Math.cos(i / 16 * Math.PI), 120 - 62 * Math.sin(i / 16 * Math.PI)]), [212, 220], [200, 204], [184, 222], [168, 204], [152, 222], [136, 204], [120, 222], [104, 204], [88, 220], [88, 120]), lin([90, 150], [56, 128]), lin([210, 150], [244, 128])] },
  { name: 'robot', s: () => [shape([100, 120], [200, 120], [200, 200], [100, 200]), shape([120, 66], [180, 66], [180, 120], [120, 120]), lin([150, 66], [150, 40], [162, 30]), lin([100, 140], [62, 170], [52, 140]), lin([200, 140], [238, 170], [248, 140]), lin([122, 200], [122, 262]), lin([178, 200], [178, 262])] },
  { name: 'snowman', s: () => [circ(150, 196, 58), circ(150, 104, 38), lin([110, 170], [66, 136], [56, 116]), lin([190, 170], [234, 136], [252, 124])] },
  { name: 'cactus', s: () => [lin([126, 262], [126, 70], [150, 50], [174, 70], [174, 262], [126, 262]), lin([126, 160], [88, 160], [88, 110]), lin([174, 130], [212, 130], [212, 86])] },
  { name: 'octopus', s: () => [circ(150, 110, 56), wave(108, 150, 80, 258, 10, 3), wave(130, 160, 118, 262, 9, 3), wave(150, 164, 152, 264, 9, 3), wave(170, 160, 184, 262, 9, 3), wave(192, 150, 222, 258, 10, 3)] },
  { name: 'shark', s: () => [lin([40, 190], [100, 160], [150, 110], [170, 156], [240, 166], [276, 196], [240, 222], [120, 226], [60, 214], [40, 190]), lin([60, 206], [24, 240], [20, 176], [44, 190]), lin([150, 224], [140, 254])] },
  { name: 'chicken', s: () => [circ(140, 180, 52), circ(196, 110, 24), lin([218, 104], [242, 112], [218, 120]), lin([126, 230], [122, 264], [108, 266]), lin([154, 230], [158, 264], [172, 266]), lin([92, 168], [70, 140], [82, 172])] },
  { name: 'mushroom', s: () => [lin([60, 140], [80, 90], [150, 64], [220, 90], [240, 140], [60, 140]), shape([122, 140], [178, 140], [178, 214], [122, 214]), lin([132, 214], [128, 262]), lin([168, 214], [172, 262])] },
  { name: 'dragon', s: () => [lumpy(150, 176, 54, a => 1 + 0.1 * Math.sin(2 * a)), circ(236, 128, 28), shape([120, 136], [70, 60], [104, 80], [130, 70], [146, 126]), shape([170, 134], [190, 62], [212, 88], [234, 70], [196, 140]), lin([112, 222], [106, 264]), lin([188, 222], [194, 264]), lin([96, 180], [50, 210], [26, 186], [40, 170])] },
  { name: 'spider', s: () => [circ(150, 170, 42), circ(150, 116, 20), lin([118, 152], [76, 120], [52, 168]), lin([114, 170], [66, 162], [44, 214]), lin([116, 190], [80, 210], [66, 262]), lin([126, 206], [108, 236], [104, 264]), lin([182, 152], [224, 120], [248, 168]), lin([186, 170], [234, 162], [256, 214]), lin([184, 190], [220, 210], [234, 262]), lin([174, 206], [192, 236], [196, 264])] },
  { name: 'crab', s: () => [ell(150, 190, 66, 36), lin([102, 170], [74, 120], [60, 96], [84, 92], [74, 120]), lin([198, 170], [226, 120], [240, 96], [216, 92], [226, 120]), lin([102, 210], [78, 258]), lin([124, 222], [112, 262]), lin([176, 222], [188, 262]), lin([198, 210], [222, 258])] },
  { name: 'bunny', s: () => [ell(150, 196, 50, 56), circ(150, 108, 34), lin([136, 76], [124, 22], [142, 30], [146, 76]), lin([156, 76], [168, 22], [184, 34], [164, 78]), lin([126, 248], [118, 264]), lin([174, 248], [182, 264])] },
];
// a doodle's strokes, wobbled a little and rounded to tenths (the online table sends them so every page builds the same doodle)
function botPick(avoid) {
  const no = [].concat(avoid || []), pool = BOTS.filter(t => !no.includes(t.name));
  const t = pick(pool.length ? pool : BOTS);
  return { name: t.name, pts: t.s().map(p => jit(p).map(q => [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10])) };
}
const bpOf = (pts, color) => analyze(pts.map(p => ({ color, pts: p })));
// avoid: names not to repeat (an array) or one name
function botBlueprint(color, avoid) {
  const o = botPick(avoid);
  return { bp: bpOf(o.pts, color), name: o.name, pts: o.pts };
}

/* ---------------- names ---------------- */
const N1 = ['Sir', 'Captain', 'Lil\'', 'Big', 'Professor', 'Mega', 'Count', 'Wobbly', 'Grumpy', 'Turbo', 'Sneaky', 'Baby', 'Lord', 'Dr.', 'Mighty'];
const N2 = ['Wobbles', 'Noodle', 'Bonkers', 'Squiggle', 'Pickles', 'Scribbles', 'Waffle', 'Blob', 'Spaghetti', 'Crumb', 'Squish', 'Meatball', 'Banana', 'Doodle', 'Potato', 'Bean'];
const randName = () => pick(N1) + ' ' + pick(N2);
