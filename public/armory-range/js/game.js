// Armory Range (playtest). A first-person shooting range with an armory of guns that upgrade when two of the same tier are
// dropped together. The crew shoots back: every enemy warns (a ring fills round its head) before it fires, so the skill is
// picking who to drop first. Losing a mission only costs that run's kill pay; coins, guns and the rack's income are never
// touched. All art is rendered in Blender and baked to WebP; the range is one plate plus three cut-out layers of whatever stands
// in front of each lane, so the crew walks behind crates, barrels and door frames.
// Fair play: missions come from the mission number alone. Nothing reads how you have played.

const $ = (id) => document.getElementById(id);
const cv = $("c");
const ctx = cv.getContext("2d");
const TEST = !!window.__GL_TEST__ || /[?&]test=1/.test(location.search);

// ---------------------------------------------------------------- guns: 16 models in three series (Field, Mk II, Mk III), then stars
// tier t: model (t-1) % 16, series floor((t-1) / 16). Past Mk III the art stays Mk III and the gun earns stars, so upgrading never ends.
const MODELS = [
  { name: "Pip", kind: "Pistol", rate: 3.2, snd: 1, len: 0.22, col: "#8a9a6a" },
  { name: "Warden", kind: "Service pistol", rate: 3.6, snd: 1, len: 0.25, col: "#c2ad85" },
  { name: "Six-Shot", kind: "Revolver", rate: 2.2, snd: 2, len: 0.3, col: "#c9ced4" },
  { name: "Buzz", kind: "Machine pistol", rate: 11, snd: 3, len: 0.27, col: "#7f9bb3" },
  { name: "Hornet", kind: "SMG", rate: 9, snd: 3, len: 0.5, col: "#9aa3ad" },
  { name: "Wasp", kind: "Compact SMG", rate: 12, snd: 3, len: 0.44, col: "#8a9a6a" },
  { name: "Thumper", kind: "Pump shotgun", rate: 1.4, pellets: 7, snd: 4, len: 0.72, col: "#c98552" },
  { name: "Breacher", kind: "Auto shotgun", rate: 3, pellets: 6, snd: 4, len: 0.66, col: "#d98552" },
  { name: "Ranger", kind: "Carbine", rate: 7, snd: 5, len: 0.56, col: "#c2ad85" },
  { name: "Marshal", kind: "Battle rifle", rate: 5.5, snd: 5, len: 0.68, col: "#8a9a6a" },
  { name: "Viper", kind: "Bullpup", rate: 8, snd: 5, len: 0.58, col: "#d9c39a" },
  { name: "Hawkeye", kind: "Marksman rifle", rate: 2.6, pierce: 2, snd: 6, len: 0.74, col: "#9c86ad" },
  { name: "Longshot", kind: "Sniper", rate: 1.1, pierce: 2, snd: 6, len: 0.86, col: "#8a9a6a" },
  { name: "Anvil", kind: "Heavy sniper", rate: 0.8, pierce: 3, snd: 6, len: 0.92, col: "#c2ad85" },
  { name: "Reaper", kind: "Machine gun", rate: 12, snd: 7, len: 0.78, col: "#c4564c" },
  { name: "Spinner", kind: "Minigun", rate: 18, snd: 7, len: 0.74, col: "#e0b65c" },
];
const NM = MODELS.length;
const SERIES = [{ tag: "", ring: null }, { tag: " Mk II", ring: "#d9b25a" }, { tag: " Mk III", ring: "#5fe3f2" }];
const modelOf = (t) => (t - 1) % NM;
const seriesOf = (t) => Math.floor((t - 1) / NM);
const starsOf = (t) => Math.max(0, seriesOf(t) - 2);
const artOf = (t) => modelOf(t) + 1 + NM * Math.min(2, seriesOf(t)); // 1..48
const TC = {};
function tier(t) {
  if (TC[t]) return TC[t];
  const m = MODELS[modelOf(t)], se = seriesOf(t), st = starsOf(t);
  return (TC[t] = { ...m, name: m.name + SERIES[Math.min(2, se)].tag + (st ? " ★" + st : ""), series: Math.min(2, se), stars: st });
}
const TIERS = new Proxy({}, { get: (_, k) => tier(+k) });
// economy, tuned with a simulated steady player: the top Field gun in about half an hour of play, Mk III over weeks
const dps = (t) => 30 * Math.pow(2, t - 1);
const perShot = (t) => dps(t) / TIERS[t].rate;
const income = (t) => 0.12 * Math.pow(1.5, t - 1);
const SLOTS = 12;
const BOX_S = 300; // the supply box unlocks every five minutes

const KINDS = {
  grunt: { hp: 60, speed: 1.15, warn: 2.7, dmg: 12, pay: 1, size: 1 },
  runner: { hp: 34, speed: 3.4, warn: 0, dmg: 0, pay: 1.4, size: 1 },
  shield: { hp: 70, speed: 0.9, warn: 3.0, dmg: 10, pay: 1.7, size: 1 },
  heavy: { hp: 170, speed: 0.75, warn: 3.4, dmg: 22, pay: 2.6, size: 1.14 },
  boss: { hp: 1100, speed: 0.6, warn: 2.2, dmg: 8, burst: 3, pay: 14, size: 1.32 },
};
// lanes sit between the rows of cover (world y in metres); a doorway in each side wall at every lane
const LANE_Y = [6.0, 9.4, 17.6];
const DOOR_X = 11.4, WALL_X = 9.4;

// ---------------------------------------------------------------- save
const KEY = "gl-armory-v1";
const fresh = () => ({ coins: 30, rack: [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], hand: 1, best: 1, bb: 0, mission: 1, last: Date.now(), sound: false, music: false, crateAt: Date.now() + 60000, kills: 0 });
let S = fresh();
try {
  const raw = localStorage.getItem(KEY);
  if (raw) S = Object.assign(fresh(), JSON.parse(raw));
} catch { /* storage blocked: play without saving */ }
if (!Array.isArray(S.rack) || S.rack.length !== SLOTS) S.rack = fresh().rack;
S.rack = S.rack.map((t) => Math.max(0, t | 0));
const save = () => {
  S.last = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* nothing to keep */ }
};

// ---------------------------------------------------------------- assets (guns past what you own load as you reach them)
let META = null;
const IMG = {};
function img(n) {
  if (IMG[n]) return IMG[n];
  const im = new Image(); im.decoding = "async"; im.src = "./img/" + n + ".webp"; IMG[n] = im; return im;
}
const ready = (im) => im && im.complete && im.naturalWidth > 0;
function wantGuns() { // every gun you own and the next one up
  const have = new Set([S.hand, ...S.rack].filter(Boolean).map(artOf));
  have.add(artOf(Math.max(S.best, S.hand, ...S.rack) + 1));
  have.forEach((a) => img("g" + a));
}
async function loadAll() {
  META = await (await fetch("./meta.json")).json();
  // crew sheets: only the kinds this mission sends; the rest load in the background
  const kinds = new Set(["grunt", ...missionPlan(S.mission).map((p) => p.kind)]);
  const names = ["range", "layer0", "layer1", "layer2", ...[...kinds].map((k) => "e_" + k), "box_locked", "box_ready", ...new Set([S.hand, ...S.rack].filter(Boolean).map((t) => "g" + artOf(t)))];
  let done = 0;
  await Promise.all(names.map((n) => new Promise((res) => {
    const im = img(n);
    const fin = () => { done++; $("bar").style.setProperty("--p", Math.round((done / names.length) * 100) + "%"); res(); };
    if (im.complete) fin(); else { im.onload = fin; im.onerror = fin; }
  })));
}

// ---------------------------------------------------------------- sound: recorded effects and two music loops, off until switched on
let AC = null, MASTER = null, MUSIC = null;
const BUF = {}, LOADING = {};
const SFX_NAMES = ["g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "hit", "head", "block", "enemy", "hurt", "coin", "merge", "unlock", "shake", "warn", "down", "click", "start", "win"];
function ac() {
  if (!AC) {
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      MASTER = AC.createGain(); MASTER.gain.value = 0.8; MASTER.connect(AC.destination);
      MUSIC = AC.createGain(); MUSIC.gain.value = 0.32; MUSIC.connect(AC.destination);
    } catch { return null; }
  }
  if (AC.state === "suspended") AC.resume();
  return AC;
}
function loadBuf(n) {
  if (BUF[n] || LOADING[n] || !ac()) return;
  LOADING[n] = fetch("./snd/" + n + ".mp3").then((r) => r.arrayBuffer()).then((a) => AC.decodeAudioData(a)).then((b) => { BUF[n] = b; }).catch(() => {});
}
function loadSounds() { if (S.sound) SFX_NAMES.forEach(loadBuf); if (S.music) { loadBuf("m_mission"); loadBuf("m_armory"); } }
let voices = 0;
function play(n, { vol = 1, rate = 1, jitter = 0.04 } = {}) {
  if (!S.sound || !ac() || !BUF[n] || voices > 14) return;
  const s = AC.createBufferSource(); s.buffer = BUF[n];
  s.playbackRate.value = rate * (1 + (Math.random() - 0.5) * 2 * jitter);
  const g = AC.createGain(); g.gain.value = vol;
  s.connect(g).connect(MASTER); s.start(); voices++; s.onended = () => voices--;
}
const SFX = {
  shot(t) {
    const g = MODELS[modelOf(t)].snd, se = Math.min(2, seriesOf(t));
    const vol = [0, 0.55, 0.6, 0.38, 0.7, 0.5, 0.75, 0.3][g];
    play("g" + g, { vol, rate: se === 1 ? 0.93 : 1 });
    if (se === 2) play("g8", { vol: 0.14, rate: 1.25 }); // Mk III guns carry a charged edge
  },
  hit: () => play("hit", { vol: 0.45 }),
  head: () => play("head", { vol: 0.55 }),
  block: () => play("block", { vol: 0.5 }),
  enemy: () => play("enemy", { vol: 0.4 }),
  hurt: () => play("hurt", { vol: 0.55 }),
  coin: () => play("coin", { vol: 0.45 }),
  merge: () => play("merge", { vol: 0.6, jitter: 0 }),
  unlock: () => play("unlock", { vol: 0.6, jitter: 0 }),
  shake: () => play("shake", { vol: 0.35 }),
  warn: () => play("warn", { vol: 0.25, jitter: 0 }),
  down: () => play("down", { vol: 0.5 }),
  click: () => play("click", { vol: 0.4, jitter: 0.02 }),
  start: () => play("start", { vol: 0.5, jitter: 0 }),
  win: () => play("win", { vol: 0.55, jitter: 0 }),
};
let track = null, trackName = "";
function music() {
  const want = !S.music ? "" : mode === "play" ? "m_mission" : "m_armory";
  if (want === trackName && (track || !want)) return;
  if (want && !BUF[want]) { loadBuf(want); return; }
  const a = ac(); if (!a) return;
  if (track) { const old = track; old.g.gain.setTargetAtTime(0, a.currentTime, 0.4); setTimeout(() => { try { old.s.stop(); } catch { /* done */ } }, 2000); track = null; }
  trackName = want;
  if (!want) return;
  const s = a.createBufferSource(); s.buffer = BUF[want]; s.loop = true;
  const g = a.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(1, a.currentTime, 0.5);
  s.connect(g).connect(MUSIC); s.start(); track = { s, g };
}

