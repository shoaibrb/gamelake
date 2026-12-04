// Penalty Shootout (3D): vs Hops, and online 1v1 through the table (tables/src/plugins/penalty.ts). The engine (flight, keeper
// reach, bots, rules) is ../engine.ts, shared with the table. Everything here draws into one root element given by the page.
import * as THREE from "three";
import {
  BALL_R, GOAL_H, GOAL_W, SPOT, KICKS_EACH,
  botKeeper, botShooter, clampShot, diveSeconds, emptyHist, fly, goalsOf, isSudden, isTopCorner, kmhOf, newMatch, peekShot, pushHist,
  readRun, rng, shooterOf, starsOf, statsOf, windFor, winnerOf, zoneOf,
  type BotKick, type Dive, type Flight, type Hist, type Kick, type Level, type Match, type RunUp, type Shot,
} from "../engine";
import { Actor, FPS } from "./actor";
import { buildStadium, netOpen, BOARDS } from "./stadium";
import { sound } from "./audio";
import { makeBall } from "./ball";
import { hud, fill } from "./hud";
import type { PenaltyText } from "../strings";
import type { Tier } from "../../shared/gpuTier";
import { quietShaders, releaseGL } from "../../shared/gl";
import { AUDIO_EVENT } from "../../shared/sfx";

/** What the page hands the game: the table, and the frame's buttons. */
export type Host = {
  /** The page's language. */
  t: PenaltyText;
  /** What Hops says when tapped in an online match (HopChip's NO_HELP). */
  noHelp: string;
  /** Graphics level picked before play (gpuTier.ts): 0 budget phones, 1 medium, 2 full. */
  tier: Tier;
  /** Online: send a message to the table ({ shot, n } / { dive, e, n }). */
  send: (m: unknown) => void;
  /** Online: a table time (ms) as this page's Date.now() time. */
  local: (ms: number) => number;
  /** The bar's full-screen button. */
  full: () => void;
  /** The bar's menu button: back to the page's start card. */
  menu: () => void;
  /** Models in and every shader compiled: Kick off can play. */
  ready: () => void;
  /** A match against Hops ended. */
  ended: (e: EndInfo) => void;
  /** The frame time was too slow for this level: the next visit starts one lower. */
  slow: () => void;
};
/** What the page's end card shows after a match against Hops. */
export type EndInfo = {
  won: boolean;
  level: Level;
  goals: [number, number];
  stars: number;
  sudden: boolean;
  /** each side's kicks in order: true = scored */
  kicks: [boolean[], boolean[]];
  stats: { goals: number; taken: number; saves: number; corners: number; fastest: number };
  teach: boolean;
};
/** The table's view of the match (tables/src/plugins/penalty.ts `view`). */
export type OnlineView = {
  first: 0 | 1; kicks: Match["kicks"]; phase: "aim" | "run" | "after"; you: 0 | 1; n: number; until: number; strikeAt: number;
  run: RunUp; shot: Shot | null; over: boolean;
};
export type PenaltyApi = {
  /** The table's view (null = not online), the other player's name and the round number (a rematch is a new round). */
  online: (v: OnlineView | null, them: string, round: number) => void;
  /** A message from the table for this seat alone: the keeper's dive (to the shooter) or the shot (to the keeper, just before the strike). */
  live: (d: unknown) => void;
  /** Back to the start card's camera (the page shows its card). */
  menu: () => void;
  /** Kick off a match against Hops. */
  start: (l: Level) => void;
  /** Hold the match still (the start card is over it, opened from Menu). */
  pause: (v: boolean) => void;
  destroy: () => void;
};

/** Text people typed (a player's name) before it goes into markup. */
const esc = (t: string) => t.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function mountPenalty(root: HTMLElement, host: Host): PenaltyApi {
const t = host.t;
root.innerHTML = hud(t);
// ---------- world ----------
/** Engine x is the shooter's right; seen from behind the kicker that is screen right, which is world -x here. */
const W = (ex: number, ey: number, ez: number, v = new THREE.Vector3()) => v.set(-ex, ey, ez);

const canvas = root.querySelector("[data-pk=c]") as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
quietShaders(renderer);
// speed budgets: phones draw at ≤ 1.5× with plain PCF shadows (soft shadows cost the most per pixel)
// the graphics level is picked before play (host.tier): 0 = no shadows at 1×, 1 = plain shadows at ≤ 1.5×, 2 = soft shadows at ≤ 2×
const phone = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 600;
const tier = host.tier;
let ratio = Math.min(window.devicePixelRatio, tier === 0 ? 1 : tier === 1 || phone ? 1.5 : 2);
renderer.setPixelRatio(ratio);
renderer.shadowMap.enabled = tier > 0;
renderer.shadowMap.type = tier < 2 || phone ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 400);
const { net, stands } = buildStadium(scene, phone || tier < 2, t.title);
// debug switches for measuring what costs frame time
const QS = new URLSearchParams(location.search);
if (QS.has("noshadow")) renderer.shadowMap.enabled = false;
if (QS.has("nocrowd")) stands.group.visible = false;

// ball
const ball = makeBall(BALL_R);
scene.add(ball);
const BALL_SPOT = W(0, BALL_R, -SPOT);

