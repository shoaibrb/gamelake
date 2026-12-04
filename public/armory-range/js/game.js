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
// ---------------------------------------------------------------- words
// English is the key; js/l/<lang>.js (self.AR_WORDS) gives the other 11 languages. The page passes ?l=<locale>.
const LANG = (/[?&]l=([a-z]{2})(&|$)/.exec(location.search) || [])[1] || "en";
let WORDS = {};
const lt = (s, v) => { let o = WORDS[s] || s; if (v) for (const k in v) o = o.split("{" + k + "}").join(String(v[k])); return o; };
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
// magazines and reloads per model; the gold mark of the active reload sits in a different spot for each
const MAG = [12, 15, 6, 30, 30, 30, 8, 8, 30, 20, 30, 10, 5, 5, 60, 100];
const RELOAD = [1.1, 1.1, 1.6, 1.3, 1.4, 1.3, 2.0, 2.0, 1.6, 1.6, 1.6, 1.8, 2.2, 2.4, 2.6, 2.8];
const GOLD = [0.5, 0.55, 0.62, 0.48, 0.52, 0.46, 0.6, 0.56, 0.5, 0.58, 0.54, 0.6, 0.64, 0.66, 0.5, 0.45];
const GOLD_W = 0.13, PERFECT = 1.25, JAM = 0.6;
const SNIPER = new Set([11, 12, 13]); // Hawkeye, Longshot, Anvil: they quickscope
// ammo upgrades: coins buy levels that work with every gun and stay when a gun is traded up
const AMMO = [
  { id: "dmg", name: "HEAVY ROUNDS", what: "Every gun hits harder", base: 60, grow: 1.75, icon: "bolt" },
  { id: "mag", name: "EXTENDED MAGS", what: "More rounds before a reload", base: 40, grow: 1.7, icon: "mag" },
  { id: "rel", name: "QUICK HANDS", what: "Faster reloads", base: 40, grow: 1.7, icon: "clock", max: 17 },
  { id: "head", name: "HOLLOW TIPS", what: "Headshots hit harder", base: 90, grow: 1.8, icon: "target" },
];
const lvl = (id) => (S.ammo && S.ammo[id]) | 0;
const dmgMult = (L = lvl("dmg")) => Math.pow(1.1, L) * Math.pow(2, Math.floor(L / 10)); // every 10 levels doubles it
const headMult = (L = lvl("head")) => 2 + 0.25 * L;
const magOf = (t, L = lvl("mag")) => Math.max(1, Math.round(MAG[modelOf(t)] * (1 + 0.1 * L)));
const relOf = (t, L = lvl("rel")) => RELOAD[modelOf(t)] * Math.max(0.35, Math.pow(0.94, L));
const ammoCost = (a) => Math.round(a.base * Math.pow(a.grow, lvl(a.id)));
// economy, tuned with a simulated steady player (tools/armory/econ2.mjs): kills pay most of the coins while you play, the rack
// keeps paying when you don't. Damage is a third over the steady-fire figure to make up for the time spent reloading.
const dps = (t) => 30 * 1.35 * Math.pow(2, t - 1);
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
// mission = the next mission you haven't cleared; stars = best stars per cleared mission
const fresh = () => ({ coins: 30, rack: [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], hand: 1, best: 1, bb: 0, mission: 1, last: Date.now(), sound: false, music: false, crateAt: Date.now() + 60000, kills: 0, ammo: {}, stars: {} });
let S = fresh();
try {
  const raw = localStorage.getItem(KEY);
  if (raw) S = Object.assign(fresh(), JSON.parse(raw));
} catch { /* storage blocked: play without saving */ }
if (!S.ammo || typeof S.ammo !== "object") S.ammo = {};
if (!S.stars || typeof S.stars !== "object") S.stars = {};
if (!Array.isArray(S.rack) || S.rack.length !== SLOTS) S.rack = fresh().rack;
S.rack = S.rack.map((t) => Math.max(0, t | 0));
const save = () => {
  if (duel) return; // the loaner gun of a Challenge is never kept
  S.last = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* nothing to keep */ }
  post({ armory: "save", data: S }); // the page keeps it on the player's account too
};
/** Which of two saves is further along: the best gun, then missions cleared, then coins. */
const further = (a, b) => (a.best | 0) - (b.best | 0) || (a.mission | 0) - (b.mission | 0) || (+a.coins || 0) - (+b.coins || 0);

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
  wantPoses(artOf(S.hand)); // the first-person poses of the gun in hand (others load when equipped)
}
async function loadAll() {
  META = await (await fetch("./meta.json")).json();
  // crew sheets: only the kinds this mission sends; the rest load in the background
  const kinds = new Set(["grunt", ...missionPlan(S.mission).map((p) => p.kind)]);
  const names = ["range", "layer0", "layer1", "layer2", ...[...kinds].map((k) => "e_" + k), "box_locked", "box_ready", "p/" + (innerWidth >= 700 && innerWidth > innerHeight * 1.1 ? "pc" : "ph") + artOf(S.hand) + "_00", ...new Set([S.hand, ...S.rack].filter(Boolean).map((t) => "g" + artOf(t)))];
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
  // made on the spot: reload clicks, the perfect-reload chime, the jam, the sniper's crack and the one-shot bell
  magOut: () => { noise(0.05, 0.35, 2400); setTimeout(() => noise(0.04, 0.25, 900), 70); },
  magIn: () => { noise(0.04, 0.4, 1800); setTimeout(() => { noise(0.03, 0.45, 3000); tone(220, 0.06, "square", 0.05); }, 90); },
  perfect: () => { noise(0.03, 0.45, 3000); tone(1320, 0.35, "sine", 0.12); tone(1980, 0.3, "sine", 0.06, 0.03); },
  jam: () => { tone(110, 0.16, "square", 0.08, 0, 70); noise(0.08, 0.3, 500); },
  crack: () => { play("g6", { vol: 0.35, rate: 0.82 }); noise(0.12, 0.25, 4000); },
  oneShot: () => { tone(70, 0.6, "sine", 0.35, 0, 40); setTimeout(() => { tone(1568, 1.1, "sine", 0.12); tone(3136, 0.8, "sine", 0.05); tone(2350, 0.9, "sine", 0.03); }, 60); },
};
function tone(f, dur, type = "sine", vol = 0.1, delay = 0, slide = 0) {
  if (!S.sound || !ac()) return;
  const t0 = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t0); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(MASTER); o.start(t0); o.stop(t0 + dur + 0.02);
}
let NOISE = null;
function noise(dur, vol = 0.3, hp = 1000) {
  if (!S.sound || !ac()) return;
  if (!NOISE) { NOISE = AC.createBuffer(1, AC.sampleRate * 0.5, AC.sampleRate); const d = NOISE.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(), t0 = AC.currentTime;
  s.buffer = NOISE; f.type = "highpass"; f.frequency.value = hp;
  g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.connect(f).connect(g).connect(MASTER); s.start(t0); s.stop(t0 + dur + 0.02);
}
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
// the phone's notch and home bar (full screen; a frame gets no env() of its own, so the page sends them as armoryInsets):
// the picture runs under them edge to edge, the HUD is laid out inside them (W, H = the safe area; drawing is shifted by l, t)
let IN = { t: 0, r: 0, b: 0, l: 0 };
function base() { ctx.setTransform(DPR, 0, 0, DPR, IN.l * DPR, IN.t * DPR); }
let sheet = false; // phones: the armory is a sheet that opens on tap
let tab = "guns"; // the armory's tabs: guns | ammo
function layout() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  const cw0 = cv.clientWidth, ch0 = cv.clientHeight;
  W = Math.max(1, cw0 - IN.l - IN.r); H = Math.max(1, ch0 - IN.t - IN.b);
  cv.width = Math.round(cw0 * DPR); cv.height = Math.round(ch0 * DPR);
  const bar = 50;
  const wide = W >= 700 && W > H * 1.1;
  const l = { bar, wide, F: { x: -IN.l, y: -IN.t, w: W + IN.l + IN.r, h: H + IN.t + IN.b } };
  // the range always gets the whole screen; the armory slides in over it (from the right on computers, up from the
  // bottom on phones) and only when asked for
  if (wide) {
    l.range = { x: 0, y: bar, w: W, h: H - bar };
    const pw = Math.round(Math.min(430, Math.max(360, W * 0.32)));
    l.panel = { x: W - pw, y: bar, w: pw, h: H - bar };
  } else {
    const dock = 76;
    l.range = { x: 0, y: bar, w: W, h: H - bar - dock };
    l.dock = { x: 0, y: H - dock, w: W, h: dock };
    const sh = Math.round(Math.min(H - bar - 30, Math.max(440, H * 0.68)));
    l.panel = { x: 0, y: H - sh, w: W, h: sh };
  }
  // panel parts
  const p = l.panel, pad = 14;
  const head = wide ? 60 : 56;
  const rowH = wide ? Math.min(90, Math.max(74, p.h * 0.14)) : Math.min(84, Math.max(70, p.h * 0.13));
  const handH = wide ? Math.min(92, Math.max(66, p.h * 0.15)) : Math.min(72, Math.max(56, p.h * 0.12));
  l.hand = { x: p.x + pad, y: p.y + head, w: p.w - pad * 2, h: handH };
  const gy = l.hand.y + handH + 12;
  const gh = p.y + p.h - pad - rowH - 16 - gy;
  const cols = wide ? 3 : 4, rows = wide ? 4 : 3, gap = 8;
  const cw = (p.w - pad * 2 - gap * (cols - 1)) / cols;
  const ch = Math.min(cw * (wide ? 0.72 : 0.78), (gh - gap * (rows - 1)) / rows);
  l.slots = [];
  for (let i = 0; i < SLOTS; i++) l.slots.push({ x: p.x + pad + (i % cols) * (cw + gap), y: gy + Math.floor(i / cols) * (ch + gap), w: cw, h: ch });
  const by = p.y + p.h - pad - rowH - 4;
  l.close = { x: p.x + p.w - pad - 36, y: p.y + 12, w: 36, h: 36 };
  // top bar buttons
  l.full = { x: W - 10 - 40, y: 5, w: 40, h: 40 };
  l.snd = { x: W - 10 - 40 - 8 - 40, y: 5, w: 40, h: 40 };
  l.sndCard = { x: Math.max(8, W - 236), y: bar + 6, w: 226, h: 120 };
  if (wide) {
    const bw = Math.min(96, (p.w - pad * 3) * 0.26);
    l.buy = { x: p.x + pad, y: by, w: p.w - pad * 3 - bw, h: rowH };
    l.box = { x: p.x + p.w - pad - bw, y: by, w: bw, h: rowH };
    l.arm = { x: l.snd.x - 10 - 142, y: 5, w: 142, h: 40 };
  } else {
    l.buy = { x: p.x + pad, y: by, w: p.w - pad * 2, h: rowH };
    const d = l.dock, bw = 70;
    l.box = { x: d.x + d.w - 10 - bw, y: d.y + 9, w: bw, h: d.h - 18 };
    l.reload = { x: l.box.x - 8 - bw, y: d.y + 9, w: bw, h: d.h - 18 };
    l.arm = { x: d.x + 10, y: d.y + 9, w: l.reload.x - 8 - (d.x + 10), h: d.h - 18 };
  }
  l.menuBtn = { x: 6, y: 5, w: 40, h: 40 };
  l.tabs = { guns: { x: p.x + pad, y: p.y + (wide ? 12 : 18), w: 78, h: 34 }, ammo: { x: p.x + pad + 82, y: p.y + (wide ? 12 : 18), w: 78, h: 34 } };
  // the start menu is drawn in a fixed design space (1600×850 on computers, 390×794 on phones) scaled to fit under the bar
  const dw = wide ? 1600 : 390, dh = wide ? 850 : 794;
  const k = Math.min(W / dw, (H - bar) / dh);
  l.mk = { k, ox: (W - dw * k) / 2, oy: bar + (H - bar - dh * k) / 2, dw, dh };
  // range: the plate (16:9 below, headroom above) fitted to cover and held to the bottom
  const r = l.range, R = META.range;
  // the picture also fills the notch sides (and the home bar under it on computers' layout), so the range is edge to edge
  l.rangeX = { x: -IN.l, y: r.y, w: W + IN.l + IN.r, h: r.h + (wide ? IN.b : 0) };
  const rx = l.rangeX;
  // computers see the 16:9 lower part; phones a taller slice, zoomed a little, with the bench tucked under the dock
  const s = wide ? Math.max(rx.w / R.w, rx.h / (R.h * 0.66)) : Math.max(rx.w / (R.w * 0.42), rx.h / (R.h * 0.9));
  l.img = { s, ox: rx.x + (rx.w - R.w * s) * 0.5, oy: rx.y + rx.h - R.h * s * (wide ? 0.97 : 0.94) };
  l.start = { x: r.x + r.w / 2 - 110, y: r.y + r.h * 0.5, w: 220, h: 58 };
  L = l;
  buildBlur();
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
let mode = "idle"; // idle (the start menu) | play | won | lost
let paused = false; // Menu during a mission: the start menu over a frozen range
let curM = 1, total = 0; // the mission being played (a cleared one when replaying) and its crew count
let enemies = [], plan = [], spawnT = 0, hp = 100, pot = 0, fx = [], floaters = [], hurtT = 0, shake = 0;
// magazine and reload: relT counts up while reloading (-1 = not); a press in the gold ends it at once and the mag hits harder
let mag = 0, magT = 0, relT = -1, relDur = 1, jamT = 0, boost = false, relFx = null;
// pay: every kill pays at once; headshots double it, a streak of kills without taking a hit multiplies it
let streak = 0, run = null, coinPop = null, autoT = 0;
// sniper quickscope: a short zoom on every shot; a one-shot headshot kill slows time for a moment
let scopeT = 0, slowT = 0, slowCd = 0, stamp = null;
const SCOPE_S = 0.22, SLOW_S = 0.34, SLOW_K = 0.25;
const streakMult = () => Math.min(2.5, 1 + 0.25 * Math.floor(streak / 3));
let cross = { x: 0, y: 0, on: false }, firing = false, fireCd = 0, recoil = 0, flashT = 0, tracers = [], armK = 0;
let drag = null, overlay = null, toast = null, pulseT = 0, sndOpen = false, flyer = null, boxAnim = 0, shakeClock = 0;
let full = false;

function missionPlan(m, salt = 0) {
  const n = Math.min(18, 5 + Math.floor(m * 0.7));
  const boss = m % 10 === 0;
  const out = [];
  // a seeded walk so a mission is the same every time it's played
  let seed = (m * 9301 + 49297 + salt * 7919) % 2147483647;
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
// ---- Challenge (a race on GameLake's tables): both players get the same crew (from the table's seed) and the same
// loaner gun with no ammo upgrades, so only aim, headshots and reloads decide it. The page passes the table's messages on.
const DUEL_T = 8, DUEL_M = 15;
let duel = null; // { seed, stash: { hand, ammo } } while a Challenge is on
let online = false; // the page says online play is there (the Challenge button shows)
function startDuel(seed) {
  if (duel) stopDuel();
  if (mode === "play") { enemies = []; plan = []; }
  duel = { seed: seed | 0, stash: { hand: S.hand, ammo: S.ammo } };
  S.hand = DUEL_T; S.ammo = {};
  sheet = false; sndOpen = false; overlay = null; paused = false; mode = "idle";
  img("g" + artOf(DUEL_T)); wantPoses(artOf(DUEL_T));
  startMission(DUEL_M);
}
function duelReport(done) { if (run) post({ armory: "duel", kills: run.kills, heads: run.heads, hp: Math.round(hp), done: !!done }); }
function stopDuel() {
  if (!duel) return;
  S.hand = duel.stash.hand; S.ammo = duel.stash.ammo; duel = null;
  mode = "idle"; enemies = []; plan = []; paused = false; overlay = null; firing = false; relT = -1; jamT = 0; scopeT = 0; slowT = 0;
  save();
}
const payScale = (m) => Math.pow(1.14, m - 1);
const maxAlive = (m) => Math.min(5, 2 + Math.floor(m / 5));

const starsFor = (m) => S.stars[m] || (m < S.mission ? 1 : 0); // missions cleared before stars existed count one
function startMission(m, waited) {
  if (typeof m !== "number") m = S.mission;
  if (mode === "play" && !paused) return;
  const p = duel ? missionPlan(DUEL_M, duel.seed) : missionPlan(m);
  const need = [...new Set(p.map((x) => "e_" + x.kind))].map(img);
  if (!waited && need.some((im) => !ready(im))) { toastMsg(lt("Loading the crew…")); Promise.all(need.map((im) => im.decode().catch(() => {}))).then(() => startMission(m, true)); return; }
  curM = m; plan = p; total = p.length;
  enemies = []; spawnT = 0.8; hp = 100; pot = 0; fx = []; hurtT = 0; floaters = []; tracers = [];
  mag = magOf(S.hand); magT = S.hand; relT = -1; jamT = 0; boost = false; streak = 0; scopeT = 0; slowT = 0; stamp = null;
  run = { kills: 0, heads: 0, killPay: 0, headPay: 0, streakPay: 0, bestMult: 1, coins: 0 };
  mode = "play"; paused = false; sheet = false; overlay = null;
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
    hp: k.hp * hpScale(curM), max: k.hp * hpScale(curM),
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

// can the gun fire right now? (it can't while reloading or jammed)
const canFire = () => relT < 0 && jamT <= 0 && mag > 0;
function shoot() {
  const t = S.hand;
  const T = TIERS[t];
  if (!canFire()) { if (mag <= 0 && relT < 0 && jamT <= 0) startReload(); return; }
  mag--;
  recoil = 1; flashT = 0.05;
  SFX.shot(t);
  const scoped = SNIPER.has(modelOf(t));
  if (scoped) SFX.crack();
  let headKill = false;
  const pellets = T.pellets || 1;
  const dmg = (perShot(t) / pellets) * dmgMult() * (boost ? PERFECT : 1);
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
      const full = e.hp >= e.max;
      let d = dmg * (head ? headMult() : 1);
      let blocked = false;
      if (e.kind === "shield" && !head) { d *= 0.15; blocked = true; }
      e.hp -= d; e.flash = 0.08; left--; hitAny = true;
      if (e.hp > 0) floaters.push({ x: px, y: head ? b.top - 6 : py, txt: fmt(d), col: head ? "#ffd36b" : blocked ? "#9aa3ad" : "#f2efe8", t: 0, big: head });
      if (head) SFX.head(); else if (blocked) SFX.block(); else SFX.hit();
      if (e.hp <= 0) { kill(e, head, scoped && head && full && pellets === 1); if (head) headKill = true; }
      else if (e.st !== "fire" && !blocked && d > e.max * 0.08) { e.prev = e.st; e.st = "hit"; e.t = 0; e.warn = Math.max(0, e.warn - 0.25); }
    }
    tracers.push({ x0: mz.x, y0: mz.y, x: px, y: py, t: scoped ? 0.12 : 0.07 });
  }
  if (!hitAny) fx.push({ k: "dust", x: cross.x, y: cross.y, t: 0 });
  if (scoped && headKill) scopeT = SCOPE_S; // the quickscope zoom only on a headshot that kills, never on every shot
  if (mag <= 0) startReload(); // an empty mag reloads by itself
}
// reload: R, the Reload button, or an empty mag starts it; a second press in the gold ends it at once (a perfect reload: this
// mag hits a quarter harder), a press outside the gold jams the gun for a moment and then the reload carries on
function startReload() {
  if (mode !== "play" || relT >= 0 || jamT > 0 || mag >= magOf(S.hand)) return false;
  relT = 0; relDur = relOf(S.hand); boost = false; SFX.magOut(); return true;
}
function reloadPress() {
  if (mode !== "play" || paused || overlay) return;
  if (relT < 0) { startReload(); return; }
  if (jamT > 0) return;
  const k = relT / relDur, g0 = GOLD[modelOf(S.hand)];
  if (k >= g0 && k <= g0 + GOLD_W) { finishReload(true); relFx = { k: "perfect", t: 0 }; SFX.perfect(); }
  else if (k > 0.04) { jamT = JAM; relFx = { k: "jam", t: 0 }; SFX.jam(); }
}
function finishReload(perfect) {
  mag = magOf(S.hand); magT = S.hand; relT = -1; boost = !!perfect;
  if (!perfect) SFX.magIn();
}
function aimOnTarget() {
  const { x, y } = cross;
  for (const e of enemies) {
    if (e.st === "die" || Math.abs(e.x) > WALL_X + 0.4) continue;
    const b = box(e);
    if (x >= b.gx - b.w / 2 && x <= b.gx + b.w / 2 && y >= b.top && y <= b.gy && !hiddenAt(e, x, y)) return true;
  }
  return false;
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
function kill(e, head, oneShot) {
  e.st = "die"; e.t = 0;
  // pay lands at once: base by kind and mission, ×2 for a headshot, × the streak
  const base = duel ? 0 : 5 * payScale(curM) * KINDS[e.kind].pay;
  streak++;
  const sm = streakMult(), hm = head ? 2 : 1, pay = Math.round(base * hm * sm);
  S.coins += pay; pot += pay; S.kills++; G.kills++;
  if (run) {
    run.kills++; if (head) run.heads++;
    run.killPay += base; run.headPay += head ? base : 0; run.streakPay += base * hm * (sm - 1); run.coins += pay;
    run.bestMult = Math.max(run.bestMult, sm);
  }
  if (duel) duelReport(false); else coinPop = { amt: (coinPop && coinPop.t < 0.8 ? coinPop.amt : 0) + pay, t: 0 };
  const b = box(e);
  floaters.push({ x: b.gx, y: b.top - 26, txt: "+" + (duel ? (head ? 150 : 100) : fmt(pay)), sub: head ? lt("HEADSHOT ×2") : sm > 1 ? lt("KILL ×{n}", { n: sm }) : lt("KILL"), col: "#ffd36b", t: 0, coin: true, big: oneShot });
  SFX.down(); SFX.coin();
  if (oneShot) {
    e.flash = 0.5; e.white = 1;
    if (slowCd <= 0) { slowT = SLOW_S; slowCd = 3; stamp = { t: 0, x: b.gx, y: Math.max(L.range.y + 60, b.top - 120) }; SFX.oneShot(); }
  }
}

function endMission(won) {
  if (duel) { duelReport(true); SFX[won ? "win" : "down"](); stopDuel(); return; }
  mode = won ? "won" : "lost";
  firing = false; relT = -1; jamT = 0; scopeT = 0; slowT = 0;
  const m = curM, r = run || { kills: 0, heads: 0, killPay: 0, headPay: 0, streakPay: 0, bestMult: 1, coins: 0 };
  let bonus = 0, stars = 0;
  const replay = m < S.mission;
  if (won) {
    bonus = Math.round(25 * payScale(m) * (m % 10 === 0 ? 3 : 1) * (replay ? 0.5 : 1));
    S.coins += bonus;
    stars = hp > 80 ? 3 : hp > 50 ? 2 : 1;
    S.stars[m] = Math.max(S.stars[m] || 0, stars);
    if (m === S.mission) S.mission++;
    SFX.win();
  }
  overlay = { k: won ? "won" : "lost", m, replay, ...r, bonus, stars, down: r.kills, total, hp };
  save();
  post({ armory: "round", won, mission: m });
}

// ---------------------------------------------------------------- armory
const best = () => Math.max(S.hand, ...S.rack);
const buyTier = () => Math.max(1, best() - 3);
const price = () => Math.round(25 * Math.pow(2.5, buyTier() - 1) * Math.pow(1.1, S.bb));
const rackIncome = () => S.rack.reduce((a, t) => a + (t > 0 ? income(t) : 0), 0) + income(S.hand);
function emptySlot() { return S.rack.findIndex((t) => t === 0); }
function buy() {
  const i = emptySlot();
  if (i < 0) { toastMsg(lt("Rack full: upgrade two of a kind")); return; }
  const p = price();
  if (S.coins < p) { toastMsg(lt("Not enough coins")); return; }
  S.coins -= p; S.bb++; S.rack[i] = buyTier(); bump(i); SFX.click(); save();
}
const boxReady = () => Date.now() >= S.crateAt;
function openBox() {
  if (flyer || boxAnim > 0) return;
  if (!boxReady()) { toastMsg(lt("Supply box unlocks in {t}", { t: clock((S.crateAt - Date.now()) / 1000) })); return; }
  const i = emptySlot();
  if (i < 0) { toastMsg(lt("Make room on the rack first")); return; }
  const t = buyTier() + (Math.random() < 0.2 ? 1 : 0);
  S.crateAt = Date.now() + BOX_S * 1000;
  boxAnim = 0.55; SFX.unlock();
  if (!sheet) sheet = true;
  const b = L.wide ? L.box : { x: L.panel.x + L.panel.w / 2 - 40, y: L.panel.y + L.panel.h - 60, w: 80, h: 40 }, r = L.slots[i];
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
  SFX.click(); save(); wantGuns();
}
function bestRack() { let bi = -1; S.rack.forEach((t, i) => { if (t > 0 && (bi < 0 || t > S.rack[bi])) bi = i; }); return bi; }
function hasPair() { const n = {}; for (const t of [S.hand, ...S.rack]) if (t) { if (n[t]) return true; n[t] = 1; } return false; }
function toastMsg(s) { toast = { s, t: 2.2 }; }

// ---------------------------------------------------------------- input
const inR = (p, r) => r && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
const panelOn = () => sheet;
// on computers the range beside the open armory still plays; on phones the sheet covers it
const rangeAt = (p) => inR(p, L.range) && !(sheet && (!L.wide || inR(p, L.panel)));
const slotAt = (p) => { if (!panelOn() || tab !== "guns") return null; if (inR(p, L.hand)) return "hand"; const i = L.slots.findIndex((r) => inR(p, r)); return i >= 0 ? i : null; };
function pos(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left - IN.l, y: e.clientY - r.top - IN.t }; }
let touchAim = false;
function toggleArmory(v) { if (duel) return; sheet = v === undefined ? !sheet : v; SFX.click(); }
cv.addEventListener("pointerdown", (ev) => {
  const p = pos(ev);
  cv.setPointerCapture(ev.pointerId);
  if (S.sound || S.music) ac();
  if (G.skip && inR(p, G.skip)) { G.off = true; SFX.click(); return; }
  if (inR(p, L.snd)) { sndOpen = !sndOpen; return; }
  if (inR(p, L.full)) { post({ armory: "full" }); return; }
  if (sndOpen) { sndTap(p); return; }
  if (overlay) { overlayTap(p); return; }
  if (mode === "play" && !paused && !duel && inR(p, L.menuBtn)) { paused = true; firing = false; mScroll = null; SFX.click(); return; }
  if (sheet) {
    if (inR(p, L.close)) { toggleArmory(false); return; }
    if (!L.wide && p.y < L.panel.y) { toggleArmory(false); return; }
    if (inR(p, L.tabs.guns)) { tab = "guns"; SFX.click(); return; }
    if (inR(p, L.tabs.ammo)) { tab = "ammo"; SFX.click(); return; }
    if (tab === "ammo") { const a = (L.ammoBtns || []).find((r) => inR(p, r)); if (a) buyAmmo(a.id); return; }
  }
  if (L.wide && !menuOn() && inR(p, L.arm)) { toggleArmory(); return; }
  if (menuOn() && !(sheet && (inR(p, L.panel) || !L.wide))) { if (menuDown(p)) return; }
  if (!L.wide && !sheet && !menuOn()) {
    if (inR(p, L.arm)) { toggleArmory(true); return; }
    if (inR(p, L.box)) { openBox(); return; }
    if (inR(p, L.reload)) { reloadPress(); return; }
  }
  if (!sheet && L.prompt && inR(p, L.prompt)) { buy(); return; }
  if (mode === "play" && !paused && L.ammoBox && inR(p, L.ammoBox) && ev.pointerType === "mouse") { reloadPress(); return; }
  if (rangeAt(p) && mode === "play" && !paused) {
    // a mouse fires on click as well as on its own; a finger only aims (the gun fires by itself on a target)
    touchAim = ev.pointerType !== "mouse";
    if (touchAim) { padStart(p); return; } // a finger drags the crosshair like a trackpad, from wherever it is
    setCross(p); firing = true;
    if (firing && fireCd <= 0) { shoot(); fireCd = 1 / TIERS[S.hand].rate; }
    return;
  }
  if (!panelOn() || tab !== "guns") return;
  if (inR(p, L.buy)) { buy(); return; }
  if (L.wide && inR(p, L.box)) { openBox(); return; }
  const sl = slotAt(p);
  if (sl !== null && (sl === "hand" || S.rack[sl] > 0)) drag = { from: sl, x: p.x, y: p.y, sx: p.x, sy: p.y, moved: false };
});
cv.addEventListener("pointermove", (ev) => {
  const p = pos(ev);
  const play = mode === "play" && !paused;
  cv.classList.toggle("ui", !rangeAt(p) || !play || !!overlay || sndOpen || (L.prompt && !sheet && inR(p, L.prompt)));
  if (mDrag) { menuMove(p); return; }
  if (drag) { drag.x = p.x; drag.y = p.y; if (Math.hypot(p.x - drag.sx, p.y - drag.sy) > 8) drag.moved = true; return; }
  if (!play) return;
  if (touchAim && pad && ev.pointerType !== "mouse") { padMove(p); return; }
  if (rangeAt(p) && ev.pointerType === "mouse") setCross(p);
  else if (ev.pointerType === "mouse") cross.on = false;
});
const up = (ev) => {
  const p = pos(ev);
  firing = false;
  if (mDrag) { menuUp(ev.type === "pointerup" ? p : null); return; }
  if (drag) {
    const to = slotAt(p);
    if (!drag.moved) { if (drag.from !== "hand") dropOn(drag.from, "hand"); } // a tap on a rack gun equips it
    else if (to !== null) dropOn(drag.from, to);
    drag = null;
  }
  touchAim = false; pad = null; // the crosshair stays where the finger left it, and keeps firing on whatever walks into it
};
cv.addEventListener("pointerup", up);
cv.addEventListener("pointercancel", up);
cv.addEventListener("wheel", (ev) => { if (menuOn() && !overlay && M.row) { mScroll = (mScroll || 0) + (ev.deltaX || ev.deltaY) / L.mk.k; ev.preventDefault(); } }, { passive: false });
function setCross(p) {
  const r = L.range;
  cross = { x: Math.max(r.x + 4, Math.min(r.x + r.w - 4, p.x)), y: Math.max(aimTop(), Math.min(r.y + r.h - 4, p.y)), on: true };
}
// ---- phones: the finger is a trackpad (it moves the crosshair by how far it slides, so the hand never covers the
// range), with a light aim assist: near an enemy the crosshair slows down and drifts a little toward the head
let pad = null;
const PAD_SENS = 1.2;
function padStart(p) {
  const r = L.range;
  if (!cross.on) setCross({ x: r.x + r.w / 2, y: r.y + r.h * 0.55 });
  pad = { x: p.x, y: p.y };
}
function padMove(p) {
  let dx = (p.x - pad.x) * PAD_SENS, dy = (p.y - pad.y) * PAD_SENS;
  pad.x = p.x; pad.y = p.y;
  const moved = Math.hypot(dx, dy);
  if (!moved) return;
  const t = assistTarget();
  if (t) {
    dx *= 0.55; dy *= 0.55;
    const pull = Math.min(t.d, moved * 0.3);
    dx += ((t.x - cross.x) / t.d) * pull; dy += ((t.y - cross.y) / t.d) * pull;
  }
  setCross({ x: cross.x + dx, y: cross.y + dy });
  G.drag += moved;
}
function assistTarget() { // the nearest head within reach of the crosshair
  let best = null;
  for (const e of enemies) {
    if (e.st === "die" || Math.abs(e.x) > WALL_X + 0.4) continue;
    const b = box(e), R = Math.max(26, b.w * 1.6), d = Math.hypot(b.gx - cross.x, b.head - cross.y);
    if (d > 0.5 && d < R && (!best || d < best.d) && !hiddenAt(e, b.gx, b.head)) best = { x: b.gx, y: b.head, d };
  }
  return best;
}
let touchSeen = false;
addEventListener("pointerdown", (e) => { if (e.pointerType === "touch") touchSeen = true; }, true);

// ---------------------------------------------------------------- on-screen guide
// A hand shows what to do next (Shoaib approved the mockup, 30 Nov 2026). Every load walks through aiming, the supply box,
// the armory, upgrading a pair and buying; after that the same hand comes back whenever a pair can be upgraded, the box is
// ready, or a gun or an ammo upgrade is affordable. A tip left alone for TIP_SHOW seconds rests for TIP_REST; Skip tips ends
// them for this visit. Nothing is saved: the next visit starts with the walkthrough again.
const TIP_SHOW = 12, TIP_REST = 25, TAP_S = 1.15, DRAG_S = 1.8, STEPS = ["aim", "box", "arm", "up", "buy"];
const G = { off: false, seen: new Set(), first: false, num: 0, rest: {}, id: "", t: 0, kills: 0, drag: 0, skip: null };
const coarse = () => touchSeen || (typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches);
const mid = (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });
const fromMenu = (r) => { const k = L.mk; return { x: k.ox + r.x * k.k, y: k.oy + r.y * k.k, w: r.w * k.k, h: r.h * k.k }; };
function pairOf() { // the first two of the same gun (the one in hand counts)
  for (let i = 0; i < SLOTS; i++) {
    const t = S.rack[i]; if (!t) continue;
    if (t === S.hand) return { from: i, to: "hand", t };
    for (let j = i + 1; j < SLOTS; j++) if (S.rack[j] === t) return { from: i, to: j, t };
  }
  return null;
}
const canBuy = () => S.coins >= price() && emptySlot() >= 0;
const ammoReady = () => AMMO.find((a) => S.coins >= ammoCost(a) && !(a.max && lvl(a.id) >= a.max));
const boxFree = () => boxReady() && emptySlot() >= 0;
const aimDone = () => G.kills > 0 || G.drag > 160;
function armWhy() { // what the armory button would open, best first
  if (boxFree()) return "Your supply box is ready inside.";
  if (pairOf()) return "Two of the same gun are ready to upgrade.";
  if (canBuy()) return "You have the coins for a new gun.";
  if (ammoReady()) return "You can upgrade your ammo.";
  return "";
}
const handRect = () => { const h = L.hand; return { x: h.x + 6, y: h.y + 4, w: Math.min(150, h.w * 0.38), h: h.h - 8 }; };
function pickTip() {
  if (G.off || duel || sndOpen || !L.range) return null;
  const tap = (id, r, title, body) => ({ id, kind: "tap", r, title, body });
  if (overlay) {
    if ((overlay.k !== "won" && overlay.k !== "lost") || !overlay.btns) return null;
    const why = armWhy(), b = overlay.btns.find((x) => x.id === "rack");
    return why && b ? tap("arm", b, "Open your armory", why) : null;
  }
  if (sheet) {
    if (armK < 0.98) return null;
    if (tab === "ammo") {
      const a = ammoReady(), r = a && (L.ammoBtns || []).find((x) => x.id === a.id);
      if (r) return tap("ammo", r, "Upgrade your ammo", "It works with every gun you own.");
      return pairOf() || canBuy() || boxFree() ? tap("guns", L.tabs.guns, "Back to your guns", "Something is ready on the Guns tab.") : null;
    }
    if (boxFree() && L.wide) return tap("box", L.box, "Collect your supply box", "Tap it for a free gun. It fills up again every 5 minutes.");
    const p = pairOf();
    if (p) return { id: "up", kind: "drag", a: L.slots[p.from], b: p.to === "hand" ? handRect() : L.slots[p.to], gun: p.t, title: "Drag a gun onto its twin", body: "Two of the same gun make one better gun." };
    if (canBuy()) return tap("buy", L.buy, "Buy a new gun", "Fill the rack, then drag twins together.");
    if (ammoReady()) return tap("ammo", L.tabs.ammo, "Upgrade your ammo", "It works with every gun you own.");
    return null;
  }
  if (menuOn()) {
    if (!M.arm) return null;
    if (boxFree() && M.box) return tap("box", fromMenu(M.box), "Your supply box is ready", "Tap it to collect a free gun.");
    const why = armWhy();
    return why ? tap("arm", fromMenu(M.arm), "Open your armory", why) : null;
  }
  if (mode !== "play") return null;
  if (!aimDone()) {
    return coarse() ? { id: "aim", kind: "aim", title: "Drag anywhere to aim", body: "Your finger moves the crosshair like a trackpad. The gun fires by itself." }
      : { id: "aim", kind: "aim", title: "Aim at the crew", body: "Point at someone and your gun fires by itself. Headshots pay double." };
  }
  if (!L.wide && boxFree()) return tap("box", L.box, "Your supply box is ready", "Tap it to collect a free gun.");
  const why = armWhy();
  return why ? tap("arm", L.arm, "Open your armory", why) : null;
}
function aimTarget() { // the nearest head on screen
  let best = null;
  for (const e of enemies) {
    if (e.st === "die" || Math.abs(e.x) > WALL_X) continue;
    const b = box(e), d = Math.abs(b.gx - (L.range.x + L.range.w / 2));
    if (!best || d < best.d) best = { x: b.gx, y: b.head, r: Math.max(16, b.w * 0.55), d };
  }
  return best;
}
// the hand, drawn in a 100 × 120 box with the fingertip at (26, 3)
function handShapes(fill, line) {
  const sh = (draw, f) => { ctx.beginPath(); draw(); ctx.fillStyle = f; ctx.fill(); if (line) ctx.stroke(); };
  sh(() => ctx.roundRect(24, 90, 50, 26, 5), line ? "#e07a2c" : fill);
  sh(() => ctx.roundRect(14, 44, 64, 54, 19), fill);
  sh(() => ctx.roundRect(36, 38, 17, 26, 8.5), fill);
  sh(() => ctx.roundRect(51, 42, 16, 25, 8), fill);
  sh(() => ctx.roundRect(64, 48, 14, 22, 7), fill);
  sh(() => ctx.roundRect(16, 1, 21, 62, 10.5), fill);
  sh(() => ctx.ellipse(13, 70, 13, 8.5, -0.66, 0, 7), fill);
}
function drawHand(x, y, size, alpha, press = 0) {
  if (alpha <= 0) return;
  const k = (size / 100) * (1 - press * 0.08);
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(-0.17); ctx.scale(k, k); ctx.translate(-26, -3);
  ctx.save(); ctx.translate(4, 8); ctx.filter = "blur(4px)"; handShapes("rgba(0,0,0,.4)", false); ctx.restore();
  ctx.strokeStyle = "#15171b"; ctx.lineWidth = 3.5; ctx.lineJoin = "round";
  handShapes("#fff", true);
  ctx.beginPath(); ctx.moveTo(22, 14); ctx.lineTo(31, 14); ctx.strokeStyle = "#d8d4cc"; ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.stroke();
  ctx.restore();
}
const ease = (u) => (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2);
const lerp = (a, b, u) => a + (b - a) * u;
function glowRing(r, a, pad = 4, rad = 12) {
  ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = "rgba(224,122,44,.7)"; ctx.shadowBlur = 18;
  rr(r.x - pad, r.y - pad, r.w + pad * 2, r.h + pad * 2, rad); ctx.strokeStyle = "#ffd36b"; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
}
function drawTap(tp, size) {
  const k = (G.t % TAP_S) / TAP_S, c = mid(tp.r);
  glowRing(tp.r, 0.75 + 0.25 * Math.sin(G.t * 7));
  const off = k < 0.36 ? 1 - ease(k / 0.36) : k < 0.55 ? 0 : ease((k - 0.55) / 0.45) * 0.55;
  const press = k > 0.36 && k < 0.55 ? Math.sin(((k - 0.36) / 0.19) * Math.PI) : 0;
  const a = Math.min(1, k / 0.15) * (k > 0.85 ? (1 - k) / 0.15 : 1);
  if (k > 0.42) { const u = (k - 0.42) / 0.58; ctx.save(); ctx.globalAlpha = 0.95 * (1 - u); ctx.beginPath(); ctx.arc(c.x, c.y, size * 0.45 * (0.3 + 1.2 * u), 0, 7); ctx.strokeStyle = "#ffd36b"; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  drawHand(c.x + off * size * 0.36, c.y + off * size * 0.42, size, a, press);
}
function drawDrag(tp, size) {
  const k = (G.t % DRAG_S) / DRAG_S, A = mid(tp.a), B = mid(tp.b);
  if (k > 0.45 && k < 0.85) glowRing(tp.b, Math.min(1, (k - 0.45) / 0.1) * Math.min(1, (0.85 - k) / 0.08), 3, 10);
  const u = k < 0.22 ? 0 : k < 0.64 ? ease((k - 0.22) / 0.42) : 1;
  const x = lerp(A.x, B.x, u), y = lerp(A.y, B.y, u);
  const a = Math.min(1, k / 0.12) * (k > 0.8 ? Math.max(0, (0.92 - k) / 0.12) : 1);
  if (k > 0.2 && k < 0.7) { const gw = tp.a.w, gh = tp.a.h; gunIcon(tp.gun, { x: x - gw * 0.53, y: y - gh * 0.62, w: gw * 1.06, h: gh * 1.06 }, 0.9 * Math.min(1, (k - 0.2) / 0.04) * Math.min(1, (0.7 - k) / 0.06)); }
  drawHand(x + 12, y + 10, size, a, k > 0.12 && k < 0.64 ? 1 : 0);
  if (k > 0.66) { const v = (k - 0.66) / 0.34; ctx.save(); ctx.globalAlpha = Math.min(1, v * 4) * (1 - v); ctx.shadowColor = "#000"; ctx.shadowBlur = 8; fitText(lt("UPGRADE!"), B.x, B.y - tp.b.h * 0.5 - 10 - v * 30, 24, 260, "#ffd36b", "center", 800, "Saira Condensed"); ctx.restore(); }
}
function drawAim(size) {
  const r = L.range, h = aimTarget(), k = (G.t % DRAG_S) / DRAG_S;
  if (h) { ctx.save(); ctx.globalAlpha = 0.6 + 0.4 * Math.sin(G.t * 6); ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, 7); ctx.strokeStyle = "#ffd36b"; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  const a = Math.min(1, k / 0.12) * (k > 0.8 ? Math.max(0, (0.95 - k) / 0.15) : 1), u = k < 0.08 ? 0 : k < 0.66 ? ease((k - 0.08) / 0.58) : 1;
  if (coarse()) { // the aim pad: a strip under the crew, the thumb slides across it
    const feet = box({ kind: "grunt", x: 0, y: LANE_Y[0] }).gy;
    const top = Math.max(r.y + r.h * 0.6, Math.min(feet + 14, r.y + r.h - 70)), bot = r.y + r.h - 8, hh = bot - top;
    rr(r.x + 10, top, r.w - 20, hh, 14); ctx.fillStyle = "rgba(240,160,80,.10)"; ctx.fill();
    ctx.setLineDash([7, 6]); ctx.strokeStyle = "rgba(240,160,80,.75)"; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]);
    const cy = top + hh / 2, x0 = r.x + r.w * 0.28, x1 = r.x + r.w * 0.62;
    drawHand(lerp(x0, x1, u), cy - 6 * u, size, a, k > 0.06 && k < 0.7 ? 1 : 0);
  } else if (h) { // the hand is the mouse: it slides onto a head
    drawHand(lerp(h.x + size * 1.6, h.x + 10, u), lerp(h.y + size * 1.4, h.y + 12, u), size, a);
  }
}
function wrapLines(s, maxW) {
  const words = s.split(" "), out = []; let line = "";
  for (const w of words) { const t = line ? line + " " + w : w; if (line && ctx.measureText(t).width > maxW) { out.push(line); line = w; } else line = t; }
  if (line) out.push(line);
  if (out.length === 1 && ctx.measureText(out[0]).width > maxW && !/ /.test(s)) { // no spaces (ja): break anywhere
    out.length = 0; line = "";
    for (const ch of s) { if (line && ctx.measureText(line + ch).width > maxW) { out.push(line); line = ch; } else line += ch; }
    if (line) out.push(line);
  }
  return out;
}
function drawCard(tp) {
  const phone = !L.wide, pad = 14, ts = phone ? 22 : 26, r = L.range;
  let w = Math.min(phone ? 362 : 470, W - 24), x, y = null, side = false;
  // where: the aim tip under the HP panels; armory tips over the range beside the drawer (above the sheet on phones);
  // the rest beside what the hand points at on wide screens (narrowing to fit, never over the end card's other button),
  // on phones over the menu's title, or below / above the target
  if (tp.id === "aim") x = r.x + r.w / 2 - w / 2;
  else if (sheet) x = L.wide ? Math.max(12, (L.panel.x - w) / 2) : W / 2 - w / 2;
  else {
    const t = tp.r, room = W - 12 - (t.x + t.w + 24);
    if (L.wide && room >= 300) { w = Math.min(w, room); x = t.x + t.w + 24; side = true; }
    else if (L.wide && !overlay && t.x - 36 >= 300) { w = Math.min(w, t.x - 36); x = t.x - 24 - w; side = true; }
    else x = t.x + t.w / 2 - w / 2;
  }
  const title = lt(tp.title), body = lt(tp.body);
  ctx.font = "600 15px Saira, system-ui"; const lines = wrapLines(body, w - pad * 2);
  const h = pad + 22 + 6 + ts + 8 + lines.length * 20 + pad - 4;
  if (tp.id === "aim") y = r.y + (phone ? 112 : 64);
  else if (sheet) y = L.wide ? r.y + 64 : Math.max(L.bar + 8, L.panel.y - h - 12);
  else if (side) y = tp.r.y + tp.r.h / 2 - h / 2;
  else if (menuOn() && !overlay) y = L.bar + 8;
  else {
    const t = tp.r, below = t.y + t.h + 20;
    y = overlay && below + h < H - 12 ? below : t.y + t.h / 2 > H / 2 ? t.y - h - 64 : t.y + t.h + 64;
  }
  x = Math.max(12, Math.min(W - w - 12, x)); y = Math.max(L.bar + 8, Math.min(H - h - 12, y));
  ctx.save(); ctx.globalAlpha = Math.min(1, G.t * 4);
  ctx.shadowColor = "rgba(0,0,0,.5)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
  rr(x, y, w, h, 16); ctx.fillStyle = "rgba(17,18,22,.94)"; ctx.fill(); ctx.shadowColor = "transparent";
  ctx.strokeStyle = "rgba(224,122,44,.85)"; ctx.lineWidth = 1.5; ctx.stroke();
  const ry = y + pad + 10, step = G.num - 1; // numbered in the order this visit meets them
  if (G.first && STEPS.includes(tp.id)) {
    const sl = lt("Step {n} of {m}", { n: G.num, m: STEPS.length });
    text(sl, x + pad, ry, 13, "#f0a050", "left", 700);
    ctx.font = "700 13px Saira, system-ui"; let dx = x + pad + ctx.measureText(sl).width + 10;
    STEPS.forEach((_, i) => { const dw = i === step ? 18 : 7; rr(dx, ry - 3.5, dw, 7, 3.5); ctx.fillStyle = i === step ? "#e07a2c" : "#4a4e57"; ctx.fill(); dx += dw + 4; });
  }
  const sk = lt("Skip tips"); ctx.font = "600 13px Saira, system-ui"; const sw = ctx.measureText(sk).width;
  text(sk, x + w - pad, ry, 13, "#c9c4b8", "right", 600);
  G.skip = { x: x + w - pad - sw - 12, y: ry - 18, w: sw + 24, h: 36 };
  fitText(title, x + pad, ry + 16 + ts / 2, ts, w - pad * 2, "#f2efe8", "left", 800, "Saira Condensed");
  lines.forEach((ln, i) => text(ln, x + pad, ry + 16 + ts + 14 + i * 20, 15, "#d8d3c8", "left", 600));
  ctx.restore();
}
function drawGuide(dt) {
  G.skip = null;
  let tp = pickTip();
  const now = performance.now() / 1000;
  if (tp && G.rest[tp.id] > now) tp = null;
  const id = tp ? tp.id : "";
  if (id !== G.id) { G.id = id; G.t = 0; G.first = !!id && !G.seen.has(id); if (id) G.seen.add(id); G.num = STEPS.filter((x) => G.seen.has(x)).length; }
  if (!tp) return;
  G.t += dt;
  if (tp.id !== "aim" && G.t > TIP_SHOW) { G.rest[tp.id] = now + TIP_REST; return; }
  const size = L.wide ? 68 : 60;
  ctx.save();
  if (tp.kind === "aim") drawAim(size); else if (tp.kind === "drag") drawDrag(tp, size); else drawTap(tp, size);
  drawCard(tp);
  ctx.restore();
}
// the crosshair never goes above the highest head any enemy can show (nothing to hit up there, and a higher aim
// would lift the gun out of its picture)
let aimTopAt = null;
function aimTop() {
  if (aimTopAt && aimTopAt.L === L) return aimTopAt.y;
  let y = Infinity;
  for (const kind of Object.keys(KINDS)) {
    if (!META.enemies[kind]) continue;
    for (const ly of LANE_Y) y = Math.min(y, box({ kind, x: 0, y: ly }).top);
  }
  const r = L.range;
  y = Math.max(r.y + 4, (isFinite(y) ? y : r.y) - r.h * 0.04);
  aimTopAt = { L, y };
  return y;
}
addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (sndOpen || sheet) { sndOpen = false; sheet = false; }
    else if (mode === "play" && !duel) { paused = !paused; firing = false; mScroll = null; }
  }
  if ((e.key === "Tab" || e.key === "e" || e.key === "E") && !overlay) { toggleArmory(); e.preventDefault(); }
  if ((e.key === "r" || e.key === "R") && !e.repeat) reloadPress();
  if (e.key === " " || e.key === "Enter") {
    if (overlay) overlayTap(null); else if (paused) paused = false; else if (mode !== "play") startMission(S.mission);
    e.preventDefault();
  }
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
  if (o.k === "won" || o.k === "lost") {
    overlay = null; mode = "idle"; enemies = []; mScroll = null;
    if (hitBtn.id === "go") startMission(o.k === "won" ? S.mission : o.m);
    else if (hitBtn.id === "replay") startMission(hitBtn.m);
    else { sheet = true; tab = "guns"; }
  }
}

