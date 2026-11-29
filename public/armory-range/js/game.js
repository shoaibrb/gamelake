// Armory Range (playtest, 29 Nov 2026). A first-person shooting range with an armory of guns that upgrade when two of the same
// tier are dropped together. The crew shoots back: every enemy warns (a ring fills round its head, its visor brightens) before
// it fires, so the skill is picking who to drop first. Losing a mission only costs that run's kill pay; coins, guns and the
// rack's income are never touched. All art is rendered in Blender (guns modelled for GameLake; the crew built on CC0 base
// bodies with our own gear) and baked to WebP sprites; this file only draws them on one canvas.
// Fair play: missions come from the mission number alone. Nothing reads how you have played.

const $ = (id) => document.getElementById(id);
const cv = $("c");
const ctx = cv.getContext("2d");
const TEST = !!window.__GL_TEST__ || /[?&]test=1/.test(location.search);

// ---------------------------------------------------------------- data
const TIERS = [
  null,
  { name: "Pip", kind: "Pistol", rate: 3.2, col: "#8a9a6a" },
  { name: "Six-Shot", kind: "Revolver", rate: 2.2, col: "#d2b98a" },
  { name: "Buzz", kind: "SMG", rate: 10, col: "#7f9bb3" },
  { name: "Thumper", kind: "Shotgun", rate: 1.5, pellets: 7, col: "#d98552" },
  { name: "Ranger", kind: "Rifle", rate: 7, col: "#c4564c" },
  { name: "Longshot", kind: "Sniper", rate: 1.1, col: "#9c86ad" },
  { name: "Spinner", kind: "Minigun", rate: 16, col: "#e0b65c" },
  { name: "Ion Lancer", kind: "Plasma", rate: 5, pierce: 3, col: "#5fe3f2" },
];
const MAX_TIER = 8;
const dps = (t) => 30 * Math.pow(2.2, t - 1);
const perShot = (t) => dps(t) / TIERS[t].rate;
const income = (t) => 0.5 * Math.pow(2.35, t - 1);
const SLOTS = 12;

const KINDS = {
  grunt: { hp: 60, speed: 1.15, warn: 2.7, dmg: 12, pay: 1, size: 1 },
  runner: { hp: 34, speed: 3.4, warn: 0, dmg: 0, pay: 1.4, size: 1 },
  shield: { hp: 70, speed: 0.9, warn: 3.0, dmg: 10, pay: 1.7, size: 1 },
  heavy: { hp: 170, speed: 0.75, warn: 3.4, dmg: 22, pay: 2.6, size: 1.14 },
  boss: { hp: 1100, speed: 0.6, warn: 2.2, dmg: 8, burst: 3, pay: 14, size: 1.32 },
};
const LANES = [7.5, 11, 16];
const K_IMG = 1197; // range image px per metre at 1 m away (from the Blender camera)
const HORIZON = 0.386; // horizon as a fraction of the range image height
const EYE = 1.75;

// ---------------------------------------------------------------- save
const KEY = "gl-armory-v1";
const fresh = () => ({ coins: 30, rack: [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], hand: 1, best: 1, buys: 0, mission: 1, last: Date.now(), sound: false, crateAt: Date.now() + 60000, kills: 0 });
let S = fresh();
try {
  const raw = localStorage.getItem(KEY);
  if (raw) S = Object.assign(fresh(), JSON.parse(raw));
} catch { /* storage blocked: play without saving */ }
if (!Array.isArray(S.rack) || S.rack.length !== SLOTS) S.rack = fresh().rack;
const save = () => {
  S.last = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* nothing to keep */ }
};

// ---------------------------------------------------------------- assets
let META = null;
const IMG = {};
async function loadAll() {
  META = await (await fetch("./meta.json")).json();
  const names = ["range", "e_grunt", "e_runner", "e_shield", "e_heavy", "e_boss"];
  for (let i = 1; i <= MAX_TIER; i++) names.push("fp" + i, "g" + i);
  let done = 0;
  await Promise.all(names.map((n) => new Promise((res) => {
    const im = new Image();
    im.onload = im.onerror = () => { done++; $("bar").style.setProperty("--p", Math.round((done / names.length) * 100) + "%"); res(); };
    im.src = "./img/" + n + ".webp";
    IMG[n] = im;
  })));
}

// ---------------------------------------------------------------- sound (synthesised, off until the player turns it on)
let AC = null, NOISE = null;
function ac() {
  if (!S.sound) return null;
  if (!AC) {
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      NOISE = AC.createBuffer(1, AC.sampleRate * 0.6, AC.sampleRate);
      const d = NOISE.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch { return null; }
  }
  if (AC.state === "suspended") AC.resume();
  return AC;
}
function burst({ dur = 0.12, freq = 1800, q = 0.8, gain = 0.4, low = 90, lowGain = 0.5, type = "lowpass" }) {
  const a = ac(); if (!a) return;
  const t = a.currentTime;
  const src = a.createBufferSource(); src.buffer = NOISE;
  const f = a.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = a.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(f).connect(g).connect(a.destination); src.start(t); src.stop(t + dur + 0.02);
  if (low) {
    const o = a.createOscillator(); o.type = "sine"; o.frequency.setValueAtTime(low * 1.8, t); o.frequency.exponentialRampToValueAtTime(low * 0.6, t + dur);
    const og = a.createGain(); og.gain.setValueAtTime(lowGain, t); og.gain.exponentialRampToValueAtTime(0.001, t + dur * 1.2);
    o.connect(og).connect(a.destination); o.start(t); o.stop(t + dur * 1.3);
  }
}
function tone(freq, dur, gain = 0.12, type = "triangle", to = 0) {
  const a = ac(); if (!a) return;
  const t = a.currentTime;
  const o = a.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = a.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
}
const SFX = {
  shot(t) {
    const p = [null, [0.09, 2600, 120], [0.16, 1700, 80], [0.05, 3200, 140], [0.24, 1100, 60], [0.08, 2400, 100], [0.3, 1500, 55], [0.04, 3000, 150], [0.12, 5200, 0]][t];
    if (t === 8) { tone(900, 0.14, 0.09, "sawtooth", 180); burst({ dur: 0.08, freq: 6000, type: "highpass", gain: 0.12, low: 0 }); return; }
    burst({ dur: p[0], freq: p[1], low: p[2], gain: 0.32 });
  },
  hit: () => tone(1300, 0.05, 0.06, "square", 900),
  head: () => { tone(1900, 0.06, 0.07, "square", 1500); tone(2600, 0.05, 0.05, "triangle"); },
  block: () => tone(520, 0.07, 0.08, "square", 300),
  enemy: () => burst({ dur: 0.14, freq: 1400, low: 70, gain: 0.25 }),
  hurt: () => { burst({ dur: 0.2, freq: 500, low: 50, gain: 0.35 }); },
  coin: () => { tone(1320, 0.07, 0.07); setTimeout(() => tone(1760, 0.09, 0.06), 60); },
  merge: () => { tone(440, 0.09, 0.1, "triangle", 660); setTimeout(() => tone(880, 0.12, 0.08), 70); },
  unlock: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.18, 0.08), i * 90)),
  warn: () => tone(760, 0.05, 0.035, "square"),
  down: () => burst({ dur: 0.25, freq: 380, low: 45, gain: 0.25 }),
  click: () => tone(600, 0.03, 0.05, "square"),
};