// ---------------------------------------------------------------- layout
let W = 0, H = 0, DPR = 1, L = {};
let sheet = false; // phones: the armory is a sheet that opens on tap
function layout() {
  DPR = Math.min(window.devicePixelRatio || 1, matchMedia("(pointer: coarse)").matches ? 2 : 2);
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  const bar = 50;
  const wide = W >= 700 && W > H * 1.1;
  const l = { bar, wide };
  if (wide) {
    const pw = Math.round(Math.min(460, Math.max(360, W * 0.34)));
    l.range = { x: 0, y: bar, w: W - pw, h: H - bar };
    l.panel = { x: W - pw, y: bar, w: pw, h: H - bar };
  } else {
    const dock = 66;
    l.range = { x: 0, y: bar, w: W, h: H - bar - dock };
    l.dock = { x: 0, y: H - dock, w: W, h: dock };
    const sh = Math.round(Math.min(H - bar - 40, Math.max(420, H * 0.7)));
    l.panel = { x: 0, y: H - sh, w: W, h: sh };
  }
  // panel parts
  const p = l.panel, pad = 12;
  const head = wide ? 34 : 44;
  const rowH = wide ? Math.min(84, Math.max(66, p.h * 0.13)) : Math.min(78, Math.max(64, p.h * 0.13));
  const handH = wide ? Math.min(86, Math.max(62, p.h * 0.15)) : Math.min(64, Math.max(50, p.h * 0.12));
  l.hand = { x: p.x + pad, y: p.y + pad + head, w: p.w - pad * 2, h: handH };
  const gy = l.hand.y + handH + 10;
  const gh = p.y + p.h - pad - rowH - 10 - gy;
  const cols = wide ? 3 : 4, rows = wide ? 4 : 3, gap = 8;
  const cw = (p.w - pad * 2 - gap * (cols - 1)) / cols;
  const ch = Math.min(cw * (wide ? 0.8 : 0.95), (gh - gap * (rows - 1)) / rows);
  l.slots = [];
  for (let i = 0; i < SLOTS; i++) l.slots.push({ x: p.x + pad + (i % cols) * (cw + gap), y: gy + Math.floor(i / cols) * (ch + gap), w: cw, h: ch });
  const by = p.y + p.h - pad - rowH;
  const bw = Math.min(150, (p.w - pad * 2) * 0.36);
  l.buy = { x: p.x + pad, y: by, w: p.w - pad * 3 - bw, h: rowH };
  l.box = { x: p.x + p.w - pad - bw, y: by, w: bw, h: rowH };
  l.close = wide ? null : { x: p.x + p.w - 52, y: p.y + 6, w: 44, h: 36 };
  // top bar buttons
  l.full = { x: W - 10 - 40, y: 5, w: 40, h: 40 };
  l.snd = { x: W - 10 - 40 - 8 - 40, y: 5, w: 40, h: 40 };
  l.sndCard = { x: Math.max(8, W - 236), y: bar + 6, w: 226, h: 120 };
  // range: the plate (16:9 below, headroom above) fitted to cover and held to the bottom
  const r = l.range, R = META.range;
  // computers see the 16:9 lower part; phones a taller slice, zoomed a little, with the bench tucked under the dock
  const s = wide ? Math.max(r.w / R.w, r.h / (R.h * 0.66)) : Math.max(r.w / (R.w * 0.42), r.h / (R.h * 0.9));
  l.img = { s, ox: r.x + (r.w - R.w * s) * 0.5, oy: r.y + r.h - R.h * s * (wide ? 0.97 : 0.94) };
  l.start = { x: r.x + r.w / 2 - 110, y: r.y + r.h * 0.5, w: 220, h: 58 };
  L = l;
}
// world → screen with the Blender camera (x right, y forward, z up, metres)
function proj(x, y, z) {
  const R = META.range, c = R.cos, sn = R.sin;
  const D = y - R.camY, d = R.camZ - z;
  const zc = D * c + d * sn, yc = d * c - D * sn;
  const u = R.w / 2 + (R.f * x) / zc, v = R.h / 2 + R.shift * R.w + (R.f * yc) / zc;
  return { x: L.img.ox + u * L.img.s, y: L.img.oy + v * L.img.s, k: (R.f / zc) * L.img.s };
}
function unprojX(sx, y) { // screen x on the floor at lane y → world x
  const R = META.range, D = y - R.camY, zc = D * R.cos + R.camZ * R.sin;
  return (((sx - L.img.ox) / L.img.s - R.w / 2) * zc) / R.f;
}
function visXRange(y) {
  const r = L.range;
  return [Math.max(-WALL_X, unprojX(r.x, y)), Math.min(WALL_X, unprojX(r.x + r.w, y))];
}

// ---------------------------------------------------------------- game state
let mode = "idle"; // idle | play | won | lost
let enemies = [], plan = [], spawnT = 0, hp = 100, pot = 0, fx = [], floaters = [], hurtT = 0, cracks = [], shake = 0;
let cross = { x: 0, y: 0, on: false }, firing = false, fireCd = 0, recoil = 0, flashT = 0, tracers = [], aimA = 0, aimX = 0;
let drag = null, overlay = null, toast = null, pulseT = 0, sndOpen = false, flyer = null, boxAnim = 0, shakeClock = 0;
let full = false;

function missionPlan(m) {
  const n = Math.min(18, 5 + Math.floor(m * 0.7));
  const boss = m % 10 === 0;
  const out = [];
  // a seeded walk so a mission is the same every time it's played
  let seed = m * 9301 + 49297;
  const rnd = () => ((seed = (seed * 233280 + 49297) % 2147483647) / 2147483647);
  for (let i = 0; i < (boss ? Math.max(3, Math.floor(n / 2)) : n); i++) {
    const r = rnd();
    let k = "grunt";
    if (m >= 6 && r < 0.16) k = "heavy";
    else if (m >= 4 && r < 0.36) k = "shield";
    else if (m >= 2 && r < 0.58) k = "runner";
    out.push({ kind: k, lane: Math.floor(rnd() * 3), side: rnd() < 0.5 ? -1 : 1, r: rnd() });
  }
  if (boss) out.splice(1, 0, { kind: "boss", lane: 1, side: 1, r: 0.5 });
  return out;
}
const hpScale = (m) => Math.pow(1.26, m - 1);
const payScale = (m) => Math.pow(1.14, m - 1);
const maxAlive = (m) => Math.min(5, 2 + Math.floor(m / 5));

function startMission(waited) {
  if (mode === "play") return;
  plan = missionPlan(S.mission);
  const need = [...new Set(plan.map((p) => "e_" + p.kind))].map(img);
  if (!waited && need.some((im) => !ready(im))) { toastMsg("Loading the crew…"); Promise.all(need.map((im) => im.decode().catch(() => {}))).then(() => startMission(true)); return; }
  enemies = []; spawnT = 0.8; hp = 100; pot = 0; cracks = []; fx = []; hurtT = 0;
  mode = "play"; sheet = false;
  SFX.start();
}
function spawn(p) {
  const k = KINDS[p.kind];
  const lane = p.kind === "boss" ? 1 : p.kind === "runner" ? Math.min(1, p.lane) : p.lane;
  const y = LANE_Y[lane];
  const [v0, v1] = visXRange(y);
  // enter through the doorway when it's in view, otherwise from just past the edge of the screen
  const r = L.range, e0 = unprojX(r.x, y), e1 = unprojX(r.x + r.w, y);
  const x0 = p.side < 0 ? -Math.min(DOOR_X, -e0 + 1.2) : Math.min(DOOR_X, e1 + 1.2);
  const e = {
    kind: p.kind, lane, y, x: x0, dir: -p.side,
    hp: k.hp * hpScale(S.mission), max: k.hp * hpScale(S.mission),
    st: "walk", t: 0, warn: 0, hit: 0, flash: 0, shots: 0,
  };
  e.target = v0 + (v1 - v0) * (0.18 + 0.64 * p.r);
  if (p.kind === "runner") e.target = p.side < 0 ? Math.min(DOOR_X, e1 + 1.5) : -Math.min(DOOR_X, -e0 + 1.5);
  enemies.push(e);
}