// ---------------------------------------------------------------- parent page
function post(m) { try { parent.postMessage(m, location.origin); } catch { /* not framed */ } }
addEventListener("message", (e) => {
  if (e.origin !== location.origin || !e.data || typeof e.data !== "object") return;
  if ("armoryFull" in e.data) full = !!e.data.armoryFull;
  const ins = e.data.armoryInsets;
  if (Array.isArray(ins) && ins.length === 4) {
    const [t, r, b, l] = ins.map((v) => Math.max(0, Math.min(80, +v || 0)));
    if (t !== IN.t || r !== IN.r || b !== IN.b || l !== IN.l) { IN = { t, r, b, l }; if (W && META) layout(); }
  }
  if ("armoryOnline" in e.data) online = !!e.data.armoryOnline;
  if (e.data.armoryDuel && typeof e.data.armoryDuel === "object") startDuel(+e.data.armoryDuel.seed || 0);
  if (e.data.armoryDuelStop) stopDuel();
  // the account's copy of the save (another device): kept when it is further along and nothing is running
  const a = e.data.armorySave;
  if (a && typeof a === "object" && !duel && mode !== "play" && Array.isArray(a.rack) && further(a, S) > 0) {
    S = Object.assign(fresh(), a);
    if (!S.ammo || typeof S.ammo !== "object") S.ammo = {};
    if (!S.stars || typeof S.stars !== "object") S.stars = {};
    if (!Array.isArray(S.rack) || S.rack.length !== SLOTS) S.rack = fresh().rack;
    S.rack = S.rack.map((t) => Math.max(0, t | 0)); S.hand = Math.max(1, S.hand | 0); S.best = Math.max(S.best | 0, S.hand);
    overlay = null; wantGuns(); save();
  }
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
  floaters = floaters.filter((f) => (f.t += dt) < (f.coin ? 1.4 : 0.9));
  // the gun follows the crosshair across the range, a few frames behind it, as if held
  const r = L.range, gt = gunTarget();
  gunU += (gt.x - gunU) * Math.min(1, dt * 40); gunV += (gt.y - gunV) * Math.min(1, dt * 40);
  armK += ((sheet ? 1 : 0) - armK) * Math.min(1, dt * 14);
  if (coinPop) { coinPop.t += dt; if (coinPop.t > 1.6) coinPop = null; }
  if (relFx) { relFx.t += dt; if (relFx.t > 0.9) relFx = null; }
  if (stamp) { stamp.t += dt; if (stamp.t > 1.3) stamp = null; }
  slowCd = Math.max(0, slowCd - dt); scopeT = Math.max(0, scopeT - dt);
  music();
  if (mode !== "play" || paused) return;
  fireCd -= dt;
  if (magT !== S.hand) { mag = magOf(S.hand); magT = S.hand; relT = -1; jamT = 0; boost = false; } // a gun swapped in comes loaded
  if (jamT > 0) jamT -= dt;
  else if (relT >= 0) { relT += dt; if (relT >= relDur) finishReload(false); }
  // the gun fires on its own while the crosshair sits on a target (a held button or finger fires too)
  if (cross.on && aimOnTarget()) autoT = 0.12; else autoT -= dt;
  if ((firing || autoT > 0) && fireCd <= 0 && !overlay && !(sheet && !L.wide)) { shoot(); fireCd += 1 / TIERS[S.hand].rate; if (fireCd < 0) fireCd = 0; }
  spawnT -= dt;
  const alive = enemies.filter((e) => e.st !== "die").length;
  if (plan.length && spawnT <= 0 && alive < maxAlive(curM)) { spawn(plan.shift()); spawnT = 0.9 + Math.random() * 1.2; }
  const wm = 0.85 - Math.min(0.3, curM * 0.008); // the warning gets a little shorter as missions climb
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
        hp -= k.dmg; hurtT = 0.35; shake = 1; e.muzzle = 0.06; streak = 0;
        SFX.enemy(); setTimeout(SFX.hurt, 60);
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
  const r = L.rangeX, R = META.range, s = L.img.s;
  ctx.save();
  ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
  const sh = shake > 0 ? (Math.random() - 0.5) * 8 * shake : 0;
  ctx.translate(sh, sh * 0.6);
  const zk = scopeK();
  if (zk > 0) { const z = 1 + 0.65 * zk; ctx.translate(cross.x, cross.y); ctx.scale(z, z); ctx.translate(-cross.x, -cross.y); }
  ctx.drawImage(IMG.range, L.img.ox, L.img.oy, R.w * s, R.h * s);
  // far lane first; after each lane, whatever stands in front of it
  for (let lane = 2; lane >= 0; lane--) {
    const list = enemies.filter((e) => e.lane === lane).sort((a, b) => b.y - a.y);
    for (const e of list) drawEnemy(e);
    const lay = META.layers[lane], im = IMG["layer" + lane];
    if (ready(im)) ctx.drawImage(im, L.img.ox + lay.x * s, L.img.oy + lay.y * s, lay.w * s, lay.h * s);
  }
  for (const e of enemies) if (e.st !== "die") drawEnemyHud(e);
  if (zk > 0) base(); // the scope zooms the range, never tracers, the gun or the HUD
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
    const life = f.coin ? 1.4 : 0.9;
    ctx.globalAlpha = Math.max(0, 1 - f.t / life);
    const y = f.y - f.t * (f.coin ? 26 : 40);
    if (f.coin) {
      const sz = f.big ? 40 : f.sub && f.sub !== lt("KILL") ? 34 : 28;
      ctx.font = `800 ${sz}px 'Saira Condensed', system-ui`; const w = ctx.measureText(f.txt).width;
      coinIcon(f.x - w / 2 - sz * 0.32, y, sz * 0.3); text(f.txt, f.x - w / 2 + sz * 0.05, y, sz, f.col, "left", 800, "Saira Condensed");
      if (f.sub) text(f.sub, f.x, y + sz * 0.72, Math.round(sz * 0.45), "#f2efe8", "center", 800, "Saira Condensed");
    } else text(f.txt, f.x, y, f.big ? 22 : 16, f.col, "center", 800, "Saira Condensed");
    ctx.globalAlpha = 1;
  }
  ctx.globalAlpha = Math.max(0.05, 1 - zk * 1.4);
  drawGun();
  ctx.globalAlpha = 1;
  drawScope();
  drawStamp();
  if (hurtT > 0) {
    const g = ctx.createRadialGradient(r.x + r.w / 2, r.y + r.h / 2, Math.min(r.w, r.h) * 0.3, r.x + r.w / 2, r.y + r.h / 2, Math.max(r.w, r.h) * 0.75);
    g.addColorStop(0, "rgba(180,20,20,0)"); g.addColorStop(1, `rgba(180,20,20,${hurtT * 1.4})`);
    ctx.fillStyle = g; ctx.fillRect(r.x, r.y, r.w, r.h);
  }
  ctx.restore();
  drawRangeHud();
  if (mode === "play" && !paused && cross.on && !overlay && !(sheet && (!L.wide || cross.x > L.panel.x - (1 - armK) * L.panel.w))) { drawCross(); drawCrossRing(); }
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
// the gun in hand: a grid of first-person renders per gun (pose.json): for each crosshair spot of the grid the gun was posed
// big, low and to the right, turned about its grip so the barrel's line runs to that spot. The nearest pose is shown and slid
// the last bit to the crosshair, so the muzzle always points at the aim point; switching poses crossfades.
const prof = () => (L.wide ? "pc" : "ph");
function gunFrame() {
  const r = L.range, P = META.pose[prof()], F = r.w, Fh = F * P.a;
  return { F, Fh, left: r.x, top: r.y + r.h - Fh };
}
let gunU = 0.5, gunV = 0.45, poseKey = null;
function gunTarget() {
  const r = L.range, f = gunFrame();
  const ax = cross.on ? cross.x : r.x + r.w / 2, ay = cross.on ? cross.y : r.y + r.h * 0.45;
  return { x: (ax - f.left) / f.F, y: (ay - f.top) / f.Fh };
}
function nearest(list, x, cur) { // nearest grid value, with a little stickiness so it doesn't flicker on a boundary
  let bi = 0; for (let i = 1; i < list.length; i++) if (Math.abs(list[i] - x) < Math.abs(list[bi] - x)) bi = i;
  if (cur != null && cur !== bi && Math.abs(list[cur] - x) - Math.abs(list[bi] - x) < 0.012) return cur;
  return bi;
}
function poseImg(art, k) { return img("p/" + prof() + art + "_" + k); }
function wantPoses(art) { const P = META.pose[prof()]; for (let vi = 0; vi < P.v.length; vi++) for (let ui = 0; ui < P.u.length; ui++) poseImg(art, "" + vi + ui); }
function gunPose(key) {
  const P = META.pose[prof()], art = artOf(S.hand), f = gunFrame();
  let k = key;
  if (!k) {
    const cu = poseKey && poseKey.art === art && poseKey.p === prof() ? poseKey : null;
    const vi = nearest(P.v, gunV, cu ? cu.vi : null), ui = nearest(P.u, gunU, cu ? cu.ui : null);
    k = { art, p: prof(), vi, ui };
  }
  const m = P.g[k.art][k.vi + "" + k.ui];
  const kick = recoil * f.F * 0.006;
  // the picture slides with the crosshair all the way, so the barrel's line always runs through it (Shoaib, 30 Nov 2026: the
  // gun may leave the screen on the right or bottom, but it must never stop short of the crosshair). The one limit: its
  // bottom edge never rises into view, or the cut edge of the render would show.
  const dx = gunU - P.u[k.ui], dy = gunV - P.v[k.vi];
  let ox = f.left + dx * f.F + kick * 1.4, oy = f.top + dy * f.Fh + kick;
  const r = L.range, gw = m.b[2] * f.F, gh = m.b[3] * f.Fh, minY = r.y + r.h - (m.b[1] + m.b[3]) * f.Fh;
  // far right or low, a straight slide pushes a short gun right off the screen: slide it forward along its own barrel
  // instead (the line still runs through the crosshair) until about 45% of it shows, stopping well short of the crosshair
  // and before its bottom edge rises into view
  const bx = (P.u[k.ui] - m.mz[0]) * f.F, by = (P.v[k.vi] - m.mz[1]) * f.Fh, D = Math.hypot(bx, by);
  if (D > 1) {
    const ux = bx / D, uy = by / D; // muzzle → aim point
    const needX = ux < -0.05 ? (ox + m.b[0] * f.F - (r.x + r.w - gw * 0.45)) / -ux : 0;
    const needY = uy < -0.05 ? (oy + m.b[1] * f.Fh - (r.y + r.h - gh * 0.45)) / -uy : 0;
    let s = Math.max(0, needX, needY);
    s = Math.min(s, Math.max(0, D - 90 * (f.F / 1300)));
    if (uy < 0) s = Math.min(s, Math.max(0, (oy - minY) / -uy));
    ox += ux * s; oy += uy * s;
  }
  if (oy < minY) oy = minY;
  return { k, im: poseImg(k.art, k.vi + "" + k.ui), x: ox + m.b[0] * f.F, y: oy + m.b[1] * f.Fh, w: m.b[2] * f.F, h: m.b[3] * f.Fh, muzzle: { x: ox + m.mz[0] * f.F, y: oy + m.mz[1] * f.Fh } };
}
function drawGun() {
  // one pose per gun: it keeps its angle and slides with the crosshair (the muzzle stays on the aim point). Until a new
  // gun's picture is in, the last one that was drawn stays on screen, so nothing blinks.
  let g = gunPose();
  if (ready(g.im)) poseKey = g.k;
  else if (poseKey && poseKey.p === g.k.p) g = gunPose(poseKey);
  if (ready(g.im)) ctx.drawImage(g.im, g.x, g.y, g.w, g.h);
  if (flashT > 0) {
    const plasma = seriesOf(S.hand) >= 2;
    const R = (14 + MODELS[modelOf(S.hand)].len * 26) * Math.max(0.7, gunFrame().F / 1300);
    const gr = ctx.createRadialGradient(g.muzzle.x, g.muzzle.y, 0, g.muzzle.x, g.muzzle.y, R);
    gr.addColorStop(0, plasma ? "rgba(200,255,255,1)" : "rgba(255,245,210,1)");
    gr.addColorStop(0.35, plasma ? "rgba(95,227,242,.85)" : "rgba(255,180,70,.85)");
    gr.addColorStop(1, "rgba(255,120,30,0)");
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(g.muzzle.x, g.muzzle.y, R, 0, 7); ctx.fill();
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
  if (mode !== "play") return;
  // HP, top left
  const w = Math.min(240, r.w * 0.4);
  rr(r.x + 12, r.y + 12, w, 40, 10); ctx.fillStyle = "rgba(14,15,17,.82)"; ctx.fill();
  text("HP", r.x + 24, r.y + 32, 14, "#c9c4b8", "left", 700);
  rr(r.x + 50, r.y + 26, w - 50, 12, 6); ctx.fillStyle = "#2a2d33"; ctx.fill();
  rr(r.x + 50, r.y + 26, ((w - 50) * hp) / 100, 12, 6); ctx.fillStyle = hp > 40 ? "#6fbf73" : "#d9443a"; ctx.fill();
  // mission progress, top right
  const down = run ? run.kills : 0;
  const mw = Math.min(L.wide ? 250 : 160, r.w * 0.42), mx = r.x + r.w - mw - 12;
  rr(mx, r.y + 12, mw, 40, 10); ctx.fillStyle = "rgba(14,15,17,.82)"; ctx.fill();
  text(duel ? lt("Challenge") : lt(curM < S.mission ? "Replay {n}" : "Mission {n}", { n: curM }), mx + 12, r.y + 25, L.wide ? 13 : 12, "#c9c4b8", "left", 600);
  text(down + " / " + total + (L.wide ? " " + lt("down") : ""), mx + mw - 12, r.y + 25, L.wide ? 17 : 15, "#f2efe8", "right", 800, "Saira Condensed");
  rr(mx + 12, r.y + 38, mw - 24, 6, 3); ctx.fillStyle = "#343843"; ctx.fill();
  rr(mx + 12, r.y + 38, (mw - 24) * Math.min(1, down / Math.max(1, total)), 6, 3); ctx.fillStyle = "#e07a2c"; ctx.fill();
  // streak badge, top middle
  if (streak >= 3) {
    const sm = streakMult(), lab = "×" + (sm % 1 ? sm.toFixed(2).replace(/0$/, "") : sm), sub = L.wide ? lt("streak · {n} kills, no hit taken", { n: streak }) : lt("streak");
    ctx.font = "600 13px Saira, system-ui"; const sw = ctx.measureText(sub).width;
    ctx.font = "800 24px 'Saira Condensed', system-ui"; const lw = ctx.measureText(lab).width;
    const bw = 38 + 8 + lw + 10 + sw + 16, bx = r.x + r.w / 2 - bw / 2, by = r.y + (L.wide ? 12 : L.prompt ? 124 : 58), bh = 40;
    rr(bx, by, bw, bh, 20); ctx.fillStyle = "rgba(14,15,17,.84)"; ctx.fill(); ctx.strokeStyle = "rgba(255,211,107,.5)"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(bx + 21, by + 20, 15, 0, 7); ctx.fillStyle = "#e07a2c"; ctx.fill();
    icon("bolt", bx + 21, by + 20, 16, "#1a1205");
    text(lab, bx + 44, by + 21, 24, "#ffd36b", "left", 800, "Saira Condensed");
    text(sub, bx + 44 + lw + 10, by + 21, 13, "#a9a397", "left", 600);
  }
  drawAmmo();
}
// rounds left in the bottom-left corner (tap it, or press R, to reload)
function drawAmmo() {
  const r = L.range, n = magOf(S.hand), left = relT >= 0 ? 0 : mag;
  const pw = L.wide ? 210 : 132, ph = L.wide ? 82 : 58, x = r.x + 12, y = r.y + r.h - ph - 12;
  L.ammoBox = { x, y, w: pw, h: ph };
  rr(x, y, pw, ph, 12); ctx.fillStyle = "rgba(14,15,17,.74)"; ctx.fill();
  const big = L.wide ? 44 : 30, low = left <= n * 0.25;
  const col = boost ? "#ffd36b" : relT >= 0 || jamT > 0 ? "#a9a397" : low ? "#e07a2c" : "#f2efe8";
  ctx.font = `800 ${big}px 'Saira Condensed', system-ui`; const nw = ctx.measureText(relT >= 0 ? "—" : String(left)).width;
  text(relT >= 0 ? "—" : String(left), x + 14, y + big * 0.62, big, col, "left", 800, "Saira Condensed");
  text("/ " + n, x + 18 + nw, y + big * 0.7, L.wide ? 20 : 15, "#a9a397", "left", 700, "Saira Condensed");
  if (L.wide) { // R key hint
    const kx = x + pw - 76, ky = y + 14;
    rr(kx, ky, 22, 22, 5); ctx.strokeStyle = "#6b6a66"; ctx.lineWidth = 1.2; ctx.stroke();
    text("R", kx + 11, ky + 12, 13, "#f2efe8", "center", 700);
    text(lt("reload"), kx + 28, ky + 12, 12, "#a9a397", "left", 600);
  }
  // one tick per round (squeezed when the mag is big)
  const tx = x + 14, tw = pw - 28, ty = y + ph - (L.wide ? 22 : 16), th = L.wide ? 12 : 8;
  const cnt = Math.min(n, 40), gap = cnt > 24 ? 1 : 2, bw = (tw - gap * (cnt - 1)) / cnt;
  for (let i = 0; i < cnt; i++) {
    const on = i < Math.round((left / n) * cnt);
    ctx.fillStyle = on ? (boost ? "#ffd36b" : "#f2efe8") : "rgba(255,255,255,.18)"; ctx.fillRect(tx + i * (bw + gap), ty, Math.max(1, bw), th);
  }
  if (relT >= 0) { ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(tx, ty + th + 3, tw * Math.min(1, relT / relDur), 2); }
}
// round icons drawn with strokes (no emoji, no files)
function icon(kind, x, y, s, col, lw = 2) {
  ctx.save(); ctx.translate(x - s / 2, y - s / 2); ctx.scale(s / 24, s / 24);
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = (lw * 24) / s; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.beginPath();
  if (kind === "bolt") { ctx.moveTo(13, 3); ctx.lineTo(5, 14); ctx.lineTo(11, 14); ctx.lineTo(10, 21); ctx.lineTo(18, 10); ctx.lineTo(12, 10); ctx.closePath(); ctx.fill(); }
  else if (kind === "play") { ctx.moveTo(7, 5); ctx.lineTo(19, 12); ctx.lineTo(7, 19); ctx.closePath(); ctx.stroke(); }
  else if (kind === "menu") { ctx.moveTo(4, 6); ctx.lineTo(20, 6); ctx.moveTo(4, 12); ctx.lineTo(20, 12); ctx.moveTo(4, 18); ctx.lineTo(20, 18); ctx.stroke(); }
  else if (kind === "x") { ctx.moveTo(6, 6); ctx.lineTo(18, 18); ctx.moveTo(18, 6); ctx.lineTo(6, 18); ctx.stroke(); }
  else if (kind === "lock") { ctx.roundRect(5, 11, 14, 9, 2); ctx.moveTo(8, 11); ctx.lineTo(8, 8); ctx.arc(12, 8, 4, Math.PI, 0); ctx.lineTo(16, 11); ctx.stroke(); }
  else if (kind === "replay") { ctx.arc(12, 12, 8, Math.PI * 1.25, Math.PI * 2.95); ctx.moveTo(4, 4); ctx.lineTo(4, 9); ctx.lineTo(9, 9); ctx.stroke(); }
  else if (kind === "crate") { ctx.roundRect(3, 7, 18, 13, 1.5); ctx.moveTo(3, 12); ctx.lineTo(21, 12); ctx.moveTo(9, 7); ctx.lineTo(9, 4); ctx.lineTo(15, 4); ctx.lineTo(15, 7); ctx.stroke(); }
  else if (kind === "mag") { ctx.roundRect(8, 3, 8, 18, 2); ctx.moveTo(8, 8); ctx.lineTo(16, 8); ctx.moveTo(8, 13); ctx.lineTo(16, 13); ctx.stroke(); }
  else if (kind === "clock") { ctx.arc(12, 12, 8, 0, 7); ctx.moveTo(12, 8); ctx.lineTo(12, 12); ctx.lineTo(15, 14); ctx.stroke(); }
  else if (kind === "target") { ctx.arc(12, 12, 8, 0, 7); ctx.moveTo(15, 12); ctx.arc(12, 12, 3, 0, 7); ctx.stroke(); }
  else if (kind === "up") { ctx.moveTo(12, 19); ctx.lineTo(12, 5); ctx.moveTo(6, 11); ctx.lineTo(12, 5); ctx.lineTo(18, 11); ctx.stroke(); }
  else if (kind === "reload") { ctx.arc(12, 12, 7.5, -Math.PI * 0.35, Math.PI * 1.45); ctx.moveTo(18.5, 3.5); ctx.lineTo(18.2, 8.6); ctx.lineTo(13.2, 8.2); ctx.stroke(); }
  ctx.restore();
}
function starIcon(x, y, s, on) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? s * 0.22 : s * 0.5; ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); }
  ctx.closePath();
  if (on) { ctx.fillStyle = "#ffd36b"; ctx.fill(); } else { ctx.strokeStyle = "#6b6a66"; ctx.lineWidth = 1.4; ctx.stroke(); }
}
// the reload ring round the crosshair: low ammo, reloading with its gold mark, perfect, jammed
function drawCrossRing() {
  const { x, y } = cross, R = 30;
  const arc = (a0, a1, col, w, alpha = 1) => { ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(x, y, R, -Math.PI / 2 + a0 * Math.PI * 2, -Math.PI / 2 + a1 * Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1; };
  const n = magOf(S.hand);
  if (jamT > 0) { arc(0, 1, "#e5534b", 4, 0.25); arc(0, jamT / JAM, "#e5534b", 4); text(lt("JAMMED"), x, y + R + 22, 16, "#e5534b", "center", 800, "Saira Condensed"); return; }
  if (relT >= 0) {
    const k = Math.min(1, relT / relDur), g0 = GOLD[modelOf(S.hand)];
    arc(0, 1, "#ffffff", 4, 0.14); arc(0, k, "#ffffff", 4); arc(g0, g0 + GOLD_W, "#ffd36b", 7);
    const a = -Math.PI / 2 + k * Math.PI * 2;
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * (R - 8), y + Math.sin(a) * (R - 8)); ctx.lineTo(x + Math.cos(a) * (R + 8), y + Math.sin(a) * (R + 8)); ctx.stroke();
    text(lt(L.wide ? "R again in the gold" : "Reload again in the gold"), x, y + R + 22, 13, "#f2efe8", "center", 600);
    return;
  }
  if (relFx && relFx.k === "perfect") { const a = 1 - relFx.t / 0.9; arc(0, 1, "#ffd36b", 5, a); arc(0, 1, "#ffd36b", 2, a * 0.4); ctx.globalAlpha = a; text(lt("PERFECT · +25%"), x, y + R + 24, 18, "#ffd36b", "center", 800, "Saira Condensed"); ctx.globalAlpha = 1; return; }
  if (mag <= n * 0.25) { arc(0, 1, "#ffffff", 3, 0.12); arc(0, mag / n, "#e07a2c", 4); }
}
function drawPop() {
  if (!coinPop || mode !== "play") return;
  ctx.globalAlpha = Math.max(0, 1 - Math.max(0, coinPop.t - 1) / 0.6);
  ctx.font = "800 22px 'Saira Condensed', system-ui"; const cw = ctx.measureText(fmt(S.coins)).width;
  text("+" + fmt(coinPop.amt), (mode === "play" ? 88 : 42) + cw + 8, 20 - Math.min(1, coinPop.t * 4) * 2, 18, "#6fcf6f", "left", 800, "Saira Condensed");
  ctx.globalAlpha = 1;
}
// sniper scope: the view zooms toward the crosshair for an instant on every shot, a black ring and a reticle with it
const scopeK = () => (scopeT > 0 ? Math.sin(Math.PI * (1 - scopeT / SCOPE_S)) : 0);
function drawScope() {
  const k = scopeK(); if (k <= 0.01) return;
  const r = L.range, { x, y } = cross, R = Math.min(r.w, r.h) * (0.62 - 0.14 * k);
  ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
  ctx.globalAlpha = Math.min(1, k * 1.6);
  ctx.fillStyle = "#050506"; ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.arc(x, y, R, 0, Math.PI * 2, true); ctx.fill("evenodd");
  const g = ctx.createRadialGradient(x, y, R * 0.72, x, y, R); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.85)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(10,10,12,.9)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - R, y); ctx.lineTo(x - 10, y); ctx.moveTo(x + 10, y); ctx.lineTo(x + R, y); ctx.moveTo(x, y - R); ctx.lineTo(x, y - 10); ctx.moveTo(x, y + 10); ctx.lineTo(x, y + R); ctx.stroke();
  for (let i = 1; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(x - 5, y + i * R * 0.12); ctx.lineTo(x + 5, y + i * R * 0.12); ctx.stroke(); }
  ctx.fillStyle = "#e5534b"; ctx.beginPath(); ctx.arc(x, y, 2.5, 0, 7); ctx.fill();
  ctx.restore();
}
function drawStamp() {
  if (!stamp) return;
  const t = stamp.t, a = t < 1 ? 1 : 1 - (t - 1) / 0.3, s = t < 0.12 ? 1.6 - (t / 0.12) * 0.6 : 1;
  if (t < 0.1) { ctx.fillStyle = `rgba(255,255,255,${0.28 * (1 - t / 0.1)})`; ctx.fillRect(L.range.x, L.range.y, L.range.w, L.range.h); }
  ctx.save(); ctx.globalAlpha = Math.max(0, a); ctx.translate(stamp.x, stamp.y); ctx.scale(s, s); ctx.rotate(-0.06);
  ctx.font = "800 46px 'Saira Condensed', system-ui"; const w = ctx.measureText(lt("ONE SHOT")).width + 30;
  rr(-w / 2, -28, w, 56, 8); ctx.strokeStyle = "#ffd36b"; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = "rgba(14,15,17,.6)"; ctx.fill();
  text(lt("ONE SHOT"), 0, 2, 46, "#ffd36b", "center", 800, "Saira Condensed");
  ctx.restore();
}
function missionLine(m) {
  const pl = missionPlan(m);
  const kinds = new Set(pl.map((p) => p.kind));
  return lt("{n} crew", { n: pl.length }) + (kinds.has("heavy") ? " · " + lt("heavies") : kinds.has("shield") ? " · " + lt("shields") : kinds.has("runner") ? " · " + lt("runners") : "");
}
// what a mission pays if every one of its crew goes down with body shots, plus the clear bonus (a replay: half the bonus)
function missionPay(m) {
  const pl = missionPlan(m), replay = m < S.mission;
  return pl.reduce((a, p) => a + 5 * payScale(m) * KINDS[p.kind].pay, 0) + 25 * payScale(m) * (m % 10 === 0 ? 3 : 1) * (replay ? 0.5 : 1);
}
function drawTop() {
  const inMenu = menuOn() && !overlay;
  if (!inMenu) { const F = L.F; ctx.fillStyle = "#17181b"; ctx.fillRect(F.x, F.y, F.w, L.bar - F.y); ctx.fillStyle = "#d9762b"; ctx.fillRect(F.x, L.bar - 2, F.w, 2); }
  let x0 = 24;
  if (mode === "play" && !paused) { // Menu pauses the mission and shows the start menu over it
    const b = L.menuBtn; rr(b.x, b.y, b.w, b.h, 10); ctx.fillStyle = "#24262b"; ctx.fill(); icon("menu", b.x + 20, b.y + 20, 20, "#f2efe8");
    x0 = 70;
  }
  coinIcon(x0, 25, 11);
  text(fmt(S.coins), x0 + 18, 19, 22, "#f2efe8", "left", 800, "Saira Condensed");
  const inc = rackIncome();
  text("+" + (inc < 10 ? inc.toFixed(1) : fmt(inc)) + " " + lt("/ sec") + (inMenu && L.wide ? " " + lt("from your rack") : ""), x0 + 18, 37, 12, "#c9c4b8", "left", 600);
  drawPop();
  if (W > 760 && !inMenu) text("Armory Range", W / 2, 25, 22, "#f2efe8", "center", 800, "Saira Condensed");
  if (L.wide && !inMenu) armButton(L.arm, 22);
  // one speaker button: opens a card with Music and Sound
  const s = L.snd;
  rr(s.x, s.y, s.w, s.h, 10); ctx.fillStyle = sndOpen ? "#33373e" : inMenu ? "rgba(21,23,27,.8)" : "#24262b"; ctx.fill();
  ctx.strokeStyle = "#f2efe8"; ctx.lineWidth = 2; ctx.lineJoin = "round";
  const cx = s.x + 12, cy = s.y + 20;
  ctx.beginPath(); ctx.moveTo(cx, cy - 4); ctx.lineTo(cx + 4, cy - 4); ctx.lineTo(cx + 9, cy - 9); ctx.lineTo(cx + 9, cy + 9); ctx.lineTo(cx + 4, cy + 4); ctx.lineTo(cx, cy + 4); ctx.closePath(); ctx.stroke();
  if (S.sound || S.music) { ctx.beginPath(); ctx.arc(cx + 11, cy, 6, -0.8, 0.8); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(cx + 13, cy - 5); ctx.lineTo(cx + 21, cy + 5); ctx.moveTo(cx + 21, cy - 5); ctx.lineTo(cx + 13, cy + 5); ctx.stroke(); }
  const f = L.full;
  rr(f.x, f.y, f.w, f.h, 10); ctx.fillStyle = inMenu ? "rgba(21,23,27,.8)" : "#24262b"; ctx.fill();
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
  row(lt("Music"), S.music, c.y + 28);
  row(lt("Sound"), S.sound, c.y + 70);
  fitText(lt("Both start off. Your choice is kept."), c.x + 16, c.y + 104, 12, c.w - 32, "#a9a397", "left", 600);
}
// things waiting in the armory: twins to upgrade, an open supply box, a gun you can afford
function todo() {
  const n = {}; let k = 0;
  for (const t of [S.hand, ...S.rack]) if (t) { n[t] = (n[t] || 0) + 1; if (n[t] === 2) k++; }
  if (boxReady()) k++;
  if (S.coins >= price() && emptySlot() >= 0) k++;
  if (AMMO.some((a) => S.coins >= ammoCost(a) && !(a.max && lvl(a.id) >= a.max))) k++;
  return k;
}
function armButton(b, icon) {
  const on = sheet;
  rr(b.x, b.y, b.w, b.h, 10);
  if (on) { const g = ctx.createLinearGradient(0, b.y, 0, b.y + b.h); g.addColorStop(0, "#e98a3a"); g.addColorStop(1, "#c9641f"); ctx.fillStyle = g; ctx.fill(); }
  else { const g = ctx.createLinearGradient(0, b.y, 0, b.y + b.h); g.addColorStop(0, "#2d3038"); g.addColorStop(1, "#22252b"); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "#3d414b"; ctx.lineWidth = 1.5; ctx.stroke(); }
  const im = img("g" + artOf(S.hand)), ih = Math.min(icon, b.h * 0.6);
  let tx = b.x + b.w / 2;
  if (ready(im)) { const iw = Math.min(b.w * 0.38, (im.width / im.height) * ih); const ih2 = (im.height / im.width) * iw; ctx.drawImage(im, b.x + 10, b.y + (b.h - ih2) / 2, iw, ih2); tx = b.x + 14 + iw + (b.w - 24 - iw) / 2; }
  fitText(lt("ARMORY"), tx, b.y + b.h / 2 + 1, Math.min(20, b.h * 0.42), b.x + b.w - tx - 8 > 0 ? (b.x + b.w - tx) * 2 - 16 : b.w, on ? "#1a1205" : "#f2efe8", "center", 800, "Saira Condensed");
  const k = on ? 0 : todo();
  if (k) {
    const p = 1 + 0.08 * Math.sin(performance.now() / 180);
    const cx = b.x + b.w - 3, cy = b.y + 3, r = 10 * p;
    ctx.beginPath(); ctx.arc(cx, cy, r + 2, 0, 7); ctx.fillStyle = "#15171b"; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fillStyle = "#ff5a3c"; ctx.fill();
    text(String(k), cx, cy + 1, 13, "#fff", "center", 800, "Saira Condensed");
  }
}
// phones: a dock under the range with Armory, Reload and the supply box; the armory opens over the range as a sheet
function drawDock() {
  if (L.wide || menuOn()) return;
  const d = L.dock;
  ctx.fillStyle = "#15171b"; ctx.fillRect(L.F.x, d.y, L.F.w, d.h + IN.b);
  ctx.fillStyle = "#c4652a"; ctx.fillRect(L.F.x, d.y, L.F.w, 2);
  armButton(L.arm, 30);
  const b = L.reload, busy = relT >= 0 || jamT > 0;
  rr(b.x, b.y, b.w, b.h, 12); ctx.fillStyle = busy ? "#33373e" : "#24262b"; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.14)"; ctx.lineWidth = 1.2; ctx.stroke();
  if (relT >= 0) { ctx.save(); rr(b.x, b.y, b.w, b.h, 12); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,.12)"; ctx.fillRect(b.x, b.y, b.w * Math.min(1, relT / relDur), b.h); const g0 = GOLD[modelOf(S.hand)]; ctx.fillStyle = "rgba(255,211,107,.45)"; ctx.fillRect(b.x + b.w * g0, b.y + b.h - 6, b.w * GOLD_W, 6); ctx.restore(); }
  icon("reload", b.x + b.w / 2, b.y + b.h * 0.4, 22, "#f2efe8", 2.2);
  fitText(lt("RELOAD"), b.x + b.w / 2, b.y + b.h * 0.8, 11, b.w - 6, "#f2efe8", "center", 700);
  drawBox();
}
function drawBox() {
  const b = L.box, rdy = boxReady();
  rr(b.x, b.y + 4, b.w, b.h, 14); ctx.fillStyle = "#0f1013"; ctx.fill();
  rr(b.x, b.y, b.w, b.h, 14);
  const g = ctx.createLinearGradient(0, b.y, 0, b.y + b.h); g.addColorStop(0, rdy ? "#38412a" : "#2e323b"); g.addColorStop(1, rdy ? "#283020" : "#23262d");
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = rdy ? "#b7d06a" : "#3a3f49"; ctx.lineWidth = 1.5; ctx.stroke();
  const im = IMG[boxAnim > 0 ? "box_open" : rdy ? "box_ready" : "box_locked"];
  const ih = Math.min(b.h * 0.62, b.w * 0.55);
  if (ready(im)) {
    const iw = (im.width / im.height) * ih;
    const bx = b.x + (b.w - iw) / 2, by = b.y + b.h * 0.1;
    ctx.save();
    if (rdy && !flyer) { // a shake every so often, like something inside wants out
      const ph = shakeClock;
      const k = ph < 0.5 ? Math.sin(ph * 46) * (1 - ph / 0.5) : 0;
      ctx.translate(bx + iw / 2, by + ih * 0.9); ctx.rotate(k * 0.09); ctx.translate(-(bx + iw / 2), -(by + ih * 0.9));
      const gg = ctx.createRadialGradient(bx + iw / 2, by + ih / 2, 4, bx + iw / 2, by + ih / 2, ih * 0.75);
      gg.addColorStop(0, "rgba(220,240,140,.32)"); gg.addColorStop(1, "rgba(220,240,140,0)"); ctx.fillStyle = gg; ctx.fillRect(bx - 10, by - 10, iw + 20, ih + 20);
    }
    if (!rdy && boxAnim <= 0) ctx.globalAlpha = 0.7;
    ctx.drawImage(im, bx, by, iw, ih);
    ctx.restore();
  }
  text(rdy ? lt("OPEN") : clock((S.crateAt - Date.now()) / 1000), b.x + b.w / 2, b.y + b.h * 0.84, 14, rdy ? "#d7ee8a" : "#e0b55c", "center", 800, "Saira Condensed");
  if (boxAnim > 0.3) { ctx.globalAlpha = (boxAnim - 0.3) / 0.25; const gl = ctx.createRadialGradient(b.x + b.w / 2, b.y + b.h / 2, 0, b.x + b.w / 2, b.y + b.h / 2, b.h); gl.addColorStop(0, "rgba(255,240,190,.9)"); gl.addColorStop(1, "rgba(255,240,190,0)"); ctx.fillStyle = gl; ctx.fillRect(b.x - b.h, b.y - b.h, b.w + b.h * 2, b.h * 3); ctx.globalAlpha = 1; }
}
// the Buy button: lit and pulsing when you can afford it, steel filling up while you save, and it says why it can't buy
function drawBuy(r) {
  const p = price(), t = buyTier(), full = emptySlot() < 0, can = S.coins >= p && !full;
  const now = performance.now();
  ctx.save();
  if (can) { ctx.shadowColor = "rgba(255,150,60," + (0.35 + 0.25 * Math.sin(now / 260)) + ")"; ctx.shadowBlur = 22; }
  rr(r.x, r.y + 5, r.w, r.h, 16); ctx.fillStyle = can ? "#8c4512" : "#121418"; ctx.fill();
  ctx.restore();
  rr(r.x, r.y, r.w, r.h, 16);
  const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
  if (can) { g.addColorStop(0, "#f7ad5c"); g.addColorStop(0.46, "#e8822f"); g.addColorStop(1, "#cf6519"); }
  else { g.addColorStop(0, "#373b44"); g.addColorStop(1, "#2a2d34"); }
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); rr(r.x, r.y, r.w, r.h, 16); ctx.clip();
  ctx.strokeStyle = can ? "rgba(255,255,255,.07)" : "rgba(255,255,255,.035)"; ctx.lineWidth = 8;
  for (let x = r.x - r.h; x < r.x + r.w; x += 16) { ctx.beginPath(); ctx.moveTo(x, r.y + r.h); ctx.lineTo(x + r.h, r.y); ctx.stroke(); }
  if (can) { // a light sweeping across every few seconds
    const k = (now / 2600) % 1;
    if (k > 0.6) { const sx = r.x - r.w * 0.4 + ((k - 0.6) / 0.4) * r.w * 1.8; const sg = ctx.createLinearGradient(sx, 0, sx + r.w * 0.35, 0); sg.addColorStop(0, "rgba(255,255,255,0)"); sg.addColorStop(0.5, "rgba(255,255,255,.35)"); sg.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = sg; ctx.fillRect(r.x, r.y, r.w, r.h); }
    ctx.fillStyle = "rgba(255,255,255,.28)"; ctx.fillRect(r.x, r.y, r.w, 1.5);
  } else if (!full) { ctx.fillStyle = "#e07a2c"; ctx.fillRect(r.x, r.y + r.h - 6, r.w * Math.min(1, S.coins / p), 6); }
  ctx.restore();
  // the gun you'll get, in a little crate with its tier
  const cs = r.h - 20, cx = r.x + 10, cy = r.y + 10;
  rr(cx, cy, cs * 1.12, cs, 12);
  const cg = ctx.createRadialGradient(cx + cs * 0.56, cy + cs * 0.4, 2, cx + cs * 0.56, cy + cs * 0.4, cs); cg.addColorStop(0, can ? "#3a2a18" : "#2a2d33"); cg.addColorStop(1, can ? "#1d140a" : "#191b1f");
  ctx.fillStyle = cg; ctx.fill();
  gunIcon(t, { x: cx, y: cy, w: cs * 1.12, h: cs }, can ? 1 : 0.55);
  tierBadge(t, cx + 2, cy + cs - 2);
  // words and the price pill
  const ink = can ? "#1a1205" : "#d8d3c8";
  ctx.font = "800 19px 'Saira Condensed', system-ui"; const pw = ctx.measureText(fmt(p)).width + 46;
  const px = r.x + r.w - pw - 12, ph = 34, py = r.y + r.h / 2 - ph / 2;
  rr(px, py, pw, ph, 17); ctx.fillStyle = can ? "rgba(26,18,5,.85)" : "rgba(14,15,18,.6)"; ctx.fill();
  ctx.strokeStyle = can ? "rgba(255,211,107,.4)" : "#444851"; ctx.lineWidth = 1.5; ctx.stroke();
  coinIcon(px + 18, py + ph / 2, 10);
  text(fmt(p), px + 33, py + ph / 2 + 1, 19, can ? "#ffd36b" : "#a9a49a", "left", 800, "Saira Condensed");
  const lx = cx + cs * 1.12 + 12, lw = px - lx - 8;
  fitText(lt(full ? "RACK FULL" : "BUY"), lx, r.y + r.h * 0.38, Math.min(28, r.h * 0.34), lw, ink, "left", 800, "Saira Condensed");
  const sub = full ? lt("Upgrade a pair first") : can ? TIERS[t].name : lt("{n} more coins", { n: fmt(p - S.coins) });
  fitText(sub, lx, r.y + r.h * 0.68, 13, lw, ink, "left", 700);
}
// over the range: a floating prompt when a new gun is affordable and the armory is shut
function drawPrompt() {
  L.prompt = null;
  if (duel || sheet || overlay || menuOn() || emptySlot() < 0 || S.coins < price()) return;
  const r = L.range, t = buyTier(), name = TIERS[t].name;
  const bob = Math.sin(performance.now() / 300) * 3;
  ctx.font = "800 18px 'Saira Condensed', system-ui";
  const label = lt("Buy {g}", { g: name }), w = Math.min(r.w - 24, Math.max(ctx.measureText(label).width, 70) + 64 + 76 + 26), h = 56;
  const ab = L.ammoBox, x = L.wide && ab ? ab.x + ab.w + 12 : r.x + r.w / 2 - w / 2, y = (L.wide ? r.y + r.h - h - 12 : r.y + 60) + bob; // phones: under the HP and mission panels, clear of the gun
  L.prompt = { x, y, w, h };
  ctx.save(); ctx.shadowColor = "rgba(224,122,44,.45)"; ctx.shadowBlur = 22;
  rr(x, y, w, h, 14); const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, "#232630"); g.addColorStop(1, "#191b21"); ctx.fillStyle = g; ctx.fill(); ctx.restore();
  rr(x, y, w, h, 14); ctx.strokeStyle = "rgba(224,122,44,.9)"; ctx.lineWidth = 1.5; ctx.stroke();
  rr(x + 8, y + 8, 58, 40, 9); ctx.fillStyle = "#2d3039"; ctx.fill();
  gunIcon(t, { x: x + 8, y: y + 8, w: 58, h: 40 });
  fitText(label, x + 76, y + 20, 18, w - 76 - 82, "#f2efe8", "left", 800, "Saira Condensed");
  coinIcon(x + 83, y + 39, 6); text(fmt(price()), x + 93, y + 39, 13, "#e0b55c", "left", 700);
  const b = { x: x + w - 72, y: y + 11, w: 62, h: 34 };
  rr(b.x, b.y + 3, b.w, b.h, 9); ctx.fillStyle = "#8c4512"; ctx.fill();
  rr(b.x, b.y, b.w, b.h, 9); const bg = ctx.createLinearGradient(0, b.y, 0, b.y + b.h); bg.addColorStop(0, "#f5a14c"); bg.addColorStop(0.55, "#e07a2c"); bg.addColorStop(1, "#c75f1a"); ctx.fillStyle = bg; ctx.fill();
  fitText(lt("BUY"), b.x + b.w / 2, b.y + b.h / 2 + 1, 17, b.w - 10, "#1a1205", "center", 800, "Saira Condensed");
}
function drawPanel() {
  if (armK < 0.01) return;
  const p = L.panel;
  if (!L.wide) { ctx.fillStyle = `rgba(8,9,11,${0.55 * armK})`; ctx.fillRect(L.F.x, L.bar, L.F.w, H - L.bar + IN.b); }
  ctx.save();
  if (L.wide) ctx.translate((1 - armK) * (p.w + 30), 0); else ctx.translate(0, (1 - armK) * (p.h + 30));
  ctx.shadowColor = "rgba(0,0,0,.5)"; ctx.shadowBlur = 40; ctx.shadowOffsetX = L.wide ? -12 : 0; ctx.shadowOffsetY = L.wide ? 0 : -12;
  const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
  g.addColorStop(0, "rgba(24,26,31,.98)"); g.addColorStop(1, "rgba(18,20,24,.99)");
  ctx.fillStyle = g;
  if (L.wide) ctx.fillRect(p.x, p.y, p.w + IN.r, p.h + IN.b); else { rr(p.x, p.y, p.w, p.h + 20 + IN.b, 22); ctx.fill(); }
  ctx.shadowColor = "transparent";
  ctx.fillStyle = "#c4652a";
  if (L.wide) ctx.fillRect(p.x, p.y, 2, p.h); else { rr(p.x, p.y, p.w, 2, 1); ctx.fill(); rr(p.x + p.w / 2 - 22, p.y + 8, 44, 5, 3); ctx.fillStyle = "#3a3e48"; ctx.fill(); }
  // tabs: Guns | Ammo
  const T = L.tabs;
  rr(T.guns.x - 4, T.guns.y - 4, T.ammo.x + T.ammo.w - T.guns.x + 8, T.guns.h + 8, 12); ctx.fillStyle = "#15171b"; ctx.fill();
  for (const id of ["guns", "ammo"]) {
    const r = T[id];
    if (tab === id) { rr(r.x, r.y, r.w, r.h, 9); ctx.fillStyle = "#343843"; ctx.fill(); }
    fitText(lt(id.toUpperCase()), r.x + r.w / 2, r.y + r.h / 2 + 1, 17, r.w - 8, tab === id ? "#f2efe8" : "#a9a397", "center", 800, "Saira Condensed");
  }
  const ammoReady = AMMO.some((a) => S.coins >= ammoCost(a) && !(a.max && lvl(a.id) >= a.max));
  if (ammoReady && tab !== "ammo") { ctx.beginPath(); ctx.arc(T.ammo.x + T.ammo.w - 6, T.ammo.y + 6, 4.5, 0, 7); ctx.fillStyle = "#e5534b"; ctx.fill(); }
  const c = L.close;
  if (L.wide && p.w > 380) fitText(lt(tab === "guns" ? "Drop a gun on its twin" : "Works with every gun"), T.ammo.x + T.ammo.w + 14, T.ammo.y + T.ammo.h / 2 + 1, 12, p.x + p.w - (T.ammo.x + T.ammo.w + 14) - 56, "#a9a397", "left", 600);
  rr(c.x, c.y, c.w, c.h, 9); ctx.fillStyle = "#262930"; ctx.fill();
  ctx.strokeStyle = "#cfc9bd"; ctx.lineWidth = 2.2; ctx.beginPath();
  ctx.moveTo(c.x + 12, c.y + 12); ctx.lineTo(c.x + c.w - 12, c.y + c.h - 12); ctx.moveTo(c.x + c.w - 12, c.y + 12); ctx.lineTo(c.x + 12, c.y + c.h - 12); ctx.stroke();
  if (tab === "ammo") { drawAmmoTab(); ctx.restore(); return; }
  // hand
  const h = L.hand;
  rr(h.x, h.y, h.w, h.h, 12); ctx.fillStyle = "#2e3239"; ctx.fill(); ctx.strokeStyle = "#d9762b"; ctx.lineWidth = 2; ctx.stroke();
  const gi = { x: h.x + 6, y: h.y + 4, w: Math.min(150, h.w * 0.38), h: h.h - 8 };
  if (!(drag && drag.from === "hand")) gunIcon(S.hand, gi);
  fitText(lt(h.w > 380 ? "In hand · drag a better gun here" : "In hand"), gi.x + gi.w + 10, h.y + h.h * 0.32, 12, h.w - gi.w - 20, "#a9a397", "left", 600);
  fitText(TIERS[S.hand].name + " · " + fmt(dps(S.hand) * dmgMult()) + " dmg/s", gi.x + gi.w + 10, h.y + h.h * 0.64, Math.min(20, h.h * 0.3), h.w - gi.w - 50, "#f2efe8", "left", 800, "Saira Condensed");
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
    const pair = !drag && t && (t === S.hand || S.rack.some((u, j) => j !== i && u === t));
    ctx.lineWidth = twin || pair ? 2.5 : 1; ctx.setLineDash(t || twin ? [] : [4, 4]);
    ctx.strokeStyle = twin ? (over === i ? "#ffd36b" : "rgba(255,211,107,.6)") : pair ? "rgba(143,209,106," + (0.65 + 0.3 * Math.sin(performance.now() / 300)) + ")" : t ? "rgba(255,255,255,.08)" : "rgba(255,255,255,.12)"; ctx.stroke(); ctx.setLineDash([]);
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
  drawBuy(L.buy);
  if (L.wide) drawBox();
  if (flyer) {
    const k = Math.max(0, flyer.k), e = 1 - Math.pow(1 - k, 3);
    const x = flyer.x0 + (flyer.x1 - flyer.x0) * e, y = flyer.y0 + (flyer.y1 - flyer.y0) * e - Math.sin(k * Math.PI) * 60;
    gunIcon(flyer.t, { x: x - 55, y: y - 36, w: 110, h: 72 });
  }
  ctx.restore();
  if (drag && drag.moved) gunIcon(dragT, { x: drag.x - 60, y: drag.y - 40, w: 120, h: 80 }, 0.9);
}
// the Ammo tab: four upgrades bought with coins; each works with every gun and stays when a gun is traded up
function ammoNow(a, L0) {
  const t = S.hand;
  if (a.id === "dmg") return "×" + dmgMult(L0).toFixed(2) + (L0 === lvl(a.id) ? " " + lt("damage") : "");
  if (a.id === "mag") return (L0 === lvl(a.id) ? MODELS[modelOf(t)].name + " " : "") + magOf(t, L0) + (L0 === lvl(a.id) ? " " + lt("rounds") : "");
  if (a.id === "rel") return relOf(t, L0).toFixed(2) + " s" + (L0 === lvl(a.id) ? " " + lt("reload") : "");
  return "×" + headMult(L0).toFixed(2) + (L0 === lvl(a.id) ? " " + lt("on the head") : "");
}
function buyAmmo(id) {
  const a = AMMO.find((x) => x.id === id); if (!a) return;
  if (a.max && lvl(id) >= a.max) { toastMsg(lt("Already as fast as it gets")); return; }
  const c = ammoCost(a);
  if (S.coins < c) { toastMsg(lt("Not enough coins")); return; }
  S.coins -= c; S.ammo[id] = lvl(id) + 1; SFX.merge();
  if (id === "mag" && mode === "play" && relT < 0) mag = Math.min(magOf(S.hand), mag + 1);
  save();
}
function drawAmmoTab() {
  const p = L.panel, pad = 14, y0 = L.hand.y, y1 = p.y + p.h - pad;
  const note = 46, gap = 10, ch = Math.min(118, (y1 - y0 - note - gap * 4) / 4), w = p.w - pad * 2;
  L.ammoBtns = [];
  AMMO.forEach((a, i) => {
    const x = p.x + pad, y = y0 + i * (ch + gap), L0 = lvl(a.id), max = a.max && L0 >= a.max;
    rr(x, y, w, ch, 14); ctx.fillStyle = "#15171b"; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.07)"; ctx.lineWidth = 1; ctx.stroke();
    const is = Math.min(46, ch * 0.45);
    rr(x + 12, y + ch / 2 - is / 2, is, is, 12); ctx.fillStyle = "#2a2d34"; ctx.fill();
    icon(a.icon, x + 12 + is / 2, y + ch / 2, is * 0.52, "#ffd36b", 2);
    const bw = Math.min(124, w * 0.3), bh = Math.min(56, ch - 20), bx = x + w - bw - 12, by = y + ch / 2 - bh / 2;
    const tx = x + 12 + is + 12, tw = bx - tx - 8;
    ctx.font = "800 20px 'Saira Condensed', system-ui"; const nw = Math.min(tw - 40, ctx.measureText(lt(a.name)).width);
    fitText(lt(a.name), tx, y + ch * 0.2, 20, tw - 44, "#f2efe8", "left", 800, "Saira Condensed");
    text(lt("Lv {n}", { n: L0 }), tx + nw + 8, y + ch * 0.2 + 1, 12, "#a9a397", "left", 600);
    if (ch > 96) fitText(lt(a.what), tx, y + ch * 0.41, 13, tw, "#a9a397", "left", 600);
    const ny = ch > 96 ? y + ch * 0.61 : y + ch * 0.47;
    const now = ammoNow(a, L0), nxt = max ? lt("max") : ammoNow(a, L0 + 1);
    ctx.font = "600 14px Saira, system-ui"; const w1 = ctx.measureText(now).width;
    fitText(now, tx, ny, 14, tw * 0.62, "#f2efe8", "left", 600);
    text("→", tx + Math.min(w1, tw * 0.62) + 6, ny, 14, "#e07a2c", "left", 700);
    fitText(nxt, tx + Math.min(w1, tw * 0.62) + 24, ny, 14, tw - Math.min(w1, tw * 0.62) - 24, "#f2efe8", "left", 700);
    // pips toward the next tenth level (the damage doubles there)
    const py = y + ch - Math.max(14, ch * 0.16), pw = (tw - 9 * 3) / 10;
    for (let k = 0; k < 10; k++) { rr(tx + k * (pw + 3), py, pw, 5, 2.5); ctx.fillStyle = k < L0 % 10 || (max && true) ? "#e07a2c" : "#3a3e48"; ctx.fill(); }
    const c = ammoCost(a), can = !max && S.coins >= c;
    rr(bx, by, bw, bh, 12);
    if (can) { ctx.fillStyle = "#e07a2c"; ctx.fill(); }
    else { ctx.fillStyle = "#2a2d34"; ctx.fill(); ctx.strokeStyle = "#4a4f5a"; ctx.lineWidth = 1; ctx.stroke(); }
    if (max) text(lt("MAX"), bx + bw / 2, by + bh / 2 + 1, 20, "#a9a397", "center", 800, "Saira Condensed");
    else {
      fitText(can ? lt("UPGRADE") : fmt(c), bx + bw / 2 + (can ? 0 : 8), by + bh * 0.36, can ? 19 : 15, bw - 10, can ? "#1a1205" : "#f2efe8", "center", 800, "Saira Condensed");
      if (can) { coinIcon(bx + bw / 2 - 22, by + bh * 0.72, 6); text(fmt(c), bx + bw / 2 - 12, by + bh * 0.72, 13, "#1a1205", "left", 700); }
      else { coinIcon(bx + bw / 2 - 18 - ctx.measureText(fmt(c)).width / 2, by + bh * 0.36, 6); fitText(lt("{n} more", { n: fmt(c - S.coins) }), bx + bw / 2, by + bh * 0.72, 12, bw - 8, "#a9a397", "center", 600); }
    }
    L.ammoBtns.push({ id: a.id, x: bx, y: by, w: bw, h: bh });
  });
  const ny = y0 + 4 * (ch + gap);
  rr(p.x + pad, ny, w, note, 12); ctx.fillStyle = "rgba(255,211,107,.08)"; ctx.fill(); ctx.strokeStyle = "rgba(255,211,107,.25)"; ctx.lineWidth = 1; ctx.stroke();
  icon("up", p.x + pad + 22, ny + note / 2, 18, "#ffd36b");
  fitText(lt("Every 10 levels of Heavy Rounds doubles the damage."), p.x + pad + 42, ny + note / 2, 13, w - 54, "#a9a397", "left", 600);
}
function drawOverlay() {
  const o = overlay; if (!o) return;
  if (o.k === "won" || o.k === "lost") { drawEndCard(o); return; }
  ctx.fillStyle = "rgba(8,9,11,.72)"; ctx.fillRect(L.F.x, L.bar, L.F.w, H - L.bar + IN.b);
  const cw = Math.min(380, W - 32);
  const ch = o.k === "unlock" ? 380 : 300;
  const x = W / 2 - cw / 2, y = H / 2 - ch / 2;
  rr(x, y, cw, ch, 18); ctx.fillStyle = "#1f2227"; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.08)"; ctx.lineWidth = 1; ctx.stroke();
  o.btns = [];
  if (o.k === "unlock") {
    const t = o.t, se = Math.min(2, seriesOf(t)), st = starsOf(t);
    const g = ctx.createRadialGradient(W / 2, y + 140, 10, W / 2, y + 140, 170); g.addColorStop(0, (SERIES[se].ring || TIERS[t].col) + "55"); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g; ctx.fillRect(x, y, cw, 280);
    text(lt("Tier {n}", { n: t }) + (st ? " · " + lt("star {n}", { n: st }) : se ? " · " + lt("{s} series", { s: SERIES[se].tag.trim() }) : " · " + lt("new gun")), W / 2, y + 30, 14, st ? "#ffd36b" : SERIES[se].ring || TIERS[t].col, "center", 700);
    fitText(TIERS[t].name, W / 2, y + 62, 40, cw - 40, "#f2efe8", "center", 800, "Saira Condensed");
    text(lt(TIERS[t].kind) + " · " + lt("{n}-round mag", { n: magOf(t) }), W / 2, y + 92, 14, "#a9a397", "center", 600);
    gunIcon(t, { x: x + 30, y: y + 100, w: cw - 60, h: 140 });
    text(fmt(dps(t) * dmgMult()) + " dmg/s  ·  " + lt("+{n} coins/s on the rack", { n: fmt(income(t)) }), W / 2, y + 262, 14, "#f2efe8", "center", 600);
    const b1 = { id: "equip", x: x + 24, y: y + ch - 100, w: cw - 48, h: 52 };
    const b2 = { id: "keep", x: x + 24, y: y + ch - 42, w: cw - 48, h: 30 };
    if (o.slot === "hand") { b1.id = "ok"; btn(b1, lt("Nice")); o.btns.push(b1); }
    else { btn(b1, lt("Equip it")); text(lt("Keep it on the rack"), W / 2, b2.y + 14, 14, "#c9c4b8", "center", 600); o.btns.push(b1, b2); }
  } else if (o.k === "away") {
    text(lt("Welcome back"), W / 2, y + 48, 32, "#f2efe8", "center", 800, "Saira Condensed");
    fitText(lt("Your rack kept earning while you were away"), W / 2, y + 84, 14, cw - 32, "#a9a397", "center", 600);
    coinIcon(W / 2 - 60, y + 140, 14); text("+" + fmt(o.amt), W / 2 - 38, y + 140, 34, "#ffd36b", "left", 800, "Saira Condensed");
    const b1 = { id: "ok", x: x + 24, y: y + ch - 80, w: cw - 48, h: 52 }; btn(b1, lt("Collect"));
    o.btns.push(b1);
  }
}
// mission end: failed keeps every coin earned; cleared adds the bonus and stars. Laid out at 560 wide and scaled to fit.
function drawEndCard(o) {
  { const F = L.F;
    if (BLUR) { ctx.drawImage(BLUR, F.x, F.y, F.w, F.h); ctx.fillStyle = "rgba(10,11,13,.62)"; ctx.fillRect(F.x, F.y, F.w, F.h); }
    else { ctx.fillStyle = "rgba(8,9,11,.85)"; ctx.fillRect(F.x, L.bar, F.w, H - L.bar + IN.b); } }
  const won = o.k === "won", col = won ? "#6fcf6f" : "#e5534b";
  const hint = !won && S.mission > 1 && o.m === S.mission ? S.mission - 1 : 0;
  const rows = [[lt("Kills"), String(o.kills), o.killPay], [lt("Headshots ×2"), String(o.heads), o.headPay], [lt("Best streak"), "×" + o.bestMult, o.streakPay]];
  if (won) rows.push([lt(o.replay ? "Replay bonus" : "Mission bonus"), "", o.bonus]);
  const CW = 560, CH = 180 + (won ? 70 : 36) + 76 + rows.length * 40 + 12 + 18 + 70 + 34;
  const k = Math.min(1, (W - 24) / CW, (H - L.bar - 20) / CH);
  const ox = W / 2 - (CW * k) / 2, oy = L.bar + (H - L.bar) / 2 - (CH * k) / 2;
  ctx.save(); ctx.translate(ox, oy); ctx.scale(k, k);
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,.5)"; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24;
  rr(0, 0, CW, CH, 22); ctx.fillStyle = "#1f2227"; ctx.fill(); ctx.restore();
  rr(0, 0, CW, CH, 22); ctx.strokeStyle = "rgba(255,255,255,.12)"; ctx.lineWidth = 1; ctx.stroke();
  let y = 46;
  text(lt(o.m % 10 === 0 ? "BOSS MISSION {n}" : "MISSION {n}", { n: o.m }), CW / 2, y, 14, col, "center", 700);
  fitText(lt(won ? "CLEARED" : "FAILED"), CW / 2, y + 40, 56, CW - 40, col, "center", 800, "Saira Condensed");
  fitText(won ? lt("All {n} crew down", { n: o.total }) : lt("You took down {a} of {b}", { a: o.down, b: o.total }), CW / 2, y + 82, 17, CW - 40, "#a9a397", "center", 600);
  y += 108;
  rr(34, y, CW - 68, 10, 5); ctx.fillStyle = "#343843"; ctx.fill();
  rr(34, y, (CW - 68) * (won ? 1 : Math.min(1, o.down / Math.max(1, o.total))), 10, 5); ctx.fillStyle = col; ctx.fill();
  y += 26;
  const btns = [];
  if (won) {
    for (let i = 0; i < 3; i++) starIcon(CW / 2 - 44 + i * 44, y + 20, 36, i < o.stars);
    fitText(lt(o.stars >= 3 ? "Full marks" : o.stars === 2 ? "Third star: finish with more than 80% HP" : "More stars: finish with more HP left"), CW / 2, y + 54, 14, CW - 40, "#a9a397", "center", 600);
    y += 70;
  } else {
    if (hint) {
      const s1 = lt("Short on coins?") + " ", s2 = lt("Replay Mission {n}", { n: hint }), s3 = " " + lt("pays +{n}.", { n: fmt(missionPay(hint)) });
      ctx.font = "600 15px Saira, system-ui"; const w1 = ctx.measureText(s1).width, w2 = ctx.measureText(s2).width, w3 = ctx.measureText(s3).width;
      const x0 = CW / 2 - (w1 + w2 + w3) / 2;
      text(s1, x0, y + 14, 15, "#a9a397", "left", 600); text(s2, x0 + w1, y + 14, 15, "#ffd36b", "left", 600); text(s3, x0 + w1 + w2, y + 14, 15, "#a9a397", "left", 600);
      ctx.fillStyle = "#ffd36b"; ctx.fillRect(x0 + w1, y + 24, w2, 1.5);
      btns.push({ id: "replay", m: hint, x: x0 + w1 - 6, y: y - 4, w: w2 + 12, h: 36 });
    } else fitText(lt("Your coins, guns and income are safe."), CW / 2, y + 14, 15, CW - 40, "#a9a397", "center", 600);
    y += 36;
  }
  // coins box
  const bh = 76 + rows.length * 40 + 12;
  rr(34, y, CW - 68, bh, 16); ctx.fillStyle = "#15171b"; ctx.fill();
  const totalPaid = o.coins + (won ? o.bonus : 0);
  ctx.font = "800 50px 'Saira Condensed', system-ui"; const tw = ctx.measureText("+" + fmt(totalPaid)).width;
  coinIcon(CW / 2 - tw / 2 - 12, y + 36, 16); text("+" + fmt(totalPaid), CW / 2 - tw / 2 + 12, y + 38, 50, "#ffd36b", "left", 800, "Saira Condensed");
  text(lt(won ? "Coins earned" : "Coins you keep"), CW / 2, y + 70, 14, "#a9a397", "center", 600);
  let ry = y + 84;
  for (const [a, b, c] of rows) {
    ctx.fillStyle = "rgba(255,255,255,.08)"; ctx.fillRect(52, ry, CW - 104, 1);
    text(a, 52, ry + 20, 17, "#a9a397", "left", 600);
    text(b, CW - 172, ry + 20, 17, "#f2efe8", "right", 600);
    text("+" + fmt(c), CW - 52, ry + 20, 17, "#ffd36b", "right", 700);
    ry += 40;
  }
  y += bh + 18;
  // buttons
  const b1 = { id: "go", x: 34, y, w: won ? 270 : 238, h: 70 }, b2 = { id: "rack", x: 34 + b1.w + 12, y, w: CW - 68 - b1.w - 12, h: 70 };
  rr(b1.x, b1.y, b1.w, b1.h, 14); ctx.fillStyle = "#e07a2c"; ctx.fill();
  fitText(won ? lt("NEXT · MISSION {n}", { n: S.mission }) : lt("TRY AGAIN"), b1.x + b1.w / 2, b1.y + 36, 26, b1.w - 20, "#1a1205", "center", 800, "Saira Condensed");
  rr(b2.x, b2.y, b2.w, b2.h, 14); ctx.strokeStyle = "rgba(255,255,255,.22)"; ctx.lineWidth = 1.5; ctx.stroke();
  const td = todo();
  fitText(lt("ARMORY"), b2.x + b2.w / 2, b2.y + (td && !won ? 28 : 36), 22, b2.w - 16, "#f2efe8", "center", 800, "Saira Condensed");
  if (td && !won) fitText(lt(td === 1 ? "{n} thing waiting" : "{n} things waiting", { n: td }), b2.x + b2.w / 2, b2.y + 52, 13, b2.w - 12, "#ffd36b", "center", 600);
  btns.push(b1, b2);
  ctx.restore();
  o.btns = btns.map((b) => ({ ...b, x: ox + b.x * k, y: oy + b.y * k, w: b.w * k, h: b.h * k }));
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