// ---------------------------------------------------------------- layout
let W = 0, H = 0, DPR = 1, L = {};
function layout() {
  DPR = Math.min(window.devicePixelRatio || 1, matchMedia("(pointer: coarse)").matches ? 1.5 : 2);
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  const bar = 50;
  const wide = W >= 700 && W > H * 1.1;
  const l = { bar, wide };
  if (wide) {
    const pw = Math.round(Math.min(470, Math.max(330, W * 0.34)));
    l.range = { x: 0, y: bar, w: W - pw, h: H - bar };
    l.panel = { x: W - pw, y: bar, w: pw, h: H - bar };
  } else {
    const rh = Math.round(Math.min(H * 0.46, Math.max(H * 0.4, W * 0.7)));
    l.range = { x: 0, y: bar, w: W, h: rh };
    l.panel = { x: 0, y: bar + rh, w: W, h: H - bar - rh };
  }
  // panel parts
  const p = l.panel, pad = 12;
  const head = wide ? 30 : 26;
  const btnH = wide ? Math.min(64, Math.max(52, p.h * 0.12)) : Math.min(56, Math.max(46, p.h * 0.12));
  const handH = wide ? Math.min(86, Math.max(62, p.h * 0.17)) : Math.min(60, Math.max(46, p.h * 0.13));
  l.hand = { x: p.x + pad, y: p.y + pad + head, w: p.w - pad * 2, h: handH };
  const gy = l.hand.y + handH + 10;
  const gh = p.y + p.h - pad - btnH - 10 - gy;
  const cols = wide ? 3 : 4, rows = wide ? 4 : 3, gap = 8;
  const cw = (p.w - pad * 2 - gap * (cols - 1)) / cols;
  const ch = Math.min(cw * (wide ? 0.8 : 1.0), (gh - gap * (rows - 1)) / rows);
  const gtop = gy;
  l.slots = [];
  for (let i = 0; i < SLOTS; i++) l.slots.push({ x: p.x + pad + (i % cols) * (cw + gap), y: gtop + Math.floor(i / cols) * (ch + gap), w: cw, h: ch });
  const by = p.y + p.h - pad - btnH;
  const cwid = Math.min(150, (p.w - pad * 2) * 0.34);
  l.buy = { x: p.x + pad, y: by, w: p.w - pad * 3 - cwid + pad, h: btnH };
  l.crate = { x: p.x + p.w - pad - cwid, y: by, w: cwid, h: btnH };
  // top bar buttons
  l.full = { x: W - 10 - 40, y: 5, w: 40, h: 40 };
  l.snd = { x: W - 10 - 40 - 8 - 40, y: 5, w: 40, h: 40 };
  // range: the Blender plate fitted to cover, held a little low so the far wall and the lanes stay in view
  const r = l.range;
  const s = Math.max(r.w / 1600, r.h / 900);
  l.img = { s, ox: r.x + (r.w - 1600 * s) * 0.5, oy: r.y + (r.h - 900 * s) * 0.62 };
  l.start = { x: r.x + r.w / 2 - 110, y: r.y + r.h * 0.5, w: 220, h: 58 };
  L = l;
}
// world: x as a fraction of the range image width, D metres away
const ix = (fx) => L.img.ox + fx * 1600 * L.img.s;
const groundY = (D) => L.img.oy + (HORIZON + (K_IMG * EYE) / D / 900) * 900 * L.img.s;
const pxPerM = (D) => (K_IMG / D) * L.img.s;
const visX = () => [Math.max(0, (L.range.x - L.img.ox) / (1600 * L.img.s)), Math.min(1, (L.range.x + L.range.w - L.img.ox) / (1600 * L.img.s))];

// ---------------------------------------------------------------- game state
let mode = "idle"; // idle | play | won | lost
let enemies = [], plan = [], spawnT = 0, hp = 100, pot = 0, fx = [], floaters = [], hurtT = 0, cracks = [], shake = 0;
let cross = { x: 0, y: 0, on: false }, firing = false, fireCd = 0, recoil = 0, flashT = 0, tracer = null, lastShotAt = 0;
let drag = null, overlay = null, toast = null, incomeAcc = 0, pulseT = 0;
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
const hpScale = (m) => Math.pow(1.27, m - 1);
const payScale = (m) => Math.pow(1.23, m - 1);
const maxAlive = (m) => Math.min(5, 2 + Math.floor(m / 5));

function startMission() {
  if (mode === "play") return;
  plan = missionPlan(S.mission);
  enemies = []; spawnT = 0.6; hp = 100; pot = 0; cracks = []; fx = []; hurtT = 0;
  mode = "play";
  SFX.click();
}
function spawn(p) {
  const k = KINDS[p.kind];
  const [v0, v1] = visX();
  const D = p.kind === "boss" ? 12 : p.kind === "runner" ? LANES[Math.min(1, p.lane)] : LANES[p.lane];
  const e = {
    kind: p.kind, D, dir: -p.side, x: p.side < 0 ? v0 - 0.08 : v1 + 0.08,
    hp: k.hp * hpScale(S.mission), max: k.hp * hpScale(S.mission),
    st: "walk", t: 0, warn: 0, stopAt: 0, hit: 0, flash: 0, shots: 0, dead: 0,
  };
  e.target = v0 + (v1 - v0) * (0.18 + 0.64 * p.r);
  if (p.kind === "runner") e.target = e.dir < 0 ? v0 - 0.12 : v1 + 0.12;
  enemies.push(e);
}