// sprite box for an enemy on screen
function box(e) {
  const m = META.enemies[e.kind];
  const g = proj(e.x, e.y, 0);
  const sc = (g.k * KINDS[e.kind].size) / m.pxm;
  const bodyH = m.body * sc;
  const top = g.y - (m.ground - m.top) * sc;
  const w = bodyH * 0.34;
  return { sc, gx: g.x, gy: g.y, top, bodyH, w, head: top + bodyH * 0.17 };
}
function frameOf(e) {
  const m = META.enemies[e.kind];
  if (e.st === "die") return m.die + Math.min(4, Math.floor(e.t / 0.11));
  if (e.st === "hit") return m.hit + (e.t < 0.12 ? 0 : 1);
  if (e.st === "aim" || e.st === "fire") return m.aim;
  return Math.floor(e.t * (e.kind === "runner" ? 13 : 9)) % m.walk;
}

function shoot() {
  const t = S.hand;
  const T = TIERS[t];
  recoil = 1; flashT = 0.05;
  SFX.shot(t);
  const pellets = T.pellets || 1;
  const dmg = perShot(t) / pellets;
  const spread = pellets > 1 ? Math.max(16, L.range.h * 0.045) : 0;
  const mz = gunPose().muzzle;
  let hitAny = false;
  for (let p = 0; p < pellets; p++) {
    const px = cross.x + (Math.random() - 0.5) * 2 * spread, py = cross.y + (Math.random() - 0.5) * 2 * spread;
    let left = T.pierce || 1;
    const order = enemies.filter((e) => e.st !== "die").sort((a, b) => a.y - b.y);
    for (const e of order) {
      if (left <= 0) break;
      const b = box(e);
      if (px < b.gx - b.w / 2 || px > b.gx + b.w / 2 || py < b.top || py > b.gy) continue;
      if (hiddenAt(e, px, py)) continue; // cover in front takes the round
      const head = py < b.head;
      let d = dmg * (head ? 2 : 1);
      let blocked = false;
      if (e.kind === "shield" && !head) { d *= 0.15; blocked = true; }
      e.hp -= d; e.flash = 0.08; left--; hitAny = true;
      floaters.push({ x: px, y: head ? b.top - 6 : py, txt: fmt(d), col: head ? "#ffd36b" : blocked ? "#9aa3ad" : "#f2efe8", t: 0, big: head });
      if (head) SFX.head(); else if (blocked) SFX.block(); else SFX.hit();
      if (e.hp <= 0) kill(e, head);
      else if (e.st !== "fire" && !blocked && d > e.max * 0.08) { e.prev = e.st; e.st = "hit"; e.t = 0; e.warn = Math.max(0, e.warn - 0.25); }
    }
    tracers.push({ x0: mz.x, y0: mz.y, x: px, y: py, t: 0.07 });
  }
  if (!hitAny) fx.push({ k: "dust", x: cross.x, y: cross.y, t: 0 });
}
// is this screen point on an enemy covered by a layer in front of its lane?
const MASK = {};
function hiddenAt(e, px, py) {
  const lay = META.layers[e.lane], m = MASK[e.lane]; if (!m) return false; // each layer holds everything nearer than its lane
  const u = Math.floor((px - L.img.ox) / L.img.s) - lay.x, v = Math.floor((py - L.img.oy) / L.img.s) - lay.y;
  if (u < 0 || v < 0 || u >= lay.w || v >= lay.h) return false;
  return !!m[(v >> 2) * Math.ceil(lay.w / 4) + (u >> 2)];
}
function buildMasks() { // a quarter-resolution alpha map of each layer, for hit tests
  META.layers.forEach((lay, i) => {
    const im = IMG["layer" + i]; if (!ready(im)) return;
    const w = Math.ceil(lay.w / 4), h = Math.ceil(lay.h / 4);
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data, m = new Uint8Array(w * h);
    for (let k = 0; k < m.length; k++) m[k] = d[k * 4 + 3] > 160 ? 1 : 0;
    MASK[i] = m;
  });
}
function kill(e, head) {
  e.st = "die"; e.t = 0;
  const pay = Math.round(4 * payScale(S.mission) * KINDS[e.kind].pay * (head ? 1.25 : 1));
  pot += pay; S.kills++;
  const b = box(e);
  floaters.push({ x: b.gx, y: b.top - 20, txt: "+" + fmt(pay), col: "#ffd36b", t: 0, coin: true });
  SFX.down();
}

function endMission(won) {
  mode = won ? "won" : "lost";
  firing = false;
  let paid = 0;
  if (won) {
    const bonus = Math.round(25 * payScale(S.mission) * (S.mission % 10 === 0 ? 3 : 1));
    paid = pot + bonus;
    S.coins += paid;
    overlay = { k: "won", m: S.mission, kills: pot, bonus };
    S.mission++;
    SFX.win();
  } else {
    overlay = { k: "lost", m: S.mission, lost: pot };
  }
  save();
  post({ armory: "round", won, mission: overlay.m });
}

// ---------------------------------------------------------------- armory
const best = () => Math.max(S.hand, ...S.rack);
const buyTier = () => Math.max(1, best() - 3);
const price = () => Math.round(25 * Math.pow(2.5, buyTier() - 1) * Math.pow(1.1, S.bb));
const rackIncome = () => S.rack.reduce((a, t) => a + (t > 0 ? income(t) : 0), 0) + income(S.hand);
function emptySlot() { return S.rack.findIndex((t) => t === 0); }
function buy() {
  const i = emptySlot();
  if (i < 0) { toastMsg("Rack full: upgrade two of a kind"); return; }
  const p = price();
  if (S.coins < p) { toastMsg("Not enough coins"); return; }
  S.coins -= p; S.bb++; S.rack[i] = buyTier(); bump(i); SFX.click(); save();
}
const boxReady = () => Date.now() >= S.crateAt;
function openBox() {
  if (flyer || boxAnim > 0) return;
  if (!boxReady()) { toastMsg("Supply box unlocks in " + clock((S.crateAt - Date.now()) / 1000)); return; }
  const i = emptySlot();
  if (i < 0) { toastMsg("Make room on the rack first"); return; }
  const t = buyTier() + (Math.random() < 0.2 ? 1 : 0);
  S.crateAt = Date.now() + BOX_S * 1000;
  boxAnim = 0.55; SFX.unlock();
  const b = L.box, r = L.slots[i];
  flyer = { t, i, x0: b.x + b.w / 2, y0: b.y + b.h * 0.3, x1: r.x + r.w / 2, y1: r.y + r.h / 2, k: -0.35 };
  img("g" + artOf(t));
  save();
}
const clock = (s) => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const bumps = {};
function bump(i) { bumps[i] = 1; }
function upgradeInto(target, t) {
  const nt = t + 1;
  if (target === "hand") S.hand = nt; else S.rack[target] = nt;
  SFX.merge();
  if (target !== "hand") bump(target);
  if (nt > S.best) { S.best = nt; S.bb = 0; overlay = { k: "unlock", t: nt, slot: target }; setTimeout(SFX.unlock, 250); }
  img("g" + artOf(nt)); img("g" + artOf(nt + 1));
  save();
}
function dropOn(from, to) {
  if (from === to) return;
  const ft = from === "hand" ? S.hand : S.rack[from];
  const tt = to === "hand" ? S.hand : S.rack[to];
  if (from === "hand" && to !== "hand" && tt === 0) return; // the hand is never left empty
  if (ft === tt && ft > 0) {
    if (from === "hand") {
      upgradeInto(to, ft);
      const bi = bestRack(); S.hand = bi >= 0 ? S.rack[bi] : 1; if (bi >= 0) S.rack[bi] = 0;
    } else { S.rack[from] = 0; upgradeInto(to, ft); }
    return;
  }
  if (to === "hand") { S.hand = ft; S.rack[from] = tt; }
  else if (from === "hand") { S.hand = tt; S.rack[to] = ft; }
  else { S.rack[to] = ft; S.rack[from] = tt; }
  SFX.click(); save();
}
function bestRack() { let bi = -1; S.rack.forEach((t, i) => { if (t > 0 && (bi < 0 || t > S.rack[bi])) bi = i; }); return bi; }
function hasPair() { const n = {}; for (const t of [S.hand, ...S.rack]) if (t) { if (n[t]) return true; n[t] = 1; } return false; }
function toastMsg(s) { toast = { s, t: 2.2 }; }