// ---------------------------------------------------------------- start menu (also the pause menu: Menu during a mission)
// drawn in a fixed design space (L.mk) over a dimmed, blurred copy of the range
let BLUR = null, mScroll = null, mDrag = null, M = {};
function buildBlur() {
  if (!ready(IMG.range) || !W) return;
  const c = BLUR || document.createElement("canvas"), s = 8;
  const F = L.F;
  c.width = Math.max(1, Math.round(F.w / s)); c.height = Math.max(1, Math.round(F.h / s));
  const g = c.getContext("2d"), R = META.range;
  g.fillStyle = "#15171b"; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = "high";
  g.drawImage(IMG.range, (L.img.ox - F.x) / s, (L.img.oy - F.y) / s, (R.w * L.img.s) / s, (R.h * L.img.s) / s);
  BLUR = c;
}
const menuOn = () => mode === "idle" || paused;
function toMenu(p) { const k = L.mk; return { x: (p.x - k.ox) / k.k, y: (p.y - k.oy) / k.k }; }
function mRect(id, x, y, w, h) { M[id] = { x, y, w, h }; return M[id]; }
function mBtn(r, label, sub, kind) {
  const primary = kind === "primary";
  ctx.save();
  if (primary) { ctx.shadowColor = "rgba(224,122,44,.35)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; }
  rr(r.x, r.y, r.w, r.h, primary ? 16 : 14);
  ctx.fillStyle = primary ? "#e07a2c" : "rgba(21,23,27,.82)"; ctx.fill();
  ctx.restore();
  if (!primary) { rr(r.x, r.y, r.w, r.h, 14); ctx.strokeStyle = kind === "gold" ? "rgba(255,211,107,.45)" : "rgba(255,255,255,.18)"; ctx.lineWidth = 1.5; ctx.stroke(); }
  return primary;
}
function drawMenuBg() {
  const F = L.F;
  if (BLUR) { ctx.imageSmoothingEnabled = true; ctx.drawImage(BLUR, F.x, F.y, F.w, F.h); }
  else { ctx.fillStyle = "#15171b"; ctx.fillRect(F.x, F.y, F.w, F.h); }
  const g = L.wide ? ctx.createLinearGradient(0, 0, W, 0) : ctx.createLinearGradient(0, 0, 0, H);
  if (L.wide) { g.addColorStop(0, "rgba(15,16,19,.93)"); g.addColorStop(0.46, "rgba(15,16,19,.62)"); g.addColorStop(1, "rgba(15,16,19,.3)"); }
  else { g.addColorStop(0, "rgba(15,16,19,.9)"); g.addColorStop(0.4, "rgba(15,16,19,.55)"); g.addColorStop(0.78, "rgba(15,16,19,.93)"); g.addColorStop(1, "rgba(15,16,19,.96)"); }
  ctx.fillStyle = g; ctx.fillRect(F.x, F.y, F.w, F.h);
}
function heroGun(cx, cy, w, ang) {
  const t = S.hand, im = img("g" + artOf(t)); if (!ready(im)) return;
  const h = (im.height / im.width) * w, now = performance.now() / 1000;
  const turn = 0.94 + 0.06 * Math.cos(now * 0.6), bob = Math.sin(now * 1.1) * 4;
  const glow = ctx.createRadialGradient(cx, cy + h * 0.55, 4, cx, cy + h * 0.55, w * 0.42);
  glow.addColorStop(0, "rgba(224,122,44,.3)"); glow.addColorStop(1, "rgba(224,122,44,0)");
  ctx.save(); ctx.translate(cx, cy + h * 0.55); ctx.scale(1, 0.16); ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 0, w * 0.42, 0, 7); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(cx, cy + bob); ctx.rotate(ang + Math.sin(now * 0.6) * 0.012); ctx.scale(turn, 1);
  ctx.shadowColor = "rgba(0,0,0,.55)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 26;
  ctx.drawImage(im, -w / 2, -h / 2, w, h);
  ctx.restore();
}
function gunCaption(x, y, size, center) {
  const t = S.hand, T = TIERS[t];
  ctx.font = `800 ${size}px 'Saira Condensed', system-ui`; const nw = ctx.measureText(T.name.toUpperCase()).width;
  const sub = L.wide ? (T.series ? SERIES[T.series].tag.trim() : "Field") + " · " + fmt(dps(t) * dmgMult()) + " dmg/s · " + lt("{n}-round mag", { n: magOf(t) }) : fmt(dps(t) * dmgMult()) + " dmg/s";
  ctx.font = `600 ${L.wide ? 17 : 13}px Saira, system-ui`; const sw = ctx.measureText(sub).width;
  const br = size * 0.45, total = br * 2 + 12 + nw + 14 + sw;
  let x0 = center ? x - total / 2 : x;
  ctx.beginPath(); ctx.arc(x0 + br, y, br, 0, 7); ctx.fillStyle = T.col; ctx.fill();
  const ring = SERIES[T.series].ring; if (ring) { ctx.lineWidth = 2.5; ctx.strokeStyle = ring; ctx.stroke(); }
  text(String(t), x0 + br, y + 1, br * 0.95, "#12140e", "center", 800, "Saira Condensed");
  text(T.name.toUpperCase(), x0 + br * 2 + 12, y + 2, size, "#f2efe8", "left", 800, "Saira Condensed");
  text(sub, x0 + br * 2 + 12 + nw + 14, y + 2, L.wide ? 17 : 13, "#a9a397", "left", 600);
}
function missionCard(m, x, y, w, h, small) {
  const next = m === S.mission, locked = m > S.mission, st = starsFor(m);
  rr(x, y, w, h, 14);
  ctx.fillStyle = next ? "rgba(224,122,44,.16)" : "rgba(21,23,27,.82)"; ctx.fill();
  ctx.strokeStyle = next ? "#e07a2c" : "rgba(255,255,255,.12)"; ctx.lineWidth = next ? 2 : 1; ctx.stroke();
  const ink = locked ? "#8d8a84" : "#f2efe8", nsz = small ? 24 : 28;
  const boss = m % 10 === 0;
  text(String(m), x + 14, y + 12 + nsz * 0.5, nsz, ink, "left", 800, "Saira Condensed");
  if (boss) text(lt("BOSS"), x + w - 12, y + 12 + nsz * 0.5, small ? 11 : 12, locked ? "#8d8a84" : "#e0b65c", "right", 700);
  const fs = small ? 11 : 13, mid = y + h * 0.56, bot = y + h - 16;
  if (locked) { icon("lock", x + 23, mid, 18, "#8d8a84"); fitText(lt("Beat {n} first", { n: m - 1 }), x + 14, bot, fs, w - 22, "#8d8a84", "left", 600); }
  else if (next) { text(lt("NEXT"), x + 14, mid, fs, "#e07a2c", "left", 700); fitText(lt("{n} crew", { n: missionPlan(m).length }) + " · +" + fmt(missionPay(m)), x + 14, bot, fs, w - 22, "#a9a397", "left", 600); }
  else {
    for (let i = 0; i < 3; i++) starIcon(x + 22 + i * 18, mid, 15, i < st);
    icon("replay", x + 21, bot, 14, "#a9a397"); fitText(lt("Replay") + " · +" + fmt(missionPay(m)), x + 32, bot, fs, w - 40, "#a9a397", "left", 600);
  }
}
function drawMenu() {
  if (!menuOn()) return;
  drawMenuBg();
  const mk = L.mk, wide = L.wide;
  M = { rowN: M.rowN };
  ctx.save(); ctx.translate(mk.ox, mk.oy); ctx.scale(mk.k, mk.k);
  const resume = paused, nextM = S.mission;
  if (wide) {
    text("GAMELAKE", 96, 80, 15, "#e07a2c", "left", 600);
    text("ARMORY", 92, 150, 112, "#f2efe8", "left", 800, "Saira Condensed");
    text("RANGE", 92, 247, 112, "#f2efe8", "left", 800, "Saira Condensed");
    fitText(lt("Clear the range, earn coins, and turn"), 96, 318, 20, 470, "#a9a397", "left", 400);
    fitText(lt("two of a gun into a better one."), 96, 346, 20, 470, "#a9a397", "left", 400);
    const pb = mRect("play", 96, 390, 440, 96); mBtn(pb, "", "", "primary");
    icon(resume ? "play" : "play", pb.x + 46, pb.y + 48, 34, "#1a1205", 2.6);
    fitText(lt(resume ? "RESUME" : "PLAY"), pb.x + 84, pb.y + 38, 42, pb.w - 100, "#1a1205", "left", 800, "Saira Condensed");
    fitText(resume ? lt("Mission {n}", { n: curM }) + " · " + lt("{a} of {b} down", { a: run ? run.kills : 0, b: total }) : lt(nextM % 10 === 0 ? "Boss mission {n}" : "Mission {n}", { n: nextM }) + " · " + lt("{n} crew", { n: missionPlan(nextM).length }), pb.x + 84, pb.y + 70, 16, pb.w - 100, "#1a1205", "left", 600);
    const ab = mRect("arm", 96, 504, 213, 64), sb = mRect("box", 323, 504, 213, 64);
    mBtn(ab); fitText(lt("ARMORY"), ab.x + ab.w / 2, ab.y + 33, 24, ab.w - 20, "#f2efe8", "center", 800, "Saira Condensed");
    badge(ab.x + ab.w - 2, ab.y + 2, todo());
    const rdy = boxReady(); mBtn(sb, "", "", "gold");
    icon("crate", sb.x + 44, sb.y + 32, 24, "#ffd36b");
    fitText(rdy ? lt("SUPPLY READY") : lt("SUPPLY") + " " + clock((S.crateAt - Date.now()) / 1000), sb.x + 62, sb.y + 33, 22, sb.w - 72, rdy ? "#ffd36b" : "#c2ad85", "left", 800, "Saira Condensed");
    heroGun(1120, 250, 820, -0.07);
    gunCaption(1120, 470, 46, true);
    if (online && !resume) { const cb = mRect("duel", 96, 580, 440, 44); mBtn(cb); icon("target", cb.x + 30, cb.y + 22, 20, "#ffd36b"); fitText(lt("CHALLENGE A FRIEND"), cb.x + 52, cb.y + 23, 20, cb.w - 70, "#f2efe8", "left", 800, "Saira Condensed"); }
    // missions
    text(lt("MISSIONS"), 96, 644, 22, "#f2efe8", "left", 800, "Saira Condensed");
    let got = 0; for (let m = 1; m < S.mission; m++) got += starsFor(m);
    fitText(lt("Replay any cleared mission for coins · {a} of {b} stars", { a: got, b: (S.mission - 1) * 3 }), 212, 645, 15, 1600 - 212 - 96, "#a9a397", "left", 600);
    missionRow(96, 668, 1504 - 96, 150, 124, 14, false);
    if (resume) { const xb = mRect("x", 1600 - 40 - 56, 28, 56, 56); rr(xb.x, xb.y, xb.w, xb.h, 14); ctx.fillStyle = "rgba(21,23,27,.82)"; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.lineWidth = 1.5; ctx.stroke(); icon("x", xb.x + 28, xb.y + 28, 26, "#f2efe8", 2.4); }
  } else {
    text("GAMELAKE", 195, 46, 12, "#e07a2c", "center", 600);
    fitText("ARMORY RANGE", 195, 92, 64, 354, "#f2efe8", "center", 800, "Saira Condensed");
    heroGun(195, 228, 360, -0.08);
    gunCaption(195, 330, 30, true);
    const pb = mRect("play", 18, 400, 354, 84); mBtn(pb, "", "", "primary");
    ctx.font = "800 36px 'Saira Condensed'"; const lw = ctx.measureText(lt(resume ? "RESUME" : "PLAY")).width;
    const sub = resume ? lt("Mission {n}", { n: curM }) + " · " + lt("{a} of {b}", { a: run ? run.kills : 0, b: total }) : lt("Mission {n}", { n: nextM }) + " · " + lt("{n} crew", { n: missionPlan(nextM).length });
    ctx.font = "600 14px Saira"; const sw2 = Math.max(lw, ctx.measureText(sub).width);
    const gx = pb.x + pb.w / 2 - (40 + sw2) / 2;
    icon("play", gx + 14, pb.y + 42, 28, "#1a1205", 2.6);
    fitText(lt(resume ? "RESUME" : "PLAY"), gx + 40, pb.y + 34, 36, pb.x + pb.w - gx - 52, "#1a1205", "left", 800, "Saira Condensed");
    fitText(sub, gx + 40, pb.y + 62, 14, pb.x + pb.w - gx - 52, "#1a1205", "left", 600);
    const ab = mRect("arm", 18, 498, 171, 56), sb = mRect("box", 201, 498, 171, 56);
    mBtn(ab); fitText(lt("ARMORY"), ab.x + ab.w / 2, ab.y + 29, 21, ab.w - 16, "#f2efe8", "center", 800, "Saira Condensed"); badge(ab.x + ab.w - 2, ab.y + 2, todo());
    const rdy = boxReady(); mBtn(sb, "", "", "gold"); icon("crate", sb.x + 36, sb.y + 28, 20, "#ffd36b");
    fitText(rdy ? lt("SUPPLY") : clock((S.crateAt - Date.now()) / 1000), sb.x + 54, sb.y + 29, 19, sb.w - 62, rdy ? "#ffd36b" : "#c2ad85", "left", 800, "Saira Condensed");
    text(lt("MISSIONS"), 18, 610, 19, "#f2efe8", "left", 800, "Saira Condensed");
    if (online && !resume) { const cb = mRect("duel", 200, 592, 172, 34); mBtn(cb); icon("target", cb.x + 18, cb.y + 17, 15, "#ffd36b"); fitText(lt("CHALLENGE"), cb.x + 32, cb.y + 18, 15, cb.w - 42, "#f2efe8", "left", 800, "Saira Condensed"); }
    missionRow(18, 630, 354, 118, 110, 10, true);
    if (resume) { const xb = mRect("x", 390 - 18 - 44, 22, 44, 44); rr(xb.x, xb.y, xb.w, xb.h, 12); ctx.fillStyle = "rgba(21,23,27,.82)"; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.lineWidth = 1.5; ctx.stroke(); icon("x", xb.x + 22, xb.y + 22, 22, "#f2efe8", 2.4); }
  }
  ctx.restore();
}
function badge(cx, cy, k) {
  if (!k) return;
  ctx.beginPath(); ctx.arc(cx, cy, 13, 0, 7); ctx.fillStyle = "#15171b"; ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, 11, 0, 7); ctx.fillStyle = "#e5534b"; ctx.fill();
  text(String(k), cx, cy + 1, 13, "#fff", "center", 800, "Saira Condensed");
}
// cleared missions, the next one, and one locked: a row that drags (and wheels) sideways
function missionRow(x, y, vw, cw, ch, gap, small) {
  const n = S.mission + 1, full = n * (cw + gap) - gap, max = Math.max(0, full - vw);
  if (mScroll === null || M.rowN !== n) mScroll = max; // open on the newest
  M.rowN = n;
  mScroll = Math.max(0, Math.min(max, mScroll));
  M.row = { x, y, w: vw, h: ch, cw, gap, n, max };
  ctx.save(); ctx.beginPath(); ctx.rect(x - 4, y - 4, vw + 8, ch + 8); ctx.clip();
  for (let i = 0; i < n; i++) {
    const cx = x + i * (cw + gap) - mScroll;
    if (cx + cw < x - 4 || cx > x + vw + 4) continue;
    missionCard(i + 1, cx, y, cw, ch, small);
  }
  ctx.restore();
  // fades at the edges show there's more to drag to
  if (mScroll > 1) { const g = ctx.createLinearGradient(x - 4, 0, x + 40, 0); g.addColorStop(0, "rgba(15,16,19,.95)"); g.addColorStop(1, "rgba(15,16,19,0)"); ctx.fillStyle = g; ctx.fillRect(x - 4, y - 4, 44, ch + 8); }
  if (mScroll < max - 1) { const g = ctx.createLinearGradient(x + vw + 4, 0, x + vw - 40, 0); g.addColorStop(0, "rgba(15,16,19,.95)"); g.addColorStop(1, "rgba(15,16,19,0)"); ctx.fillStyle = g; ctx.fillRect(x + vw - 40, y - 4, 44, ch + 8); }
}
function menuDown(p) {
  const q = toMenu(p);
  if (inR(q, M.x)) { paused = false; SFX.click(); return true; }
  if (inR(q, M.play)) { SFX.click(); if (paused) paused = false; else startMission(S.mission); return true; }
  if (inR(q, M.arm)) { toggleArmory(true); return true; }
  if (inR(q, M.box)) { openBox(); return true; }
  if (inR(q, M.duel)) { SFX.click(); post({ armory: "challenge" }); return true; }
  if (inR(q, M.row)) { mDrag = { x0: q.x, s0: mScroll, moved: false }; return true; }
  return false;
}
function menuMove(p) {
  if (!mDrag) return;
  const q = toMenu(p);
  if (Math.abs(q.x - mDrag.x0) > 8) mDrag.moved = true;
  if (mDrag.moved) mScroll = mDrag.s0 - (q.x - mDrag.x0);
}
function menuUp(p) {
  if (!mDrag) return;
  const d = mDrag; mDrag = null;
  if (d.moved || !p) return;
  const q = toMenu(p), R = M.row;
  const i = Math.floor((q.x - R.x + mScroll) / (R.cw + R.gap)), within = (q.x - R.x + mScroll) % (R.cw + R.gap) <= R.cw;
  const m = i + 1;
  if (!within || m < 1 || m > S.mission) { if (m === S.mission + 1) toastMsg(lt("Clear mission {n} first", { n: S.mission })); return; }
  SFX.click();
  if (paused) { paused = false; mode = "idle"; enemies = []; }
  startMission(m);
}

