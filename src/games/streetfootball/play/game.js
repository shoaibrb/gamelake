// Street Football: the 3D warehouse court, both players, the ball and the HUD, mounted into one element by StreetFootball.tsx.
// Plain JS on purpose: the game grew as a playtest page and its physics are tuned by hand; the React side and the table plugin are TS.
// Speed budgets: imported with import() after the start card is on screen; three.js and the exact add-ons only.
// Online 1v1 (tables/src/plugins/streetfootball.ts): seat 0 hosts. Its page runs the match and sends the whole state 30 times a
// second; seat 1 runs the same simulation for its own player straight from the keys (no wait), gets the other player's presses
// replayed from the host's state, and is pulled onto the host's ball and players. Goals, cards and the clock are the host's.
import { channel } from "../../shared/channel";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import * as SkeletonUtils from "three/examples/jsm/utils/SkeletonUtils.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { quietShaders, releaseGL } from "../../shared/gl";
import { isMuted, sfxOut, unlock } from "../../shared/sfx";

const BASE = "/streetfootball/";
const ICON = {
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  l: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15 5l-8 7 8 7z"/></svg>',
  r: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 5l8 7-8 7z"/></svg>',
  full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path class="fin" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><path class="fout" d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/**
 * host: { t (strings), tier 0-2, touch, ready(), ended(info), menu(), full(), send(d), slow() }
 * returns the api the page drives: start, menu, pause, online, live, destroy
 */
export function mountStreet(root, host) {
  const t = host.t;
  const touch = !!host.touch;
  const tier = host.tier ?? 2;
  root.innerHTML = `
<canvas aria-label="${esc(t.court)}"></canvas>
<div class="hud">
  <div class="tl"><button class="ib" data-sf="menu" aria-label="${esc(t.menu)}">${ICON.menu}</button></div>
  <div class="sb"><div class="a"><span class="nm" data-sf="nA"></span></div><div class="n"><span data-sf="sA">0</span></div><div class="mid"><b data-sf="clk">1:30</b><span data-sf="half"></span></div><div class="n"><span data-sf="sB">0</span></div><div class="b"><span class="nm" data-sf="nB"></span></div></div>
  <div class="tr"><span data-sf="audio"></span><button class="ib" data-sf="full" aria-pressed="false" aria-label="${esc(t.full)}">${ICON.full}</button></div>
  <div class="super l" data-sf="mA"><b>${esc(t.superLbl)}</b><span class="segs r" data-sf="mAi"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></div>
  <div class="super r" data-sf="mB"><span class="segs t" data-sf="mBi"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><b data-sf="mBn"></b></div>
  <div class="keys" data-sf="keys"></div>
  <div class="toast" data-sf="toast"></div>
  <div class="flash" data-sf="flash"></div>
  <div class="card2" data-sf="card2"><i></i><b data-sf="card2t"></b></div>
</div>
<div class="pads">
  <div class="mv"><button data-k="l" aria-label="${esc(t.left)}">${ICON.l}</button><button data-k="r" aria-label="${esc(t.right)}">${ICON.r}</button></div>
  <div class="act"><button class="kick" data-k="k">${esc(t.padKick)}</button><button class="sl" data-k="s">${esc(t.padSlide)}</button><button class="hd" data-k="h">${esc(t.padHead)}</button><button class="jp" data-k="j">${esc(t.padJump)}</button></div>
</div>`;
  if (touch) root.classList.add("touch");
  const $ = (id) => root.querySelector(`[data-sf="${id}"]`);
  const cv = root.querySelector("canvas");
  let dead = false;
  const offs = [];
  const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); offs.push(() => el.removeEventListener(ev, fn, o)); };

  // ---------- renderer / scene
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: "high-performance" });
  quietShaders(renderer);
  const DPR = Math.min(devicePixelRatio || 1, tier >= 2 ? 1.5 : tier === 1 ? 1.25 : 1);
  renderer.setPixelRatio(DPR);
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = tier >= 2 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 16 / 9, 2, 250);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.25, 0.4, 1.8);
  bloom.enabled = tier >= 1;
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const PZ = 0.33; // play plane z
  const sun = new THREE.DirectionalLight(0xffe2bd, 1.4);
  sun.position.set(-2, 16, 7);
  sun.castShadow = true;
  const sm = touch || tier < 2 ? 1024 : 2048;
  sun.shadow.mapSize.set(sm, sm);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 10, bottom: -4, near: 1, far: 50 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);
  scene.add(sun.target);
  scene.add(new THREE.HemisphereLight(0xd9c9b4, 0x3a2420, 0.25));
  { const rim = new THREE.DirectionalLight(0xffb878, 1.1); rim.position.set(2, 14, -12); scene.add(rim); }

  // ---------- loading: the court, the players and the ball; Play waits for all of it
  const mgr = new THREE.LoadingManager();
  const gl = new GLTFLoader(mgr);
  gl.setMeshoptDecoder(MeshoptDecoder);
  const tl = new THREE.TextureLoader(mgr);
  const pmrem = new THREE.PMREMGenerator(renderer);
  let ready = false, env, ballMesh, playerProto;
  const clips = {}, nets = [];
  scene.background = new THREE.Color(0x2a2c30);
  // The warehouse was lit and rendered in Blender (Cycles): walls and floor carry that light in their pictures.
  // Pictures store half the light (exposure -1), so baked surfaces are drawn at x2.
  const ROT = new THREE.Euler(0, Math.PI / 2, 0);
  tl.load(BASE + "sky.webp", (tx) => { tx.mapping = THREE.EquirectangularReflectionMapping; tx.colorSpace = THREE.SRGBColorSpace; scene.background = tx; scene.backgroundIntensity = 1.3; scene.backgroundRotation.copy(ROT); });
  tl.load(BASE + "env.webp", (tx) => { tx.mapping = THREE.EquirectangularReflectionMapping; tx.colorSpace = THREE.SRGBColorSpace; scene.environment = pmrem.fromEquirectangular(tx).texture; tx.dispose(); scene.environmentIntensity = 1.6; scene.environmentRotation.copy(ROT); });
  function baked(file, w, h, cb, alpha) {
    tl.load(BASE + file, (tx) => {
      tx.colorSpace = THREE.SRGBColorSpace;
      tx.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx, color: new THREE.Color(2, 2, 2), alphaTest: alpha ? 0.5 : 0 }));
      cb(m);
      scene.add(m);
    });
  }
  baked("back.webp", 32, 9, (m) => m.position.set(0, 4.5, -4.6), true);
  baked("floor.webp", 32, 11, (m) => { m.rotation.x = -Math.PI / 2; m.position.set(0, 0, 0.9); });
  baked("ceil.webp", 32, 18, (m) => { m.rotation.x = Math.PI / 2; m.position.set(0, 9, 3); });
  baked("sideR.webp", 17.1, 9, (m) => { m.rotation.y = -Math.PI / 2; m.position.set(11.4, 4.5, 3.45); });
  baked("sideL.webp", 17.1, 9, (m) => { m.rotation.y = Math.PI / 2; m.position.set(-11.4, 4.5, 3.45); });
  // players and ball still throw real-time shadows onto the baked floor
  const shadowCatch = new THREE.Mesh(new THREE.PlaneGeometry(32, 11), new THREE.ShadowMaterial({ opacity: 0.38 }));
  shadowCatch.rotation.x = -Math.PI / 2;
  shadowCatch.position.set(0, 0.004, 0.9);
  shadowCatch.receiveShadow = true;
  scene.add(shadowCatch);
  gl.load(BASE + "court.glb", (g) => {
    env = g.scene;
    env.traverse((o) => {
      if (!o.isMesh) return;
      o.receiveShadow = false;
      o.castShadow = false; // their shadows are already in the baked floor
      if (/^BK_/.test(o.material.name || "")) {
        const mp = o.material.map;
        if (mp) mp.colorSpace = THREE.SRGBColorSpace;
        o.material = new THREE.MeshBasicMaterial({ map: mp, color: new THREE.Color(2, 2, 2) });
        return;
      }
      const m = o.material, n = m.name || "";
      if (/fence_wire/.test(n)) { m.transparent = false; m.alphaMap = m.map; m.alphaTest = 0.035; m.side = THREE.DoubleSide; }
      else if (n === "Net") m.side = THREE.DoubleSide;
      if (/Line/.test(n)) { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.color.set(0xbdb8ad); m.roughness = 0.95; }
      if (n === "CourtPaint") m.color.set(0xb04a3a);
      if (/lamp_glass/i.test(n)) { m.emissive = new THREE.Color(0xffd9a0); m.emissiveIntensity = 4; }
      if (n === "Skylight") m.emissiveIntensity = 0.55;
    });
    scene.add(env);
    env.updateMatrixWorld(true);
    // the nets become loose meshes in world space so a shot can ripple them
    const found = [];
    env.traverse((o) => { if (o.isMesh && o.material && o.material.name === "Net") found.push(o); });
    for (const o of found) {
      const gg = o.geometry, a = gg.attributes.position, arr = new Float32Array(a.count * 3);
      for (let i = 0; i < a.count; i++) { arr[i * 3] = a.getX(i); arr[i * 3 + 1] = a.getY(i); arr[i * 3 + 2] = a.getZ(i); }
      const ng = new THREE.BufferGeometry();
      ng.setAttribute("position", new THREE.BufferAttribute(arr, 3));
      if (gg.index) ng.setIndex(gg.index.clone());
      ng.applyMatrix4(o.matrixWorld);
      ng.computeVertexNormals();
      const m = new THREE.Mesh(ng, o.material);
      m.castShadow = true;
      m.receiveShadow = true;
      o.parent.remove(o);
      scene.add(m);
      ng.computeBoundingBox();
      m.userData.side = Math.sign(ng.boundingBox.getCenter(new THREE.Vector3()).x);
      m.userData.base = ng.attributes.position.array.slice();
      m.frustumCulled = false;
      nets.push(m);
    }
  });
  gl.load(BASE + "ball.glb", (g) => {
    ballMesh = g.scene;
    ballMesh.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.material.envMapIntensity = 1; } });
    const bb = new THREE.Box3().setFromObject(ballMesh), sz = bb.getSize(new THREE.Vector3()).x, c = bb.getCenter(new THREE.Vector3());
    ballMesh.children.forEach((ch) => ch.position.sub(c));
    ballMesh.scale.setScalar((BR * 2) / sz);
    scene.add(ballMesh);
  });
  gl.load(BASE + "player.glb", (g) => {
    playerProto = g;
    g.animations.forEach((c) => {
      // Mixamo's hips carry the walk across the floor: kept as numbers (NAT = metres a second of each clip, RM = the slide's path),
      // then taken out of the clips so the game moves the players itself
      c.tracks.forEach((tr) => {
        if (/Hips\.position$/.test(tr.name)) {
          const v = tr.values, n = v.length / 3;
          NAT[c.name] = (Math.abs(v[(n - 1) * 3 + 1] - v[1]) * RMK) / c.duration;
          if (c.name === "tackle") RM = { t: Array.from(tr.times), f: Array.from({ length: n }, (_, i) => v[i * 3 + 1] - v[1]) };
        }
      });
      const keepH = !/^(jump|header|runjump)$/.test(c.name);
      c.tracks.forEach((tr) => {
        if (/Hips\.position$/.test(tr.name)) {
          const v = tr.values, x0 = v[0], y0 = v[1], z0 = v[2];
          for (let i = 0; i < v.length; i += 3) { v[i] = x0; v[i + 1] = y0; if (!keepH) v[i + 2] = z0; }
        }
      });
      clips[c.name] = c;
    });
    if (clips.idle2) { clips.idle = clips.idle2; clips.idle.name = "idle"; }
  });
  mgr.onProgress = (_u, l, n) => host.progress?.(l / n);
  mgr.onLoad = () => {
    if (dead) return;
    setupPlayers();
    setNames();
    keysLine();
    resetPositions(0);
    P.forEach((p) => (p.ai = true));
    idleCam = true;
    // every material compiled behind the start card, so the first kick-off doesn't freeze
    const done = () => { if (!dead) { ready = true; host.ready(); } };
    if (renderer.compileAsync) renderer.compileAsync(scene, camera).then(done, done);
    else done();
  };
  mgr.onError = () => host.failed?.();

  // ---------- constants
  const RMK = 0.01 * 2.05, NAT = {};
  let RM = null;
  function rmAt(tt) {
    const T = RM.t;
    if (tt <= T[0]) return RM.f[0];
    for (let i = 1; i < T.length; i++) if (tt <= T[i]) { const k = (tt - T[i - 1]) / (T[i] - T[i - 1]); return RM.f[i - 1] + (RM.f[i] - RM.f[i - 1]) * k; }
    return RM.f[RM.f.length - 1];
  }
  const GETUP_S = 0.34, SL_A = 0.05, SL_B = 1.6, SL_SPD = 2.0, SL_K = 0.62;
  const BR = 0.19, G_B = 10.5, G_P = 31, SPEED = 4.5, JUMP = 8.4, GX = 7.4, GH = 2.1, GD = 1.25, WALL = 8.9;
  // role: "local" (vs a rival played by Hops' brain), "host" (online seat 0), "guest" (online seat 1)
  const opt = { diff: 1, len: 90, role: "local", names: null };

  // ---------- players
  const P = [];
  // One model, two players: the black tee, white trousers, white trainers and the hair in the texture are recoloured per player.
  function tint(mat, L) {
    mat = mat.clone();
    if (mat.map) mat.map.anisotropy = renderer.capabilities.getMaxAnisotropy();
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uShirt = { value: new THREE.Color(L.shirt) };
      sh.uniforms.uPants = { value: new THREE.Color(L.pants) };
      sh.uniforms.uShoe = { value: new THREE.Color(L.shoes) };
      sh.uniforms.uHair = { value: new THREE.Color(L.hair) };
      sh.vertexShader = "attribute float aH;varying float vH;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvH=aH;");
      sh.fragmentShader = "uniform vec3 uShirt,uPants,uShoe,uHair;varying float vH;\n" + sh.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
   {vec3 c=diffuseColor.rgb;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));float sat=mx-mn;
    float shirt=(1.-smoothstep(.035,.07,sat))*(1.-smoothstep(.16,.26,mx))*smoothstep(.44,.47,vH)*(1.-smoothstep(.83,.86,vH));
    float white=(1.-smoothstep(.08,.14,sat))*smoothstep(.2,.32,mx);
    float pants=white*smoothstep(.055,.075,vH)*(1.-smoothstep(.55,.58,vH));
    float shoe=white*(1.-smoothstep(.055,.075,vH));
    diffuseColor.rgb=mix(diffuseColor.rgb,uShirt*(.45+mx*3.0),shirt);
    diffuseColor.rgb=mix(diffuseColor.rgb,uPants*(.25+mx*.95),pants);
    diffuseColor.rgb=mix(diffuseColor.rgb,uShoe*(.3+mx*.9),shoe);
    float hair=smoothstep(.925,.942,vH)*(1.-smoothstep(.4,.55,mx));
    diffuseColor.rgb=mix(diffuseColor.rgb,uHair*(.55+mx*2.2),hair);}`);
    };
    mat.customProgramCacheKey = () => "look" + L.shirt + "_" + L.pants + "_" + L.shoes + "_" + L.hair;
    return mat;
  }
  let HEADY = 2.05;
  function setupPlayers() {
    const base = playerProto.scene;
    let sk;
    base.traverse((o) => { if (o.isSkinnedMesh) sk = o; });
    const geo = sk.geometry;
    {
      // each vertex's height up the body (0 feet, 1 top of the head): the tint shader picks shirt, trousers, shoes and hair by it
      const bones = sk.skeleton.bones, inv = sk.skeleton.boneInverses;
      const bp = (n) => { const i = bones.findIndex((b) => b.name.replace(/^mixamorig:?/, "") === n); return new THREE.Vector3().setFromMatrixPosition(inv[i].clone().invert()); };
      const up = bp("Head").sub(bp("Hips")).normalize(), pa = geo.attributes.position, v = new THREE.Vector3(), h = new Float32Array(pa.count);
      let lo = 1e9, hi = -1e9;
      for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i).applyMatrix4(sk.bindMatrix); h[i] = v.dot(up); lo = Math.min(lo, h[i]); hi = Math.max(hi, h[i]); }
      for (let i = 0; i < pa.count; i++) h[i] = (h[i] - lo) / (hi - lo);
      geo.setAttribute("aH", new THREE.BufferAttribute(h, 1));
    }
    // red tee + indigo jeans + white trainers + brown hair / teal tee + charcoal joggers + black trainers + black hair
    const looks = [
      { shirt: 0xc8281c, pants: 0x2c3c5e, shoes: 0xf2f2f0, hair: 0x4a2c17 },
      { shirt: 0x0b8a93, pants: 0x3b3b40, shoes: 0x1d1d20, hair: 0x0f0e0d },
    ];
    for (let i = 0; i < 2; i++) {
      const r = SkeletonUtils.clone(base), grp = new THREE.Group();
      grp.add(r);
      r.traverse((o) => { if (o.isSkinnedMesh) { o.castShadow = true; o.frustumCulled = false; o.material = tint(o.material, looks[i]); } });
      grp.scale.setScalar(2.05);
      scene.add(grp);
      const bones = {};
      r.traverse((o) => { if (o.isBone) bones[o.name.replace(/^mixamorig:?/, "")] = o; });
      const mixer = new THREE.AnimationMixer(r), act = {};
      for (const k in clips) act[k] = mixer.clipAction(clips[k]);
      if (clips.stunned) { const gu = clips.stunned.clone(); gu.name = "getup"; act.getup = mixer.clipAction(gu); } // the fall played backwards = getting up
      ["kick", "header", "scissor", "tackle", "stunned", "getup", "runjump", "defeat"].forEach((k) => { if (!act[k]) return; act[k].setLoop(THREE.LoopOnce); act[k].clampWhenFinished = true; });
      const p = { i, grp, root: r, mixer, act, bones, cur: null, x: 0, y: 0, vx: 0, vy: 0, f: i ? -1 : 1, face: i ? -1 : 1, sdir: i ? -1 : 1, kick: 0, kcd: 0, slide: 0, stun: 0, air: false, super: 0, ai: false, think: 0, want: {}, stats: { s: 0, h: 0, p: 0, t: 0 } };
      play(p, "idle");
      P.push(p);
    }
    const p = P[0];
    p.mixer.update(0);
    p.grp.position.set(0, 0, 0);
    p.grp.updateMatrixWorld(true);
    const v = new THREE.Vector3();
    p.bones.Head.getWorldPosition(v);
    HEADY = v.y + 0.08;
  }
  function play(p, name, fade = 0.12, speed = 1, from = 0) {
    if (p.cur === name && !from) return;
    const a = p.act[name];
    if (!a) return;
    a.reset();
    a.timeScale = speed;
    a.time = from;
    if (name === "idle" && !from) { a.time = Math.random() * a.getClip().duration; a.timeScale = 0.85 + 0.3 * Math.random(); }
    a.enabled = true;
    a.setEffectiveWeight(1);
    if (p.cur && p.act[p.cur]) a.crossFadeFrom(p.act[p.cur], fade, true);
    a.play();
    p.cur = name;
  }

  // ---------- game state
  const ball = { x: 0, y: 3, vx: 0, vy: 0, spin: 0, fire: 0, last: -1 };
  let idleGoal = 0;
  let over = false, score = [0, 0], clock = 90, running = false, pause = 0, slowmo = 0, golden = false, shake = 0, idleCam = false, goalTimer = 0, frozen = false;
  let kickoffs = 0; // counts kick-offs, so the guest knows when the host reset
  function resetPositions(towards) {
    if (!P.length) return;
    P[0].x = -3;
    P[1].x = 3;
    P.forEach((p) => {
      p.emote = null; p.bk = null; p.spinT = -1; p.spinBall = 0; p.y = 0; p.vx = p.vy = 0; p.prevWant = null; p.face = p.f;
      p.yaw = p.f > 0 ? Math.PI / 2 - 0.42 : -Math.PI / 2 + 0.42; p.grp.rotation.y = p.yaw;
      p.kick = p.slide = p.stun = 0; p.air = false; p.want = {}; p.kbuf = p.sbuf = p.push = p.bike = p.headT = p.hbuf = p.jbuf = 0; p.flew = 0;
      // kick-off: cut straight to the idle pose facing the other goal (a crossfade from a celebration or a spin read as a turn)
      p.mixer.stopAllAction(); p.cur = null; play(p, "idle", 0);
    });
    Object.assign(ball, { x: 0, y: 3.2, vx: towards * 1.5, vy: 0, spin: 0, fire: 0, legal: {}, wasIn: {}, last: -1, noHit: 0 });
    trail.length = 0;
    kickoffs++;
    snap();
  }

  // ---------- input
  const keys = {}, tp = {}, hits = {}, thits = {}; // hits: presses since the last frame, kept even if the key is already up again
  const GAME_KEYS = ["Space", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];
  const busy = () => !running || !!document.querySelector('[role="dialog"]');
  on(window, "keydown", (e) => {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (!running && !goalTimer) return;
    if (GAME_KEYS.includes(e.code) && !busy()) e.preventDefault();
    if (e.code === "Escape" && running && opt.role === "local") { host.menu(); return; }
    if (!e.repeat) { keys[e.code] = performance.now(); hits[e.code] = 1; }
  });
  on(window, "keyup", (e) => { delete keys[e.code]; });
  on(window, "blur", () => { for (const k in keys) delete keys[k]; for (const k in tp) delete tp[k]; });
  root.querySelectorAll(".pads button").forEach((b) => {
    const k = b.dataset.k;
    on(b, "pointerdown", (e) => { e.preventDefault(); tp[k] = performance.now(); thits[k] = 1; sound.wake(); });
    ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => on(b, ev, () => delete tp[k]));
  });
  on($("menu"), "click", () => host.menu());
  on($("full"), "click", () => host.full());
  const pressed = {};
  function edge(id, v) { const was = pressed[id]; pressed[id] = v; return v && !was; }
  // presses of the player this page steers, counted so the other page never misses one (a tap between two messages still arrives)
  const myCount = { j: 0, k: 0, s: 0, h: 0 };
  function readInput() {
    const me = opt.role === "guest" ? P[1] : P[0];
    const H = keys.KeyE || keys.KeyL || tp.h, L = keys.KeyA || keys.ArrowLeft || tp.l, R = keys.KeyD || keys.ArrowRight || tp.r;
    const J = keys.KeyW || keys.ArrowUp || tp.j, K = keys.Space || keys.KeyK || keys.KeyJ || tp.k, S = keys.KeyS || keys.ArrowDown || tp.s;
    const hk = (...c) => c.some((x) => x && hits[x]);
    me.want = {
      l: !!L, r: !!R,
      j: edge("aj", !!J) || hk("KeyW", "ArrowUp") || !!thits.j,
      k: edge("ak", !!K) || hk("Space", "KeyK", "KeyJ") || !!thits.k,
      s: edge("as", !!S) || hk("KeyS", "ArrowDown") || !!thits.s,
      h: edge("ah", !!H) || hk("KeyE", "KeyL") || !!thits.h,
    };
    for (const e of ["j", "k", "s", "h"]) if (me.want[e]) myCount[e]++;
    // the other person's player online: their held keys and any presses not used yet
    if (opt.role !== "local") {
      const o = opt.role === "host" ? P[1] : P[0];
      o.want = { l: !!remote.l, r: !!remote.r, j: remote.pj > 0, k: remote.pk > 0, s: remote.ps > 0, h: remote.ph > 0 };
      remote.pj = remote.pk = remote.ps = remote.ph = 0;
    }
    // on a fast screen a frame can pass with no physics step: carry the presses until a step has seen them
    for (const p of P) {
      if (p.ai) continue;
      const o = p.prevWant;
      if (o && !p.stepped) for (const e of ["j", "k", "s", "h"]) p.want[e] = p.want[e] || o[e];
      p.prevWant = p.want;
      p.stepped = false;
    }
    for (const k in hits) delete hits[k];
    for (const k in thits) delete thits[k];
  }
  // the other person's keys (online): held left/right and press counters seen so far
  const remote = { l: 0, r: 0, c: { j: 0, k: 0, s: 0, h: 0 }, pj: 0, pk: 0, ps: 0, ph: 0 };
  function takeRemote(m) {
    if (!m) return;
    if (opt.role === "host") hostHear(m);
    remote.l = m.l ? 1 : 0;
    remote.r = m.r ? 1 : 0;
    const c = m.c || {};
    for (const e of ["j", "k", "s", "h"]) {
      const n = +c[e] || 0;
      if (n > remote.c[e]) { remote["p" + e] += n - remote.c[e]; remote.c[e] = n; }
      else if (n < remote.c[e]) remote.c[e] = n; // their page started over
    }
  }

  // ---------- Hops
  const AIL = [
    { spd: 0.72, react: 0.22, miss: 0.3, jump: 0.55, sup: 0.4 },
    { spd: 0.88, react: 0.12, miss: 0.12, jump: 0.8, sup: 0.75 },
    { spd: 1, react: 0.06, miss: 0.03, jump: 0.95, sup: 1 },
  ];
  function predictLanding() {
    let x = ball.x, y = ball.y, vx = ball.vx, vy = ball.vy;
    for (let s = 0; s < 1.2; s += 1 / 30) { vy -= G_B / 30; x += vx / 30; y += vy / 30; if (y < 1.2 && vy < 0) return { x, t: s }; }
    return { x, t: 1.2 };
  }
  // the in-between strengths (a rival's band, src/games/shared/persona.ts) blend two rows: diff 0.5 = Easy-to-Normal
  function ailAt(d) {
    const i = Math.max(0, Math.min(AIL.length - 1, d)), lo = Math.floor(i), hi = Math.min(AIL.length - 1, lo + 1), k = i - lo;
    if (!k) return AIL[lo];
    const out = {};
    for (const key of Object.keys(AIL[lo])) out[key] = AIL[lo][key] + (AIL[hi][key] - AIL[lo][key]) * k;
    return out;
  }
  function hops(p, dt) {
    const c = ailAt(opt.diff);
    p.think -= dt;
    if (p.think > 0) return;
    p.think = c.react * (0.7 + Math.random() * 0.6);
    const w = { l: 0, r: 0, j: 0, k: 0, s: 0 }, me = p.x, f = p.f;
    const land = predictLanding(), bx = ball.y > 1.4 ? land.x : ball.x;
    const ballBehind = (ball.x - me) * f < -0.1; // ball between me and my goal
    let tx = ballBehind ? bx - f * 1.0 : bx - f * 0.55;
    if (ball.vx * f < -2.5 && !ballBehind) tx = f < 0 ? Math.min(GX - 0.9, Math.max(bx + 1.2, tx)) : Math.max(-GX + 0.9, Math.min(bx - 1.2, tx));
    const o = P[1 - p.i], danger = o.super >= 1 && Math.abs(o.x - ball.x) < 2.5 && Math.abs(o.x - ball.x) < Math.abs(me - ball.x) && !ballBehind;
    if (danger) tx = bx - f * 1.6;
    if (tx < me - 0.15) w.l = 1; else if (tx > me + 0.15) w.r = 1;
    const dx = (ball.x - me) * p.f, high = ball.y > 1.9 && ball.y < 4.2;
    if (high && dx > -0.4 && dx < 1.4 && Math.random() < c.jump && ball.vy < 3) w.h = 1;
    if (dx > 0 && dx < 1.25 && ball.y < 1.3 && Math.random() > c.miss) w.k = 1;
    if (p.air && dx > -0.2 && dx < 1.3 && ball.y > p.y + 1.1 && ball.y < p.y + 2.6 && Math.random() > c.miss) w.k = 1;
    if (!ballBehind && dx > 0.8 && dx < 2.4 && ball.y < 0.6 && Math.abs(P[0].x - ball.x) < 1.1 && (p.fouls || 0) < 2 && Math.random() < 0.18 * opt.diff) w.s = 1;
    if (ballBehind && dx > -1 && dx < -0.25 && ball.y < 0.9 && Math.random() > c.miss) w.k = 1;
    if (ballBehind && p.face !== p.f && dx > -2.1 && dx < -0.1 && ball.y > 0.8 && ball.y < 2.6 && Math.random() > c.miss) w.k = 1;
    else if (ballBehind && Math.abs(ball.x - me) < 0.9 && ball.y < 1.6) w.j = 1;
    p.want = w;
    p.spd = c.spd;
  }

  // ---------- physics
  const tv = new THREE.Vector3();
  function footX(p) {
    let best = -1e9, bx = p.x;
    for (const n of ["LeftToeBase", "RightToeBase", "LeftFoot", "RightFoot"]) {
      const b = p.bones[n];
      if (!b) continue;
      b.getWorldPosition(tv);
      const d = (tv.x - p.x) * p.sdir;
      if (d > best) { best = d; bx = tv.x; }
    }
    return bx;
  }
  function slideHot(p) { const s = SL_A + p.slideT; return p.slide > 0 && s > 0.22 && s < 1.15; }
  function snap() { for (const p of P) { p.px = p.x; p.py = p.y; } ball.px = ball.x; ball.py = ball.y; }
  function plant(p, al) {
    const rx = al === undefined || p.px === undefined ? p.x : p.px + (p.x - p.px) * al, ry = al === undefined || p.py === undefined ? p.y : p.py + (p.y - p.py) * al;
    p.grp.position.set(rx + (p.ox || 0), ry, PZ);
    p.grp.updateMatrixWorld(true);
    let lo = 9;
    for (const n of ["LeftToeBase", "RightToeBase", "LeftFoot", "RightFoot", "Hips", "Head", "LeftHand", "RightHand"]) {
      const b = p.bones[n];
      if (b) { b.getWorldPosition(tv); lo = Math.min(lo, tv.y - (n.endsWith("ToeBase") ? 0.03 : n === "Hips" ? 0.12 : n === "Head" ? 0.12 : 0.05)); }
    }
    if (lo < 0) p.grp.position.y = ry - lo;
  }
  function headPos(p) { return { x: p.x + p.f * 0.06, y: p.y + (p.slide > 0 || p.stun > 0 ? 0.6 : HEADY) }; }
  // Shots aim at the other goal on a solved arc, so the same touch always does the same thing.
  function aimShot(p, speed, ty, g) {
    const tx = p.f * (GX + 0.35), dx = (tx - ball.x) * p.f;
    const vx = p.f * speed;
    let vy;
    if (dx < 0.6) vy = 3;
    else { const T = dx / speed; vy = (ty - ball.y + 0.5 * g * T * T) / T; }
    return { vx, vy: Math.max(-5, Math.min(9.5, vy)) };
  }
  function aimIn(p) { const ax = (p.want.r ? 1 : 0) - (p.want.l ? 1 : 0); return ax * p.f; } // +1 toward goal, -1 back
  const KZ = { g: { x0: -0.2, x1: 1.0, y0: 0, y1: 1.15 }, a: { x0: -0.35, x1: 1.1, y0: 0.55, y1: 2.1 } };
  function inZone(p, air) { const z = air ? KZ.a : KZ.g, dx = (ball.x - p.x) * p.f, dy = ball.y - p.y; return dx > z.x0 && dx < z.x1 && dy > z.y0 - BR && dy < z.y1 + BR; }
  function inRear(p, h = 1.0) { const dx = (ball.x - p.x) * p.f, dy = ball.y - p.y; return !p.air && dx > -1.05 && dx <= -0.2 && dy < h; }
  const KNEE = 0.5, SPIN_SPD = 2.1, SPIN_END = 0.64; // the spin clip's hips face the other way at 0.64 s
  function startSpin(p, shoot) {
    if (Math.abs(ball.x) > GX - 0.25) { flick(p); return; }
    p.spinT = 0; p.spinBall = 1; p.spinShot = !!shoot;
    let best = 9;
    for (const n of ["RightToeBase", "LeftToeBase"]) {
      const bo = p.bones[n];
      if (bo) { bo.getWorldPosition(tv); const d = Math.abs(tv.x - ball.x); if (d < best) { best = d; p.spinFoot = n; } }
    }
    p.face = -p.f; p.kcd = 0.4; p.kbuf = 0;
    play(p, "spin", 0.06, SPIN_SPD, 0);
    sfx.kick(0.3);
  }
  function stepSpin(p, dt) {
    if (p.stun > 0 || p.emote) { p.spinT = -1; p.spinBall = 0; return; }
    p.spinT += dt * SPIN_SPD;
    const k = Math.min(1, p.spinT / SPIN_END);
    p.vx *= Math.pow(0.08, dt);
    p.vy -= G_P * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.y <= 0) { p.y = 0; p.vy = 0; p.air = false; }
    p.x = Math.max(-GX - 0.6, Math.min(GX + 0.6, p.x));
    if (p.spinBall) {
      const q = P[1 - p.i];
      if (Math.abs(q.x - ball.x) < 0.5 && ball.y < 1.3) p.spinBall = 0; // the other player can still poke it away
      else {
        let fx = p.x - p.f * 0.42 * Math.cos(Math.PI * k);
        const bo = p.bones[p.spinFoot || "RightToeBase"];
        if (bo) { bo.getWorldPosition(tv); fx = tv.x; }
        fx = Math.max(-GX + BR, Math.min(GX - BR, fx));
        const nx = ball.x + (fx - ball.x) * Math.min(1, dt * 28);
        ball.vx = (nx - ball.x) / dt; ball.x = nx; ball.y = BR; ball.vy = 0; ball.last = p.i; ball.noHit = 0.15; ball.spin = -ball.vx / BR;
      }
    }
    if (k >= 1) {
      p.spinT = -1; p.face = p.f; p.yaw = (p.yaw === undefined ? 0 : p.yaw) + Math.PI;
      play(p, "run", 0, 1.2);
      p.vx = p.f * SPEED * 0.7;
      if (p.spinBall) {
        ball.x = p.x + p.f * 0.45;
        if (p.spinShot) {
          const sup = p.super >= 1, o = aimShot(p, sup ? 19 : 11, sup ? 1 : 0.9, sup ? G_B * 0.15 : G_B);
          ball.vx = o.vx; ball.vy = o.vy; ball.spin = -p.f * 18; ball.noHit = 0.15; p.stats.s++; p.kick = 0.25;
          play(p, "kick", 0.05, 2.4, 0.45); sfx.kick(0.9); ring(ball.x, ball.y, 0.8, 0xffffff);
          if (sup) { ball.fire = 1.6; p.super = 0; p.stats.p++; slowmo = 0.35; shake = 0.5; sfx.super(); burst(ball.x, ball.y, 0xffb030, 40, 7); } else charge(p, 0.09);
        } else { ball.vx = p.f * 4.8; ball.vy = 0.6; }
      }
      p.spinBall = 0; p.spinShot = false;
    }
  }
  function stepPlayer(p, dt) {
    const sp = SPEED * (p.spd || 1);
    p.stepped = true;
    if (p.spinT >= 0 && p.spinT !== undefined && p.spinT !== -1) {
      if (p.want.s || p.want.h || p.want.j) { p.spinT = -1; p.spinBall = 0; p.kcd = 0; } // a slide, header or jump press breaks out of the spin
      else { stepSpin(p, dt); return; }
    }
    if (p.emote) { // after a goal or at full time: the scorer dances, the other one hangs his head
      p.stun = p.slide = p.kick = p.headT = 0; p.vx *= Math.pow(0.02, dt); p.vy -= G_P * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.y <= 0) { p.y = 0; p.vy = 0; p.air = false; }
      if (!p.air && p.cur !== p.emote) play(p, p.emote, 0.35, 1);
      return;
    }
    if (p.bk) { if (p.stun > 0) p.bk = null; else stepBike(p, dt); }
    p.kcd -= dt; p.scd = (p.scd || 0) - dt; p.kbuf = Math.max(0, (p.kbuf || 0) - dt);
    if (p.stun > 0) {
      p.stun -= dt;
      p.vx *= p.air ? Math.pow(0.6, dt) : Math.pow(0.004, dt);
      p.kbuf = 0;
      // knocked down: a short moment on the floor, then he gets up (the fall clip played backwards) before control comes back
      if (p.stun < GETUP_S && !p.air && p.cur !== "getup") play(p, "getup", 0.12, -0.9 / GETUP_S, 0.95);
      if (p.stun <= 0) play(p, "idle", 0.12);
    } else if (p.slide > 0) {
      p.slideT += dt * SL_SPD;
      const s = Math.min(SL_B, SL_A + p.slideT), nx = p.slideX0 + p.sdir * (rmAt(s) - rmAt(SL_A)) * RMK * SL_K;
      p.vx = (nx - p.x) / dt;
      if (s >= SL_B) { p.slide = 0; p.vx *= 0.5; play(p, "idle", 0.12); }
    } else {
      const ax = p.bike > 0 ? 0 : (p.want.r ? 1 : 0) - (p.want.l ? 1 : 0), back = ax * p.f < 0;
      if (ax && !p.air && p.kick <= 0 && p.headT <= 0) p.face = ax;
      p.push = Math.max(0, (p.push || 0) - dt);
      if (p.push > 0) p.vx *= Math.pow(0.02, dt);
      else if (p.bike > 0) p.vx *= Math.pow(p.air ? 0.3 : 0.0005, dt);
      else p.vx += (ax * sp * (back ? 0.88 : 1) - p.vx) * Math.min(1, dt * (p.air ? 10 : 20));
      if (p.want.h) p.hbuf = 0.22;
      if (p.want.j) p.jbuf = 0.15;
      p.hbuf = Math.max(0, (p.hbuf || 0) - dt);
      p.jbuf = Math.max(0, (p.jbuf || 0) - dt);
      if (p.hbuf > 0 && p.kcd <= 0.08) {
        p.hbuf = 0; p.jbuf = 0;
        if (!p.air) { p.vy = JUMP; p.air = true; }
        p.headT = 0.4; p.hdHit = 0; p.kcd = 0.34; p.supH = p.super >= 1;
        play(p, "header", 0.05, 2, 0.15); sfx.jump();
      } else if (p.jbuf > 0 && !p.air && p.kick <= 0.1) {
        p.jbuf = 0; p.vy = JUMP; p.air = true;
        play(p, "runjump", 0.05, 1.4, 0.12); sfx.jump();
      }
      if (p.want.s) p.sbuf = 0.3;
      p.sbuf = Math.max(0, (p.sbuf || 0) - dt);
      if (p.sbuf > 0 && !p.air && p.kick <= 0.12 && p.scd <= 0 && RM) {
        p.kick = 0; p.sbuf = 0; p.slide = 1; p.slideT = 0; p.slideX0 = p.x; p.slHit = 0; p.scd = 1.05; p.sdir = p.face; p.stats.t++;
        play(p, "tackle", 0.06, SL_SPD, SL_A); sfx.slide();
      } else if (p.want.k && p.kcd <= 0 && p.kbuf <= 0) p.kbuf = 0.16; // a press is kept for 0.16 s: early presses still connect
      if (p.kbuf > 0 && p.kcd <= 0 && inZone(p, p.air)) strike(p);
      // SPACE with the ball behind you: from knee height up it's a bicycle kick, on the ground a spin turn that ends in a shot
      else if (p.kbuf > 0 && p.kcd <= 0 && !p.air && ball.y > KNEE && (airBehind(p) || inRear(p, 2.6))) bicycle(p);
      else if (p.kbuf > 0 && p.kcd <= 0 && inRear(p)) { if (ball.y <= KNEE && p.act.spin) startSpin(p, true); else flick(p); }
      // running back onto a ball on the ground: take it with a spin turn and send it back the other way (automatic)
      else if (p.face !== p.f && p.kcd <= 0 && !p.air && ball.y < 0.7 && inRear(p, 1.6) && p.act.spin) startSpin(p);
      else if (p.kbuf > 0 && p.kbuf <= dt * 1.01 && p.kcd <= 0) { p.kcd = 0.26; p.kick = 0.16; play(p, p.air ? "header" : "kick", 0.05, 2.6, p.air ? 0.1 : 0.35); } // a clean miss costs a moment
    }
    p.kick = Math.max(0, p.kick - dt); p.bike = Math.max(0, (p.bike || 0) - dt); p.headT = Math.max(0, (p.headT || 0) - dt);
    p.vy -= G_P * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.y <= 0) {
      if (p.flew && p.vy < -5) { p.y = 0; p.vy = -p.vy * 0.28; p.vx *= 0.55; dust(p.x, 0, 14); shake = Math.max(shake, 0.3); sfx.bump(); p.flew = 0; }
      else {
        if (p.air) { dust(p.x, 0, 6); if (p.kick <= 0 && p.stun <= 0 && p.slide <= 0) play(p, Math.abs(p.vx) > 0.8 ? "run" : "idle", 0.08); }
        p.y = 0; p.vy = 0; p.air = false; p.flew = 0;
      }
    }
    p.x = Math.max(-GX - 0.6, Math.min(GX + 0.6, p.x));
    if (!p.air && p.kick <= 0 && p.slide <= 0 && p.stun <= 0) {
      const s = Math.abs(p.vx);
      const moving = p.cur === "run" || p.cur === "sprint", fast = p.cur === "sprint";
      const want = p.push > 0 && s > 0.4 && p.act.back ? "back" : s > (fast ? 3.6 : 4.1) ? "sprint" : s > (moving ? 0.35 : 0.8) ? "run" : "idle";
      play(p, want, want === "idle" ? 0.18 : 0.12, 1);
      if (want !== "idle") p.act[want].timeScale = Math.max(0.55, Math.min(1.45, s / (NAT[want] || 3.2)));
    }
    if (p.stun <= 0 && p.slide <= 0) {
      const ax = (p.want.r ? 1 : 0) - (p.want.l ? 1 : 0);
      if (p.bike > 0) p.face = -p.f;
      else if (p.kick > 0 || p.headT > 0) p.face = p.f;
      else if (ax && !p.air) { p.face = ax; p.still = 0; }
      else if (!ax) { p.still = (p.still || 0) + dt; if (p.still > 0.35 && !p.air) p.face = p.f; }
    }
  }
  // Bicycle kick: back to the goal he attacks, the player falls back and his foot meets the ball over his head, then it flies at
  // their goal. The ball is guided onto the kicking foot so the contact really happens on screen.
  const BK_FROM = 0.45, BK_SPD = 1.9, BK_HIT = 0.88; // scissor clip: the right toe is highest over the head at 0.88 s
  function airBehind(p) { if (Math.abs(ball.x) > GX - 0.25) return false; const dx = (ball.x - p.x) * p.f, dy = ball.y - p.y; return dx > -2.2 && dx < -0.1 && ball.y > KNEE && dy < 2.7 && ball.vy < 4; }
  function bicycle(p) {
    p.kbuf = 0; p.kcd = 1; p.kick = 1.15; p.stats.s++; p.face = -p.f; p.bike = 1.15; p.vy = 3.2; p.air = true;
    { const d = Math.abs(ball.x - p.x), T = (BK_HIT - BK_FROM) / BK_SPD; p.vx = d > 0.45 ? -p.f * Math.min(6.5, (d - 0.35) / T) : p.vx * 0.2; } // leap back toward the ball
    p.bk = { t: 0, T: (BK_HIT - BK_FROM) / BK_SPD, x0: ball.x, y0: ball.y };
    ball.last = p.i; ball.noHit = 0.6; ball.vx = ball.vy = 0;
    play(p, "scissor", 0.05, BK_SPD, BK_FROM);
    dust(p.x, 0.05, 10);
  }
  function stepBike(p, dt) {
    const b = p.bk;
    b.t += dt;
    const k = Math.min(1, b.t / b.T), e = k * k * (3 - 2 * k);
    let tx = p.x - p.f * 0.25, ty = -1;
    for (const n of ["RightToeBase", "LeftToeBase"]) { const bo = p.bones[n]; if (bo) { bo.getWorldPosition(tv); if (tv.y > ty) { tx = tv.x; ty = tv.y; } } }
    if (ty < 0) ty = p.y + 1.9;
    tx = Math.max(-GX + BR, Math.min(GX - BR, tx));
    ball.x = b.x0 + (tx - b.x0) * e; ball.y = Math.max(BR, b.y0 + (ty + BR * 0.6 - b.y0) * e); ball.vx = 0; ball.vy = 0; ball.noHit = 0.2; ball.last = p.i;
    if (k >= 1) {
      p.bk = null;
      const o = aimShot(p, 13, 1.1, G_B);
      ball.vx = o.vx; ball.vy = o.vy; ball.spin = p.f * 20; ball.noHit = 0.45;
      sfx.kick(1); ring(ball.x, ball.y, 1, 0xffffff); burst(ball.x, ball.y, 0xffffff, 16, 4); shake = Math.max(shake, 0.3); charge(p, 0.12);
    }
  }
  // Ball behind you while facing the goal: a rainbow flick lifts it over your head and drops it about 2 m in front of you.
  function flick(p) {
    p.face = p.f; p.kbuf = 0; p.kcd = 0.38; p.kick = 0.24; p.stats.s++;
    const land = p.x + p.f * 2.1, vy = 7.6, T = (vy + Math.sqrt(vy * vy + 2 * G_B * Math.max(0, ball.y - BR))) / G_B;
    ball.vx = (land - ball.x) / T; ball.vy = vy; ball.spin = p.f * 14; ball.last = p.i; ball.noHit = 0.55;
    play(p, "kick", 0.05, 2.4, 0.3); sfx.kick(0.5); ring(ball.x, ball.y, 0.6, 0xffffff); charge(p, 0.05);
  }
  function turnTo(p, dt) {
    const tg = p.emote ? (p.f > 0 ? 0.35 : -0.35) : p.face > 0 ? Math.PI / 2 - 0.42 : -Math.PI / 2 + 0.42;
    if (p.yaw === undefined) p.yaw = tg;
    p.yaw += (tg - p.yaw) * Math.min(1, dt * 13);
    p.grp.rotation.y = p.yaw;
  }
  function strike(p) {
    p.face = p.f;
    const air = p.air, sup = p.super >= 1, aim = aimIn(p);
    p.kbuf = 0; p.kcd = 0.3; p.kick = 0.2; p.stats.s++;
    let o;
    const g = sup ? G_B * 0.15 : G_B;
    if (sup) {
      o = aimShot(p, 19, air ? 0.7 : 1.0, g);
      ball.fire = 1.6; p.super = 0; p.stats.p++; slowmo = 0.35; shake = 0.5; sfx.super(); ring(ball.x, ball.y, 1.6, 0xffa020); burst(ball.x, ball.y, 0xffb030, 40, 7);
      play(p, air ? "header" : "kick", 0.05, air ? 1.8 : 2.2, air ? 0.1 : 0.42);
    } else if (air) {
      o = aimShot(p, aim < 0 ? 8 : 12, aim > 0 ? 0.45 : 0.9, g);
      sfx.kick(1); ring(ball.x, ball.y, 0.8, 0xffffff); charge(p, 0.1); play(p, "header", 0.05, 1.8, 0.1);
    } else {
      o = aim < 0 ? aimShot(p, 7.2, 2.2, g) : aim > 0 ? aimShot(p, 12.5, 0.55, g) : aimShot(p, 10, 1.15, g);
      sfx.kick(0.8); ring(ball.x, ball.y, 0.7, 0xffffff); charge(p, 0.09); play(p, "kick", 0.05, 2.2, 0.42);
    }
    ball.vx = o.vx; ball.vy = o.vy; ball.spin = -p.f * 18; ball.last = p.i; ball.noHit = 0.12;
    shake = Math.max(shake, sup ? 0.5 : 0.12);
  }
  function circleHit(cx, cy, r, p, e, kind) {
    if (kind !== "head" && p.vx * p.f < 0 && p.face === p.f) e = Math.min(e, 0.05);
    const dx = ball.x - cx, dy = ball.y - cy, d = Math.hypot(dx, dy), m = r + BR;
    if (d >= m || d < 1e-4) return false;
    const nx = dx / d, ny = dy / d;
    ball.x = cx + nx * m; ball.y = cy + ny * m;
    const rvx = ball.vx - p.vx, rvy = ball.vy - p.vy, dot = rvx * nx + rvy * ny;
    if (dot < 0) {
      ball.vx -= (1 + e) * dot * nx; ball.vy -= (1 + e) * dot * ny;
      if (kind === "head") {
        ball.vx += p.f * 0.8;
        if (Math.abs(dot) > 2) { sfx.head(); p.stats.h += p.headCD > 0 ? 0 : 1; p.headCD = 0.4; ring(ball.x, ball.y, 0.6, 0xffffff); charge(p, 0.07); }
      } else if (Math.abs(dot) > 3) sfx.bump();
      ball.last = p.i;
    }
    return true;
  }
  function charge(p, v) {
    const was = p.super;
    p.super = Math.min(1, p.super + v);
    if (was < 1 && p.super >= 1) {
      if (idleCam) return;
      if (mine(p)) toast(t.superReady);
      sfx.ready();
    }
  }
  const mine = (p) => (opt.role === "guest" ? p.i === 1 : p.i === 0);
  function roofAt(x) { const k = Math.max(0, Math.min(1, (Math.abs(x) - GX) / GD)); return GH + (GH * 0.55 - GH) * k; }
  function stepBall(dt) {
    // which goal tops the ball is above before it moves: it may never end the step under one of them (no tunnelling)
    const onRoof = [-1, 1].map((s) => { const k = (ball.x * s - GX) / GD; return k > -0.08 && k < 1.05 && ball.y > roofAt(ball.x) + BR * 0.3; });
    ball.vy -= G_B * dt; ball.vx *= 1 - 0.08 * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt;
    if (ball.fire > 0) { ball.fire -= dt; ball.vy += G_B * dt * 0.85; }
    if (ball.y < BR) {
      ball.y = BR;
      if (ball.vy < 0) { if (ball.vy < -3) sfx.bounce(Math.min(1, -ball.vy / 12)); ball.vy = -ball.vy * 0.66; if (Math.abs(ball.vy) < 0.6) ball.vy = 0; }
      ball.vx *= 1 - 1.6 * dt; ball.spin = -ball.vx / BR;
    }
    if (ball.y > 9) { ball.y = 9; ball.vy = -Math.abs(ball.vy) * 0.5; }
    if (ball.x > WALL - BR) { ball.x = WALL - BR; ball.vx = -Math.abs(ball.vx) * 0.5; }
    if (ball.x < -WALL + BR) { ball.x = -WALL + BR; ball.vx = Math.abs(ball.vx) * 0.5; }
    for (const s of [-1, 1]) {
      // crossbar
      const cx = GX * s, cy = GH, dx = ball.x - cx, dy = ball.y - cy, d = Math.hypot(dx, dy);
      if (d < BR + 0.06) {
        const nx = dx / d, ny = dy / d;
        ball.x = cx + nx * (BR + 0.06); ball.y = cy + ny * (BR + 0.06);
        const dot = ball.vx * nx + ball.vy * ny;
        if (dot < 0) { ball.vx -= 1.75 * dot * nx; ball.vy -= 1.75 * dot * ny; sfx.post(); shake = 0.25; ring(cx, cy, 0.5, 0xffffff); }
      }
      // the goal's top net: a solid sloped segment from the crossbar down to the back bar, from above and from inside
      {
        const ax = GX * s, ay = GH, bx2 = (GX + GD) * s, by = GH * 0.55, ex = bx2 - ax, ey = by - ay, L2 = ex * ex + ey * ey;
        const k = Math.max(0, Math.min(1, ((ball.x - ax) * ex + (ball.y - ay) * ey) / L2)), px = ax + ex * k, py = ay + ey * k, ddx = ball.x - px, ddy = ball.y - py, dd = Math.hypot(ddx, ddy);
        if (dd < BR && dd > 1e-5 && k > 0) {
          const nx = ddx / dd, ny = ddy / dd, dot = ball.vx * nx + ball.vy * ny;
          ball.x = px + nx * BR; ball.y = py + ny * BR;
          if (dot < 0) { ball.vx -= 1.3 * dot * nx; ball.vy -= 1.3 * dot * ny; ball.vx *= 0.85; if (-dot > 1.5) netPoke(s, px, py, Math.min(1, -dot / 10)); }
          if (ny > 0) { ball.roof = (ball.roof || 0) + dt; if (ball.roof > 0.35 && Math.hypot(ball.vx, ball.vy) < 2.5) { ball.vx = -s * 3.2; ball.vy = 4.2; ball.roof = 0; } }
        }
      }
      // back of the goal: a wall at every height, so nothing gets in from behind
      {
        const bx = (GX + GD) * s;
        if ((ball.x - bx) * s > -BR) {
          ball.x = bx - BR * s;
          if (ball.vx * s > 0) {
            if (ball.y < GH * 0.55) netPoke(s, bx, ball.y, Math.min(1, Math.abs(ball.vx) / 12));
            ball.vx = -ball.vx * (ball.y < GH * 0.55 ? 0.12 : 0.4);
            if (ball.y < GH * 0.55) ball.vy *= 0.5;
          }
        }
      }
    }
    ball.noHit = Math.max(0, (ball.noHit || 0) - dt);
    let touch = 0;
    for (const p of P) {
      // a super ball hits a player: he flies back, lands, and lies there a moment
      if (ball.fire > 0 && ball.last !== p.i && Math.abs(ball.x - p.x) < 0.3 + BR + 0.15 && ball.y < p.y + 2.5 && p.stun <= 0) {
        const d = -p.f; // back toward his own goal
        knock(p, { stun: 1.2, vx: d * 6.5, vy: 6.2, face: -d, flew: 1, speed: 1.5, from: 0.2 });
        ball.vx = -d * 2.2; ball.vy = 5.5; ball.fire = 0;
        ring(ball.x, ball.y, 1.6, 0xff6020); burst(ball.x, ball.y, 0xff8a30, 36, 8); sfx.stun(); shake = 0.7; slowmo = Math.max(slowmo, 0.45);
      }
      if (!(ball.noHit > 0 && ball.last === p.i)) {
        const h = headPos(p);
        let c = circleHit(h.x, h.y, 0.3, p, 0.6, "head");
        c = circleHit(p.x, p.y + (p.slide > 0 ? 0.38 : 1.35), p.slide > 0 ? 0.4 : 0.3, p, 0.3, "body") || c;
        if (p.slide <= 0) c = circleHit(p.x, p.y + 0.8, 0.3, p, 0.3, "body") || c;
        else if (slideHot(p)) {
          const fx = footX(p);
          // a slide that reaches a ball on the ground strikes it hard: at goal when sliding forward, a clearance when sliding back
          if (!p.slHit && ball.y < 0.7 && Math.abs(ball.x - fx) < 0.42 + BR && (ball.x - p.x) * p.sdir > -0.1) {
            p.slHit = 1; c = true;
            const o = p.sdir === p.f ? aimShot(p, 15, 0.45, G_B) : { vx: p.f * 4.5, vy: 8 };
            ball.vx = o.vx; ball.vy = o.vy; ball.spin = -p.sdir * 16; ball.last = p.i; ball.noHit = 0.2;
            p.stats.s++; sfx.kick(1); ring(ball.x, ball.y, 0.8, 0xffffff); dust(ball.x, 0.05, 8); shake = Math.max(shake, 0.18); charge(p, 0.08);
          } else { const hit = circleHit(fx, 0.18, 0.16, p, 0.5, "foot"); if (hit) p.slHit = 1; c = hit || c; }
        }
        c = circleHit(p.x + p.face * 0.12, p.y + 0.22, 0.22, p, 0.25, "foot") || c;
        if (c) touch |= 1 << p.i;
      }
      if (p.headT > 0 && !p.hdHit) {
        const h = headPos(p);
        if (Math.hypot(ball.x - h.x, ball.y - h.y) < 0.42 + BR) {
          p.hdHit = 1;
          const sup = p.supH && p.super >= 1, aim = aimIn(p);
          const o = sup ? aimShot(p, 17, 1.0, G_B * 0.15) : aimShot(p, aim < 0 ? 7 : aim > 0 ? 12 : 10, aim > 0 ? 0.5 : 1.0, G_B);
          ball.vx = o.vx; ball.vy = o.vy; ball.spin = -p.f * 10; ball.last = p.i; ball.noHit = 0.12; p.stats.h++;
          sfx.head(); sfx.kick(0.6); ring(ball.x, ball.y, 0.9, 0xffffff);
          if (sup) { ball.fire = 1.4; p.super = 0; p.stats.p++; slowmo = 0.3; shake = 0.45; sfx.super(); burst(ball.x, ball.y, 0xffb030, 30, 6); } else charge(p, 0.1);
        }
      }
    }
    ball.squeeze = touch === 3 ? (ball.squeeze || 0) + dt : 0;
    if (ball.squeeze > 0.12) {
      // trapped between both players: knock them apart the same distance and pop the ball up
      ball.vy = 7.5; ball.vx = 0; ball.squeeze = 0; ball.last = -1; ball.noHit = 0.25; sfx.bump(); dust(ball.x, 0.1, 8);
      for (const p of P) { const d = Math.sign(p.x - ball.x) || (p.f > 0 ? -1 : 1); p.vx = d * 4.2; p.push = 0.28; }
    }
    [-1, 1].forEach((s, i) => {
      if (!onRoof[i]) return;
      const k = (ball.x * s - GX) / GD;
      if (k > 0 && k < 1.05 && ball.y < roofAt(ball.x) + BR) { ball.y = roofAt(ball.x) + BR; if (ball.vy < 0) ball.vy = -ball.vy * 0.3; if (k < 0.05) ball.x = (GX + 0.05 * GD) * s; }
    });
    ball.legal = ball.legal || {};
    ball.wasIn = ball.wasIn || {};
    for (const s of [-1, 1]) {
      const inside = ball.x * s > GX;
      if (inside && !ball.wasIn[s]) ball.legal[s] = ball.y < GH - 0.02 && ball.y < roofAt(ball.x) + 0.05; // crossed the goal line: under the bar?
      if (inside && !ball.legal[s] && ball.y < roofAt(ball.x)) { ball.x = s * (GX - BR - 0.05); ball.vx = -s * Math.max(2, Math.abs(ball.vx) * 0.3); ball.vy = Math.max(ball.vy, 3); } // got in some other way: back in play
      ball.wasIn[s] = inside;
    }
    {
      const k = (Math.abs(ball.x) - GX) / GD;
      if (k > -0.05 && ball.y > roofAt(ball.x) - 0.05 && ball.y < GH + 0.8 && Math.hypot(ball.vx, ball.vy) < 1.2) {
        ball.rest = (ball.rest || 0) + dt;
        if (ball.rest > 0.5) { const s = Math.sign(ball.x); ball.vx = -s * 3.4; ball.vy = 4.6; ball.rest = 0; }
      } else ball.rest = 0;
    } // never stuck on top of a goal
    const sp = Math.hypot(ball.vx, ball.vy);
    if (sp > 23) { ball.vx *= 23 / sp; ball.vy *= 23 / sp; }
  }
  function knock(q, k) {
    q.knockAt = performance.now();
    q.stun = k.stun; q.slide = 0; q.kick = 0; q.headT = 0; q.bk = null; q.spinT = -1; q.spinBall = 0;
    q.face = k.face; q.vx = k.vx; q.vy = k.vy; q.air = true; q.flew = k.flew;
    play(q, "stunned", 0.05, k.speed, k.from);
    sfx.bump(); dust(q.x, 0.1, 10); shake = Math.max(shake, 0.25);
  }
  function stepPlayers() {
    // push apart, and a slide tackle knocks the other down
    const a = P[0], b = P[1], dx = b.x - a.x;
    if (Math.abs(dx) < 0.75 && Math.abs(a.y - b.y) < 1.6) {
      const o = (0.75 - Math.abs(dx)) * 0.25 * (dx < 0 ? -1 : 1);
      a.x -= o; b.x += o;
      if (a.vx * Math.sign(dx) > 0) a.vx *= 0.6;
      if (b.vx * Math.sign(dx) < 0) b.vx *= 0.6;
    }
    for (const [p, q] of [[a, b], [b, a]]) {
      if (slideHot(p) && q.stun <= 0 && q.y < 0.7 && q.spinT !== 0 && Math.abs(footX(p) - q.x) < 0.5) {
        if (!p.slHit && opt.role !== "guest") foul(p);
        knock(q, { stun: 0.8, vx: p.sdir * 3.2, vy: 3.6, face: -p.sdir, flew: 0, speed: 1.8, from: 0.25 }); // tripped: he goes over the slider
      }
    }
  }
  let forfeit = -1;
  function nameOf(i) { return opt.names?.[i] || (mine(P[i] || { i }) ? t.you : t.opp); }
  function showCards() {
    for (const p of P) {
      const el = $(p.i ? "nB" : "nA");
      let c = el.querySelector(".cards");
      if (!c) { c = document.createElement("span"); c.className = "cards"; el.appendChild(c); }
      c.replaceChildren();
      if (p.fouls >= 2) { const u = document.createElement("u"); u.className = p.fouls >= 3 ? "r" : "y"; c.appendChild(u); }
    }
  }
  function cardShow(p, red) {
    const c = $("card2");
    c.className = "card2 " + (red ? "r" : "y");
    $("card2t").textContent = (red ? t.red : t.yellow) + " · " + nameOf(p.i);
    requestAnimationFrame(() => c.classList.add("on"));
    setTimeout(() => c.classList.remove("on"), red ? 2400 : 1700);
    sfx.whistle();
    showCards();
  }
  // a connected slide is a foul (one that wins the ball first isn't); the 2nd is a yellow card, the 3rd a red: a free goal for the other
  function foul(p) {
    if (idleCam) return;
    p.fouls = (p.fouls || 0) + 1;
    if (p.fouls < 2 || over) return;
    const red = p.fouls >= 3;
    cardShow(p, red);
    if (!red) toast(mine(p) ? t.oneMore : t.onYellow.replace("{n}", nameOf(p.i)));
    else {
      // red card: the other player is given a goal, and the sent-off player's cards are wiped clean
      running = false; goalTimer = 99; p.fouls = 0;
      const q = P[1 - p.i];
      later(() => { showCards(); goalTimer = 0; goal(q.i, t.freeGoal); }, 1600);
    }
  }
  const timers = [];
  function later(fn, ms) { const id = setTimeout(() => { if (!dead) fn(); }, ms); timers.push(id); }
  function goalFx(team, label) {
    if (P[team].act.dance) P[team].emote = "dance";
    if (P[1 - team].act.defeat) P[1 - team].emote = "defeat";
    slowmo = 1.1; shake = 0.6;
    const f = $("flash");
    const who = mine(P[team]) ? t.youScore : t.scores.replace("{n}", nameOf(team));
    const small = document.createElement("small");
    small.textContent = who;
    f.replaceChildren(label || t.goal, small);
    f.classList.add("on");
    later(() => f.classList.remove("on"), 1700);
    sfx.goal();
  }
  function goal(team, label) {
    score[team]++;
    running = false;
    goalTimer = 3.4;
    goalFx(team, label);
    hud();
    if (opt.role === "host") sendState(true);
    if (golden) { over = true; later(end, 2200); }
  }

  // ---------- effects
  const fx = new THREE.Group();
  scene.add(fx);
  const softTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.4, "rgba(255,255,255,.5)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const ringTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"); g.strokeStyle = "#fff"; g.lineWidth = 10; g.beginPath(); g.arc(64, 64, 54, 0, 7); g.stroke(); return new THREE.CanvasTexture(c); })();
  // sprites are pooled: one material per sprite, reused, so no shader is compiled or freed mid-game
  const parts = [], pool = [];
  function spawn(tex, x, y, z, col, size, life, vx, vy, vz, grav, add = true) {
    let s = pool.pop();
    if (!s) { s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false })); }
    const m = s.material;
    m.map = tex; m.color.set(col); m.blending = add ? THREE.AdditiveBlending : THREE.NormalBlending; m.opacity = 1; m.needsUpdate = true;
    s.position.set(x, y, z); s.scale.setScalar(size); s.userData.grow = 0; s.visible = true;
    fx.add(s);
    parts.push({ s, life, max: life, vx, vy, vz, grav, size });
    return s;
  }
  let ringT = 0;
  function ring(x, y, size, col) { const n = performance.now(); if (n - ringT < 100) return; ringT = n; spawn(ringTex, x, y, PZ + 0.3, col, 0.2, 0.35, 0, 0, 0, 0).userData.grow = size * 4.5; }
  function burst(x, y, col, n, sp) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = sp * (0.3 + Math.random()); spawn(softTex, x, y, PZ + (Math.random() - 0.5), col, 0.18 + Math.random() * 0.2, 0.4 + Math.random() * 0.4, Math.cos(a) * v, Math.sin(a) * v, (Math.random() - 0.5) * 3, 6); } }
  function dust(x, y, n) { if (tier < 1) n = Math.ceil(n / 2); for (let i = 0; i < n; i++) spawn(softTex, x + (Math.random() - 0.5) * 0.6, y + 0.1, PZ + (Math.random() - 0.5) * 0.6, 0xb9a58c, 0.5 + Math.random() * 0.4, 0.6 + Math.random() * 0.4, (Math.random() - 0.5) * 2, 0.6 + Math.random(), 0, -0.5, false); }
  function stepFx(dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life -= dt;
      const s = p.s;
      if (p.life <= 0) { fx.remove(s); pool.push(s); parts.splice(i, 1); continue; }
      p.vy -= p.grav * dt; s.position.x += p.vx * dt; s.position.y += p.vy * dt; s.position.z += p.vz * dt;
      const k = p.life / p.max;
      s.material.opacity = Math.min(1, k * 2);
      if (s.userData.grow) s.scale.setScalar(0.2 + (1 - k) * s.userData.grow);
      else s.scale.setScalar(p.size * (p.grav < 0 ? 1 + (1 - k) * 1.5 : 1));
    }
  }
  // ball trail ribbon
  const TRN = 26, trail = [];
  const trGeo = new THREE.BufferGeometry();
  trGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(TRN * 2 * 3), 3));
  trGeo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(TRN * 2 * 3), 3));
  { const idx = []; for (let i = 0; i < TRN - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } trGeo.setIndex(idx); }
  const trMesh = new THREE.Mesh(trGeo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  trMesh.frustumCulled = false;
  scene.add(trMesh);
  function stepTrail() {
    const sp = Math.hypot(ball.vx, ball.vy);
    trail.unshift([ball.x, ball.y]);
    if (trail.length > TRN) trail.pop();
    const pos = trGeo.attributes.position.array, col = trGeo.attributes.color.array, fire = ball.fire > 0;
    const onA = Math.min(1, Math.max(0, (sp - 7) / 8)) + (fire ? 1 : 0);
    for (let i = 0; i < TRN; i++) {
      const a = trail[Math.min(i, trail.length - 1)] || [ball.x, ball.y], n = trail[Math.min(i + 1, trail.length - 1)] || a;
      const dx = a[0] - n[0], dy = a[1] - n[1], l = Math.hypot(dx, dy) || 1, w = BR * (fire ? 1.1 : 0.75) * (1 - i / TRN), nx = (-dy / l) * w, ny = (dx / l) * w;
      pos.set([a[0] + nx, a[1] + ny, PZ, a[0] - nx, a[1] - ny, PZ], i * 6);
      const k = (1 - i / TRN) * Math.min(1, onA);
      const c = fire ? [1 * k, 0.45 * k, 0.08 * k] : [0.9 * k, 0.95 * k, 1 * k];
      col.set([...c, ...c], i * 6);
    }
    trGeo.attributes.position.needsUpdate = trGeo.attributes.color.needsUpdate = true;
    if (fire) for (let i = 0; i < 3; i++) spawn(softTex, ball.x + (Math.random() - 0.5) * 0.2, ball.y + (Math.random() - 0.5) * 0.2, PZ + (Math.random() - 0.5) * 0.2, i ? 0xff7a18 : 0xffd040, 0.35 + Math.random() * 0.35, 0.35, -ball.vx * 0.05, 1.5, 0, -2);
  }
  const ballLight = new THREE.PointLight(0xff8a30, 0, 6, 2);
  scene.add(ballLight);
  // net ripple
  function netPoke(side, x, y, amt) { for (const n of nets) if (n.userData.side === side) n.userData.poke = { x, y, amt, t: 0 }; if (amt > 0.2) sfx.net(amt); }
  function stepNets(dt) {
    for (const n of nets) {
      const u = n.userData;
      if (!u.poke) continue;
      u.poke.t += dt;
      const p = n.geometry.attributes.position, b = u.base, P0 = u.poke;
      const decay = Math.exp(-P0.t * 3) * P0.amt, wob = Math.cos(P0.t * 14);
      for (let i = 0; i < p.count; i++) {
        const x = b[i * 3], y = b[i * 3 + 1], z = b[i * 3 + 2];
        const d = Math.hypot(x - P0.x, y - P0.y, (z - PZ) * 0.7), f = Math.max(0, 1 - d / 1.4) * decay * wob * 0.35;
        p.array[i * 3] = x + u.side * f; p.array[i * 3 + 1] = y + f * 0.15;
      }
      p.needsUpdate = true;
      if (P0.t > 1.6) { p.array.set(b); p.needsUpdate = true; u.poke = null; }
    }
  }

  // ---------- camera: fits the court to whatever box the page gives
  let camX = 0, camZoom = 1, W = 1, Hh = 1;
  function fitCamera() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width)); Hh = Math.max(1, Math.round(r.height));
    renderer.setSize(W, Hh, false);
    composer.setSize(W, Hh);
    camera.aspect = W / Hh;
    const vfov = THREE.MathUtils.degToRad(camera.fov), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    camera.userData.dist = Math.max(6.4 / Math.tan(hfov / 2), 2.9 / Math.tan(vfov / 2));
    camera.updateProjectionMatrix();
    root.style.setProperty("--k", String(Math.max(0.62, Math.min(1.25, Math.min(W / 1100, Hh / 620)))));
  }
  const ro = new ResizeObserver(() => fitCamera());
  ro.observe(root);
  fitCamera();
  function stepCam(dt, tt) {
    const d = camera.userData.dist * camZoom;
    const tx = running || goalTimer > 0 ? THREE.MathUtils.clamp(ball.x * 0.45, -2.2, 2.2) : Math.sin(tt * 0.15) * 1.0;
    camX += (tx - camX) * Math.min(1, dt * 2);
    let sx = 0, sy = 0;
    if (shake > 0) { shake = Math.max(0, shake - dt * 1.6); sx = (Math.random() - 0.5) * shake * 0.35; sy = (Math.random() - 0.5) * shake * 0.35; }
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * d, ty = camera.aspect < 1 ? Math.min(half - 0.55, 2.4) : half - 0.55;
    camera.position.set(camX + sx, ty + 0.7 + sy, PZ + d);
    camera.lookAt(camX, ty, PZ);
  }

  // ---------- sound (synthesized; through the site's one Sound switch)
  let ac = null, master = null, nbuf = null, amb = null;
  const sound = {
    wake() { unlock(); out(); },
  };
  function out() {
    if (isMuted() || idleCam) { if (amb) amb.gain.value = 0; return false; }
    const o = sfxOut();
    if (!o) return false;
    if (ac !== o.a) {
      ac = o.a;
      master = ac.createGain();
      master.gain.value = 0.8;
      master.connect(o.out);
      nbuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const c = channel(nbuf, 0);
      for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1;
      // the warehouse's room tone: a low, quiet hum under everything
      const s = ac.createBufferSource(); s.buffer = nbuf; s.loop = true;
      const f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 380;
      amb = ac.createGain(); amb.gain.value = 0.05;
      s.connect(f).connect(amb).connect(master); s.start();
      offs.push(() => { try { s.stop(); } catch { /* stopped */ } });
    }
    if (amb) amb.gain.value = 0.05;
    return true;
  }
  function env2(g, t0, a, d, v) { g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + a); g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d); }
  function tone(f, f2, d, v, type = "sine", delay = 0) {
    if (!out()) return;
    const t0 = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
    env2(g, t0, 0.004, d, v); o.connect(g).connect(master); o.start(t0); o.stop(t0 + d + 0.05);
  }
  function noise(d, v, fq, q = 1, type = "bandpass", delay = 0) {
    if (!out()) return;
    const t0 = ac.currentTime + delay, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = nbuf; f.type = type; f.frequency.value = fq; f.Q.value = q;
    env2(g, t0, 0.003, d, v); s.connect(f).connect(g).connect(master); s.start(t0, Math.random() * 0.5); s.stop(t0 + d + 0.05);
  }
  const sfx = {
    kick: (v) => { tone(140, 50, 0.16, 0.6 * v); noise(0.06, 0.35 * v, 2500, 0.8); },
    head: () => { tone(260, 120, 0.12, 0.35, "triangle"); noise(0.04, 0.15, 1800); },
    bump: () => tone(110, 60, 0.1, 0.25),
    bounce: (v) => { tone(120, 60, 0.1, 0.3 * v); noise(0.03, 0.12 * v, 1500); },
    post: () => { [620, 931, 1240].forEach((f, i) => tone(f, f * 0.98, 0.9, 0.12 / (i + 1), "sine")); },
    net: (v) => noise(0.35, 0.25 * v, 900, 0.5, "lowpass"),
    jump: () => noise(0.08, 0.08, 800, 0.6),
    slide: () => noise(0.45, 0.25, 1200, 0.4, "bandpass"),
    ready: () => { tone(660, 660, 0.12, 0.12, "triangle"); tone(990, 990, 0.18, 0.1, "triangle", 0.1); },
    super: () => { tone(90, 40, 0.5, 0.7); noise(0.7, 0.45, 600, 0.4, "lowpass"); tone(400, 1600, 0.25, 0.1, "sawtooth"); },
    stun: () => tone(900, 300, 0.35, 0.15, "triangle"),
    whistle: () => { tone(2300, 2250, 0.25, 0.05, "square"); tone(2300, 2250, 0.5, 0.05, "square", 0.32); },
    goal: () => { noise(2.2, 0.35, 700, 0.3, "lowpass"); noise(1.8, 0.25, 2200, 0.6, "bandpass", 0.1); tone(523, 523, 0.25, 0.12, "triangle", 0.05); tone(659, 659, 0.25, 0.12, "triangle", 0.2); tone(784, 784, 0.5, 0.12, "triangle", 0.35); },
  };

  // ---------- HUD
  const segA = $("mAi").children, segB = $("mBi").children;
  let lastSeg = "";
  function hud() {
    $("sA").textContent = score[0];
    $("sB").textContent = score[1];
    const c = Math.max(0, Math.ceil(clock));
    $("clk").textContent = golden ? "⚽" : `${Math.floor(c / 60)}:${String(c % 60).padStart(2, "0")}`;
    if (!P.length) return;
    const a = Math.floor(P[0].super * 10 + 1e-6), b = Math.floor(P[1].super * 10 + 1e-6), key = a + "," + b;
    if (key === lastSeg) return;
    lastSeg = key;
    for (let i = 0; i < 10; i++) { segA[i].className = i < a ? "f" : ""; segB[i].className = i < b ? "f" : ""; }
    $("mA").classList.toggle("ready", a >= 10);
    $("mB").classList.toggle("ready", b >= 10);
  }
  let toastT;
  function toast(s) { const e = $("toast"); e.textContent = s; e.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove("on"), 1400); }
  function setNames() {
    $("nA").replaceChildren(nameOf(0));
    $("nB").replaceChildren(nameOf(1));
    const flag = opt.flags?.[1];
    if (flag) { const im = document.createElement("img"); im.src = `/flags/${flag.toLowerCase()}.svg`; im.alt = ""; im.className = "fl"; $("nB").prepend(im); }
    $("mBn").textContent = nameOf(1);
    showCards();
  }
  function keysLine() {
    const pairs = [[t.kAD, t.kMove], [t.kW, t.kJump], ["E", t.kHead], ["SPACE", t.kKick], ["S", t.kSlide]];
    $("keys").replaceChildren(...pairs.map(([key, what]) => { const sp = document.createElement("span"), k = document.createElement("kbd"); k.textContent = key; sp.append(k, what); return sp; }));
  }

  // ---------- flow
  function start(o) {
    Object.assign(opt, { diff: 1, len: 90, role: "local", names: null, flags: null }, o || {});
    idleCam = false;
    sound.wake();
    over = false; forfeit = -1; score = [0, 0]; golden = false; frozen = false;
    P.forEach((p) => { p.fouls = 0; p.super = 0; p.stats = { s: 0, h: 0, p: 0, t: 0 }; p.ai = false; p.spd = 0; p.think = 0; p.want = {}; });
    P[1].ai = opt.role === "local";
    for (const e of ["j", "k", "s", "h"]) { myCount[e] = 0; remote.c[e] = 0; }
    remote.l = remote.r = 0; remote.pj = remote.pk = remote.ps = remote.ph = 0;
    net.reset();
    clock = opt.len;
    $("half").textContent = t.street;
    setNames();
    keysLine();
    goalTimer = 0;
    resetPositions(0);
    pause = 1.2; running = true;
    root.classList.add("playing", "keysOn");
    later(() => root.classList.remove("keysOn"), 8000);
    sfx.whistle();
    hud();
    lastSend = 0;
  }
  function end() {
    over = true; running = false; goalTimer = 0;
    root.classList.remove("playing");
    const w = forfeit >= 0 ? 1 - forfeit : score[0] > score[1] ? 0 : score[0] < score[1] ? 1 : -1;
    P.forEach((p) => { p.emote = w < 0 ? null : p.i === w ? "dance" : "defeat"; if (p.emote && p.act[p.emote]) play(p, p.emote, 0.4, 1); });
    sfx.whistle();
    if (opt.role === "host") sendState(true);
    if (opt.role === "local") host.ended({ score: [...score], winner: w, stats: { ...P[0].stats }, stats2: { ...P[1].stats } });
  }
  function toMenu() {
    running = false; goalTimer = 0; over = false; frozen = false;
    root.classList.remove("playing");
    P.forEach((p) => { p.emote = null; p.ai = true; p.fouls = 0; p.super = 0; });
    opt.diff = 1;
    resetPositions(0);
    idleCam = true;
    idleGoal = 0;
  }

  // ---------- online: the host's state out, the guest's keys in
  // Latency (4 Dec 2026, Shoaib: "in 1v1s one player always gets the jitter and lag spikes": always the guest). The guest used
  // to draw the host's ball and player where they were one trip ago and pull them back there 30 times a second, and its own
  // kicks only counted once its keys had crossed to the host and the result had come back (a full round trip of input delay).
  // Now: (1) each side measures the trip by echoing the other's send time (no clocks needed), (2) the guest moves what the host
  // sends forward by half a round trip before easing towards it, and (3) the guest's own touches on the ball are its own: the
  // guest sends the ball as its kick left it, the host takes it (moved on by the trip) and the guest keeps its ball until the
  // host's state says it got that kick.
  const net = {
    rtt: 0, // smoothed round trip, ms (0 = not measured yet)
    echo: null, // [their send time, when it arrived here] to send back
    kseq: 0, // guest: kicks sent; host: last guest kick taken
    kUntil: 0, // guest: hold our own ball until the host acks kseq, or until this time
    ak: 0, // guest: the host's last ack
    noHit: 0, // guest: ball.noHit after the last step (a rise = we touched it)
    reset() { this.rtt = 0; this.echo = null; this.kseq = 0; this.kUntil = 0; this.ak = 0; this.noHit = 0; },
    sample(e) {
      // e = [our send time, how long they held it]: one round trip
      if (!Array.isArray(e) || e.length !== 2) return;
      const r = performance.now() - (+e[0] || 0) - (+e[1] || 0);
      if (!(r > 0 && r < 3000)) return;
      // fast down, slow up: one late message doesn't make everything run ahead
      this.rtt = !this.rtt ? r : r < this.rtt ? this.rtt + (r - this.rtt) * 0.3 : this.rtt + (r - this.rtt) * 0.06;
    },
    heard(ts) { if (typeof ts === "number" && Number.isFinite(ts)) this.echo = [ts, performance.now()]; },
    back() { return this.echo ? [this.echo[0], Math.round(performance.now() - this.echo[1])] : undefined; },
    /** one way, in seconds, capped */
    ow() { return Math.min(0.25, this.rtt / 2000); },
  };
  /** The ball moved on by t seconds in flight (no players, no sounds): the same air, floor and walls as stepBall. */
  function ahead(b, t) {
    const o = { x: b[0], y: b[1], vx: b[2], vy: b[3] };
    for (let left = t; left > 1e-4; left -= STEP) {
      const dt = Math.min(STEP, left);
      o.vy -= G_B * dt; o.vx *= 1 - 0.08 * dt; o.x += o.vx * dt; o.y += o.vy * dt;
      if (o.y < BR) { o.y = BR; if (o.vy < 0) { o.vy = -o.vy * 0.66; if (Math.abs(o.vy) < 0.6) o.vy = 0; } o.vx *= 1 - 1.6 * dt; }
      if (o.y > 9) { o.y = 9; o.vy = -Math.abs(o.vy) * 0.5; }
      if (o.x > WALL - BR) { o.x = WALL - BR; o.vx = -Math.abs(o.vx) * 0.5; }
      if (o.x < -WALL + BR) { o.x = -WALL + BR; o.vx = Math.abs(o.vx) * 0.5; }
    }
    return o;
  }
  /** host: the guest's message; a kick in it puts the ball where the guest's kick sent it, moved on by the trip */
  function hostHear(m) {
    net.heard(m.pt);
    net.sample(m.e);
    const kb = m.kb;
    if (!Array.isArray(kb) || kb.length < 7 || !(+m.ks > net.kseq) || !running || pause > 0) return;
    if (kb.slice(0, 5).some((v) => typeof v !== "number" || !Number.isFinite(v))) return;
    // a friend's table: trust the guest's touch, but only near where the ball really is (no teleports)
    if (Math.hypot(kb[0] - ball.x, kb[1] - ball.y) > 3) { net.far = (net.far || 0) + 1; return; }
    net.kseq = +m.ks;
    const o = ahead(kb, net.ow());
    ball.x = o.x; ball.y = o.y; ball.vx = o.vx; ball.vy = o.vy; ball.spin = kb[4]; ball.fire = Math.max(0, +kb[5] || 0); ball.last = 1; ball.noHit = Math.max(0, +kb[6] || 0);
    ball.px = ball.x; ball.py = ball.y;
    // the kick's presses already acted on the guest's page: don't let them kick again here
    remote.pk = remote.ps = remote.ph = 0;
  }
  let lastSend = 0, sentSeq = 0;
  function num(v, d = 1000) { return Math.round(v * d) / d; }
  function sendState(now) {
    const ts = performance.now();
    if (!now && ts - lastSend < 33) return;
    lastSend = ts;
    sentSeq++;
    const pl = P.map((p) => [num(p.x), num(p.y), num(p.vx), num(p.vy), p.face, p.air ? 1 : 0, num(p.stun, 100), p.fouls || 0, num(p.super, 100), p.emote ? (p.emote === "dance" ? 1 : 2) : 0]);
    const w0 = P[0].want || {};
    host.send({
      k: "s", n: sentSeq,
      b: [num(ball.x), num(ball.y), num(ball.vx), num(ball.vy), num(ball.spin, 10), num(ball.fire, 100), ball.last],
      p: pl,
      w: { l: w0.l ? 1 : 0, r: w0.r ? 1 : 0, c: { ...myCount } },
      sc: score, ko: kickoffs, run: running ? 1 : 0, ps: num(pause, 100), gt: num(goalTimer, 100), clk: Math.ceil(clock), gl: golden ? 1 : 0, ov: over ? 1 : 0,
      pt: Math.round(ts), e: net.back(), ak: net.kseq,
    });
  }
  let lastInput = "", lastInputAt = 0, kickOut = null;
  /** guest: after each physics step, a fresh touch of ours on the ball goes to the host at once */
  function guestTouch() {
    const touched = ball.last === 1 && ball.noHit > net.noHit + 0.01;
    net.noHit = ball.noHit;
    if (!touched) return;
    net.kseq++;
    net.kUntil = performance.now() + Math.max(350, net.rtt * 2 + 150);
    kickOut = [num(ball.x), num(ball.y), num(ball.vx), num(ball.vy), num(ball.spin, 10), num(ball.fire, 100), num(ball.noHit, 100)];
  }
  function sendInput() {
    const w = P[1].want || {};
    const msg = { k: "i", l: w.l ? 1 : 0, r: w.r ? 1 : 0, c: { ...myCount } };
    const key = JSON.stringify(msg);
    const ts = performance.now();
    if (!kickOut && key === lastInput && ts - lastInputAt < 200) return;
    lastInput = key; lastInputAt = ts;
    msg.pt = Math.round(ts);
    msg.e = net.back();
    if (kickOut) { msg.kb = kickOut; msg.ks = net.kseq; kickOut = null; }
    host.send(msg);
  }
  let gotSeq = 0, guestKo = -1, guestScore = [0, 0];
  function applyState(st) {
    if (!st || !P.length || opt.role !== "guest" || (st.n && st.n <= gotSeq)) return;
    gotSeq = st.n || gotSeq;
    net.heard(st.pt);
    net.sample(st.e);
    if (+st.ak > net.ak) net.ak = +st.ak;
    takeRemote(st.w);
    let kicked = false;
    if (st.ko !== guestKo) {
      // the host kicked off again (after a goal, or a new match)
      const first = guestKo < 0;
      guestKo = st.ko;
      if (!first || st.ps > 0) resetPositions(0);
      kickoffs = st.ko;
      kicked = true;
      net.kUntil = 0;
    }
    if (st.sc && (st.sc[0] !== guestScore[0] || st.sc[1] !== guestScore[1])) {
      const team = st.sc[0] > guestScore[0] ? 0 : 1;
      guestScore = [st.sc[0], st.sc[1]];
      score = [st.sc[0], st.sc[1]];
      goalFx(team);
      net.kUntil = 0;
    }
    running = !!st.run; pause = st.ps || 0; goalTimer = st.gt || 0; clock = st.clk; golden = !!st.gl;
    if (st.ov && !over) { over = true; running = false; root.classList.remove("playing"); }
    // the host's word is one trip old: move it on by that much before easing towards it
    const lag = running && pause <= 0 ? net.ow() : 0;
    // the ball: ours while the host hasn't seen our last kick yet, else the host's, eased in when close so it doesn't jump
    const mine = net.ak < net.kseq && performance.now() < net.kUntil && !kicked;
    if (!mine) {
      const b = st.b, o = ahead(b, lag), d = Math.hypot(o.x - ball.x, o.y - ball.y);
      const k = d > 1.6 ? 1 : d > 0.5 ? 0.5 : 0.3;
      ball.x += (o.x - ball.x) * k; ball.y += (o.y - ball.y) * k; ball.vx = o.vx; ball.vy = o.vy; ball.spin = b[4]; ball.fire = b[5]; ball.last = b[6];
    }
    // the players: the other one follows the host (moved on by the trip), my own only when we really disagree (knocked down, or far off)
    st.p.forEach((q, i) => {
      const p = P[i];
      const own = i === 1;
      if ((q[7] || 0) !== (p.fouls || 0)) { const was = p.fouls || 0; p.fouls = q[7]; if (q[7] >= 2 && q[7] > was) cardShow(p, q[7] >= 3); else showCards(); }
      p.super = q[8];
      if (q[6] > 0.2 && p.stun <= 0 && performance.now() - (p.knockAt || 0) > 1500) knock(p, { stun: q[6], vx: q[2], vy: Math.max(q[3], 2), face: q[4], flew: q[6] > 1 ? 1 : 0, speed: 1.6, from: 0.22 });
      if (own) { const ex = q[0] - p.x; if (Math.abs(ex) > 1.2) p.x += ex * 0.5; }
      else {
        const tx = Math.max(-WALL + 0.3, Math.min(WALL - 0.3, q[0] + (q[2] || 0) * lag));
        const ty = Math.max(0, q[1] + (q[5] ? (q[3] || 0) * lag - 0.5 * G_P * lag * lag : 0));
        const ex = tx - p.x;
        p.x += ex * (Math.abs(ex) > 1.8 ? 1 : 0.35);
        if (Math.abs(ty - p.y) > 0.8) p.y = ty;
      }
      const em = q[9] === 1 ? "dance" : q[9] === 2 ? "defeat" : null;
      if (em !== (p.emote || null)) p.emote = em;
    });
    hud();
  }

  // ---------- loop
  const GAMESPEED = 0.88;
  const clockT = new THREE.Clock();
  let acc = 0, raf = 0;
  const STEP = 1 / 120;
  const fw = { t: 0, n: 0, r: DPR, slowSaved: false };
  function frame() {
    if (dead) return;
    raf = requestAnimationFrame(frame);
    const raw = Math.min(0.05, clockT.getDelta()), tt = clockT.elapsedTime;
    let scale = 1;
    if (slowmo > 0) { slowmo -= raw; scale = 0.3; }
    const dt = window.__freeze || frozen ? 0 : raw * scale * GAMESPEED;
    if (P.length) {
      const guest = opt.role === "guest";
      if (running) {
        if (pause > 0) { pause -= dt; for (const k in hits) delete hits[k]; }
        else {
          readInput();
          if (guest) sendInput();
          if (P[1].ai) hops(P[1], dt);
          acc += dt;
          while (acc >= STEP) {
            acc -= STEP;
            snap();
            P.forEach((p) => { p.headCD = (p.headCD || 0) - STEP; stepPlayer(p, STEP); });
            stepPlayers();
            stepBall(STEP);
            if (guest) guestTouch();
            if (!guest) {
              const inL = ball.x < -GX - BR * 0.4 && ball.y < roofAt(ball.x) && ball.legal && ball.legal[-1], inR = ball.x > GX + BR * 0.4 && ball.y < roofAt(ball.x) && ball.legal && ball.legal[1];
              if (inL || inR) { goal(inR ? 0 : 1); break; }
            }
          }
          if (guest && kickOut) sendInput(); // our kick goes now, not a frame later
          if (!guest && running) {
            clock -= dt;
            if (clock <= 0) {
              clock = 0;
              if (score[0] === score[1] && !golden) { golden = true; $("half").textContent = t.nextGoal; toast(t.golden); }
              else if (!golden) { over = true; end(); }
            }
          }
        }
        hud();
      } else if (goalTimer > 0) {
        if (!guest) goalTimer -= raw;
        acc += dt;
        while (acc >= STEP) { acc -= STEP; snap(); P.forEach((p) => { p.want = {}; stepPlayer(p, STEP); }); stepBall(STEP); }
        if (!guest && goalTimer <= 0 && !over) { resetPositions(0); pause = 1; running = true; sfx.whistle(); }
      } else if (idleCam) {
        // attract mode behind the start screen: Hops' brain plays both sides, quietly (no sound, no cards, no score)
        acc += dt;
        P.forEach((p) => { if (idleGoal <= 0) hops(p, dt); else p.want = {}; });
        while (acc >= STEP) {
          acc -= STEP;
          snap();
          P.forEach((p) => { p.headCD = (p.headCD || 0) - STEP; stepPlayer(p, STEP); });
          stepPlayers();
          stepBall(STEP);
          if (idleGoal <= 0 && (ball.x < -GX - BR * 0.4 || ball.x > GX + BR * 0.4) && ball.y < roofAt(ball.x)) idleGoal = 1.6;
        }
        if (idleGoal > 0 && (idleGoal -= raw) <= 0) { idleGoal = 0; P.forEach((p) => { p.super = 0; p.fouls = 0; }); resetPositions(0); }
      } else {
        acc = 0;
      }
      if (opt.role === "host" && (running || goalTimer > 0)) sendState(false);
      P.forEach((p) => { p.mixer.update(dt); turnTo(p, dt); plant(p, Math.min(1, acc / STEP)); });
      if (ballMesh) {
        const al = Math.min(1, acc / STEP), bx = ball.px === undefined ? ball.x : ball.px + (ball.x - ball.px) * al, by = ball.py === undefined ? ball.y : ball.py + (ball.y - ball.py) * al;
        ballMesh.position.set(bx, by, PZ);
        if (running || goalTimer > 0 || idleCam) ballMesh.rotation.z += ball.spin * dt * 0.5 + (-ball.vx / BR) * dt * 0.5;
        ballLight.position.copy(ballMesh.position);
        ballLight.intensity = ball.fire > 0 ? 18 : 0;
      }
      stepTrail();
      stepFx(dt);
      stepNets(dt);
      camZoom += ((goalTimer > 0 ? 0.86 : 1) - camZoom) * Math.min(1, raw * 3);
    }
    stepCam(raw, tt);
    if (window.__camHook) window.__camHook();
    bloom.strength = ball.fire > 0 ? 0.6 : 0.22;
    if (bloom.enabled) composer.render(); else renderer.render(scene, camera);
    // frame watch: if this machine can't keep ~48 fps, draw fewer pixels, then drop the glow (never a material swap mid-game)
    if (!window.__freeze && document.visibilityState === "visible" && ready) {
      fw.t += raw; fw.n++;
      if (fw.t >= 1.5) {
        const avg = fw.t / fw.n;
        fw.t = 0; fw.n = 0;
        if (avg > 1 / 48) {
          if (fw.r > 0.75) { fw.r = Math.max(0.75, fw.r - 0.25); renderer.setPixelRatio(fw.r); composer.setPixelRatio(fw.r); fitCamera(); }
          else if (bloom.enabled) bloom.enabled = false;
          if (!fw.slowSaved && fw.r <= 0.75) { fw.slowSaved = true; host.slow?.(); }
        }
      }
    }
  }
  raf = requestAnimationFrame(frame);

  if (window.__GL_TEST__) {
    window.__st = {
      THREE, play, scene, camera, ball, P, opt, start, net,
      get pause() { return pause; }, set pause(v) { pause = v; },
      get score() { return score; }, get running() { return running; }, get over() { return over; },
      endNow() { over = true; end(); },
      sim(sec, bothAI) {
        if (bothAI) P[0].ai = true;
        const n = Math.round(sec / STEP);
        let goals = 0;
        for (let i = 0; i < n; i++) {
          if (!running) { if (over) break; goalTimer = 0; resetPositions(0); running = true; pause = 0; }
          P.forEach((p) => { if (p.ai) hops(p, STEP); });
          P.forEach((p) => { p.headCD = (p.headCD || 0) - STEP; stepPlayer(p, STEP); p.mixer.update(STEP); turnTo(p, STEP); plant(p); });
          stepPlayers();
          stepBall(STEP);
          const inL = ball.x < -GX - BR * 0.4 && ball.y < roofAt(ball.x) && ball.legal && ball.legal[-1], inR = ball.x > GX + BR * 0.4 && ball.y < roofAt(ball.x) && ball.legal && ball.legal[1];
          if (inL || inR) { goal(inR ? 0 : 1); goals++; }
        }
        return { score: [...score], goals, stats: P.map((p) => p.stats) };
      },
    };
  }

  return {
    start(o) { if (ready) start(o); },
    menu() { toMenu(); },
    pause(b) { if (opt.role === "local") frozen = !!b; },
    /** a message from the table: the host's state (guest) or the guest's keys (host) */
    live(d) {
      if (!d || typeof d !== "object") return;
      if (d.k === "s" && opt.role === "guest") applyState(d);
      else if (d.k === "i" && opt.role === "host") takeRemote(d);
    },
    get running() { return running || goalTimer > 0; },
    get score() { return [...score]; },
    stats(i) { return P[i] ? { ...P[i].stats } : { s: 0, h: 0, p: 0, t: 0 }; },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      ro.disconnect();
      offs.forEach((f) => f());
      if (window.__st && window.__st.P === P) delete window.__st;
      composer.dispose?.();
      pmrem.dispose();
      releaseGL(renderer);
      root.replaceChildren();
    },
  };
}