// sprite box for an enemy on screen
function box(e) {
  const m = META.enemies[e.kind];
  const sc = (pxPerM(e.D) * KINDS[e.kind].size) / m.pxm;
  const gx = ix(e.x), gy = groundY(e.D);
  const bodyH = m.body * sc;
  const top = gy - (m.ground - m.top) * sc;
  const w = bodyH * 0.34;
  return { sc, gx, gy, top, bodyH, w, head: top + bodyH * 0.17 };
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
  recoil = 1; flashT = 0.05; lastShotAt = performance.now();
  SFX.shot(t);
  const pellets = T.pellets || 1;
  const dmg = perShot(t) / pellets;
  const spread = pellets > 1 ? Math.max(18, L.range.h * 0.05) : t === 3 || t === 7 ? 6 : 0;
  let hitAny = false;
  for (let p = 0; p < pellets; p++) {
    const px = cross.x + (Math.random() - 0.5) * 2 * spread, py = cross.y + (Math.random() - 0.5) * 2 * spread;
    let left = T.pierce || 1;
    const order = enemies.filter((e) => e.st !== "die").sort((a, b) => a.D - b.D);
    for (const e of order) {
      if (left <= 0) break;
      const b = box(e);
      if (px < b.gx - b.w / 2 || px > b.gx + b.w / 2 || py < b.top || py > b.gy) continue;
      const head = py < b.head;
      let d = dmg * (head ? 2 : 1) * (t === 6 ? 1.0 : 1);
      let blocked = false;
      if (e.kind === "shield" && !head) { d *= 0.15; blocked = true; }
      e.hp -= d; e.flash = 0.08; left--; hitAny = true;
      floaters.push({ x: px, y: head ? b.top - 6 : py, txt: fmt(d), col: head ? "#ffd36b" : blocked ? "#9aa3ad" : "#f2efe8", t: 0, big: head });
      if (head) SFX.head(); else if (blocked) SFX.block(); else SFX.hit();
      if (e.hp <= 0) kill(e, head);
      else if (e.st !== "fire" && !blocked && d > e.max * 0.08) { e.prev = e.st; e.st = "hit"; e.t = 0; e.warn = Math.max(0, e.warn - 0.25); }
    }
    if (pellets === 1) tracer = { x: px, y: py, t: 0.06 };
  }
  if (!hitAny) fx.push({ k: "dust", x: cross.x, y: cross.y, t: 0 });
}
function kill(e, head) {
  e.st = "die"; e.t = 0;
  const pay = Math.round(4 * payScale(S.mission) * KINDS[e.kind].pay * (head ? 1.25 : 1));
  pot += pay; S.kills++;
  floaters.push({ x: box(e).gx, y: box(e).top - 20, txt: "+" + fmt(pay), col: "#ffd36b", t: 0, coin: true });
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
    SFX.coin();
  } else {
    overlay = { k: "lost", m: S.mission, lost: pot };
  }
  save();
  post({ armory: "round", won, mission: overlay.m });
}

// ---------------------------------------------------------------- armory
const best = () => Math.max(S.hand, ...S.rack);
const buyTier = () => Math.max(1, best() - 3);
const price = () => Math.round(18 * Math.pow(1.6, buyTier() - 1) * Math.pow(1.14, S.buys));
const rackIncome = () => S.rack.reduce((a, t) => a + (t > 0 ? income(t) : 0), 0) + income(S.hand);
function emptySlot() { return S.rack.findIndex((t) => t === 0); }
function buy() {
  const i = emptySlot();
  if (i < 0) { toastMsg("Rack full: upgrade two of a kind"); return; }
  const p = price();
  if (S.coins < p) { toastMsg("Not enough coins"); return; }
  S.coins -= p; S.buys++; S.rack[i] = buyTier(); bump(i); SFX.click(); save();
}
function crateReady() { return Date.now() >= S.crateAt; }
function openCrate() {
  if (!crateReady()) return;
  const i = emptySlot();
  if (i < 0) { toastMsg("Make room on the rack first"); return; }
  S.rack[i] = Math.min(MAX_TIER, buyTier() + (Math.random() < 0.25 ? 1 : 0));
  S.crateAt = Date.now() + 90000; bump(i); SFX.coin(); save();
}
const bumps = {};
function bump(i) { bumps[i] = 1; }
function upgradeInto(target, t, fromHand) {
  const nt = t + 1;
  if (target === "hand") S.hand = nt; else S.rack[target] = nt;
  SFX.merge();
  if (target !== "hand") bump(target);
  if (nt > S.best) { S.best = nt; overlay = { k: "unlock", t: nt, slot: target }; SFX.unlock(); }
  save();
  void fromHand;
}
function dropOn(from, to) {
  if (from === to) return;
  const ft = from === "hand" ? S.hand : S.rack[from];
  const tt = to === "hand" ? S.hand : S.rack[to];
  if (from === "hand" && to !== "hand" && tt === 0) return; // the hand is never left empty
  if (ft === tt && ft > 0 && ft < MAX_TIER) {
    // two of a kind: the target becomes the next tier, the source empties (the hand takes the best rack gun if it was the source)
    if (from === "hand") {
      upgradeInto(to, ft, true);
      const bi = bestRack(); S.hand = bi >= 0 ? S.rack[bi] : 1; if (bi >= 0) S.rack[bi] = 0;
    } else {
      S.rack[from] = 0; upgradeInto(to, ft, false);
    }
    return;
  }
  if (ft === tt && ft === MAX_TIER) { toastMsg("Top tier: it can't go higher yet"); return; }
  // otherwise swap (into the hand = equip)
  if (to === "hand") { S.hand = ft; S.rack[from] = tt; }
  else if (from === "hand") { S.hand = tt; S.rack[to] = ft; }
  else { S.rack[to] = ft; S.rack[from] = tt; }
  SFX.click(); save();
}
function bestRack() { let bi = -1; S.rack.forEach((t, i) => { if (t > 0 && (bi < 0 || t > S.rack[bi])) bi = i; }); return bi; }
function toastMsg(s) { toast = { s, t: 2.2 }; }