// ---------------------------------------------------------------- loop
let last = performance.now(), dtDraw = 0;
function frame(now) {
  const rdt = Math.min(0.05, (now - last) / 1000); last = now; dtDraw = rdt;
  const dt = slowT > 0 ? rdt * SLOW_K : rdt; slowT = Math.max(0, slowT - rdt); // a one-shot kill slows the range for a moment
  if (!overlay || overlay.k !== "unlock") update(dt);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, cv.width, cv.height);
  base();
  if (menuOn()) drawMenu(); else { drawRange(); drawPrompt(); }
  drawDock();
  drawPanel();
  drawTop();
  for (const f of floaters) if (f.panel && panelOn()) { ctx.globalAlpha = 1 - f.t / 0.9; text(f.txt, f.x, f.y - f.t * 30, 15, f.col, "center", 800, "Saira Condensed"); ctx.globalAlpha = 1; }
  drawToast();
  drawOverlay();
  drawGuide(dtDraw);
  drawSoundCard();
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------- start
(async () => {
  if (LANG !== "en") { try { WORDS = (await import("./l/" + LANG + ".js")).default || {}; } catch { /* English */ } }
  await loadAll();
  if (document.fonts) { try { await Promise.race([document.fonts.load("800 20px 'Saira Condensed'"), new Promise((r) => setTimeout(r, 1500))]); } catch { /* system font */ } }
  $("load").remove();
  layout();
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
  if (TEST || window.__GL_TEST__ || framedTest) window.__ar = { setCross(x, y) { cross = { x, y, on: true }; }, get cross() { return cross; }, guide: G, scope() { scopeT = SCOPE_S * 0.5; }, stampAt(x, y) { stamp = { t: 0.2, x, y }; }, reload: reloadPress, get st() { return { mag, relT, relDur, jamT, boost, streak, paused, curM, total, tab, run, scopeT, slowT, coins: S.coins }; }, pause(v) { paused = v; }, tab(v) { tab = v; }, buyAmmo, end: endMission, S, box: (e) => box(e), proj, rect: () => L, gun: () => gunPose(), get mode() { return mode; }, get enemies() { return enemies; }, start: startMission, winNow() { plan = []; enemies.forEach((e) => { e.st = "die"; e.t = 2; }); }, give(t) { const i = emptySlot(); if (i >= 0) S.rack[i] = t; }, coins(n) { S.coins = n; }, get overlay() { return overlay; }, close() { overlay = null; }, sheet(v) { sheet = v; }, boxNow() { S.crateAt = 0; } };
  requestAnimationFrame(frame);
})();