// ---------------------------------------------------------------- input
const inR = (p, r) => r && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
const panelOn = () => L.wide || sheet;
const slotAt = (p) => { if (!panelOn()) return null; if (inR(p, L.hand)) return "hand"; const i = L.slots.findIndex((r) => inR(p, r)); return i >= 0 ? i : null; };
function pos(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
let touchAim = false;
cv.addEventListener("pointerdown", (ev) => {
  const p = pos(ev);
  cv.setPointerCapture(ev.pointerId);
  if (S.sound || S.music) ac();
  if (inR(p, L.snd)) { sndOpen = !sndOpen; return; }
  if (inR(p, L.full)) { post({ armory: "full" }); return; }
  if (sndOpen) { sndTap(p); return; }
  if (overlay) { overlayTap(p); return; }
  if (!L.wide) {
    if (sheet) {
      if (inR(p, L.close) || p.y < L.panel.y) { sheet = false; SFX.click(); return; }
    } else if (inR(p, L.dock)) { sheet = true; SFX.click(); return; }
  }
  if (!sheet && inR(p, L.range)) {
    if (mode === "play") {
      touchAim = ev.pointerType !== "mouse";
      setCross(p); firing = true;
      if (fireCd <= 0) { shoot(); fireCd = 1 / TIERS[S.hand].rate; }
    } else if (inR(p, L.start)) startMission();
    return;
  }
  if (!panelOn()) return;
  if (inR(p, L.buy)) { buy(); return; }
  if (inR(p, L.box)) { openBox(); return; }
  const s = slotAt(p);
  if (s !== null && (s === "hand" || S.rack[s] > 0)) drag = { from: s, x: p.x, y: p.y, sx: p.x, sy: p.y, moved: false };
});
cv.addEventListener("pointermove", (ev) => {
  const p = pos(ev);
  cv.classList.toggle("ui", !inR(p, L.range) || mode !== "play" || !!overlay || sheet || sndOpen);
  if (drag) { drag.x = p.x; drag.y = p.y; if (Math.hypot(p.x - drag.sx, p.y - drag.sy) > 8) drag.moved = true; return; }
  if (!sheet && inR(p, L.range) && (ev.pointerType === "mouse" || firing)) { touchAim = ev.pointerType !== "mouse"; setCross(p); }
  else if (ev.pointerType === "mouse") cross.on = false;
});
const up = (ev) => {
  const p = pos(ev);
  firing = false;
  if (drag) {
    const to = slotAt(p);
    if (!drag.moved) { if (drag.from !== "hand") dropOn(drag.from, "hand"); } // a tap on a rack gun equips it
    else if (to !== null) dropOn(drag.from, to);
    drag = null;
  }
  if (ev.pointerType !== "mouse") cross.on = mode === "play" && cross.on;
};
cv.addEventListener("pointerup", up);
cv.addEventListener("pointercancel", up);
function setCross(p) {
  const r = L.range;
  const y = touchAim ? p.y - Math.min(80, r.h * 0.14) : p.y; // a finger never hides what it aims at
  cross = { x: Math.max(r.x + 4, Math.min(r.x + r.w - 4, p.x)), y: Math.max(r.y + 4, Math.min(r.y + r.h - 4, y)), on: true };
}
addEventListener("keydown", (e) => {
  if (e.key === "Escape") { sndOpen = false; sheet = false; }
  if (e.key === " " || e.key === "Enter") { if (overlay) overlayTap(null); else if (mode !== "play") startMission(); e.preventDefault(); }
});
function sndTap(p) {
  const c = L.sndCard;
  if (!inR(p, c)) { sndOpen = false; return; }
  if (p.y < c.y + 52) { S.music = !S.music; if (S.music) { ac(); loadBuf("m_mission"); loadBuf("m_armory"); } }
  else if (p.y < c.y + 92) { S.sound = !S.sound; if (S.sound) { ac(); loadSounds(); setTimeout(SFX.click, 120); } }
  save();
}

function overlayTap(p) {
  const o = overlay; if (!o) return;
  const btns = o.btns || [];
  const hitBtn = p ? btns.find((b) => inR(p, b)) : btns[0];
  if (!hitBtn) return;
  SFX.click();
  if (o.k === "unlock") {
    if (hitBtn.id === "equip" && o.slot !== "hand") { const t = S.rack[o.slot]; S.rack[o.slot] = S.hand; S.hand = t; save(); }
    overlay = null; return;
  }
  if (o.k === "away") { overlay = null; return; }
  if (o.k === "won" || o.k === "lost") { overlay = null; mode = "idle"; enemies = []; if (hitBtn.id === "go") startMission(); else if (!L.wide) sheet = true; }
}

// ---------------------------------------------------------------- parent page
function post(m) { try { parent.postMessage(m, location.origin); } catch { /* not framed */ } }
addEventListener("message", (e) => {
  if (e.origin !== location.origin || !e.data || typeof e.data !== "object") return;
  if ("armoryFull" in e.data) full = !!e.data.armoryFull;
});

// ---------------------------------------------------------------- update
function update(dt) {
  S.coins += rackIncome() * dt; // the rack pays all the time, mission or not
  pulseT += dt; shakeClock += dt;
  for (const k in bumps) { bumps[k] -= dt * 3; if (bumps[k] <= 0) delete bumps[k]; }
  if (toast) { toast.t -= dt; if (toast.t <= 0) toast = null; }
  recoil = Math.max(0, recoil - dt * 9); flashT = Math.max(0, flashT - dt); hurtT = Math.max(0, hurtT - dt); shake = Math.max(0, shake - dt * 4);
  boxAnim = Math.max(0, boxAnim - dt);
  if (flyer && boxAnim <= 0.2) { flyer.k += dt / 0.45; if (flyer.k >= 1) { S.rack[flyer.i] = flyer.t; bump(flyer.i); SFX.coin(); flyer = null; save(); } }
  if (boxReady() && panelOn() && shakeClock > 1.6) { shakeClock = 0; SFX.shake(); }
  tracers = tracers.filter((tr) => (tr.t -= dt) > 0);
  fx = fx.filter((f) => (f.t += dt) < 0.4);
  floaters = floaters.filter((f) => (f.t += dt) < 0.9);
  cracks = cracks.filter((c) => (c.t += dt) < 2.2);
  // the view model eases toward the crosshair
  const r = L.range, tx = cross.on ? cross.x : r.x + r.w * 0.55;
  aimX += (tx - aimX) * Math.min(1, dt * 14);
  music();
  if (mode !== "play") return;
  fireCd -= dt;
  if (firing && fireCd <= 0 && !overlay && !sheet) { shoot(); fireCd += 1 / TIERS[S.hand].rate; if (fireCd < 0) fireCd = 0; }
  spawnT -= dt;
  const alive = enemies.filter((e) => e.st !== "die").length;
  if (plan.length && spawnT <= 0 && alive < maxAlive(S.mission)) { spawn(plan.shift()); spawnT = 0.9 + Math.random() * 1.2; }
  const wm = 0.85 - Math.min(0.3, S.mission * 0.008); // the warning gets a little shorter as missions climb
  for (const e of enemies) {
    const k = KINDS[e.kind];
    e.t += dt; e.flash = Math.max(0, e.flash - dt);
    const speed = k.speed * 0.95;
    if (e.st === "walk") {
      const dx = e.target - e.x;
      if (Math.abs(dx) < speed * dt * 1.5) {
        if (e.kind === "runner") { e.gone = true; continue; }
        e.st = "aim"; e.t = 0; e.warn = 0;
      } else { e.dir = Math.sign(dx); e.x += e.dir * speed * dt; }
    } else if (e.st === "aim") {
      e.warn += dt / (k.warn * wm);
      if (e.warn > 0.7 && Math.floor(e.t * 4) !== Math.floor((e.t - dt) * 4)) SFX.warn();
      if (e.warn >= 1) { e.st = "fire"; e.t = 0; e.shots = k.burst || 1; e.shotT = 0; }
    } else if (e.st === "fire") {
      e.shotT -= dt;
      if (e.shotT <= 0 && e.shots > 0) {
        e.shots--; e.shotT = 0.16;
        hp -= k.dmg; hurtT = 0.35; shake = 1; e.muzzle = 0.06;
        SFX.enemy(); setTimeout(SFX.hurt, 60);
        cracks.push({ x: r.x + r.w * (0.2 + Math.random() * 0.6), y: r.y + r.h * (0.25 + Math.random() * 0.5), t: 0, seed: Math.random() * 1000 });
        if (hp <= 0) { hp = 0; endMission(false); return; }
      }
      if (e.shots <= 0 && e.shotT <= 0) {
        e.t = 0; e.warn = 0;
        if (Math.random() < 0.45) { const [v0, v1] = visXRange(e.y); e.st = "walk"; e.target = v0 + (v1 - v0) * (0.12 + 0.76 * Math.random()); } else e.st = "aim";
      }
    } else if (e.st === "hit") {
      if (e.t > 0.32) { e.st = e.prev === "walk" ? "walk" : "aim"; e.t = 0; }
    }
    if (e.muzzle) e.muzzle = Math.max(0, e.muzzle - dt);
  }
  enemies = enemies.filter((e) => !e.gone && !(e.st === "die" && e.t > 1.6));
  if (!plan.length && !enemies.some((e) => e.st !== "die")) endMission(true);
}

// ---------------------------------------------------------------- draw helpers
const fmt = (n) => {
  n = Math.floor(n);
  if (n < 1000) return String(n);
  if (n >= 1e30) return n.toExponential(2).replace("e+", "e");
  const u = ["K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No"]; let i = -1;
  while (n >= 1000 && i < u.length - 1) { n /= 1000; i++; }
  return (n < 10 ? n.toFixed(2) : n < 100 ? n.toFixed(1) : Math.floor(n)) + u[i];
};
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function text(s, x, y, size, col, align = "left", weight = 600, font = "Saira") {
  ctx.font = `${weight} ${size}px '${font}', system-ui, sans-serif`; ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = "middle"; ctx.fillText(s, x, y);
}
function fitText(s, x, y, size, maxW, col, align, weight, font) {
  ctx.font = `${weight} ${size}px '${font}', system-ui, sans-serif`;
  const w = ctx.measureText(s).width; text(s, x, y, w > maxW ? Math.max(10, size * (maxW / w)) : size, col, align, weight, font);
}
function coinIcon(x, y, r) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = "#d9a640"; ctx.fill();
  ctx.lineWidth = Math.max(1.5, r * 0.18); ctx.strokeStyle = "#7a5a1c"; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0, 7); ctx.strokeStyle = "rgba(122,90,28,.7)"; ctx.lineWidth = Math.max(1, r * 0.12); ctx.stroke();
}
function gunIcon(t, r, alpha = 1) {
  const im = img("g" + artOf(t)); if (!ready(im)) return;
  const s = Math.min((r.w * 0.86) / im.width, (r.h * 0.7) / im.height);
  ctx.globalAlpha = alpha;
  ctx.drawImage(im, r.x + (r.w - im.width * s) / 2, r.y + (r.h - im.height * s) / 2 + r.h * 0.04, im.width * s, im.height * s);
  ctx.globalAlpha = 1;
}
function tierBadge(t, x, y) {
  const ring = SERIES[Math.min(2, seriesOf(t))].ring, st = starsOf(t);
  ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fillStyle = TIERS[t].col; ctx.fill();
  if (ring) { ctx.lineWidth = 2.5; ctx.strokeStyle = ring; ctx.stroke(); }
  text(String(t), x, y + 1, t > 99 ? 10 : t > 9 ? 12 : 14, "#141518", "center", 800, "Saira Condensed");
  if (st) text("★" + st, x + 16, y + 1, 12, "#ffd36b", "left", 800, "Saira Condensed");
}
function btn(r, label, sub, { fill = "#d9762b", ink = "#1a1205", disabled = false, shadow = "#8c4512" } = {}) {
  ctx.globalAlpha = disabled ? 0.45 : 1;
  rr(r.x, r.y + 4, r.w, r.h, 12); ctx.fillStyle = shadow; ctx.fill();
  rr(r.x, r.y, r.w, r.h, 12); ctx.fillStyle = fill; ctx.fill();
  if (sub) { fitText(label, r.x + r.w / 2, r.y + r.h * 0.38, Math.min(24, r.h * 0.34), r.w - 16, ink, "center", 800, "Saira Condensed"); text(sub, r.x + r.w / 2, r.y + r.h * 0.72, Math.min(14, r.h * 0.22), ink, "center", 600); }
  else text(label, r.x + r.w / 2, r.y + r.h / 2 + 1, Math.min(24, r.h * 0.42), ink, "center", 800, "Saira Condensed");
  ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------- draw
function drawRange() {
  const r = L.range, R = META.range, s = L.img.s;
  ctx.save();
  ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
  const sh = shake > 0 ? (Math.random() - 0.5) * 8 * shake : 0;
  ctx.translate(sh, sh * 0.6);
  ctx.drawImage(IMG.range, L.img.ox, L.img.oy, R.w * s, R.h * s);
  // far lane first; after each lane, whatever stands in front of it
  for (let lane = 2; lane >= 0; lane--) {
    const list = enemies.filter((e) => e.lane === lane).sort((a, b) => b.y - a.y);
    for (const e of list) drawEnemy(e);
    const lay = META.layers[lane], im = IMG["layer" + lane];
    if (ready(im)) ctx.drawImage(im, L.img.ox + lay.x * s, L.img.oy + lay.y * s, lay.w * s, lay.h * s);
  }
  for (const e of enemies) if (e.st !== "die") drawEnemyHud(e);
  // tracers + impacts
  for (const tr of tracers) {
    const a = tr.t / 0.07;
    const g = ctx.createLinearGradient(tr.x0, tr.y0, tr.x, tr.y);
    g.addColorStop(0, "rgba(255,214,140,0)"); g.addColorStop(0.35, `rgba(255,220,150,${0.5 * a})`); g.addColorStop(1, `rgba(255,240,200,${0.95 * a})`);
    ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tr.x0, tr.y0); ctx.lineTo(tr.x, tr.y); ctx.stroke();
  }
  for (const f of fx) {
    const a = 1 - f.t / 0.4;
    ctx.fillStyle = `rgba(190,180,160,${a * 0.6})`;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(f.x + Math.cos(i * 1.3) * f.t * 40, f.y - f.t * 30 + Math.sin(i * 2) * f.t * 20, 3 * a + 1, 0, 7); ctx.fill(); }
  }
  for (const f of floaters) {
    if (f.panel) continue;
    ctx.globalAlpha = 1 - f.t / 0.9;
    text(f.txt, f.x, f.y - f.t * 40, f.big ? 22 : f.coin ? 19 : 16, f.col, "center", 800, "Saira Condensed");
    ctx.globalAlpha = 1;
  }
  drawGun();
  if (hurtT > 0) {
    const g = ctx.createRadialGradient(r.x + r.w / 2, r.y + r.h / 2, Math.min(r.w, r.h) * 0.3, r.x + r.w / 2, r.y + r.h / 2, Math.max(r.w, r.h) * 0.75);
    g.addColorStop(0, "rgba(180,20,20,0)"); g.addColorStop(1, `rgba(180,20,20,${hurtT * 1.4})`);
    ctx.fillStyle = g; ctx.fillRect(r.x, r.y, r.w, r.h);
  }
  for (const c of cracks) drawCrack(c);
  ctx.restore();
  drawRangeHud();
  if (mode === "play" && cross.on && !overlay && !sheet) drawCross();
}
function drawEnemy(e) {
  const m = META.enemies[e.kind];
  const b = box(e);
  const f = frameOf(e);
  const im = IMG["e_" + e.kind];
  const dw = m.w * b.sc, dh = m.h * b.sc;
  const dx = b.gx - m.cx * b.sc, dy = b.gy - m.ground * b.sc;
  ctx.fillStyle = "rgba(0,0,0,.3)"; ctx.beginPath(); ctx.ellipse(b.gx, b.gy, b.w * 0.85, b.w * 0.17, 0, 0, 7); ctx.fill();
  ctx.save();
  if (e.st === "die") ctx.globalAlpha = Math.max(0, 1 - Math.max(0, e.t - 1.0) / 0.6);
  if (e.st === "walk" && e.dir > 0) { ctx.translate(b.gx, 0); ctx.scale(-1, 1); ctx.translate(-b.gx, 0); }
  const sx = (f % m.cols) * m.w, sy = Math.floor(f / m.cols) * m.h;
  ctx.drawImage(im, sx, sy, m.w, m.h, dx, dy, dw, dh);
  if (e.flash > 0) { ctx.globalAlpha = 0.55; ctx.globalCompositeOperation = "lighter"; ctx.drawImage(im, sx, sy, m.w, m.h, dx, dy, dw, dh); }
  ctx.restore();
  if (e.muzzle > 0) {
    const mx = b.gx - b.w * 0.25, my = b.top + b.bodyH * 0.32;
    const g = ctx.createRadialGradient(mx, my, 0, mx, my, b.w * 0.9);
    g.addColorStop(0, "rgba(255,240,200,1)"); g.addColorStop(0.4, "rgba(255,170,60,.8)"); g.addColorStop(1, "rgba(255,120,30,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx, my, b.w * 0.9, 0, 7); ctx.fill();
  }
}
// health and the warning ring stay readable over cover
function drawEnemyHud(e) {
  const b = box(e);
  if (Math.abs(e.x) > WALL_X + 0.4) return; // still in the doorway
  const bw = Math.max(26, b.w * 1.5), by = b.top - 12;
  rr(b.gx - bw / 2, by, bw, 5, 3); ctx.fillStyle = "rgba(10,10,12,.7)"; ctx.fill();
  rr(b.gx - bw / 2, by, (bw * Math.max(0, e.hp)) / e.max, 5, 3); ctx.fillStyle = e.kind === "boss" ? "#e0b65c" : "#d9443a"; ctx.fill();
  if (e.st === "aim" && KINDS[e.kind].warn) {
    const cx = b.gx, cy = b.top + b.bodyH * 0.08, rad = Math.max(10, b.bodyH * 0.13);
    const w = Math.min(1, e.warn);
    ctx.lineWidth = Math.max(3, rad * 0.22);
    ctx.strokeStyle = "rgba(20,20,22,.55)"; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 7); ctx.stroke();
    ctx.strokeStyle = w > 0.7 ? "#ff3b2f" : "#ffb23f";
    ctx.beginPath(); ctx.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + w * Math.PI * 2); ctx.stroke();
    if (w > 0.7) { const p = 0.5 + 0.5 * Math.sin(performance.now() / 60); ctx.fillStyle = `rgba(255,90,60,${0.25 + p * 0.35})`; ctx.beginPath(); ctx.arc(cx, cy, rad * 0.55, 0, 7); ctx.fill(); }
  }
}
// the gun in hand: the armory render itself, held from the bottom right (mirrored, muzzle into the range) and turned so the muzzle
// points at the crosshair
function gunPose() {
  const r = L.range, t = S.hand, a = artOf(t);
  const im = IMG["g" + a] || img("g" + a), m = META.icons[a];
  const M = MODELS[modelOf(t)];
  const dx0 = m.mz[0] - m.grip[0], dy0 = m.mz[1] - m.grip[1], len = Math.hypot(dx0, dy0);
  const want = r.w * (L.wide ? 0.5 : 0.74) * M.len; // pistols sit small, long guns reach across
  const s = Math.min(want / len, (r.h * 0.5) / m.h);
  const tx = cross.on ? cross.x : aimX, ty = cross.on ? cross.y : r.y + r.h * 0.45;
  const px = r.x + r.w * 0.8 + (aimX - (r.x + r.w / 2)) * 0.22, py = r.y + r.h * 0.96;
  let ang = Math.atan2(ty - py, tx - px);
  if (ang > 0) ang = ang > Math.PI / 2 ? -Math.PI + 0.05 : -0.05;
  ang = Math.max(-Math.PI + 0.25, Math.min(-1.2, ang)) + recoil * 0.05;
  const rest = Math.atan2(dy0, -dx0); // the mirrored image's own muzzle direction
  const kick = recoil * len * s * 0.06, c = Math.cos(ang), sn = Math.sin(ang);
  const gx = px - c * kick, gy = py - sn * kick;
  return { im, px: gx, py: gy, rot: ang - rest, s, ox: -m.grip[0] * s, oy: -m.grip[1] * s, w: m.w * s, h: m.h * s, muzzle: { x: gx + c * len * s, y: gy + sn * len * s } };
}
function drawGun() {
  const g = gunPose();
  if (!ready(g.im)) return;
  ctx.save(); ctx.translate(g.px, g.py); ctx.rotate(g.rot); ctx.scale(-1, 1);
  ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 18; ctx.shadowOffsetY = -8;
  ctx.drawImage(g.im, g.ox, g.oy, g.w, g.h);
  ctx.restore();
  if (flashT > 0) {
    const plasma = seriesOf(S.hand) >= 2;
    const R = 20 + MODELS[modelOf(S.hand)].len * 40;
    const gr = ctx.createRadialGradient(g.muzzle.x, g.muzzle.y, 0, g.muzzle.x, g.muzzle.y, R);
    gr.addColorStop(0, plasma ? "rgba(200,255,255,1)" : "rgba(255,245,210,1)");
    gr.addColorStop(0.35, plasma ? "rgba(95,227,242,.85)" : "rgba(255,180,70,.85)");
    gr.addColorStop(1, "rgba(255,120,30,0)");
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(g.muzzle.x, g.muzzle.y, R, 0, 7); ctx.fill();
  }
}
function drawCrack(c) {
  const a = 1 - c.t / 2.2;
  ctx.strokeStyle = `rgba(235,240,245,${a * 0.75})`; ctx.lineWidth = 1.5;
  let s = c.seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 7; i++) {
    let x = c.x, y = c.y, ang = (i / 7) * Math.PI * 2 + rnd();
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let j = 0; j < 4; j++) { const len = 14 + rnd() * 26; ang += (rnd() - 0.5) * 0.8; x += Math.cos(ang) * len; y += Math.sin(ang) * len; ctx.lineTo(x, y); }
    ctx.stroke();
  }
}
function drawCross() {
  const { x, y } = cross;
  ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2;
  const g = 6 + recoil * 6;
  ctx.beginPath();
  ctx.moveTo(x - 18 - g, y); ctx.lineTo(x - g, y); ctx.moveTo(x + g, y); ctx.lineTo(x + 18 + g, y);
  ctx.moveTo(x, y - 18 - g); ctx.lineTo(x, y - g); ctx.moveTo(x, y + g); ctx.lineTo(x, y + 18 + g);
  ctx.stroke();
  ctx.fillStyle = "#ff7a2f"; ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 7); ctx.fill();
}
function drawRangeHud() {
  const r = L.range;
  if (mode === "play") {
    const w = Math.min(240, r.w * 0.46);
    rr(r.x + 12, r.y + 12, w, 40, 10); ctx.fillStyle = "rgba(14,15,17,.82)"; ctx.fill();
    text("HP", r.x + 24, r.y + 32, 14, "#c9c4b8", "left", 700);
    rr(r.x + 50, r.y + 26, w - 50, 12, 6); ctx.fillStyle = "#2a2d33"; ctx.fill();
    rr(r.x + 50, r.y + 26, ((w - 50) * hp) / 100, 12, 6); ctx.fillStyle = hp > 40 ? "#6fbf73" : "#d9443a"; ctx.fill();
    const left = plan.length + enemies.filter((e) => e.st !== "die").length;
    const mw = Math.min(150, r.w * 0.4);
    rr(r.x + r.w - mw - 12, r.y + 12, mw, 40, 10); ctx.fillStyle = "rgba(14,15,17,.82)"; ctx.fill();
    text("Mission " + S.mission, r.x + r.w - mw, r.y + 25, 13, "#c9c4b8", "left", 600);
    text(left + " left", r.x + r.w - mw, r.y + 41, 16, "#f2efe8", "left", 800, "Saira Condensed");
    if (pot > 0) { coinIcon(r.x + r.w - 52, r.y + 41, 6); text(fmt(pot), r.x + r.w - 42, r.y + 41, 14, "#ffd36b", "left", 800, "Saira Condensed"); }
  } else if (mode === "idle" && !overlay && !sheet) {
    const boss = S.mission % 10 === 0;
    const pw = Math.min(300, r.w - 32), ph = 150, px = r.x + r.w / 2 - pw / 2, py = r.y + r.h * 0.42 - ph * 0.72;
    rr(px, py, pw, ph, 16); ctx.fillStyle = "rgba(14,15,17,.86)"; ctx.fill();
    ctx.strokeStyle = boss ? "#e0b65c" : "rgba(217,118,43,.8)"; ctx.lineWidth = 2; ctx.stroke();
    text(boss ? "Boss mission" : "Mission " + S.mission, px + pw / 2, py + 30, 15, boss ? "#e0b65c" : "#ffb27a", "center", 700);
    text(boss ? "The Warden" : missionLine(S.mission), px + pw / 2, py + 62, 26, "#f2efe8", "center", 800, "Saira Condensed");
    L.start = { x: px + 30, y: py + 86, w: pw - 60, h: 50 };
    btn(L.start, "Start mission");
  }
}
function missionLine(m) {
  const pl = missionPlan(m);
  const kinds = new Set(pl.map((p) => p.kind));
  return pl.length + " targets" + (kinds.has("heavy") ? " · heavies" : kinds.has("shield") ? " · shields" : kinds.has("runner") ? " · runners" : "");
}
function drawTop() {
  ctx.fillStyle = "#17181b"; ctx.fillRect(0, 0, W, L.bar);
  ctx.fillStyle = "#d9762b"; ctx.fillRect(0, L.bar - 2, W, 2);
  coinIcon(24, 25, 11);
  text(fmt(S.coins), 42, 19, 22, "#f2efe8", "left", 800, "Saira Condensed");
  const inc = rackIncome();
  text("+" + (inc < 10 ? inc.toFixed(1) : fmt(inc)) + " / sec", 42, 37, 12, "#c9c4b8", "left", 600);
  if (W > 560) text("Armory Range", W / 2, 25, 22, "#f2efe8", "center", 800, "Saira Condensed");
  // one speaker button: opens a card with Music and Sound
  const s = L.snd;
  rr(s.x, s.y, s.w, s.h, 10); ctx.fillStyle = sndOpen ? "#33373e" : "#24262b"; ctx.fill();
  ctx.strokeStyle = "#f2efe8"; ctx.lineWidth = 2; ctx.lineJoin = "round";
  const cx = s.x + 12, cy = s.y + 20;
  ctx.beginPath(); ctx.moveTo(cx, cy - 4); ctx.lineTo(cx + 4, cy - 4); ctx.lineTo(cx + 9, cy - 9); ctx.lineTo(cx + 9, cy + 9); ctx.lineTo(cx + 4, cy + 4); ctx.lineTo(cx, cy + 4); ctx.closePath(); ctx.stroke();
  if (S.sound || S.music) { ctx.beginPath(); ctx.arc(cx + 11, cy, 6, -0.8, 0.8); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(cx + 13, cy - 5); ctx.lineTo(cx + 21, cy + 5); ctx.moveTo(cx + 21, cy - 5); ctx.lineTo(cx + 13, cy + 5); ctx.stroke(); }
  const f = L.full;
  rr(f.x, f.y, f.w, f.h, 10); ctx.fillStyle = "#24262b"; ctx.fill();
  const a = 9, fx0 = f.x + 11, fy0 = f.y + 11, fx1 = f.x + f.w - 11, fy1 = f.y + f.h - 11;
  ctx.beginPath();
  if (!full) { ctx.moveTo(fx0, fy0 + a); ctx.lineTo(fx0, fy0); ctx.lineTo(fx0 + a, fy0); ctx.moveTo(fx1 - a, fy0); ctx.lineTo(fx1, fy0); ctx.lineTo(fx1, fy0 + a); ctx.moveTo(fx0, fy1 - a); ctx.lineTo(fx0, fy1); ctx.lineTo(fx0 + a, fy1); ctx.moveTo(fx1 - a, fy1); ctx.lineTo(fx1, fy1); ctx.lineTo(fx1, fy1 - a); }
  else { ctx.moveTo(fx0, fy0 + a); ctx.lineTo(fx0 + a, fy0 + a); ctx.lineTo(fx0 + a, fy0); ctx.moveTo(fx1 - a, fy0); ctx.lineTo(fx1 - a, fy0 + a); ctx.lineTo(fx1, fy0 + a); ctx.moveTo(fx0, fy1 - a); ctx.lineTo(fx0 + a, fy1 - a); ctx.lineTo(fx0 + a, fy1); ctx.moveTo(fx1 - a, fy1); ctx.lineTo(fx1 - a, fy1 - a); ctx.lineTo(fx1, fy1 - a); }
  ctx.stroke();
}
function drawSoundCard() {
  if (!sndOpen) return;
  const c = L.sndCard;
  rr(c.x, c.y, c.w, c.h, 14); ctx.fillStyle = "#1f2227"; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.1)"; ctx.lineWidth = 1; ctx.stroke();
  const row = (label, on, y) => {
    text(label, c.x + 16, y, 16, "#f2efe8", "left", 700);
    const sw = { x: c.x + c.w - 62, y: y - 13, w: 46, h: 26 };
    rr(sw.x, sw.y, sw.w, sw.h, 13); ctx.fillStyle = on ? "#d9762b" : "#3a3e45"; ctx.fill();
    ctx.beginPath(); ctx.arc(on ? sw.x + sw.w - 13 : sw.x + 13, y, 10, 0, 7); ctx.fillStyle = "#f2efe8"; ctx.fill();
  };
  row("Music", S.music, c.y + 28);
  row("Sound", S.sound, c.y + 70);
  text("Both start off. Your choice is kept.", c.x + 16, c.y + 104, 12, "#a9a397", "left", 600);
}
// phones: a slim dock under the range; the armory opens over the range as a sheet
function drawDock() {
  if (L.wide) return;
  const d = L.dock;
  ctx.fillStyle = "#1c1e22"; ctx.fillRect(d.x, d.y, d.w, d.h);
  ctx.fillStyle = "#d9762b"; ctx.fillRect(d.x, d.y, d.w, 2);
  gunIcon(S.hand, { x: d.x + 6, y: d.y + 6, w: 96, h: d.h - 10 });
  fitText(TIERS[S.hand].name, d.x + 108, d.y + 24, 18, d.w - 260, "#f2efe8", "left", 800, "Saira Condensed");
  text(fmt(dps(S.hand)) + " dmg/s", d.x + 108, d.y + 45, 12, "#c9c4b8", "left", 600);
  const b = { x: d.x + d.w - 136, y: d.y + 10, w: 124, h: d.h - 18 };
  rr(b.x, b.y, b.w, b.h, 12); ctx.fillStyle = "#2e3239"; ctx.fill(); ctx.strokeStyle = "#d9762b"; ctx.lineWidth = 2; ctx.stroke();
  text("Armory", b.x + b.w / 2 - 8, b.y + b.h / 2 + 1, 18, "#f2efe8", "center", 800, "Saira Condensed");
  ctx.strokeStyle = "#f2efe8"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(b.x + b.w - 26, b.y + b.h / 2 + 3); ctx.lineTo(b.x + b.w - 20, b.y + b.h / 2 - 3); ctx.lineTo(b.x + b.w - 14, b.y + b.h / 2 + 3); ctx.stroke();
  const news = boxReady() || hasPair() || (S.coins >= price() && emptySlot() >= 0);
  if (news) { const p = 0.7 + 0.3 * Math.sin(performance.now() / 220); ctx.beginPath(); ctx.arc(b.x + b.w - 4, b.y + 4, 7, 0, 7); ctx.fillStyle = `rgba(255,180,60,${p})`; ctx.fill(); }
}
function drawBox() {
  const b = L.box, rdy = boxReady();
  rr(b.x, b.y + 4, b.w, b.h, 12); ctx.fillStyle = "#14161a"; ctx.fill();
  rr(b.x, b.y, b.w, b.h, 12); ctx.fillStyle = rdy ? "#30371f" : "#26292e"; ctx.fill();
  ctx.strokeStyle = rdy ? "#b7d06a" : "#41454c"; ctx.lineWidth = 2; ctx.stroke();
  const im = IMG[boxAnim > 0 ? "box_open" : rdy ? "box_ready" : "box_locked"];
  const ih = b.h * 0.8;
  if (ready(im)) {
    const iw = (im.width / im.height) * ih;
    const bx = b.x + Math.min(10, b.w * 0.06), by = b.y + (b.h - ih) / 2 + 2;
    ctx.save();
    if (rdy && !flyer) { // a shake every so often, like something inside wants out
      const ph = shakeClock;
      const k = ph < 0.5 ? Math.sin(ph * 46) * (1 - ph / 0.5) : 0;
      ctx.translate(bx + iw / 2, by + ih * 0.9); ctx.rotate(k * 0.09); ctx.translate(-(bx + iw / 2), -(by + ih * 0.9));
      const g = ctx.createRadialGradient(bx + iw / 2, by + ih / 2, 4, bx + iw / 2, by + ih / 2, ih * 0.75);
      g.addColorStop(0, "rgba(220,240,140,.32)"); g.addColorStop(1, "rgba(220,240,140,0)"); ctx.fillStyle = g; ctx.fillRect(bx - 10, by - 10, iw + 20, ih + 20);
    }
    if (!rdy && boxAnim <= 0) ctx.globalAlpha = 0.75;
    ctx.drawImage(im, bx, by, iw, ih);
    ctx.restore();
    const tx = bx + iw + (b.x + b.w - bx - iw) / 2;
    text(rdy ? "Open" : clock((S.crateAt - Date.now()) / 1000), tx, b.y + b.h * 0.42, rdy ? 18 : 16, rdy ? "#d7ee8a" : "#ffd36b", "center", 800, "Saira Condensed");
    text("Supply", tx, b.y + b.h * 0.66, 11, "#a9a397", "center", 600);
  }
  if (boxAnim > 0.3) { ctx.globalAlpha = (boxAnim - 0.3) / 0.25; const g = ctx.createRadialGradient(b.x + b.w * 0.35, b.y + b.h / 2, 0, b.x + b.w * 0.35, b.y + b.h / 2, b.h); g.addColorStop(0, "rgba(255,240,190,.9)"); g.addColorStop(1, "rgba(255,240,190,0)"); ctx.fillStyle = g; ctx.fillRect(b.x - b.h, b.y - b.h, b.w + b.h * 2, b.h * 3); ctx.globalAlpha = 1; }
}
function drawPanel() {
  if (!panelOn()) return;
  const p = L.panel;
  if (!L.wide) { ctx.fillStyle = "rgba(8,9,11,.6)"; ctx.fillRect(0, L.bar, W, p.y - L.bar); }
  const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
  g.addColorStop(0, "#23262c"); g.addColorStop(1, "#1b1d21");
  ctx.fillStyle = g;
  if (L.wide) ctx.fillRect(p.x, p.y, p.w, p.h); else { rr(p.x, p.y, p.w, p.h + 20, 18); ctx.fill(); }
  if (L.wide) { ctx.fillStyle = "#d9762b"; ctx.fillRect(p.x, p.y, 3, p.h); }
  ctx.fillStyle = "rgba(255,255,255,.035)";
  for (let y = p.y + 10; y < p.y + p.h; y += 18) for (let x = p.x + 10 + ((y / 18) % 2) * 9; x < p.x + p.w; x += 18) { ctx.beginPath(); ctx.arc(x, y, 1.6, 0, 7); ctx.fill(); }
  const ty = p.y + (L.wide ? 24 : 26);
  text("Armory", p.x + 14, ty, 22, "#f2efe8", "left", 800, "Saira Condensed");
  if (L.wide) text("Drop a gun on its twin to upgrade", p.x + p.w - 14, ty + 1, 12, "#a9a397", "right", 600);
  else {
    text("Drop a gun on its twin", p.x + 100, ty + 1, 12, "#a9a397", "left", 600);
    const c = L.close; ctx.strokeStyle = "#f2efe8"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(c.x + 14, c.y + 13); ctx.lineTo(c.x + 22, c.y + 21); ctx.lineTo(c.x + 30, c.y + 13); ctx.stroke();
  }
  // hand
  const h = L.hand;
  rr(h.x, h.y, h.w, h.h, 12); ctx.fillStyle = "#2e3239"; ctx.fill(); ctx.strokeStyle = "#d9762b"; ctx.lineWidth = 2; ctx.stroke();
  const gi = { x: h.x + 6, y: h.y + 4, w: Math.min(150, h.w * 0.38), h: h.h - 8 };
  if (!(drag && drag.from === "hand")) gunIcon(S.hand, gi);
  text(h.w > 380 ? "In hand · drag a better gun here" : "In hand", gi.x + gi.w + 10, h.y + h.h * 0.32, 12, "#a9a397", "left", 600);
  fitText(TIERS[S.hand].name + " · " + fmt(dps(S.hand)) + " dmg/s", gi.x + gi.w + 10, h.y + h.h * 0.64, Math.min(20, h.h * 0.3), h.w - gi.w - 50, "#f2efe8", "left", 800, "Saira Condensed");
  tierBadge(S.hand, h.x + h.w - 18, h.y + 18);
  // slots
  const over = drag && drag.moved ? slotAt(drag) : null;
  const dragT = drag ? (drag.from === "hand" ? S.hand : S.rack[drag.from]) : 0;
  L.slots.forEach((r, i) => {
    const t = S.rack[i];
    const b = bumps[i] || 0;
    const twin = drag && drag.moved && drag.from !== i && t === dragT;
    rr(r.x, r.y, r.w, r.h, 10);
    ctx.fillStyle = t ? "#2b2f35" : "rgba(14,15,17,.5)"; ctx.fill();
    ctx.lineWidth = twin ? 3 : 1; ctx.setLineDash(t || twin ? [] : [4, 4]);
    ctx.strokeStyle = twin ? (over === i ? "#ffd36b" : "rgba(255,211,107,.6)") : t ? "rgba(255,255,255,.08)" : "rgba(255,255,255,.12)"; ctx.stroke(); ctx.setLineDash([]);
    if (t && !(drag && drag.moved && drag.from === i)) {
      ctx.save();
      if (b) { const k = 1 + b * 0.18; ctx.translate(r.x + r.w / 2, r.y + r.h / 2); ctx.scale(k, k); ctx.translate(-(r.x + r.w / 2), -(r.y + r.h / 2)); }
      gunIcon(t, r);
      ctx.restore();
      tierBadge(t, r.x + 14, r.y + 14);
    }
  });
  if (pulseT > 2.5) {
    pulseT = 0;
    const filled = S.rack.map((t, i) => (t ? i : -1)).filter((i) => i >= 0);
    if (filled.length) { const i = filled[Math.floor(Math.random() * filled.length)]; const r = L.slots[i]; floaters.push({ x: r.x + r.w / 2, y: r.y + r.h * 0.3, txt: "+" + fmt(income(S.rack[i]) * 2.5), col: "#ffd36b", t: 0, panel: true }); }
  }
  const p2 = price();
  const canBuy = S.coins >= p2 && emptySlot() >= 0;
  btn(L.buy, "Buy " + TIERS[buyTier()].name, fmt(p2) + " coins", { disabled: !canBuy });
  drawBox();
  if (flyer) {
    const k = Math.max(0, flyer.k), e = 1 - Math.pow(1 - k, 3);
    const x = flyer.x0 + (flyer.x1 - flyer.x0) * e, y = flyer.y0 + (flyer.y1 - flyer.y0) * e - Math.sin(k * Math.PI) * 60;
    gunIcon(flyer.t, { x: x - 55, y: y - 36, w: 110, h: 72 });
  }
  if (drag && drag.moved) gunIcon(dragT, { x: drag.x - 60, y: drag.y - 40, w: 120, h: 80 }, 0.9);
}
function drawOverlay() {
  const o = overlay; if (!o) return;
  ctx.fillStyle = "rgba(8,9,11,.72)"; ctx.fillRect(0, L.bar, W, H - L.bar);
  const cw = Math.min(380, W - 32);
  const ch = o.k === "unlock" ? 380 : 300;
  const x = W / 2 - cw / 2, y = H / 2 - ch / 2;
  rr(x, y, cw, ch, 18); ctx.fillStyle = "#1f2227"; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.08)"; ctx.lineWidth = 1; ctx.stroke();
  o.btns = [];
  if (o.k === "unlock") {
    const t = o.t, se = Math.min(2, seriesOf(t)), st = starsOf(t);
    const g = ctx.createRadialGradient(W / 2, y + 140, 10, W / 2, y + 140, 170); g.addColorStop(0, (SERIES[se].ring || TIERS[t].col) + "55"); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g; ctx.fillRect(x, y, cw, 280);
    text("Tier " + t + (st ? " · star " + st : se ? " · " + SERIES[se].tag.trim() + " series" : " · new gun"), W / 2, y + 30, 14, st ? "#ffd36b" : SERIES[se].ring || TIERS[t].col, "center", 700);
    fitText(TIERS[t].name, W / 2, y + 62, 40, cw - 40, "#f2efe8", "center", 800, "Saira Condensed");
    text(TIERS[t].kind, W / 2, y + 92, 14, "#a9a397", "center", 600);
    gunIcon(t, { x: x + 30, y: y + 100, w: cw - 60, h: 140 });
    text(fmt(dps(t)) + " dmg/s  ·  +" + fmt(income(t)) + " coins/s on the rack", W / 2, y + 262, 14, "#f2efe8", "center", 600);
    const b1 = { id: "equip", x: x + 24, y: y + ch - 100, w: cw - 48, h: 52 };
    const b2 = { id: "keep", x: x + 24, y: y + ch - 42, w: cw - 48, h: 30 };
    if (o.slot === "hand") { b1.id = "ok"; btn(b1, "Nice"); o.btns.push(b1); }
    else { btn(b1, "Equip it"); text("Keep it on the rack", W / 2, b2.y + 14, 14, "#c9c4b8", "center", 600); o.btns.push(b1, b2); }
  } else if (o.k === "won") {
    text(o.m % 10 === 0 ? "Boss down" : "Range cleared", W / 2, y + 44, 34, "#f2efe8", "center", 800, "Saira Condensed");
    text("Mission " + o.m, W / 2, y + 76, 14, "#a9a397", "center", 600);
    coinIcon(W / 2 - 60, y + 130, 14); text("+" + fmt(o.kills + o.bonus), W / 2 - 38, y + 130, 34, "#ffd36b", "left", 800, "Saira Condensed");
    text("Kill pay " + fmt(o.kills) + "  ·  clear bonus " + fmt(o.bonus), W / 2, y + 168, 13, "#c9c4b8", "center", 600);
    const b1 = { id: "go", x: x + 24, y: y + ch - 100, w: cw - 48, h: 52 }; btn(b1, "Next mission");
    const b2 = { id: "rack", x: x + 24, y: y + ch - 42, w: cw - 48, h: 30 }; text("Back to the armory", W / 2, b2.y + 14, 14, "#c9c4b8", "center", 600);
    o.btns.push(b1, b2);
  } else if (o.k === "lost") {
    text("Pinned down", W / 2, y + 44, 34, "#f2efe8", "center", 800, "Saira Condensed");
    text("Mission " + o.m, W / 2, y + 76, 14, "#a9a397", "center", 600);
    text(o.lost ? "This run's " + fmt(o.lost) + " kill pay is lost." : "No pay this run.", W / 2, y + 118, 15, "#f2efe8", "center", 600);
    text("Your coins, guns and income are safe.", W / 2, y + 142, 14, "#a9a397", "center", 600);
    text("Tip: drop whoever's ring is closing first.", W / 2, y + 168, 13, "#ffb27a", "center", 600);
    const b1 = { id: "go", x: x + 24, y: y + ch - 100, w: cw - 48, h: 52 }; btn(b1, "Try again");
    const b2 = { id: "rack", x: x + 24, y: y + ch - 42, w: cw - 48, h: 30 }; text("Upgrade first", W / 2, b2.y + 14, 14, "#c9c4b8", "center", 600);
    o.btns.push(b1, b2);
  } else if (o.k === "away") {
    text("Welcome back", W / 2, y + 48, 32, "#f2efe8", "center", 800, "Saira Condensed");
    text("Your rack kept earning while you were away", W / 2, y + 84, 14, "#a9a397", "center", 600);
    coinIcon(W / 2 - 60, y + 140, 14); text("+" + fmt(o.amt), W / 2 - 38, y + 140, 34, "#ffd36b", "left", 800, "Saira Condensed");
    const b1 = { id: "ok", x: x + 24, y: y + ch - 80, w: cw - 48, h: 52 }; btn(b1, "Collect");
    o.btns.push(b1);
  }
}
function drawToast() {
  if (!toast) return;
  ctx.globalAlpha = Math.min(1, toast.t * 2);
  ctx.font = "600 14px Saira, system-ui"; const w = ctx.measureText(toast.s).width + 32;
  const p = panelOn() ? L.panel : L.range, ty = panelOn() ? p.y + 40 : p.y + 64;
  rr(p.x + p.w / 2 - w / 2, ty, w, 34, 17); ctx.fillStyle = "#f2efe8"; ctx.fill();
  text(toast.s, p.x + p.w / 2, ty + 17, 14, "#141518", "center", 600);
  ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------- loop
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!overlay || overlay.k !== "unlock") update(dt);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.clearRect(0, 0, W, H);
  drawRange();
  drawDock();
  drawPanel();
  drawTop();
  for (const f of floaters) if (f.panel && panelOn()) { ctx.globalAlpha = 1 - f.t / 0.9; text(f.txt, f.x, f.y - f.t * 30, 15, f.col, "center", 800, "Saira Condensed"); ctx.globalAlpha = 1; }
  drawToast();
  drawOverlay();
  drawSoundCard();
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------- start
(async () => {
  await loadAll();
  if (document.fonts) { try { await Promise.race([document.fonts.load("800 20px 'Saira Condensed'"), new Promise((r) => setTimeout(r, 1500))]); } catch { /* system font */ } }
  $("load").remove();
  layout();
  aimX = L.range.x + L.range.w * 0.55;
  buildMasks();
  wantGuns();
  setTimeout(() => ["e_grunt", "e_runner", "e_shield", "e_heavy", "e_boss", "box_open"].forEach(img), 4000);
  setInterval(wantGuns, 3000);
  addEventListener("resize", layout);
  new ResizeObserver(layout).observe(cv);
  // offline pay: half the rack's rate, up to two hours
  const away = Math.min(7200, (Date.now() - (S.last || Date.now())) / 1000);
  if (away > 60) { const amt = Math.floor(rackIncome() * away * 0.5); if (amt > 0) { S.coins += amt; overlay = { k: "away", amt }; } }
  if (S.sound || S.music) { const go = () => { ac(); loadSounds(); removeEventListener("pointerdown", go); }; addEventListener("pointerdown", go); }
  setInterval(save, 5000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") { save(); if (AC) AC.suspend(); } else if (AC && (S.sound || S.music)) AC.resume(); });
  let framedTest = false;
  try { framedTest = !!parent.__GL_TEST__; } catch { /* another origin */ }
  if (TEST || window.__GL_TEST__ || framedTest) window.__ar = { S, box: (e) => box(e), proj, rect: () => L, gun: () => gunPose(), get mode() { return mode; }, get enemies() { return enemies; }, start: startMission, winNow() { plan = []; enemies.forEach((e) => { e.st = "die"; e.t = 2; }); }, give(t) { const i = emptySlot(); if (i >= 0) S.rack[i] = t; }, coins(n) { S.coins = n; }, get overlay() { return overlay; }, close() { overlay = null; }, sheet(v) { sheet = v; }, boxNow() { S.crateAt = 0; } };
  requestAnimationFrame(frame);
})();