// ---------------------------------------------------------------- input
const inR = (p, r) => r && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
const slotAt = (p) => { if (inR(p, L.hand)) return "hand"; const i = L.slots.findIndex((r) => inR(p, r)); return i >= 0 ? i : null; };
function pos(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
let touchAim = false;
cv.addEventListener("pointerdown", (ev) => {
  const p = pos(ev);
  cv.setPointerCapture(ev.pointerId);
  if (AC && AC.state === "suspended") AC.resume();
  if (inR(p, L.snd)) { S.sound = !S.sound; save(); if (S.sound) SFX.click(); return; }
  if (inR(p, L.full)) { post({ armory: "full" }); return; }
  if (overlay) { overlayTap(p); return; }
  if (inR(p, L.range)) {
    if (mode === "play") {
      touchAim = ev.pointerType !== "mouse";
      setCross(p); firing = true;
      if (fireCd <= 0) { shoot(); fireCd = 1 / TIERS[S.hand].rate; }
    } else if (inR(p, L.start)) startMission();
    return;
  }
  if (inR(p, L.buy)) { buy(); return; }
  if (inR(p, L.crate)) { openCrate(); return; }
  const s = slotAt(p);
  if (s !== null && (s === "hand" || S.rack[s] > 0)) drag = { from: s, x: p.x, y: p.y, sx: p.x, sy: p.y, moved: false };
});
cv.addEventListener("pointermove", (ev) => {
  const p = pos(ev);
  cv.classList.toggle("ui", !inR(p, L.range) || mode !== "play" || !!overlay);
  if (drag) { drag.x = p.x; drag.y = p.y; if (Math.hypot(p.x - drag.sx, p.y - drag.sy) > 8) drag.moved = true; return; }
  if (inR(p, L.range) && (ev.pointerType === "mouse" || firing)) { touchAim = ev.pointerType !== "mouse"; setCross(p); }
  else if (ev.pointerType === "mouse") cross.on = false;
});
const up = (ev) => {
  const p = pos(ev);
  firing = false;
  if (drag) {
    const to = slotAt(p);
    if (!drag.moved) {
      // a tap on a rack gun equips it
      if (drag.from !== "hand") dropOn(drag.from, "hand");
    } else if (to !== null) dropOn(drag.from, to);
    drag = null;
  }
  if (ev.pointerType !== "mouse") cross.on = mode === "play" && cross.on;
};
cv.addEventListener("pointerup", up);
cv.addEventListener("pointercancel", up);
function setCross(p) {
  const r = L.range;
  const y = touchAim ? p.y - Math.min(80, r.h * 0.16) : p.y; // a finger never hides what it aims at
  cross = { x: Math.max(r.x + 4, Math.min(r.x + r.w - 4, p.x)), y: Math.max(r.y + 4, Math.min(r.y + r.h - 4, y)), on: true };
}
addEventListener("keydown", (e) => {
  if (e.key === " " || e.key === "Enter") { if (overlay) overlayTap(null); else if (mode !== "play") startMission(); e.preventDefault(); }
});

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
  if (o.k === "won" || o.k === "lost") { overlay = null; mode = "idle"; enemies = []; if (hitBtn.id === "go") startMission(); }
}

// ---------------------------------------------------------------- parent page
function post(m) { try { parent.postMessage(m, location.origin); } catch { /* not framed */ } }
addEventListener("message", (e) => {
  if (e.origin !== location.origin || !e.data || typeof e.data !== "object") return;
  if ("armoryFull" in e.data) full = !!e.data.armoryFull;
});

