// Goalkeeper in 3D: the camera stands behind the goal, you are the keeper in the orange shirt with the 1 on his back. The page
// (Goalkeeper.tsx) owns the run, the modes and every screen; this file plays one shot at a time and tells the page what happened.
import * as THREE from "three";
import {
  BALL_R, DT, GOAL_H, HALF_W, ballFrom, closest, contact, crossPoint, flightTime, passAt, fly, frame, inGoal,
  type Ball, type Out, type Shot, type Touch, type Verdict,
} from "../engine";
import { Actor } from "./actor";
import { Keeper, type Plan } from "./keeper";
import { Kicker } from "./kicker";
import { buildStadium } from "./stadium";
import { quietShaders, releaseGL } from "../../shared/gl";
import type { Tier } from "../../shared/gpuTier";
import { gkSfx } from "../audio";
import { shotFor } from "../engine";

export type GkHost = {
  tier: Tier;
  /** phones: half-size textures, lighter shadows */
  small: boolean;
  /** the LED boards' words */
  board: string;
  /** characters in, shaders compiled: Play can start */
  ready: () => void;
  /** files arriving (0..1) */
  progress: (p: number) => void;
  /** the shooter has started his run-up (shot card), the ball is struck, the shot's verdict, the shot is over */
  event: (e: GkEvent) => void;
  /** the frame time was too slow for this graphics level: the next visit starts one lower */
  slow: () => void;
};
export type GkEvent =
  | { t: "setup"; shot: Shot }
  | { t: "run" }
  | { t: "strike"; ms: number }
  | { t: "dive"; move: Plan["move"]; early: boolean }
  | { t: "verdict"; v: Verdict }
  | { t: "settled" };
export type GkApi = {
  /** take this shot (the keeper resets to his line first) */
  shoot: (shot: Shot) => void;
  /** shots taken by the computer with the keeper saving by himself, behind the start screen */
  attract: (on: boolean) => void;
  /** show where the ball will cross the line the moment it's struck (Hops' hint) */
  teach: (on: boolean) => void;
  /** the run is over: the keeper's defeat */
  defeat: () => void;
  /** input on or off (a card over the pitch) */
  hold: (v: boolean) => void;
  /** stop the clock (Menu over a run; a phone held upright): the picture stays, nothing moves */
  pause: (v: boolean) => void;
  /** test hook: dive to this point now */
  diveTo: (x: number, y: number) => void;
  /** test hook: the computer keeps goal (reads the shot perfectly) */
  auto: (on: boolean) => void;
  destroy: () => void;
};

const HOME_Z = -0.35;
const CAM = new THREE.Vector3(0, 4.2, 6.6);
const LOOK = new THREE.Vector3(0, 1.0, -11);
/** The keeper's boots sit ~31° under the camera's level: the frame's bottom edge stays below them (with grass to spare) on every shape. */
const FEET_DEG = 36;