// a trail behind the ball, so you can follow it from either end
const TRAIL = 22;
const trailPos = new Float32Array(TRAIL * 3);
const trailGeo = new THREE.BufferGeometry();
trailGeo.setAttribute("position", new THREE.BufferAttribute(trailPos, 3));
const trailCol = new Float32Array(TRAIL * 3);
for (let i = 0; i < TRAIL; i++) { const k = 1 - i / TRAIL; trailCol.set([1 * k, 0.71 * k, 0.28 * k], i * 3); }
trailGeo.setAttribute("color", new THREE.BufferAttribute(trailCol, 3));
const trail = new THREE.Line(trailGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
trail.frustumCulled = false;
trail.visible = false;
scene.add(trail);
function pushTrail() {
  trailPos.copyWithin(3, 0, (TRAIL - 1) * 3);
  trailPos[0] = ball.position.x; trailPos[1] = ball.position.y; trailPos[2] = ball.position.z;
  trailGeo.attributes.position.needsUpdate = true;
}
function clearTrail() { for (let i = 0; i < TRAIL; i++) trailPos.set([BALL_SPOT.x, BALL_SPOT.y, BALL_SPOT.z], i * 3); trailGeo.attributes.position.needsUpdate = true; }

// a ring on the goal mouth: where your shot is going, or where you'll dive
const ring = new THREE.Mesh(new THREE.RingGeometry(0.26, 0.34, 40), new THREE.MeshBasicMaterial({ color: 0xffb547, transparent: true, opacity: 0.95, depthTest: false, side: THREE.DoubleSide }));
ring.renderOrder = 10;
ring.visible = false;
scene.add(ring);
function showRing(ex: number, ey: number) { W(ex, ey, 0.05, ring.position); ring.visible = true; }

// ---------- UI ----------
const $ = (id: string) => root.querySelector(`[data-pk="${id}"]`) as HTMLElement;
const ui = {
  load: $("load"), hud: $("hud"), banner: $("banner"), hint: $("hint"), phase: $("phase"),
  gauge: $("gauge"), pw: $("pw"), cu: $("cu"), pwT: $("pwT"), cuT: $("cuT"),
  sYou: $("sYou"), sHops: $("sHops"), dYou: $("dYou"), dHops: $("dHops"), wind: $("wind"), bubble: $("bubble"),
  nThem: $("nThem"), wThem: $("wThem"),
  chip: $("chip") as HTMLButtonElement, teach: $("teach") as HTMLButtonElement,
};

const store = { get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
let level: Level = (store.get("gl-penalty-level") as Level) || "normal";
void store;
// Shoaib, 22 Nov 2026: no kit picker. You play in white (no. 11), the other side (Hops or your opponent) in black (no. 7);
// keepers always wear 1.
const KIT_YOU = 0xf2f3f5, KIT_THEM = 0x17191e;
const KEEPER_YOU = 0x18c08a, KEEPER_HOPS = 0xffd23f;

// ---------- state ----------
let kicker!: Actor, keeper!: Actor;
let match: Match = newMatch(0);
let rand = rng(Date.now() & 0xffff);
let seed = 1;
let hist: Hist = emptyHist(); // your shots, as the keeper bot remembers them
let keeperSides: number[] = []; // sides you dived to, as the kicker bot remembers them
type Phase = "menu" | "aim" | "run" | "flight" | "after" | "end" | "watch" | "wait" | "waitnext";
let phase: Phase = "menu";
let clock = 0; // game seconds
let slow = 1; // time scale (slow motion near the goal)
let chip = false;
let shot: Shot | null = null;
let dive: Dive | null = null;
let bk: BotKick | null = null;
let flight: Flight | null = null;
let strikeAt = 0; // clock time of the strike
let strikeDue = 0; // clock time the kicker's foot meets the ball
let peeked = false;
let wind = 0;
let ballPhase: "spot" | "fly" | "free" = "spot";
const bv = new THREE.Vector3(); // ball velocity after the goal line
let resolved = false;
let afterAt = 0;
let keeperDive: null | { start: number; reach: number; speed: number; from: number; fr: number; name: string; base: THREE.Vector3; off: THREE.Vector3; at: number } = null;
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
const camPosT = new THREE.Vector3(), camLookT = new THREE.Vector3();
let teachUsed = false;
let camFixed = false, frozen = false;
let meShoot = true; // who shoots this kick (fixed for the kick, while match.kicks grows on resolve)
// online: the table's view, the kick being played here (its index) and whether its run-up has started
let ol: OnlineView | null = null;
let olRound = -1;
let olKick = -1;
let olRan = false;
let waitShot = false; // online keeper: the strike came before the shot did (it flies from the strike when it arrives)
let olDue = 0; // online: the game-clock time of the table's strike
/** Online timings for the tests (wall ms): run-up start, strike, dives sent and received, results. */
const olLog: Record<string, unknown>[] = [];
let them = t.hops;

const youShoot = () => shooterOf(match, match.kicks.length) === 0;

// ---------- placing ----------
const KICK = { name: "kick", contact: 18.5 };
const PASS = { name: "pass", contact: 11.5 };

/** Put the kicker so his foot meets the ball at the contact frame (turned `yaw` round the ball for the run-up angle). */
function placeKicker(c: { name: string; contact: number }, yaw: number) {
  kicker.root.position.set(0, 0, 0);
  kicker.root.rotation.set(0, yaw, 0);
  kicker.root.scale.set(1, 1, 1);
  const act = kicker.actions[c.name];
  for (const a of Object.values(kicker.actions)) a.stop();
  act.reset().play();
  act.time = c.contact / FPS;
  kicker.mixer.update(0);
  kicker.root.updateMatrixWorld(true);
  const foot = new THREE.Vector3();
  kicker.foot.getWorldPosition(foot);
  // the ball sits just ahead of the foot
  const ahead = new THREE.Vector3(0, 0, 0.12).applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  kicker.root.position.set(BALL_SPOT.x - foot.x - ahead.x, 0, BALL_SPOT.z - foot.z - ahead.z);
  act.stop();
  kicker.cur = "";
  kicker.play("idle", { loop: true, fade: 0 });
}

function placeKeeper() {
  keeper.root.position.set(0, 0, 0.2);
  keeper.root.rotation.set(0, Math.PI, 0);
  keeper.root.scale.set(1, 1, 1);
  for (const a of Object.values(keeper.actions)) a.stop();
  keeper.cur = "";
  keeper.play("idle", { loop: true, fade: 0 });
  keeperDive = null;
}

function resetBall() {
  ball.position.copy(BALL_SPOT);
  ball.rotation.set(0, 0, 0);
  ballPhase = "spot";
}

// ---------- keeper dives ----------
/** Clips and the side of the goal each one goes to on its own (world +x = the keeper's right). */
const DIVES: Record<string, { side: number; from: number }> = {
  dive: { side: 1, from: 4 }, dive_low: { side: -1, from: 4 }, block: { side: 1, from: 2 }, jump: { side: 0, from: 2 }, catch: { side: 0, from: 0 }, scoop: { side: 0, from: 0 },
};

/**
 * Dive so the hands reach engine point (ax, ay) on the line at clock time `reachAt`, having set off at `start` (which may be in the
 * past: then the clip picks up where it would be by now). The clip follows the point: high dive for a high ball, low for a low one.
 */
function startDive(ax: number, ay: number, start: number, reachAt: number) {
  const tx = -ax, ty = ay; // world
  const side = Math.abs(tx) > 1.1 ? Math.sign(tx) : 0;
  const high = ty > 1.2;
  // straight at him: a jump for a high ball, a chest catch, a block at the knees, and a scoop for one along the ground
  const name = side === 0 ? (ty > 1.6 ? "jump" : ty > 0.6 ? "catch" : ty > 0.32 ? "block" : "scoop") : high ? "dive" : "dive_low";
  const spec = DIVES[name];
  const want = side === 0 ? (spec.side || 1) * (tx >= 0 ? 1 : -1) : side;
  placeKeeper();
  keeper.root.scale.x = spec.side !== 0 && want !== spec.side ? -1 : 1;
  // the clip frame whose hands come closest to the point, and how far off it is
  const target = new THREE.Vector3(tx, ty, 0);
  const end = Math.round(keeper.actions[name].getClip().duration * FPS);
  let best = spec.from + 10, bd = Infinity, bh = new THREE.Vector3();
  for (let f = spec.from + 8; f < end - 4; f += 2) {
    const h = keeper.handsAt(name, f);
    // closest to the point, and early: a frame a second later has to be worth 0.25 m
    const dd = Math.hypot(h.x - tx, (h.y - ty) * 1.2) + 0.0083 * (f - spec.from);
    if (dd < bd) { bd = dd; best = f; bh = h; }
  }
  const off = target.clone().sub(bh);
  // the clips leap 1–2 m off the line towards the kicker; pull him back so his hands meet the ball on the line
  off.z = THREE.MathUtils.clamp(-0.2 - bh.z, -0.5, 2.0);
  const reach = Math.hypot(off.x, off.y);
  if (reach > 1.4) { off.x *= 1.4 / reach; off.y *= 1.4 / reach; }
  const T = Math.max(0.2, reachAt - start);
  const speed = THREE.MathUtils.clamp((best - spec.from) / FPS / T, 0.5, 3.6);
  const late = Math.max(0, clock - start);
  keeper.play(name, { from: Math.min(best, spec.from + late * speed * FPS), speed, fade: late > 0 ? 0.03 : 0.06 });
  keeperDive = { start, reach: start + T, speed, from: spec.from, fr: best, name, base: keeper.root.position.clone(), off, at: 0 };
}

/**
 * Once the shot and the dive are both known, the engine decides, and the dive is aimed from its answer, so the picture never
 * disagrees with the result: a save puts the hands on the ball as it reaches the line; a goal keeps them visibly off it.
 */
let pendingDive: null | { ax: number; ay: number; start: number; reachAt: number } = null;
function planDive() {
  if (!shot || !dive || !strikeAt) return;
  const res = fly(shot, dive, wind).res;
  const start = strikeAt + dive.at / 1000;
  let ax = dive.x, ay = dive.y, reachAt = start + diveSeconds(dive);
  if (res.out === "saved") {
    ax = res.bx; ay = res.by; reachAt = strikeAt + res.tb;
  } else if (res.out === "goal") {
    const dx = ax - res.bx, dy = ay - res.by, dd = Math.hypot(dx, dy);
    if (dd < 0.9) {
      const ux = dd < 1e-3 ? -(Math.sign(res.bx) || 1) : dx / dd, uy = dd < 1e-3 ? 0 : dy / dd;
      ax = res.bx + ux * 0.9; ay = THREE.MathUtils.clamp(res.by + uy * 0.9, 0.1, 2.6);
    }
  }
  if (start > clock) { pendingDive = { ax, ay, start, reachAt }; return; }
  pendingDive = null;
  startDive(ax, ay, start, reachAt);
}

function stepKeeperDive() {
  if (!keeperDive) return;
  const k = keeperDive;
  const p = THREE.MathUtils.clamp((clock - k.start) / (k.reach - k.start), 0, 1);
  const e = p * p * (3 - 2 * p);
  // the sideways/back offset stays (he lands where he dived); the lift that helps a high reach only lasts round the reach and
  // fades out over the landing, so he never ends up standing in the air
  const after = Math.max(0, clock - k.reach);
  const lift = Math.max(0, k.off.y * 0.6) * e * Math.max(0, 1 - after / 0.35);
  keeper.root.position.set(k.base.x + k.off.x * e, lift, k.base.z + k.off.z * e);
  const act = keeper.actions[k.name];
  if (clock > k.reach && act.timeScale > 1) act.timeScale = 0.9;
}

// ---------- kicks ----------
/** A broadcast cut between ends: no gliding through the goal. */
function cut() { camPos.copy(camPosT); camLook.copy(camLookT); }

function nextKick() {
  const i = match.kicks.length;
  wind = ol ? 0 : windFor(seed, i, level);
  ui.wind.style.display = wind ? "" : "none";
  // wind pushes towards engine +x: screen right from behind the kicker, screen left from behind the goal
  const right = (wind > 0) === youShoot();
  if (wind) ui.wind.innerHTML = `${t.wind} <b>${right ? "▶" : "◀"}</b> ${Math.abs(wind).toFixed(1)}`;
  resetBall();
  placeKeeper();
  clearTrail();
  trail.visible = false;
  ring.visible = false;
  ui.gauge.classList.remove("show");
  shot = null; dive = null; bk = null; flight = null; peeked = false; resolved = false; slow = 1; teachUsed = false;
  pendingDive = null; strikeDue = 0; strikeAt = 0; held = false; inNet = false; meShoot = youShoot();
  ui.banner.className = "banner";
  bubble("");
  const you = youShoot();
  // numbers: you wear 10 and 1 in goal; Hops wears 7 and 12
  kicker.setKit(you ? KIT_YOU : KIT_THEM, you ? 11 : 7);
  keeper.setKit(you ? KEEPER_HOPS : KEEPER_YOU, 1);
  ui.phase.textContent = (isSudden(match) ? `${t.sudden} · ` : "") + (you ? t.yourKick : t.inGoal);
  ui.chip.style.display = you ? "" : "none";
  phase = you ? "aim" : "run";
  resize();
  ui.teach.disabled = false;
  if (ol) { setupOnline(you); return; }
  if (you) {
    placeKicker(KICK, 0);
    phase = "aim";
    ui.hint.textContent = level === "easy" ? t.hintShootEasy : t.hintShoot;
    camPosT.set(0, 1.7, -17.4); camLookT.set(0, 1.25, -1);
    netOpen(net, false);
    stands.fence.visible = true;
    cut();
  } else {
    // Hops runs up: the run-up angle and pace are his tells
    bk = botShooter(level, keeperSides, rand);
    // he starts wide on the side away from where it goes (run.side + = engine +x); usually honest, sometimes a bluff
    const yaw = -bk.run.side * 0.42;
    const clip = bk.shot.chip || bk.shot.power < 0.3 ? PASS : KICK;
    placeKicker(clip, yaw);
    phase = "run";
    const speed = 0.82 + bk.run.pace * 0.38;
    ui.hint.textContent = t.hintKeep;
    // high behind the goal, over the bar, with the net's back and roof hidden: the whole mouth and the kicker in view
    keepCam();
    netOpen(net, true);
    stands.fence.visible = false; // the camera sits behind it
    cut();
    sound.crowd(0.35);
    // a beat to read him, then the run-up
    const go = clock + 0.9;
    pending = () => {
      if (clock < go) return false;
      kicker.play(clip.name, { speed, fade: 0.12 });
      strikeDue = clock + clip.contact / FPS / speed;
      sound.crowd(0.75);
      return true;
    };
  }
}
let pending: null | (() => boolean) = null;

/** Your shot leaves your swipe: the kicker runs up, the strike comes at the contact frame. */
let aimDbg: unknown = null;
function takeShot(s: Shot) {
  shot = clampShot(s);
  hist = pushHist(hist, shot);
 
  const clip = shot.chip || shot.power < 0.28 ? PASS : KICK;
  placeKicker(clip, 0);
  kicker.play(clip.name, { fade: 0.1 });
  strikeDue = clock + clip.contact / FPS;
  phase = "run";
  ui.hint.textContent = "";
  sound.crowd(0.8);
}

function strike(due = clock) {
  strikeAt = due;
  ui.hint.textContent = "";
  if (ol) {
    if (!shot) { waitShot = true; phase = "flight"; return; } // in goal, the shot not here yet: it flies from the strike when it comes
  } else if (youShoot()) {
    dive = botKeeper(level, shot!, hist, rand);
    planDive();
  } else {
    if (dive && dive.at < -120) {
      peeked = true;
      bk = peekShot(level, bk!, dive, rand);
    }
    shot = bk!.shot;
    planDive(); // you dived early: re-aim from the result
  }
  launch();
}
function launch() {
  waitShot = false;
  planDive();
  flight = fly(shot!, dive ?? { x: 0, y: 1, at: 2000 }, wind);
  ballPhase = "fly";
  clearTrail();
  trail.visible = true;
  sound.kick(shot!.power);
  phase = "flight";
}

/** The ball crossed the goal line: judge with the dive as it is now (yours may have come after the strike). */
let lastCheck: unknown = null;
let held = false; // the keeper caught it: the ball stays in his hands
function resolve() {
  resolved = true;
  { const h = keeper.handsWorld(); const fr = fly(shot!, dive ?? { x: 0, y: 1, at: 2000 }, wind).res; const bw = W(fr.bx, fr.by, 0);
    lastCheck = { hands: h.toArray().map((v) => +v.toFixed(2)), ball: bw.toArray().map((v) => +v.toFixed(2)), dist: +Math.hypot(h.x - bw.x, h.y - bw.y).toFixed(2),
      clip: keeperDive?.name, late: keeperDive ? +(clock - keeperDive.reach).toFixed(2) : null, dive: dive && [dive.x, dive.y, dive.at].map((v) => +v.toFixed(2)), you: meShoot }; }
  const d = dive ?? { x: 0, y: 1, at: 2000 };
  flight = fly(shot!, d, wind);
  const r = flight.res;
  (lastCheck as { out?: string }).out = r.out;
  if (ol) olLog.push({ ev: "resolve", k: olKick, out: r.out, dive: !!dive, wall: Date.now() });
  match = { ...match, kicks: [...match.kicks, { shot: shot!, dive: d, wind, res: r }] };
  const shooter = shooterOf(match, match.kicks.length - 1);
  if (shooter === 1) keeperSides = [...keeperSides, d.x < -1.2 ? -1 : d.x > 1.2 ? 1 : 0].slice(-8);
  // the ball after the line
  const n = flight.pts.length;
  // the last point is the crossing; the sample before it may already be past the line (it's taken first), so use the last
  // sample still in front of the line, or the speed comes out backwards (goals bounced out, saves flew off)
  const [t1, x1, y1, z1] = flight.pts.slice(n - 4);
  let j = n - 8;
  while (j > 0 && (flight.pts[j] >= t1 - 1e-4 || flight.pts[j + 3] >= 0)) j -= 4;
  const [t0, x0, y0, z0] = flight.pts.slice(j, j + 4);
  const dt = Math.max(1e-3, t1 - t0);
  W((x1 - x0) / dt, (y1 - y0) / dt, (z1 - z0) / dt, bv);
  W(x1, y1, z1, ball.position);
  ballPhase = "free";
  const out = r.out;
  if (out === "goal") { slow = 0.32; netOpen(net, false); }
  ring.visible = false;
  if (out === "saved") {
    // at the body or not too hard: he holds it. Hard into the corner: parried wide, round the post
    const atBody = keeperDive ? ["catch", "jump", "block"].includes(keeperDive.name) : true;
    held = atBody ? r.kmh < 120 : r.kmh < 96;
    if (!held) {
      // pushed away wide of the post and back out a little; it dies on the turf in a few metres
      const side = Math.sign(ball.position.x) || 1;
      bv.set(side * (1.6 + Math.random() * 1.6), 0.8 + Math.random() * 1.2, -(1.0 + Math.random() * 1.6));
    } else bv.set(0, 0, 0);
    sound.glove();
    slow = 0.35;
  }
  if (out === "post") { bv.x = -bv.x * 0.5 - Math.sign(ball.position.x) * 3; bv.z = -Math.abs(bv.z) * 0.45; sound.post(); }
  if (out === "bar") { bv.y = -Math.abs(bv.y) - 2; bv.z = -Math.abs(bv.z) * 0.35; sound.post(); }
  afterAt = clock;
  showResult();
}

/** The ball after the goal line: gravity, the turf, the net as a box it can't leave, and the boards round the arena. */
let inNet = false;
const NET_D = 1.75, NET_HW = GOAL_W / 2 - BALL_R, NET_H = GOAL_H - BALL_R;
function stepBall(dt: number) {
  const steps = Math.ceil(dt / 0.005);
  const h = dt / steps;
  const p = ball.position;
  for (let i = 0; i < steps; i++) {
    bv.y -= 9.81 * h;
    p.addScaledVector(bv, h);
    // inside the goal (behind the line, between the posts): the net holds it
    if (inNet || (p.z > 0.05 && Math.abs(p.x) < NET_HW + 0.2 && p.y < GOAL_H + 0.1)) {
      inNet = inNet || flight?.res.out === "goal";
      if (p.z > NET_D && bv.z > 0) { net.hit(p.x, p.y, Math.min(9, bv.z * 0.55)); p.z = NET_D; bv.z = -bv.z * 0.06; bv.x *= 0.4; bv.y *= 0.3; }
      // a goal stays a goal: the ball never rolls back out of the mouth
      if (inNet && p.z < 0.35) { p.z = 0.35; bv.z = Math.abs(bv.z) * 0.1; }
      if (Math.abs(p.x) > NET_HW) { p.x = Math.sign(p.x) * NET_HW; bv.x = -bv.x * 0.15; bv.z *= 0.6; }
      if (p.y > NET_H) { p.y = NET_H; bv.y = -Math.abs(bv.y) * 0.2; }
    }
    // boards round the turf
    if (p.z > BOARDS.zFront - BALL_R) { p.z = BOARDS.zFront - BALL_R; if (bv.z > 0) bv.z = -bv.z * 0.35; }
    if (p.z < BOARDS.zBack + BALL_R) { p.z = BOARDS.zBack + BALL_R; if (bv.z < 0) bv.z = -bv.z * 0.35; }
    if (Math.abs(p.x) > BOARDS.x - BALL_R) { p.x = Math.sign(p.x) * (BOARDS.x - BALL_R); if (bv.x * p.x > 0) bv.x = -bv.x * 0.35; }
    // turf: bounce, then roll to a stop
    if (p.y < BALL_R) {
      p.y = BALL_R;
      bv.y = Math.abs(bv.y) > 0.8 ? Math.abs(bv.y) * 0.5 : 0;
      const f = Math.max(0, 1 - 1.6 * h);
      bv.x *= f; bv.z *= f;
    }
  }
  ball.rotation.x += dt * Math.hypot(bv.x, bv.z) * 4;
}

/** Timers on game time (they pause with it and follow slow motion), not the wall clock. */
const timers: { at: number; fn: () => void }[] = [];
const later = (sec: number, fn: () => void) => timers.push({ at: clock + sec, fn });
function runTimers() {
  for (let i = timers.length - 1; i >= 0; i--) if (timers[i].at <= clock) { const t = timers.splice(i, 1)[0]; t.fn(); }
}

/** The result's banner: the word, and for a goal its speed, where it went and its curl. */
function bannerHtml(r: Kick["res"], mine: boolean, s: Shot) {
  const word = r.out === "goal" ? t.words.goal : r.out === "saved" ? t.words.saved : r.out === "post" ? t.words.post : r.out === "bar" ? t.words.bar : t.words.miss;
  const z = zoneOf(r.bx, r.by);
  const place = r.out === "goal" ? (isTopCorner(r.bx, r.by) ? t.topCorner : t.zones[z.row as 0 | 1][(z.col + 1) as 0 | 1 | 2]) : "";
  const curl = Math.abs(s.curl) > 0.15 ? fill(t.curlPct, { n: Math.round(Math.abs(s.curl) * 100) }) : s.chip ? t.chip : t.noCurl;
  const good = mine ? r.out === "goal" : r.out !== "goal";
  return `<div class="word ${good ? "good" : "bad"}">${word}</div>` +
    (r.out === "goal" ? `<div class="stats"><span><b>${r.kmh}</b> km/h</span><span>${place}</span><span>${curl}</span></div>` :
      r.out === "saved" ? `<div class="stats"><span>${mine ? esc(fill(t.readsIt, { name: ol ? them : t.hops })) : t.whatSave}</span></div>` : "");
}

function showResult() {
  const r = flight!.res;
  const shooter = shooterOf(match, match.kicks.length - 1);
  const mine = shooter === 0;
  const good = mine ? r.out === "goal" : r.out !== "goal";
  ui.banner.innerHTML = bannerHtml(r, mine, shot!);
  later(r.out === "goal" ? 0.3 : 0.15, () => (ui.banner.className = "banner show"));
  if (good) { stands.cheer(mine || r.out === "saved" ? 1 : 0.5); sound.roar(); } else { stands.cheer(0.3); sound.groan(); }
  if (r.out === "goal") later(0.06, () => sound.net());
  renderScore();
  // celebrations
  later(0.9, () => {
    if (r.out === "goal") kicker.play("dance", { keep: true, fade: 0.2 });
    else kicker.play("idle", { loop: true, keep: true, fade: 0.45 }); // no frozen last frame of the kick
    if (r.out === "saved") {
      // he lets the ball go first (it drops at his feet and rolls a little), then celebrates
      if (held) { held = false; bv.set((Math.random() - 0.5) * 0.6, 0.6, -0.9); }
      keeperDive = null; keeper.root.position.y = 0;
      later(0.35, () => keeper.play("cheer", { keep: true, fade: 0.45 }));
    }
  });
  phase = "after";
  const w = winnerOf(match);
  later(w !== null ? 3.0 : 2.8, () => {
    if (ol) { phase = "waitnext"; ui.hint.textContent = ""; syncOnline(); return; }
    if (w !== null) showEnd();
    else nextKick();
  });
}

// ---------- input ----------
type Pt = { x: number; y: number; t: number };
let path: Pt[] = [];
const ray = new THREE.Raycaster();
const goalPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

/** Screen position of a world point. */
function toScreen(v: THREE.Vector3) {
  const r = canvas.getBoundingClientRect();
  const q = v.clone().project(camera);
  return { x: r.left + (q.x + 1) / 2 * r.width, y: r.top + (1 - q.y) / 2 * r.height };
}
/**
 * Where a swipe aims: its end, on the goal mouth. A swipe that stops short of the goal carries on in its own direction until it
 * reaches the goal's middle height on screen, so a quick flick towards a corner still goes towards that corner.
 */
function aimScreen(a: { x: number; y: number }, b: { x: number; y: number }) {
  const line = toScreen(W(0, 0, 0)).y, mid = toScreen(W(0, GOAL_H * 0.5, 0)).y;
  if (b.y > line && b.y < a.y - 4) { const k = (a.y - mid) / (a.y - b.y); return { x: a.x + (b.x - a.x) * k, y: mid }; }
  return b;
}
function aimOf(a: { x: number; y: number }, b: { x: number; y: number }) {
  const line = toScreen(W(0, 0, 0)).y, mid = toScreen(W(0, GOAL_H * 0.5, 0)).y;
  let e = b;
  // only a swipe that stops short of the goal line on screen is carried on; one ending inside the mouth aims where it ends
  if (b.y > line && b.y < a.y - 4) {
    const k = (a.y - mid) / (a.y - b.y);
    e = { x: a.x + (b.x - a.x) * k, y: mid };
  }
  return toGoal(e.x, e.y);
}
function toGoal(px: number, py: number): { x: number; y: number } | null {
  const r = canvas.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2(((px - r.left) / r.width) * 2 - 1, -((py - r.top) / r.height) * 2 + 1), camera);
  const hit = new THREE.Vector3();
  if (!ray.ray.intersectPlane(goalPlane, hit)) return null;
  return { x: -hit.x, y: THREE.MathUtils.clamp(hit.y, 0.05, 3.6) }; // engine coordinates
}

/**
 * Only the last stroke counts (Shoaib, 22 Nov 2026: dragging back and forth charged the power, and a finger resting before it
 * let go still shot): walking back from the release, the stroke starts where the finger last turned round (it had been higher
 * on the screen before that), and a finger that stood still for `STILL_MS` before letting go is no flick at all.
 */
const STILL_MS = 160;
function lastStroke(p: Pt[]): Pt[] | "still" {
  const end = p[p.length - 1];
  let k = p.length - 1;
  while (k > 0 && Math.hypot(p[k - 1].x - end.x, p[k - 1].y - end.y) < 6) k--;
  if (end.t - p[k].t > STILL_MS) return "still";
  let m = p.length - 1;
  for (let i = p.length - 2; i >= 0; i--) {
    if (p[i].y < p[m].y - 25) break; // it had been higher: the finger came back down to start this stroke
    if (p[i].y > p[m].y) m = i;
  }
  return p.slice(m);
}

/** A swipe → a shot: the end of the swipe is the target, its speed the power, its bend the curl. */
function shotFromPath(all: Pt[]): Shot | null {
  const ls = all.length < 2 ? all : lastStroke(all);
  if (ls === "still") return null;
  const p = ls;
  if (p.length < 2) return null;
  const a = p[0], b = p[p.length - 1];
  const len = Math.hypot(b.x - a.x, b.y - a.y);
  if (len < 24) return null;
  const tgt = aimOf(a, b);
  if (!tgt) return null;
  const H = canvas.getBoundingClientRect().height;
  // power = how fast the swipe really travels towards the goal: the best stretch of ≥ 80 ms, measured as the NET distance
  // along the swipe's own direction (Shoaib, 22 Nov 2026: shaking the finger used to pump the power up; a shake goes back
  // and forth and nets nothing, a mouse slowing before letting go keeps its fast stretch)
  const ux = (b.x - a.x) / len, uy = (b.y - a.y) / len;
  let sp = 0;
  for (let i = 0, j = 0; i < p.length; i++) {
    while (j < i - 1 && p[i].t - p[j + 1].t >= 80) j++;
    const dt = p[i].t - p[j].t;
    if (dt >= 80) sp = Math.max(sp, ((p[i].x - p[j].x) * ux + (p[i].y - p[j].y) * uy) / dt);
  }
  if (!sp) sp = len / Math.max(80, b.t - a.t);
  // on a log curve (screen heights a second): a slow drag ~0.1, an ordinary mouse drag ~0.4, a phone flick ~0.8, a whip 1
  const hs = (sp * 1000) / H;
  const power = THREE.MathUtils.clamp(Math.log(Math.max(hs, 1e-3) / 0.35) / Math.log(4.0 / 0.35), 0, 1);
  // bend: the furthest point off the straight line, as a share of its length (+ = bowed to the right)
  const dx = (b.x - a.x) / len, dy = (b.y - a.y) / len;
  // only the middle of the swipe counts (a hand hooks at the start and the end), and a small wobble is still straight:
  // nobody draws a perfectly straight line with a mouse, so under 7% of the length off the line there is no curl at all,
  // and a clear bow of 27% is full curl
  let dev = 0;
  for (const q of p) {
    const along = ((q.x - a.x) * dx + (q.y - a.y) * dy) / len;
    if (along < 0.15 || along > 0.85) continue;
    const s = (q.x - a.x) * -dy + (q.y - a.y) * dx;
    if (Math.abs(s) > Math.abs(dev)) dev = s;
  }
  const bow = Math.abs(dev) / len;
  const curl = bow < 0.07 ? 0 : -Math.sign(dev) * THREE.MathUtils.clamp((bow - 0.07) / 0.2, 0, 1);
  const c = chip;
  // aim so the ball LANDS on the target with that curl (the engine aims as if there were no curl)
  let s: Shot = { x: tgt.x, y: tgt.y, power, curl, chip: c };
  for (let i = 0; i < 2; i++) {
    const f = fly(s, { x: 0, y: 1, at: 3000 }, 0).res;
    s = { ...s, x: s.x + (tgt.x - f.bx), y: THREE.MathUtils.clamp(s.y + (tgt.y - f.by) * 0.8, 0.05, 3.6) };
  }
  return s;
}

// the aim line: ONE line, and it is the ball's real flight (the engine's own path from the spot to the goal, curl and dip included,
// projected onto the screen), so what you see is exactly where the ball goes. Not the pointer's raw path, which drew wiggles.
const trailCv = $("trail") as HTMLCanvasElement;
const tg = trailCv.getContext("2d")!;
let line: { x: number; y: number }[] | null = null;
let lineFade = 0; // 1 while aiming, then fades after the release
const NO_DIVE = { x: 0, y: 1, at: 3000 };
function setLine(s: Shot | null) {
  if (!s) { line = null; return; }
  const pts = fly(s, NO_DIVE, wind).pts;
  const out: { x: number; y: number }[] = [];
  const v = new THREE.Vector3();
  for (let i = 0; i < pts.length; i += 4) {
    if (pts[i + 3] > 0.05) break; // stop at the goal line
    const q = toScreen(W(pts[i + 1], pts[i + 2], pts[i + 3], v));
    out.push({ x: q.x, y: q.y });
  }
  line = out.length > 1 ? out : null;
}
function drawSwipe() {
  const r = devicePixelRatio || 1;
  const box = root.getBoundingClientRect();
  const w = Math.round(box.width * r), h = Math.round(box.height * r);
  if (trailCv.width !== w || trailCv.height !== h) { trailCv.width = w; trailCv.height = h; }
  // the line is worked out in page (client) pixels: shift by the root's corner
  tg.setTransform(r, 0, 0, r, -box.left * r, -box.top * r);
  tg.clearRect(box.left, box.top, box.width, box.height);
  if (!line) return;
  const al = Math.max(0, lineFade - performance.now()) / 700;
  if (al <= 0) { line = null; return; }
  const a = line[0], e = line[line.length - 1], p = line[line.length - 2];
  tg.lineCap = "round"; tg.lineJoin = "round";
  const grad = tg.createLinearGradient(a.x, a.y, e.x, e.y);
  grad.addColorStop(0, `rgba(255,181,71,${0.2 * al})`); grad.addColorStop(1, `rgba(255,181,71,${0.95 * al})`);
  tg.strokeStyle = grad; tg.lineWidth = 6;
  tg.beginPath(); tg.moveTo(a.x, a.y);
  for (let i = 1; i < line.length; i++) tg.lineTo(line[i].x, line[i].y);
  tg.stroke();
  // arrowhead along the flight's last direction
  const tx = e.x - p.x, ty = e.y - p.y, tl = Math.hypot(tx, ty) || 1, ux = tx / tl, uy = ty / tl;
  tg.fillStyle = `rgba(255,181,71,${0.95 * al})`;
  tg.beginPath(); tg.moveTo(e.x + ux * 10, e.y + uy * 10); tg.lineTo(e.x - ux * 8 - uy * 9, e.y - uy * 8 + ux * 9); tg.lineTo(e.x - ux * 8 + uy * 9, e.y - uy * 8 - ux * 9); tg.closePath(); tg.fill();
}
/** Live power and curl while you swipe, so you can feel the shot. */
function showGauges(s: Shot) {
  ui.gauge.classList.add("show");
  ui.pw.style.setProperty("--v", String(s.power));
  ui.pwT.textContent = `${kmhOf(s)} km/h`;
  const c = s.curl;
  ui.cu.style.setProperty("--v", String(c));
  ui.cuT.textContent = Math.abs(c) < 0.08 ? t.straight : `${Math.round(Math.abs(c) * 100)}% ${c > 0 ? "→" : "←"}`;
}

canvas.addEventListener("pointerdown", (e) => {
  if (phase !== "aim" && !(phase === "run" || phase === "flight")) return;
  if (phase !== "aim" && (meShoot || dive || resolved)) return;
  canvas.setPointerCapture(e.pointerId);
  path = [{ x: e.clientX, y: e.clientY, t: e.timeStamp }];
});
canvas.addEventListener("pointermove", (e) => {
  if (!path.length) return;
  path.push({ x: e.clientX, y: e.clientY, t: e.timeStamp });
  if (phase === "aim") {
    const s = shotFromPath(path);
    if (s) s.chip = chip || e.shiftKey;
    if (s) {
      showGauges(s);
      const tgt = aimOf(path[0], path[path.length - 1]);
      if (tgt) showRing(tgt.x, tgt.y);
    }
  } else {
    const b = path[path.length - 1];
    const tgt = toGoal(b.x, b.y);
    if (tgt) showRing(THREE.MathUtils.clamp(tgt.x, -4.4, 4.4), THREE.MathUtils.clamp(tgt.y, 0.1, 2.6));
  }
});
canvas.addEventListener("pointerup", (e) => {
  if (!path.length) return;
  path.push({ x: e.clientX, y: e.clientY, t: e.timeStamp });
  const p = path;
  path = [];
  lineFade = performance.now() + 700;
  if (phase === "aim") {
    const s = shotFromPath(p);
    if (!s) {
      line = null; ring.visible = false; ui.gauge.classList.remove("show");
      bubble(p.length > 2 && lastStroke(p) === "still" ? t.flick : t.swipeLonger);
      return;
    }
    s.chip = chip || e.shiftKey;
    setLine(s);
    showGauges(s);
    { const b = p[p.length - 1]; const a = p[0]; const tg = aimOf(a, b); aimDbg = { target: tg, shot: s, len: Math.round(Math.hypot(b.x - a.x, b.y - a.y)), ms: Math.round(b.t - a.t) }; }
    if (ol) {
      // online: the shot goes to the table, which starts the run-up on both screens at once
      shot = clampShot(s);
      phase = "wait";
      ui.chip.style.display = "none";
      ui.hint.textContent = "";
      host.send({ shot, n: ol.n });
      return;
    }
    takeShot(s);
  } else if (!meShoot && !dive && (phase === "run" || phase === "flight") && !resolved) {
    const b = p[p.length - 1];
    const tgt = toGoal(b.x, b.y);
    if (tgt) keep(tgt.x, tgt.y);
  }
});
/** You're in goal and dive to engine point (x, y) now. */
function keep(x: number, y: number) {
  // ms from the strike: before it (still running up) is negative, and a smart kicker sees an early dive
  const before = phase === "run";
  const due = ol ? olDue : strikeDue;
  const at = before ? (due ? Math.round((clock - due) * 1000) : -900) : Math.round((clock - strikeAt) * 1000);
  dive = { x: THREE.MathUtils.clamp(x, -4.4, 4.4), y: THREE.MathUtils.clamp(y, 0.1, 2.6), at: before ? Math.min(-1, at) : Math.max(0, at) };
  showRing(dive.x, dive.y);
  // online: the dive goes to the table at once (with when it was, on this screen), and on to the kicker's screen
  if (ol) { host.send({ dive: { x: dive.x, y: dive.y }, e: dive.at, n: ol.n }); olLog.push({ ev: "dive", k: olKick, at: dive.at, wall: Date.now() }); }
  if (before || !shot || waitShot) startDive(dive.x, dive.y, clock, clock + diveSeconds(dive)); // off you go; re-aimed at the strike
  else planDive();
  ui.hint.textContent = "";
}
const onKey = (e: KeyboardEvent) => { if (e.key === "Shift" && phase === "aim") setChip(e.type === "keydown"); };
addEventListener("keydown", onKey);
addEventListener("keyup", onKey);
function setChip(v: boolean) { chip = v; ui.chip.classList.toggle("on", v); }
ui.chip.onclick = () => setChip(!chip);
$("fs").onclick = () => host.full();
$("menu").onclick = () => host.menu();
const onAudio = () => {};
addEventListener(AUDIO_EVENT, onAudio);
const onTap = () => sound.wake();
root.addEventListener("pointerdown", onTap);

// Teach me: Hops' face reads the moment for you
ui.teach.onclick = () => {
  // against a person Hops doesn't help
  if (ol) return bubble(host.noHelp);
  teachUsed = true;
  anyTeach = true;
  if (youShoot()) {
    const h = hist.sides;
    const fav = h.length >= 2 ? (h.filter((v) => v === h[h.length - 1]).length / h.length > 0.6 ? h[h.length - 1] : 0) : 0;
    const tip = level === "easy" ? t.tipEasy
      : fav ? `${t.tipFav[fav > 0 ? 1 : 0]} ${level === "hard" ? t.tipFavHard : t.tipFavNormal}`
      : t.tipRead;
    bubble(tip);
  } else if (bk) {
    const r = readRun(bk.run);
    // run.side + = the ball goes to engine +x = your left (you face him)
    // wide from your right (run.side > 0) usually goes to your left
    bubble(`${r.side === 0 ? t.runStraight : t.runWide[r.side > 0 ? 1 : 0]}${r.hard ? ` ${t.runHard}` : ""} ${t.runDive}`);
  }
  ui.teach.disabled = true;
};
function bubble(t: string) {
  ui.bubble.textContent = t;
  ui.bubble.classList.toggle("show", !!t);
}

// ---------- score + cards ----------
function dotsFor(side: 0 | 1): string {
  const out: string[] = [];
  const shown = Math.max(KICKS_EACH, Math.ceil(match.kicks.length / 2) + (winnerOf(match) === null && match.kicks.length >= 2 * KICKS_EACH ? 1 : 0));
  let k = 0;
  const cur = match.kicks.length;
  for (let i = 0; i < 99 && k < shown; i++) {
    if (shooterOf(match, i) !== side) continue;
    const kk = match.kicks[i];
    out.push(kk ? `<i class="${kk.res.out === "goal" ? "in" : "out"}">${kk.res.out === "goal" ? "✓" : "✕"}</i>` : `<i class="${i === cur && phase !== "end" ? "now" : ""}"></i>`);
    k++;
  }
  return out.join("");
}
function renderScore() {
  const g = goalsOf(match);
  ui.sYou.textContent = String(g[0]);
  ui.sHops.textContent = String(g[1]);
  ui.dYou.innerHTML = dotsFor(0);
  ui.dHops.innerHTML = dotsFor(1);
  ui.nThem.textContent = them.toLocaleUpperCase();
  ui.wThem.textContent = them.toLocaleUpperCase();
}

/** Your matches' kicks so far, side by side, and the rest of what the page's end card needs. */
function showEnd() {
  phase = "end";
  const g = goalsOf(match);
  const st = statsOf(match, 0);
  const kicks: [boolean[], boolean[]] = [[], []];
  for (let i = 0; i < match.kicks.length; i++) kicks[shooterOf(match, i)].push(match.kicks[i].res.out === "goal");
  ui.hud.classList.add("dim");
  ui.banner.className = "banner";
  host.ended({
    won: winnerOf(match) === 0, level, goals: [g[0], g[1]], stars: starsOf(match, 0), sudden: match.kicks.length > 2 * KICKS_EACH, kicks,
    stats: { goals: st.goals, taken: st.taken, saves: st.saves, corners: st.corners, fastest: st.fastest }, teach: anyTeach,
  });
}
let anyTeach = false;

function openStart() {
  phase = "menu";
  timers.length = 0;
  ui.banner.className = "banner";
  bubble("");
  ui.hud.classList.add("dim");
  camPosT.set(-6.5, 1.6, -13.5); camLookT.set(0, 1.1, -5);
  kicker.setKit(KIT_YOU, 11);
  keeper.setKit(KEEPER_HOPS, 1);
}

function startMatch() {
  ol = null;
  them = t.hops;
  match = newMatch(0);
  rand = rng((Date.now() ^ 0x5bd1) & 0xffffff);
  seed = Math.floor(Math.random() * 1e6);
  hist = emptyHist();
  keeperSides = [];
  anyTeach = false;
  timers.length = 0;
  ui.hud.classList.remove("dim");
  renderScore();
  nextKick();
}

// ---------- online ----------
/** The table's match seen from this seat: side 0 is always you. */
const olMatch = (v: OnlineView, upTo: number): Match => ({ first: (v.you === 0 ? v.first : 1 - v.first) as 0 | 1, kicks: v.kicks.slice(0, upTo) });

/** Game-clock time of a wall time (Date.now ms). The clock runs at full speed until the ball reaches the line. */
const clockOf = (wall: number) => clock + (wall - Date.now()) / 1000;

/** A new kick online: you shoot (swipe your shot) or you're in goal (watch the run-up, dive live). */
function setupOnline(you: boolean) {
  placeKicker(KICK, 0);
  olKick = match.kicks.length;
  olRan = false;
  waitShot = false;
  if (you) {
    phase = "aim";
    ui.hint.textContent = fill(t.olShoot, { name: them });
    camPosT.set(0, 1.7, -17.4); camLookT.set(0, 1.25, -1);
    netOpen(net, false);
    stands.fence.visible = true;
  } else {
    phase = "watch";
    ui.hint.textContent = fill(t.olKeep, { name: them });
    keepCam();
    netOpen(net, true);
    stands.fence.visible = false;
  }
  cut();
}

/**
 * The table has the shot: the run-up, timed so the foot meets the ball at the table's strike on this screen too. The kicker's
 * clip and pace come from the table (a person's run-up gives nothing away; Hops' has his tells).
 */
function startRun(v: OnlineView) {
  olRan = true;
  if (meShoot && v.shot) shot = clampShot(v.shot);
  const yaw = -v.run.side * 0.42;
  const clip = KICK;
  const speed = 0.82 + v.run.pace * 0.38;
  placeKicker(clip, yaw);
  const due = clockOf(host.local(v.strikeAt));
  olDue = due;
  olLog.push({ ev: "run", k: olKick, strikeWall: host.local(v.strikeAt), wall: Date.now() });
  const go = due - clip.contact / FPS / speed;
  phase = "run";
  ui.chip.style.display = "none";
  ui.hint.textContent = meShoot ? "" : t.hintKeep;
  sound.crowd(0.8);
  if (go <= clock) {
    // the news came late: pick the run-up up where it would be by now
    kicker.play(clip.name, { speed, fade: 0.03, from: Math.min(clip.contact - 1, (clock - go) * speed * FPS) });
    strikeDue = Math.max(due, clock + 0.02);
  } else {
    pending = () => {
      if (clock < go) return false;
      kicker.play(clip.name, { speed, fade: 0.1 });
      strikeDue = due;
      return true;
    };
  }
}

/** The table's message for this seat alone. */
function onLive(d: unknown) {
  const m = d as { k?: string; i?: number; x?: number; y?: number; at?: number; shot?: Shot };
  if (!ol || !m || m.i !== olKick || resolved) return;
  if (m.k === "dive" && meShoot && !dive && typeof m.x === "number" && typeof m.y === "number" && typeof m.at === "number") {
    // the keeper dived (on their screen at `at` ms from the strike): he goes on yours from that moment, caught up if it's past
    dive = { x: m.x, y: m.y, at: m.at };
    olLog.push({ ev: "got-dive", k: olKick, at: m.at, struck: !!strikeAt, wall: Date.now() });
    if (strikeAt) planDive();
    else if (strikeDue && m.at < 0) {
      const st = strikeDue + m.at / 1000;
      startDive(dive.x, dive.y, Math.min(st, clock), Math.min(st, clock) + diveSeconds(dive));
    }
  } else if (m.k === "shot" && !meShoot && !shot && m.shot) {
    shot = clampShot(m.shot);
    olLog.push({ ev: "got-shot", k: olKick, late: waitShot, wall: Date.now() });
    if (waitShot) launch();
  }
}

/** The table judged a kick differently from this screen (a dive that reached it late): its word stands. */
function reconcile(v: OnlineView) {
  const n = Math.min(v.kicks.length, match.kicks.length);
  for (let i = 0; i < n; i++) {
    if (v.kicks[i].res.out === match.kicks[i].res.out) continue;
    match = olMatch(v, match.kicks.length);
    renderScore();
    if (i === match.kicks.length - 1 && phase === "after") ui.banner.innerHTML = bannerHtml(match.kicks[i].res, shooterOf(match, i) === 0, match.kicks[i].shot);
    return;
  }
}

/** Catch up with the table: set up its kick, start the run-up, or wait while this screen plays the last one out. */
function syncOnline() {
  const v = ol;
  if (!v || !kicker) return;
  reconcile(v);
  if (phase === "menu" || phase === "end") return;
  const i = v.kicks.length - (v.phase === "after" ? 1 : 0); // the kick the table is on
  // still playing a kick out here (the flight, the result): the next one waits for it
  if ((phase === "run" || phase === "flight" || phase === "after") && olRan) return;
  if (v.over) return; // the page shows the end card
  if (olKick !== i || phase === "waitnext") {
    if (v.phase === "after") {
      // a kick this screen never saw (it joined or woke up late): just the score
      match = olMatch(v, v.kicks.length);
      renderScore();
      phase = "waitnext";
      return;
    }
    match = olMatch(v, i);
    renderScore();
    nextKick();
  }
  if (v.phase === "run" && !olRan) startRun(v);
}
// ---------- loop ----------
/** The in-goal camera: high behind the goal; on an upright phone further back with a wider lens, so both posts are always in view. */
const KEEP_FOV = 84;
function keepCam() {
  // upright phones: as close as the width allows with both posts in view (Shoaib, 22 Nov 2026: it felt too far)
  // the distance is worked out from the frame's shape so the posts (± 4 m with the frame) just fit the width
  if (root.clientWidth < root.clientHeight) {
    const aspect = root.clientWidth / root.clientHeight;
    const d = 4.0 / (Math.tan(THREE.MathUtils.degToRad(KEEP_FOV / 2)) * aspect);
    camPosT.set(0, 0.5 + 0.55 * d, 0.84 * d); camLookT.set(0, 0.6, -5);
  }
  else { camPosT.set(0, 4.6, 8.6); camLookT.set(0, 0.6, -6); }
}
function resize() {
  const w = Math.max(1, root.clientWidth), h = Math.max(1, root.clientHeight);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  const keeping = phase !== "menu" && phase !== "end" && !meShoot;
  // phones held upright: wider lens so the goal fits (wider still in goal)
  camera.fov = w < h ? (keeping ? KEEP_FOV : 58) : 42;
  camera.updateProjectionMatrix();
  if (keeping) { keepCam(); cut(); }
}
const ro = new ResizeObserver(() => resize());
ro.observe(root);

let last = performance.now();
function frame(now: number) {
  // online the table keeps time: a slow phone must not fall behind it (offline, a long frame is cut so nothing jumps)
  const realDt = Math.min(ol ? 0.25 : 0.05, (now - last) / 1000);
  last = now;
  const dt = frozen ? 0 : realDt * slow;
  watchFrames(now - last0, realDt);
  clock += dt;
  if (slow < 1 && ballPhase === "free" && clock - afterAt > 0.55) slow = Math.min(1, slow + realDt * 1.2);

  runTimers();
  if (pending && pending()) pending = null;
  if (phase === "run" && strikeDue && clock >= strikeDue) { const d = strikeDue; strikeDue = 0; strike(ol ? d : clock); }
  if (pendingDive && clock >= pendingDive.start) { const d = pendingDive; pendingDive = null; startDive(d.ax, d.ay, d.start, d.reachAt); }
  stepKeeperDive();

  // ball
  if (ballPhase === "fly" && flight) {
    const t = clock - strikeAt;
    const p = flight.pts;
    let i = 0;
    while (i + 4 < p.length && p[i + 4] < t) i += 4;
    if (i + 4 >= p.length) {
      if (!resolved) resolve();
    } else {
      const k = (t - p[i]) / Math.max(1e-4, p[i + 4] - p[i]);
      W(p[i + 1] + (p[i + 5] - p[i + 1]) * k, p[i + 2] + (p[i + 6] - p[i + 2]) * k, p[i + 3] + (p[i + 7] - p[i + 3]) * k, ball.position);
      ball.rotation.x += dt * (12 + shot!.power * 30);
      ball.rotation.y += dt * shot!.curl * 25;
    }
  } else if (ballPhase === "free" && held) {
    // in his gloves: between the hands, a little in front of them
    const h = keeper.handsWorld();
    ball.position.lerp(h.add(new THREE.Vector3(0, -0.02, -0.08)), 0.5);
  } else if (ballPhase === "free") {
    stepBall(dt);
  }
  if (ballPhase !== "spot") pushTrail();
  if (ballPhase === "free" && clock - afterAt > 1.2) trail.visible = false;
  drawSwipe();
  net.step(realDt);
  stands.step(now / 1000);
  kicker.update(dt);
  // the kick clip ended (it holds its last frame): settle into idle at once, never stand frozen until the result's reaction
  if ((kicker.cur === "kick" || kicker.cur === "pass") && !kicker.actions[kicker.cur].isRunning() && phase !== "aim") kicker.play("idle", { loop: true, keep: true, fade: 0.3 });
  keeper.update(dt);

  // camera: follows the ball a little after the strike
  if (phase === "flight" || phase === "after") {
    if (meShoot && !camFixed) {
      camLookT.lerp(new THREE.Vector3(ball.position.x * 0.6, Math.max(1, ball.position.y), Math.min(0.5, ball.position.z)), 0.08);
      camPosT.lerp(new THREE.Vector3(ball.position.x * 0.12, 1.6, -15.6), 0.02);
    }
  }
  if (phase === "menu" && !camFixed) { const a = now / 9000; camPosT.set(Math.sin(a) * 7, 1.7, -11 - Math.cos(a) * 5); camLookT.set(0, 1.2, -3); }
  camPos.lerp(camPosT, 1 - Math.pow(0.002, realDt));
  camLook.lerp(camLookT, 1 - Math.pow(0.001, realDt));
  camera.position.copy(camPos);
  camera.lookAt(camLook);
  renderer.render(scene, camera);
  raf = requestAnimationFrame(frame);
}
let raf = 0;
let dead = false;
/**
 * Speed budgets: during play the frame-time watch only lowers the resolution (never swaps materials: every shader would
 * recompile at once), and tells the page so the next visit starts a level lower.
 */
const last0 = performance.now();
let slowSum = 0, slowN = 0, toldSlow = false;
function watchFrames(age: number, dt: number) {
  if (age < 8000 || document.hidden || ratio <= 1) return;
  slowSum += dt; slowN++;
  if (slowN < 120) return;
  const avg = slowSum / slowN;
  slowSum = 0; slowN = 0;
  if (avg > 1 / 38) {
    ratio = Math.max(1, ratio - 0.25);
    renderer.setPixelRatio(ratio);
    resize();
    if (!toldSlow) { toldSlow = true; host.slow(); }
  }
}

async function boot() {
  resize();
  const [k, g] = await Promise.all([Actor.load("/penalty/kicker.glb"), Actor.load("/penalty/keeper.glb")]);
  if (dead) return;
  kicker = k; keeper = g;
  scene.add(kicker.root, keeper.root);
  resetBall();
  placeKicker(KICK, 0);
  placeKeeper();
  camPos.set(-6.5, 1.6, -13.5); camLook.set(0, 1.1, -5);
  openStart();
  renderScore();
  // compile every shader (shadow ones too) behind the start card, so the first kick never freezes
  renderer.render(scene, camera);
  try { await renderer.compileAsync(scene, camera); } catch { /* older three: compiled on the first frame */ }
  if (dead) return;
  ui.load.classList.add("gone");
  raf = requestAnimationFrame(frame);
  host.ready();
  if (ol) { const v = ol; ol = null; api.online(v, them, olRound); }
  // a test hook so automated checks can play without a finger
  (window as unknown as { pk: unknown }).pk = {
    state: () => ({ phase, kicks: match.kicks.length, goals: goalsOf(match), you: youShoot(), winner: winnerOf(match), level }),
    shoot: (x: number, y: number, power: number, curl = 0) => phase === "aim" && takeShot({ x, y, power, curl, chip: false }),
    dive: (x: number, y: number) => { if (!youShoot() && !dive && phase === "flight") { dive = { x, y, at: Math.round((clock - strikeAt) * 1000) }; planDive(); } },
    bot: () => bk && { shot: bk.shot, run: bk.run },
    // after a kick: what the engine said, and how far the hands were from the ball when it reached the line
    last: () => lastCheck,
    aim: () => aimDbg,
    // feed the swipe maths an exact swipe: [[x, y, ms], ...] in screen pixels
    swipe: (pts: number[][]) => shotFromPath(pts.map(([x, y, t]) => ({ x, y, t }))),
    bbox: () => { const out: unknown[] = []; kicker.body.traverse((o) => { const m = o as THREE.SkinnedMesh; if (m.isMesh) { m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox!; out.push({ name: m.name, q: [b.min.toArray(), b.max.toArray()], pos: (m.geometry.attributes.position as THREE.BufferAttribute).array.constructor.name, norm: (m.geometry.attributes.position as THREE.BufferAttribute).normalized, world: m.matrixWorld.elements.map((v) => +v.toFixed(3)), parent: m.parent?.name, bindMatrix: m.bindMatrix.elements.map((v) => +v.toFixed(3)) }); } }); return out; },
    pose: () => ({ keeperY: +keeper.root.position.y.toFixed(2), keeperClip: keeper.cur, kickerClip: kicker.cur, held, ball: ball.position.toArray().map((v) => +v.toFixed(2)), phase }),
    // debug: look from anywhere, and dive the keeper at a point (engine coordinates) right now
    cam: (px: number, py: number, pz: number, lx: number, ly: number, lz: number) => { camFixed = true; camPosT.set(px, py, pz); camLookT.set(lx, ly, lz); camPos.copy(camPosT); camLook.copy(camLookT); },
    testDive: (x: number, y: number) => { startDive(x, y, clock, clock + diveSeconds({ x, y, at: 0 })); return keeperDive && { name: keeperDive.name, fr: keeperDive.fr, mirror: keeper.root.scale.x, off: keeperDive.off.toArray().map((v) => +v.toFixed(2)) }; },
    hands: () => keeper.handsWorld().toArray().map((v) => +v.toFixed(2)),
    freeze: (v: boolean) => { frozen = v; },
    t: () => clock,
    acts: () => Object.entries(keeper.actions).filter(([, a]) => a.isRunning() || a.getEffectiveWeight() > 0).map(([n, a]) => [n, a.isRunning(), +a.getEffectiveWeight().toFixed(2), +a.time.toFixed(2), a.timeScale, a.enabled, a.paused]),
    start: (l: Level) => { level = l; startMatch(); },
    ol: () => olLog,
    keep: (x: number, y: number) => { if (!meShoot && !dive && (phase === "run" || phase === "flight") && !resolved) keep(x, y); },
  };
}
boot().catch(() => { ui.load.textContent = t.loadFail; ui.load.classList.add("fail"); });

const api: PenaltyApi = {
  online(v, name, round) {
    if (!v) {
      if (ol) { ol = null; timers.length = 0; openStart(); }
      return;
    }
    them = name || t.opponent;
    if (!kicker) { ol = v; olRound = round; return; } // models still loading: picked up in boot
    const fresh = !ol || round !== olRound;
    ol = v;
    olRound = round;
    if (fresh) {
      timers.length = 0;
      olKick = -1;
      olRan = false;
      match = olMatch(v, 0);
      ui.hud.classList.remove("dim");
      phase = "waitnext";
      renderScore();
    }
    syncOnline();
  },
  live: (d) => onLive(d),
  menu() { ol = null; openStart(); },
  // the start card laid over a match from Menu: everything holds still behind it until ✕ (online can't wait, it carries on)
  pause(v) { if (!ol) frozen = v; },
  start(l) { level = l; startMatch(); },
  destroy() {
    dead = true;
    cancelAnimationFrame(raf);
    ro.disconnect();
    removeEventListener("keydown", onKey);
    removeEventListener("keyup", onKey);
    removeEventListener(AUDIO_EVENT, onAudio);
    root.removeEventListener("pointerdown", onTap);
    releaseGL(renderer);
    root.innerHTML = "";
  },
};
return api;
}