// ---------------------------------------------------------------- update
function update(dt) {
  // the rack pays all the time, mission or not
  const inc = rackIncome();
  S.coins += inc * dt; incomeAcc += dt;
  pulseT += dt;
  for (const k in bumps) { bumps[k] -= dt * 3; if (bumps[k] <= 0) delete bumps[k]; }
  if (toast) { toast.t -= dt; if (toast.t <= 0) toast = null; }
  recoil = Math.max(0, recoil - dt * 9); flashT = Math.max(0, flashT - dt); hurtT = Math.max(0, hurtT - dt); shake = Math.max(0, shake - dt * 4);
  if (tracer) { tracer.t -= dt; if (tracer.t <= 0) tracer = null; }
  fx = fx.filter((f) => (f.t += dt) < 0.4);
  floaters = floaters.filter((f) => (f.t += dt) < 0.9);
  cracks = cracks.filter((c) => (c.t += dt) < 2.2);
  if (mode !== "play") return;
  fireCd -= dt;
  if (firing && fireCd <= 0 && !overlay) { shoot(); fireCd += 1 / TIERS[S.hand].rate; if (fireCd < 0) fireCd = 0; }
  // spawning
  spawnT -= dt;
  const alive = enemies.filter((e) => e.st !== "die").length;
  if (plan.length && spawnT <= 0 && alive < maxAlive(S.mission)) { spawn(plan.shift()); spawnT = 0.9 + Math.random() * 1.2; }
  const [v0, v1] = visX();
  const wm = 0.85 - Math.min(0.3, S.mission * 0.008); // warning gets a little shorter as missions climb
  for (const e of enemies) {
    const k = KINDS[e.kind];
    e.t += dt; e.flash = Math.max(0, e.flash - dt);
    const speed = (k.speed * 0.95) / (1600 * L.img.s) * pxPerM(e.D); // metres a second → image fraction
    if (e.st === "walk") {
      const dx = e.target - e.x;
      if (Math.abs(dx) < speed * dt * 1.5) {
        if (e.kind === "runner") { e.gone = true; continue; }
        e.st = "aim"; e.t = 0; e.warn = 0;
      } else { e.dir = Math.sign(dx); e.x += e.dir * speed * dt; }
    } else if (e.st === "aim") {
      e.warn += dt / (k.warn * wm);
      if (e.warn > 0.7 && Math.floor(e.t * 6) !== Math.floor((e.t - dt) * 6)) SFX.warn();
      if (e.warn >= 1) { e.st = "fire"; e.t = 0; e.shots = k.burst || 1; e.shotT = 0; }
    } else if (e.st === "fire") {
      e.shotT -= dt;
      if (e.shotT <= 0 && e.shots > 0) {
        e.shots--; e.shotT = 0.16;
        hp -= k.dmg; hurtT = 0.35; shake = 1; e.muzzle = 0.06;
        SFX.enemy(); SFX.hurt();
        cracks.push({ x: L.range.x + L.range.w * (0.2 + Math.random() * 0.6), y: L.range.y + L.range.h * (0.25 + Math.random() * 0.5), t: 0, seed: Math.random() * 1000 });
        if (hp <= 0) { hp = 0; endMission(false); return; }
      }
      if (e.shots <= 0 && e.shotT <= 0) {
        // move to a new spot now and then, otherwise wind up again
        e.t = 0; e.warn = 0;
        if (Math.random() < 0.45) { e.st = "walk"; e.target = v0 + (v1 - v0) * (0.12 + 0.76 * Math.random()); } else e.st = "aim";
      }
    } else if (e.st === "hit") {
      if (e.t > 0.32) { e.st = e.prev === "walk" ? "walk" : "aim"; e.t = 0; }
    } else if (e.st === "die") {
      e.dead = e.t;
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
  const u = ["K", "M", "B", "T", "Q"]; let i = -1;
  while (n >= 1000 && i < u.length - 1) { n /= 1000; i++; }
  return (n < 10 ? n.toFixed(2) : n < 100 ? n.toFixed(1) : Math.floor(n)) + u[i];
};
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function text(s, x, y, size, col, align = "left", weight = 600, font = "Saira") {
  ctx.font = `${weight} ${size}px '${font}', system-ui, sans-serif`; ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = "middle"; ctx.fillText(s, x, y);
}
function coinIcon(x, y, r) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = "#d9a640"; ctx.fill();
  ctx.lineWidth = Math.max(1.5, r * 0.18); ctx.strokeStyle = "#7a5a1c"; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0, 7); ctx.strokeStyle = "rgba(122,90,28,.7)"; ctx.lineWidth = Math.max(1, r * 0.12); ctx.stroke();
}
function gunIcon(t, r, alpha = 1) {
  const im = IMG["g" + t]; if (!im || !im.width) return;
  const s = Math.min((r.w * 0.86) / im.width, (r.h * 0.7) / im.height);
  ctx.globalAlpha = alpha;
  ctx.drawImage(im, r.x + (r.w - im.width * s) / 2, r.y + (r.h - im.height * s) / 2 + r.h * 0.04, im.width * s, im.height * s);
  ctx.globalAlpha = 1;
}
function tierBadge(t, x, y) {
  ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fillStyle = TIERS[t].col; ctx.fill();
  text(String(t), x, y + 1, 14, "#141518", "center", 800, "Saira Condensed");
}
function btn(r, label, sub, { fill = "#d9762b", ink = "#1a1205", disabled = false, shadow = "#8c4512" } = {}) {
  ctx.globalAlpha = disabled ? 0.45 : 1;
  rr(r.x, r.y + 4, r.w, r.h, 12); ctx.fillStyle = shadow; ctx.fill();
  rr(r.x, r.y, r.w, r.h, 12); ctx.fillStyle = fill; ctx.fill();
  if (sub) { text(label, r.x + r.w / 2, r.y + r.h * 0.38, Math.min(24, r.h * 0.38), ink, "center", 800, "Saira Condensed"); text(sub, r.x + r.w / 2, r.y + r.h * 0.72, Math.min(14, r.h * 0.24), ink, "center", 600); }
  else text(label, r.x + r.w / 2, r.y + r.h / 2 + 1, Math.min(24, r.h * 0.42), ink, "center", 800, "Saira Condensed");
  ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------- draw
function drawRange() {
  const r = L.range;
  ctx.save();
  ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
  const sh = shake > 0 ? (Math.random() - 0.5) * 8 * shake : 0;
  ctx.translate(sh, sh * 0.6);
  ctx.drawImage(IMG.range, L.img.ox, L.img.oy, 1600 * L.img.s, 900 * L.img.s);
  // enemies far to near
  const list = [...enemies].sort((a, b) => b.D - a.D);
  for (const e of list) drawEnemy(e);
  // tracer + impacts
  const gun = gunRect();
  if (tracer) {
    ctx.strokeStyle = `rgba(255,214,140,${tracer.t / 0.06})`; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(gun.mx, gun.my); ctx.lineTo(tracer.x, tracer.y); ctx.stroke();
  }
  for (const f of fx) {
    const a = 1 - f.t / 0.4;
    ctx.fillStyle = `rgba(190,180,160,${a * 0.6})`;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(f.x + Math.cos(i * 1.3) * f.t * 40, f.y - f.t * 30 + Math.sin(i * 2) * f.t * 20, 3 * a + 1, 0, 7); ctx.fill(); }
  }
  for (const f of floaters) {
    const a = 1 - f.t / 0.9;
    ctx.globalAlpha = a;
    text(f.txt, f.x, f.y - f.t * 40, f.big ? 22 : f.coin ? 19 : 16, f.col, "center", 800, "Saira Condensed");
    ctx.globalAlpha = 1;
  }
  // the gun in hand
  drawGun(gun);
  // hurt: red edge and glass cracks
  if (hurtT > 0) {
    const g = ctx.createRadialGradient(r.x + r.w / 2, r.y + r.h / 2, Math.min(r.w, r.h) * 0.3, r.x + r.w / 2, r.y + r.h / 2, Math.max(r.w, r.h) * 0.75);
    g.addColorStop(0, "rgba(180,20,20,0)"); g.addColorStop(1, `rgba(180,20,20,${hurtT * 1.4})`);
    ctx.fillStyle = g; ctx.fillRect(r.x, r.y, r.w, r.h);
  }
  for (const c of cracks) drawCrack(c);
  ctx.restore();
  // HUD over the range
  drawRangeHud();
  if (mode === "play" && cross.on && !overlay) drawCross();
}
function drawEnemy(e) {
  const m = META.enemies[e.kind];
  const b = box(e);
  const f = frameOf(e);
  const im = IMG["e_" + e.kind];
  const dw = m.w * b.sc, dh = m.h * b.sc;
  const dx = b.gx - m.cx * b.sc, dy = b.gy - m.ground * b.sc;
  // ground shadow
  ctx.fillStyle = "rgba(0,0,0,.28)"; ctx.beginPath(); ctx.ellipse(b.gx, b.gy, b.w * 0.9, b.w * 0.18, 0, 0, 7); ctx.fill();
  ctx.save();
  if (e.st === "die") ctx.globalAlpha = Math.max(0, 1 - Math.max(0, e.t - 1.0) / 0.6);
  const walking = e.st === "walk";
  if (walking && e.dir > 0) { ctx.translate(b.gx, 0); ctx.scale(-1, 1); ctx.translate(-b.gx, 0); }
  const sx = (f % m.cols) * m.w, sy = Math.floor(f / m.cols) * m.h;
  ctx.drawImage(im, sx, sy, m.w, m.h, dx, dy, dw, dh);
  if (e.flash > 0) { ctx.globalAlpha = 0.55; ctx.globalCompositeOperation = "lighter"; ctx.drawImage(im, sx, sy, m.w, m.h, dx, dy, dw, dh); }
  ctx.restore();
  if (e.st === "die") return;
  // health bar
  const bw = Math.max(26, b.w * 1.5), by = b.top - 12;
  rr(b.gx - bw / 2, by, bw, 5, 3); ctx.fillStyle = "rgba(10,10,12,.7)"; ctx.fill();
  rr(b.gx - bw / 2, by, (bw * Math.max(0, e.hp)) / e.max, 5, 3); ctx.fillStyle = e.kind === "boss" ? "#e0b65c" : "#d9443a"; ctx.fill();
  // the warning: a ring that fills round the head, brighter and redder as it closes
  if (e.st === "aim" && KINDS[e.kind].warn) {
    const cx = b.gx, cy = b.top + b.bodyH * 0.08, rad = Math.max(10, b.bodyH * 0.13);
    const w = Math.min(1, e.warn);
    ctx.lineWidth = Math.max(3, rad * 0.22);
    ctx.strokeStyle = "rgba(20,20,22,.55)"; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 7); ctx.stroke();
    ctx.strokeStyle = w > 0.7 ? "#ff3b2f" : "#ffb23f";
    ctx.beginPath(); ctx.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + w * Math.PI * 2); ctx.stroke();
    if (w > 0.7) { const p = 0.5 + 0.5 * Math.sin(performance.now() / 60); ctx.fillStyle = `rgba(255,90,60,${0.25 + p * 0.35})`; ctx.beginPath(); ctx.arc(cx, cy, rad * 0.55, 0, 7); ctx.fill(); }
  }
  if (e.muzzle > 0) {
    const mx = b.gx - b.w * 0.25, my = b.top + b.bodyH * 0.32;
    const g = ctx.createRadialGradient(mx, my, 0, mx, my, b.w * 0.9);
    g.addColorStop(0, "rgba(255,240,200,1)"); g.addColorStop(0.4, "rgba(255,170,60,.8)"); g.addColorStop(1, "rgba(255,120,30,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx, my, b.w * 0.9, 0, 7); ctx.fill();
  }
}
function gunRect() {
  const r = L.range, t = S.hand, m = META.fp[t], im = IMG["fp" + t];
  const h = r.h * (L.wide ? 0.58 : 0.56);
  const s = h / m.h, w = m.w * s;
  // sway toward the crosshair, kick on each shot
  const ax = cross.on ? (cross.x - (r.x + r.w / 2)) / r.w : 0, ay = cross.on ? (cross.y - (r.y + r.h / 2)) / r.h : 0;
  const x = r.x + r.w - w * 0.92 + ax * 26 + recoil * 10;
  const y = r.y + r.h - h * 0.96 + ay * 18 + recoil * 16;
  return { x, y, w, h, s, im, mx: x + m.mx * s, my: y + m.my * s };
}
function drawGun(g) {
  if (!g.im || !g.im.width) return;
  ctx.drawImage(g.im, g.x, g.y, g.w, g.h);
  if (flashT > 0) {
    const R = 26 + S.hand * 3;
    const gr = ctx.createRadialGradient(g.mx, g.my, 0, g.mx, g.my, R);
    gr.addColorStop(0, S.hand === 8 ? "rgba(200,255,255,1)" : "rgba(255,245,210,1)");
    gr.addColorStop(0.35, S.hand === 8 ? "rgba(95,227,242,.85)" : "rgba(255,180,70,.85)");
    gr.addColorStop(1, "rgba(255,120,30,0)");
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(g.mx, g.my, R, 0, 7); ctx.fill();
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
    // health and mission
    const w = Math.min(260, r.w * 0.5);
    rr(r.x + 12, r.y + 12, w, 40, 10); ctx.fillStyle = "rgba(14,15,17,.82)"; ctx.fill();
    text("HP", r.x + 24, r.y + 32, 14, "#c9c4b8", "left", 700);
    rr(r.x + 50, r.y + 26, w - 50, 12, 6); ctx.fillStyle = "#2a2d33"; ctx.fill();
    rr(r.x + 50, r.y + 26, ((w - 50) * hp) / 100, 12, 6); ctx.fillStyle = hp > 40 ? "#6fbf73" : "#d9443a"; ctx.fill();
    const left = plan.length + enemies.filter((e) => e.st !== "die").length;
    const mw = 150;
    rr(r.x + r.w - mw - 12, r.y + 12, mw, 40, 10); ctx.fillStyle = "rgba(14,15,17,.82)"; ctx.fill();
    text("Mission " + S.mission, r.x + r.w - mw, r.y + 25, 13, "#c9c4b8", "left", 600);
    text(left + " left", r.x + r.w - mw, r.y + 41, 16, "#f2efe8", "left", 800, "Saira Condensed");
    if (pot > 0) { coinIcon(r.x + r.w - 52, r.y + 41, 6); text(fmt(pot), r.x + r.w - 42, r.y + 41, 14, "#ffd36b", "left", 800, "Saira Condensed"); }
  } else if (mode === "idle" && !overlay) {
    // the mission plaque and Start
    const boss = S.mission % 10 === 0;
    const pw = 300, ph = 150, px = r.x + r.w / 2 - pw / 2, py = r.y + r.h * 0.5 - ph * 0.72;
    rr(px, py, pw, ph, 16); ctx.fillStyle = "rgba(14,15,17,.86)"; ctx.fill();
    ctx.strokeStyle = boss ? "#e0b65c" : "rgba(217,118,43,.8)"; ctx.lineWidth = 2; ctx.stroke();
    text(boss ? "Boss mission" : "Mission " + S.mission, px + pw / 2, py + 30, 15, boss ? "#e0b65c" : "#ffb27a", "center", 700);
    text(boss ? "The Warden" : missionLine(S.mission), px + pw / 2, py + 62, 26, "#f2efe8", "center", 800, "Saira Condensed");
    L.start = { x: px + 30, y: py + 86, w: pw - 60, h: 50 };
    btn(L.start, "Start mission");
  }
}
function missionLine(m) {
  const n = missionPlan(m).length;
  const kinds = new Set(missionPlan(m).map((p) => p.kind));
  return n + " targets" + (kinds.has("heavy") ? " · heavies" : kinds.has("shield") ? " · shields" : kinds.has("runner") ? " · runners" : "");
}
function drawTop() {
  ctx.fillStyle = "#17181b"; ctx.fillRect(0, 0, W, L.bar);
  ctx.fillStyle = "#d9762b"; ctx.fillRect(0, L.bar - 2, W, 2);
  coinIcon(24, 25, 11);
  text(fmt(S.coins), 42, 19, 22, "#f2efe8", "left", 800, "Saira Condensed");
  text("+" + fmt(rackIncome()) + " / sec", 42, 37, 12, "#c9c4b8", "left", 600);
  if (W > 520) text("Armory Range", W / 2, 25, 22, "#f2efe8", "center", 800, "Saira Condensed");
  // sound
  const s = L.snd;
  rr(s.x, s.y, s.w, s.h, 10); ctx.fillStyle = "#24262b"; ctx.fill();
  ctx.strokeStyle = "#f2efe8"; ctx.lineWidth = 2; ctx.lineJoin = "round";
  const cx = s.x + 12, cy = s.y + 20;
  ctx.beginPath(); ctx.moveTo(cx, cy - 4); ctx.lineTo(cx + 4, cy - 4); ctx.lineTo(cx + 9, cy - 9); ctx.lineTo(cx + 9, cy + 9); ctx.lineTo(cx + 4, cy + 4); ctx.lineTo(cx, cy + 4); ctx.closePath(); ctx.stroke();
  if (S.sound) { ctx.beginPath(); ctx.arc(cx + 11, cy, 6, -0.8, 0.8); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(cx + 13, cy - 5); ctx.lineTo(cx + 21, cy + 5); ctx.moveTo(cx + 21, cy - 5); ctx.lineTo(cx + 13, cy + 5); ctx.stroke(); }
  // full screen
  const f = L.full;
  rr(f.x, f.y, f.w, f.h, 10); ctx.fillStyle = "#24262b"; ctx.fill();
  const a = 9, fx0 = f.x + 11, fy0 = f.y + 11, fx1 = f.x + f.w - 11, fy1 = f.y + f.h - 11;
  ctx.beginPath();
  if (!full) { ctx.moveTo(fx0, fy0 + a); ctx.lineTo(fx0, fy0); ctx.lineTo(fx0 + a, fy0); ctx.moveTo(fx1 - a, fy0); ctx.lineTo(fx1, fy0); ctx.lineTo(fx1, fy0 + a); ctx.moveTo(fx0, fy1 - a); ctx.lineTo(fx0, fy1); ctx.lineTo(fx0 + a, fy1); ctx.moveTo(fx1 - a, fy1); ctx.lineTo(fx1, fy1); ctx.lineTo(fx1, fy1 - a); }
  else { ctx.moveTo(fx0, fy0 + a); ctx.lineTo(fx0 + a, fy0 + a); ctx.lineTo(fx0 + a, fy0); ctx.moveTo(fx1 - a, fy0); ctx.lineTo(fx1 - a, fy0 + a); ctx.lineTo(fx1, fy0 + a); ctx.moveTo(fx0, fy1 - a); ctx.lineTo(fx0 + a, fy1 - a); ctx.lineTo(fx0 + a, fy1); ctx.moveTo(fx1 - a, fy1); ctx.lineTo(fx1 - a, fy1 - a); ctx.lineTo(fx1, fy1 - a); }
  ctx.stroke();
}
function drawPanel() {
  const p = L.panel;
  const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
  g.addColorStop(0, "#23262c"); g.addColorStop(1, "#1b1d21");
  ctx.fillStyle = g; ctx.fillRect(p.x, p.y, p.w, p.h);
  if (L.wide) { ctx.fillStyle = "#d9762b"; ctx.fillRect(p.x, p.y, 3, p.h); }
  // pegboard dots
  ctx.fillStyle = "rgba(255,255,255,.035)";
  for (let y = p.y + 10; y < p.y + p.h; y += 18) for (let x = p.x + 10 + ((y / 18) % 2) * 9; x < p.x + p.w; x += 18) { ctx.beginPath(); ctx.arc(x, y, 1.6, 0, 7); ctx.fill(); }
  text("Armory", p.x + 14, p.y + 24, 22, "#f2efe8", "left", 800, "Saira Condensed");
  text("Drop a gun on its twin to upgrade", p.x + p.w - 14, p.y + 25, 12, "#a9a397", "right", 600);
  // hand
  const h = L.hand;
  rr(h.x, h.y, h.w, h.h, 12); ctx.fillStyle = "#2e3239"; ctx.fill(); ctx.strokeStyle = "#d9762b"; ctx.lineWidth = 2; ctx.stroke();
  const gi = { x: h.x + 6, y: h.y + 4, w: Math.min(150, h.w * 0.42), h: h.h - 8 };
  if (!(drag && drag.from === "hand")) gunIcon(S.hand, gi);
  text(h.w > 380 ? "In hand · drag a better gun here" : "In hand", gi.x + gi.w + 10, h.y + h.h * 0.32, 12, "#a9a397", "left", 600);
  text(TIERS[S.hand].name + " · " + fmt(dps(S.hand)) + " dmg/s", gi.x + gi.w + 10, h.y + h.h * 0.62, Math.min(20, h.h * 0.28), "#f2efe8", "left", 800, "Saira Condensed");
  tierBadge(S.hand, h.x + h.w - 18, h.y + 18);
  // slots
  const over = drag && drag.moved ? slotAt(drag) : null;
  const dragT = drag ? (drag.from === "hand" ? S.hand : S.rack[drag.from]) : 0;
  L.slots.forEach((r, i) => {
    const t = S.rack[i];
    const b = bumps[i] || 0;
    const twin = drag && drag.moved && drag.from !== i && t === dragT && t < MAX_TIER;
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
  // income pulse: a small +coin over a random gun every few seconds
  if (pulseT > 2.5) {
    pulseT = 0;
    const filled = S.rack.map((t, i) => (t ? i : -1)).filter((i) => i >= 0);
    if (filled.length) { const i = filled[Math.floor(Math.random() * filled.length)]; const r = L.slots[i]; floaters.push({ x: r.x + r.w / 2, y: r.y + r.h * 0.3, txt: "+" + fmt(income(S.rack[i]) * 2.5), col: "#ffd36b", t: 0, panel: true }); }
  }
  // buy + crate
  const p2 = price();
  const canBuy = S.coins >= p2 && emptySlot() >= 0;
  btn(L.buy, "Buy " + TIERS[buyTier()].name, fmt(p2) + " coins", { disabled: !canBuy });
  const ready = crateReady();
  const c = L.crate;
  rr(c.x, c.y + 4, c.w, c.h, 12); ctx.fillStyle = "#14161a"; ctx.fill();
  rr(c.x, c.y, c.w, c.h, 12); ctx.fillStyle = ready ? "#3a4a2c" : "#2e3239"; ctx.fill();
  ctx.strokeStyle = ready ? "#8fbf5a" : "#4a4f57"; ctx.lineWidth = 2; ctx.stroke();
  text("Free crate", c.x + c.w / 2, c.y + c.h * 0.38, 15, "#f2efe8", "center", 700);
  const left = Math.max(0, Math.ceil((S.crateAt - Date.now()) / 1000));
  text(ready ? "Open" : Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"), c.x + c.w / 2, c.y + c.h * 0.7, 14, ready ? "#b8e08a" : "#ffd36b", "center", 700);
  // drag ghost
  if (drag && drag.moved) gunIcon(dragT, { x: drag.x - 60, y: drag.y - 40, w: 120, h: 80 }, 0.9);
}
function drawOverlay() {
  const o = overlay; if (!o) return;
  ctx.fillStyle = "rgba(8,9,11,.72)"; ctx.fillRect(0, L.bar, W, H - L.bar);
  const cw = Math.min(380, W - 32);
  let ch = 300;
  if (o.k === "unlock") ch = 380;
  const x = W / 2 - cw / 2, y = H / 2 - ch / 2;
  rr(x, y, cw, ch, 18); ctx.fillStyle = "#1f2227"; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.08)"; ctx.lineWidth = 1; ctx.stroke();
  o.btns = [];
  if (o.k === "unlock") {
    const t = o.t;
    const g = ctx.createRadialGradient(W / 2, y + 140, 10, W / 2, y + 140, 170); g.addColorStop(0, TIERS[t].col + "55"); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g; ctx.fillRect(x, y, cw, 280);
    text("Tier " + t + " · new gun", W / 2, y + 30, 14, TIERS[t].col, "center", 700);
    text(TIERS[t].name, W / 2, y + 62, 40, "#f2efe8", "center", 800, "Saira Condensed");
    text(TIERS[t].kind, W / 2, y + 92, 14, "#a9a397", "center", 600);
    gunIcon(t, { x: x + 30, y: y + 100, w: cw - 60, h: 140 });
    text(fmt(dps(t)) + " dmg/s  ·  +" + fmt(income(t)) + " coins/s on the rack", W / 2, y + 262, 14, "#f2efe8", "center", 600);
    const b1 = { id: "equip", x: x + 24, y: y + ch - 100, w: cw - 48, h: 52 };
    const b2 = { id: "keep", x: x + 24, y: y + ch - 42, w: cw - 48, h: 30 };
    if (o.slot === "hand") { b1.id = "ok"; btn(b1, "Nice"); o.btns.push(b1); }
    else { btn(b1, "Equip " + TIERS[t].name); text("Keep it on the rack", W / 2, b2.y + 14, 14, "#c9c4b8", "center", 600); o.btns.push(b1, b2); }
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
  const p = L.panel;
  rr(p.x + p.w / 2 - w / 2, p.y + 34, w, 34, 17); ctx.fillStyle = "#f2efe8"; ctx.fill();
  text(toast.s, p.x + p.w / 2, p.y + 51, 14, "#141518", "center", 600);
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
  drawPanel();
  drawTop();
  // panel floaters drawn after the panel
  for (const f of floaters) if (f.panel) { ctx.globalAlpha = 1 - f.t / 0.9; text(f.txt, f.x, f.y - f.t * 30, 15, f.col, "center", 800, "Saira Condensed"); ctx.globalAlpha = 1; }
  drawToast();
  drawOverlay();
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------- start
(async () => {
  await loadAll();
  if (document.fonts) { try { await Promise.race([document.fonts.load("800 20px 'Saira Condensed'"), new Promise((r) => setTimeout(r, 1500))]); } catch { /* system font */ } }
  $("load").remove();
  layout();
  addEventListener("resize", layout);
  new ResizeObserver(layout).observe(cv);
  // offline pay: half the rack's rate, up to two hours
  const away = Math.min(7200, (Date.now() - (S.last || Date.now())) / 1000);
  if (away > 60) { const amt = Math.floor(rackIncome() * away * 0.5); if (amt > 0) { S.coins += amt; overlay = { k: "away", amt }; } }
  setInterval(save, 5000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") save(); });
  let framedTest = false;
  try { framedTest = !!parent.__GL_TEST__; } catch { /* another origin */ }
  if (TEST || window.__GL_TEST__ || framedTest) window.__ar = { S, box: (e) => box(e), rect: () => L, get mode() { return mode; }, get enemies() { return enemies; }, start: startMission, winNow() { plan = []; enemies.forEach((e) => { e.st = "die"; e.t = 2; }); }, give(t) { const i = emptySlot(); if (i >= 0) S.rack[i] = t; }, coins(n) { S.coins = n; }, get overlay() { return overlay; }, close() { overlay = null; } };
  requestAnimationFrame(frame);
})();