export function mountGoalkeeper(canvas: HTMLCanvasElement, host: GkHost): GkApi {
  const look = LOOK.clone();
  const tier = host.tier;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: tier > 0, powerPreference: "high-performance" });
  quietShaders(renderer);
  let ratio = Math.min(window.devicePixelRatio, tier === 0 ? 1 : host.small || tier === 1 ? 1.5 : 2);
  const minRatio = Math.min(ratio, Math.max(0.75, ratio * 0.7));
  renderer.setPixelRatio(ratio);
  renderer.shadowMap.enabled = tier > 0;
  renderer.shadowMap.type = tier === 2 && !host.small ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 900);
  camera.position.copy(CAM);
  camera.lookAt(look);
  const stadium = buildStadium(scene, { tier, small: host.small, board: host.board });
  // reflections: the floodlights on wet grass, gloves and posts
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(stadium.envScene, 0.02).texture;
  scene.environment = env;
  pmrem.dispose();

  // ---------------------------------------------------------------- the ball
  // the match ball: 12 navy pentagons ringed in orange on white panels, seams as grooves (drawn for GameLake, see SOURCE.txt)
  const tl = new THREE.TextureLoader();
  const ballTex = tl.load("/goalkeeper/ball.webp");
  ballTex.colorSpace = THREE.SRGBColorSpace;
  ballTex.anisotropy = 8;
  const ballNrm = tl.load("/goalkeeper/ball_n.webp");
  const ballMesh = new THREE.Mesh(
    new THREE.SphereGeometry(BALL_R, 48, 32),
    new THREE.MeshStandardMaterial({ map: ballTex, normalMap: ballNrm, normalScale: new THREE.Vector2(0.8, 0.8), roughness: 0.38, metalness: 0, envMapIntensity: 0.8 }),
  );
  ballMesh.castShadow = true;
  scene.add(ballMesh);
  // a short streak behind a struck ball: each point fades out TRAIL_S after the ball passed it, so nothing is left lying on the pitch
  const TRAIL = 10;
  const TRAIL_S = 0.09;
  const spinAxis = new THREE.Vector3();
  const trailPos = new Float32Array(TRAIL * 3);
  const trailAge = new Float32Array(TRAIL).fill(9);
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute("position", new THREE.BufferAttribute(trailPos, 3));
  const trailCol = new Float32Array(TRAIL * 3);
  trailGeo.setAttribute("color", new THREE.BufferAttribute(trailCol, 3));
  const trail = new THREE.Line(trailGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  trail.frustumCulled = false;
  trail.visible = false;
  scene.add(trail);
  // Hops' hint: a dashed ring on the goal plane where the ball will cross
  const ringCanvas = document.createElement("canvas");
  ringCanvas.width = ringCanvas.height = 128;
  {
    const g = ringCanvas.getContext("2d")!;
    g.strokeStyle = "#ff9a3c";
    g.lineWidth = 9;
    g.setLineDash([14, 10]);
    g.beginPath();
    g.arc(64, 64, 52, 0, 7);
    g.stroke();
  }
  const ring = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(ringCanvas), transparent: true, depthTest: false, toneMapped: false }));
  ring.renderOrder = 20;
  ring.visible = false;
  scene.add(ring);

  // ---------------------------------------------------------------- characters
  let keeper: Keeper | null = null;
  let kicker: Kicker | null = null;
  let alive = true;
  let loaded = 0;
  const one = <T,>(p: Promise<T>) => p.then((x) => (host.progress(0.15 + 0.35 * ++loaded), x));
  host.progress(0.1);
  Promise.all([one(Actor.load("/goalkeeper/keeper.glb?v=2", 1.9)), one(Actor.load("/goalkeeper/kicker.glb?v=2", 1.82))])
    .then(async ([ka, sa]) => {
      if (!alive) {
        ka.dispose();
        sa.dispose();
        return;
      }
      ka.hair.value.set(0x3a2416);
      keeper = new Keeper(ka);
      kicker = new Kicker(sa);
      scene.add(ka.root, sa.root);
      host.progress(0.9);
      // compile everything (shadow variants too) before Play
      sa.root.visible = true;
      try {
        await renderer.compileAsync(scene, camera);
      } catch {
        renderer.compile(scene, camera);
      }
      sa.root.visible = false;
      host.progress(1);
      host.ready();
    })
    .catch(() => host.progress(-1));

  // ---------------------------------------------------------------- one shot
  type ShotState = {
    shot: Shot;
    ball: Ball;
    live: boolean;
    held: boolean;
    touched: Touch | null;
    best: Touch | null;
    lastTouch: number;
    crossed: { x: number; y: number } | null;
    hitPost: boolean;
    verdict: Verdict | null;
    afterT: number;
    strikeAt: number;
  };
  let st: ShotState | null = null;
  let attractOn = false;
  let teachOn = false;
  let inputOn = false;
  let committed = false;
  let auto = false;
  // test hook: only when a test sets window.__GL_TEST__ before the page loads
  const testing = !!(window as unknown as { __GL_TEST__?: boolean }).__GL_TEST__;
  /** tests: the closest the ball came to the keeper on its way in */
  let near = { d: 9, kind: "", t: 0, y: 0, z: 0 };
  let clock = 0;

  function shoot(shot: Shot) {
    if (!keeper || !kicker) {
      pending = shot;
      return;
    }
    keeper.reset();
    near = { d: 9, kind: "", t: 0, y: 0, z: 0 };
    // stand on the line where the shooter's angle is halved
    keeper.spot.z = HOME_Z;
    keeper.toSpot(0, true);
    kicker.setup(shot);
    st = {
      shot, ball: ballFrom(shot), live: false, held: false, touched: null, best: null, lastTouch: -1, crossed: null, hitPost: false,
      verdict: null, afterT: 0, strikeAt: 0,
    };
    ballMesh.position.set(shot.from.x, BALL_R, shot.from.z);
    ballMesh.rotation.set(0, 0, 0);
    ballMesh.visible = true;
    clearTrail();
    ring.visible = false;
    committed = false;
    queued = null;
    host.event({ t: "setup", shot });
  }
  let pending: Shot | null = null;

  /** The keeper commits to a point on the goal plane. */
  /**
   * Commit to a save at a point on the goal mouth. Before the strike it is a read of the run-up: he picks his side now and goes
   * the moment the ball is struck, timed to meet it (a wrong read is still wrong). After the strike he goes at once, and when the
   * ball is already close he throws himself quicker (down to about 60% of his usual time), but no further.
   */
  let queued: { x: number; y: number; at: number; why: "player" | "auto" } | null = null;
  function dive(x: number, y: number, why: "player" | "auto" = "player") {
    if (!keeper || !st || committed || st.verdict) return;
    if (why === "player" && !inputOn) return;
    if (!kicker?.running && !st.live) return;
    committed = true;
    host.event({ t: "dive", move: keeper.planFor(x, y).move, early: !st.live });
    if (!st.live) {
      queued = { x, y, at: -1, why };
      return;
    }
    go(x, y, why);
  }
  /**
   * The player picks a side and a height; the keeper goes for the ball. When the ball is on the way to roughly where he went
   * (the same side, within 55 degrees of his line, or within 1.4 m of the point), his gloves are aimed at where the ball will
   * really be, not at the far corner of the swipe: a right read is a save as long as he gets there in time. A wrong side stays
   * wrong.
   */
  function snap(x: number, y: number): { x: number; y: number } {
    if (!keeper || !st) return { x, y };
    const c = st.crossed ?? crossPoint(st.shot);
    if (Math.abs(c.x) > HALF_W + 0.35 || c.y > GOAL_H + 0.3) return { x, y };
    let m = { x: c.x, y: c.y };
    for (let k = 0; k < 2; k++) {
      const pl = keeper.planFor(m.x, m.y);
      const q = passAt(st.shot, pl.at.z);
      if (q) m = { x: q.x, y: q.y };
    }
    const kx = keeper.a.root.position.x, ky = 1.05;
    const a1 = Math.atan2(y - ky, x - kx), a2 = Math.atan2(m.y - ky, m.x - kx);
    const da = Math.abs(Math.atan2(Math.sin(a1 - a2), Math.cos(a1 - a2)));
    const sameSide = Math.sign(x - kx) === Math.sign(m.x - kx) || Math.abs(m.x - kx) < 0.7 || Math.abs(x - kx) < 0.7;
    if ((sameSide && da < 0.96) || Math.hypot(x - m.x, y - m.y) < 1.4) return { x: m.x, y: Math.max(0.12, m.y) };
    return { x, y };
  }
  function go(x0: number, y0: number, why: "player" | "auto" = "player") {
    if (!keeper || !st) return;
    const { x, y } = why === "player" ? snap(x0, y0) : { x: x0, y: y0 };
    const plan = keeper.planFor(x, y);
    const m = passAt(st.shot, plan.at.z);
    const left = st.strikeAt + (m ? m.t : flightTime(st.shot)) - clock;
    // with time to spare he waits and goes so his gloves get there with the ball (going at once on a slow ball had him land
    // before it arrived); short of time he throws himself quicker, down to about 60% of his usual time, but no further
    if (left > plan.reachIn + 0.03) {
      queued = { x, y, at: clock + left - plan.reachIn, why: "auto" };
      return;
    }
    if (left < plan.reachIn) plan.reachIn = Math.max(plan.reachIn * 0.62, left);
    keeper.go(plan);
    gkSfx("dive");
  }

  function decide(out: Out) {
    if (!st || st.verdict) return;
    const c = st.crossed ?? crossPoint(st.shot);
    const corner = Math.abs(c.x) > HALF_W - 1.1 && c.y > GOAL_H - 0.85;
    st.verdict = { out, touch: st.best, corner };
    host.event({ t: "verdict", v: st.verdict });
    ring.visible = false;
    if (out === "goal" || out === "spilled") {
      gkSfx("goal");
      if (keeper && !keeper.plan) keeper.react("miss");
    } else if (out === "caught") gkSfx("catch");
    else if (out === "saved") gkSfx("cheer");
    else gkSfx("wide");
  }

  /** The ball for this frame: sub-steps against the frame, the net and the keeper's body. */
  function stepBall(dt: number) {
    if (!st || !keeper) return;
    const s = st;
    if (!s.live) return;
    if (s.held) {
      keeper.hold(ballMesh.position, dt);
      return;
    }
    const n = Math.max(1, Math.round(dt / DT));
    const h = dt / n;
    const b = s.ball;
    for (let i = 0; i < n; i++) {
      const lastZ = b.p.z;
      fly(b, h);
      const hit = frame(b);
      if (hit === "post" || hit === "bar") {
        s.hitPost = true;
        gkSfx("post");
      } else if (hit === "net") {
        stadium.netHit(new THREE.Vector3(b.p.x, b.p.y, b.p.z), Math.min(1.3, Math.hypot(b.v.x, b.v.y, b.v.z) / 6 + 0.5));
      }
      {
        const parts = keeper.parts((i + 1) / n);
        if (testing && b.p.z < 0.4 && !s.verdict)
          for (const q of parts) {
            const g = Math.hypot(b.p.x - closest(b.p, q.a, q.b).c.x, b.p.y - closest(b.p, q.a, q.b).c.y, b.p.z - closest(b.p, q.a, q.b).c.z) - q.r - BALL_R;
            if (g < near.d) near = { d: g, kind: q.kind, t: b.t, y: b.p.y, z: b.p.z };
          }
        // right after a touch, and once the shot is decided, the ball still can't pass through him
        const tch = b.t - s.lastTouch <= 0.05 ? contact(b, parts, keeper.act, true) : contact(b, parts, keeper.act);
        if (tch && s.verdict) {
          s.lastTouch = b.t;
          if (tch.how === "catch" || tch.how === "grab" || tch.how === "scoop") contact(b, parts, keeper.act, true);
        } else if (tch) {
          s.lastTouch = b.t;
          s.touched = tch;
          if (!s.best || rank(tch) > rank(s.best)) s.best = tch;
          if (tch.how === "catch" || tch.how === "grab" || tch.how === "scoop") {
            if (b.p.z > BALL_R) {
              decide("spilled");
              contact(b, parts, keeper.act, true);
            } else {
              s.held = true;
              keeper.holding = true;
              keeper.grip(new THREE.Vector3(b.p.x, b.p.y, b.p.z), tch.how === "grab" && !tch.both ? tch.side : undefined);
              decide("caught");
              break;
            }
          } else gkSfx(tch.how === "fingertip" ? "tip" : tch.how === "block" ? "block" : "parry");
        }
      }
      // over the goal line
      if (lastZ < 0 && b.p.z >= 0 && !s.crossed) s.crossed = { x: b.p.x, y: b.p.y };
      if (!s.verdict) {
        if (inGoal(b.p)) decide(s.best ? "spilled" : "goal");
        else if (b.p.z > BALL_R && s.crossed && (Math.abs(s.crossed.x) > HALF_W || s.crossed.y > GOAL_H)) {
          decide(s.best ? "saved" : s.hitPost ? "post" : s.crossed.y > GOAL_H ? "over" : "wide");
        } else if (s.best && ((b.v.z < -0.5 && b.p.z < -0.6) || Math.hypot(b.v.x, b.v.y, b.v.z) < 0.6)) decide("saved");
        else if (!s.best && s.hitPost && b.v.z < 0 && b.p.z < -0.5) decide("post");
        else if (b.t > 3.2) decide(s.best ? "saved" : b.p.z < 0 ? "saved" : "wide");
      }
    }
    ballMesh.position.set(b.p.x, b.p.y, b.p.z);
    // on the grass it rolls without slipping (turns |v| / r about the axis across its path); in the air it turns with its spin
    const sp = Math.hypot(b.v.x, b.v.z);
    if (b.p.y <= BALL_R + 0.02) {
      if (sp > 1e-3) {
        spinAxis.set(b.v.z / sp, 0, -b.v.x / sp);
        ballMesh.rotateOnWorldAxis(spinAxis, (sp / BALL_R) * dt);
      }
    } else {
      const w = Math.hypot(b.w.x, b.w.y, b.w.z);
      if (w < 3 && sp > 1e-3) {
        // a struck ball with little side spin still turns over a little in flight
        spinAxis.set(b.v.z / sp, 0, -b.v.x / sp);
        ballMesh.rotateOnWorldAxis(spinAxis, (sp / BALL_R) * dt * 0.08);
      }
      if (w > 1e-3) {
        spinAxis.set(b.w.x / w, b.w.y / w, b.w.z / w);
        ballMesh.rotateOnWorldAxis(spinAxis, w * dt);
      }
    }
    // the streak only follows the struck shot on its way in: nothing after a touch, a bounce or the goal line
    if (!s.best && !s.verdict && b.p.z < -0.2 && Math.hypot(b.v.x, b.v.y, b.v.z) > 9) pushTrail();
  }
  const rank = (t: Touch) => ({ catch: 6, grab: 6, scoop: 6, fingertip: 4, parry: 3, block: 2 })[t.how];
  function clearTrail() {
    trailAge.fill(9);
    trail.visible = false;
  }
  function pushTrail() {
    // a fresh line starts at the ball, never from where the last shot's points were
    if (!trail.visible) for (let i = 0; i < TRAIL; i++) trailPos.set([ballMesh.position.x, ballMesh.position.y, ballMesh.position.z], i * 3);
    trailPos.copyWithin(3, 0, (TRAIL - 1) * 3);
    trailAge.copyWithin(1, 0, TRAIL - 1);
    trailPos[0] = ballMesh.position.x;
    trailPos[1] = ballMesh.position.y;
    trailPos[2] = ballMesh.position.z;
    trailAge[0] = 0;
    trailGeo.attributes.position.needsUpdate = true;
    trail.visible = true;
  }
  function fadeTrail(dt: number) {
    if (!trail.visible) return;
    let any = false;
    for (let i = 0; i < TRAIL; i++) {
      trailAge[i] += dt;
      const k = Math.max(0, 1 - trailAge[i] / TRAIL_S) * (1 - i / TRAIL) * 0.4;
      if (k > 0) any = true;
      trailCol[i * 3] = k;
      trailCol[i * 3 + 1] = k * 0.95;
      trailCol[i * 3 + 2] = k * 0.9;
    }
    trailGeo.attributes.color.needsUpdate = true;
    if (!any) trail.visible = false;
  }

  // ---------------------------------------------------------------- the computer's keeper (attract mode, tests)
  let autoAt = 0;
  let autoAim = { x: 0, y: 1 };
  function autoKeeper() {
    if (!st || committed || !kicker) return;
    if (st.live && clock >= autoAt) dive(autoAim.x, autoAim.y, "auto");
  }

  // ---------------------------------------------------------------- input
  const box = () => canvas.getBoundingClientRect();
  let down: { x: number; y: number; t: number; id: number } | null = null;
  const fine = matchMedia("(pointer: fine)").matches;
  function swipeTo(dx: number, dy: number, m: number) {
    if (!keeper) return;
    const a = Math.atan2(-dy, dx);
    const k = THREE.MathUtils.clamp(m, 0.35, 1);
    const x = keeper.a.root.position.x + Math.cos(a) * 3.55 * k;
    const y = THREE.MathUtils.clamp(1.05 + Math.sin(a) * 1.35 * Math.max(0.6, k), 0.12, 2.5);
    dive(x, y);
  }
  /** A click on the goal mouth: the exact point on the goal plane under the pointer. */
  function goalPoint(cx: number, cy: number): { x: number; y: number } | null {
    const r = box();
    const ndc = new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(ndc, camera);
    const p = new THREE.Vector3();
    if (!ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), -HOME_Z + 0.4), p)) return null;
    if (Math.abs(p.x) > HALF_W + 0.6 || p.y < -0.2 || p.y > GOAL_H + 0.5) return null;
    return { x: p.x, y: Math.max(0.12, p.y) };
  }
  const onDown = (e: PointerEvent) => {
    if (!inputOn) return;
    if (e.pointerType === "touch") e.preventDefault();
    down = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId };
    canvas.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (!down || e.pointerId !== down.id || committed) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y;
    const r = box();
    const full = 0.2 * Math.min(r.width, r.height);
    if (Math.hypot(dx, dy) > full) {
      swipeTo(dx, dy, 1);
      down = null;
    }
  };
  const onUp = (e: PointerEvent) => {
    if (!down || e.pointerId !== down.id) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y;
    const len = Math.hypot(dx, dy);
    const r = box();
    if (!committed) {
      if (len < 14) {
        // a tap: stay big; a mouse click on the goal mouth: dive to that exact point
        const gp = fine ? goalPoint(e.clientX, e.clientY) : null;
        if (gp && Math.abs(gp.x - (keeper?.a.root.position.x ?? 0)) > 0.5) dive(gp.x, gp.y);
        else if (keeper) dive(keeper.a.root.position.x, 1.15);
      } else swipeTo(dx, dy, len / (0.2 * Math.min(r.width, r.height)));
    }
    down = null;
  };
  canvas.addEventListener("pointerdown", onDown, { passive: false });
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", () => (down = null));
  // keys: arrows / WASD, two pressed together within 70 ms make a diagonal; Space = stay big
  const held = { x: 0, y: 0 };
  let keyTimer = 0;
  const KEYS: Record<string, [number, number]> = {
    ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, 1], KeyW: [0, 1], ArrowDown: [0, -1], KeyS: [0, -1],
  };
  const fireKeys = () => {
    keyTimer = 0;
    if (!keeper) return;
    const kx = keeper.a.root.position.x;
    const { x, y } = held;
    held.x = held.y = 0;
    if (x === 0 && y === 0) return;
    if (x === 0) dive(kx, y > 0 ? 2.2 : 0.22);
    else dive(kx + x * 3.45, y > 0 ? 2.05 : y < 0 ? 0.28 : 1.0);
  };
  const onKey = (e: KeyboardEvent) => {
    if (!inputOn || e.repeat) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.code === "Space") {
      e.preventDefault();
      if (keeper) dive(keeper.a.root.position.x, 1.15);
      return;
    }
    const k = KEYS[e.code];
    if (!k) return;
    e.preventDefault();
    if (k[0]) held.x = k[0];
    if (k[1]) held.y = k[1];
    if (!keyTimer) keyTimer = window.setTimeout(fireKeys, 70);
  };
  window.addEventListener("keydown", onKey);

  // ---------------------------------------------------------------- size and the frame loop
  function resize() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // the whole goal mouth and the shooter: about 68° across, never under 38° tall
    const hf = THREE.MathUtils.degToRad(68);
    camera.fov = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(hf / 2) / camera.aspect)), 38, 60);
    camera.updateProjectionMatrix();
    // wide, short frames (phones on their side) have a narrow view top to bottom: tilt down so the keeper's feet stay in
    const run = CAM.z - LOOK.z;
    const base = THREE.MathUtils.radToDeg(Math.atan((CAM.y - LOOK.y) / run));
    const pitch = Math.max(base, FEET_DEG - camera.fov / 2);
    look.set(LOOK.x, CAM.y - Math.tan(THREE.MathUtils.degToRad(pitch)) * run, LOOK.z);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  if (testing)
    (window as unknown as { __gk: unknown }).__gk = {
      near: () => near,
      scene, renderer, camera, keeper: () => keeper, kicker: () => kicker, st: () => st,
      /** stop the clock and step it by hand (n frames of dt), for tests on slow software GL */
      manual: (v: boolean) => (manual = v),
      draw: (v: boolean) => (draw1 = v),
      tick: (n: number, dt = 1 / 60) => {
        for (let i = 0; i < n; i++) tick(dt, i === n - 1 || n === 1 ? draw1 : false);
      },
    };

  let last = performance.now();
  let raf = 0;
  let slowFrames = 0;
  let shake = 0;
  let manual = false;
  let paused = false;
  let draw1 = true;
  function frameLoop(now: number) {
    raf = requestAnimationFrame(frameLoop);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!manual && !paused) tick(dt);
  }
  function tick(dt: number, draw = true) {
    clock += dt;
    if (pending && keeper && kicker) {
      const p = pending;
      pending = null;
      shoot(p);
    }
    if (kicker && st) {
      const wasRunning = kicker.running;
      kicker.update(dt);
      if (!wasRunning && kicker.running && !st.live) host.event({ t: "run" });
      // the strike: the ball leaves the boot
      if (kicker.struck && !st.live) {
        st.live = true;
        st.strikeAt = clock;
        host.event({ t: "strike", ms: Math.round(flightTime(st.shot) * 1000) });
        gkSfx(st.shot.foot === "side" ? "pass" : "kick");
        if (teachOn) {
          const c = crossPoint(st.shot);
          ring.position.set(c.x, c.y, 0.02);
          ring.visible = true;
        }
        if (queued && keeper) {
          const sp = queued.why === "player" ? snap(queued.x, queued.y) : queued;
          const pl = keeper.planFor(sp.x, sp.y);
          const m = passAt(st.shot, pl.at.z);
          queued.at = clock + Math.max(0.05, (m ? m.t : flightTime(st.shot)) - pl.reachIn);
        }
        if (auto || attractOn) {
          // read it where his gloves will meet it (in front of the line), then go so they get there with the ball
          const err = attractOn ? 0.35 : 0;
          let aim = crossPoint(st.shot), t = flightTime(st.shot), lead = 0.45;
          if (keeper)
            for (let k = 0; k < 2; k++) {
              const pl = keeper.planFor(aim.x, aim.y);
              lead = pl.reachIn;
              const m = passAt(st.shot, pl.at.z);
              if (m) (aim = { x: m.x, y: m.y }), (t = m.t);
            }
          autoAim = { x: aim.x + (Math.random() - 0.5) * err, y: aim.y + (Math.random() - 0.5) * err };
          autoAt = clock + Math.max(0, t - lead - 0.02 + (attractOn ? Math.random() * 0.12 : 0));
        }
      }
    }
    if (keeper) {
      if (queued && queued.at >= 0 && clock >= queued.at && st?.live) {
        const q = queued;
        queued = null;
        go(q.x, q.y, q.why);
      }
      if (attractOn || auto) autoKeeper();
      keeper.update(dt);
      keeper.capture(dt);
    }
    stepBall(dt);
    fadeTrail(dt);
    if (st?.verdict) {
      st.afterT += dt;
      if (st.afterT > 1.7 && st.afterT - dt <= 1.7) {
        host.event({ t: "settled" });
        if (attractOn) setTimeout(() => attractOn && shoot(attractShot()), 300);
      }
      if (st.verdict.out === "caught" || st.verdict.out === "saved") shake = Math.max(shake, 0);
      else if ((st.verdict.out === "goal" || st.verdict.out === "spilled") && st.afterT < dt * 1.5) shake = 0.12;
    }
    // the camera breathes a little; a goal shakes it
    shake *= Math.exp(-dt * 6);
    camera.position.set(CAM.x + Math.sin(clock * 0.31) * 0.05 + (Math.random() - 0.5) * shake, CAM.y + Math.sin(clock * 0.43) * 0.03 + (Math.random() - 0.5) * shake, CAM.z);
    camera.lookAt(look);
    if (ring.visible) ring.lookAt(camera.position);
    stadium.update(dt, clock, camera);
    if (!draw) return;
    renderer.render(scene, camera);
    // too slow for this level: lower the resolution (never swap materials mid-play); the next visit starts a level lower
    if (dt > 0.045) slowFrames++;
    else slowFrames = Math.max(0, slowFrames - 0.25);
    if (slowFrames > 40 && ratio > minRatio) {
      ratio = Math.max(minRatio, ratio * 0.85);
      renderer.setPixelRatio(ratio);
      resize();
      slowFrames = 0;
      if (ratio <= minRatio) host.slow();
    }
  }
  raf = requestAnimationFrame(frameLoop);

  // attract mode: shots from the computer behind the start screen
  let attractN = 0;
  const attractShot = () => shotForAttract(attractN++);

  return {
    shoot(shot) {
      attractOn = false;
      inputOn = true;
      shoot(shot);
    },
    auto(on) {
      auto = on;
    },
    attract(on) {
      attractOn = on;
      if (on) {
        inputOn = false;
        shoot(attractShot());
      }
    },
    teach(on) {
      teachOn = on;
      if (!on) ring.visible = false;
    },
    defeat() {
      keeper?.react("defeat");
    },
    hold(v) {
      inputOn = !v;
    },
    pause(v) {
      paused = v;
      last = performance.now();
    },
    diveTo(x, y) {
      inputOn = true;
      dive(x, y);
    },
    destroy() {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("keydown", onKey);
      clearTimeout(keyTimer);
      keeper?.a.dispose();
      kicker?.a.dispose();
      stadium.dispose();
      env.dispose();
      ballTex.dispose();
      ballNrm.dispose();
      ballMesh.geometry.dispose();
      (ballMesh.material as THREE.Material).dispose();
      trailGeo.dispose();
      releaseGL(renderer);
    },
  };
}

function shotForAttract(n: number): Shot {
  return shotFor(`attract-${Math.floor(Date.now() / 86400000)}`, 3 + (n % 18));
}
