import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";

/**
 * The motion-captured runner (Tripo model, Mixamo rig and clips, built in Blender): /rooftop/runner.glb.
 * One textured body, 14 clips (idle, run, jump, slide, flip, stumble, roll, fall, getup, climb, push, hang, hit,
 * victory). The running clips are in place (no root travel): the game moves the runner. Each runner gets its own
 * hoodie colour by recolouring the purple of the texture in the shader. If the file can't load, the game keeps
 * the old procedural runner (model.ts).
 */
export type Clip = "idle" | "run" | "jump" | "slide" | "flip" | "stumble" | "roll" | "fall" | "getup" | "climb" | "push" | "hang" | "hit" | "victory" | "start";
/** Model height in the file (metres) and the game's runner height. */
const FILE_H = 1.0, GAME_H = 1.82;

/** The characters: file, and the hue of the texture's own hoodie/trainer colour (0–1) that each runner's colours replace. */
export type Char = "boy" | "girl";
export const CHARS: Record<Char, { file: string; hue: number; width: number; ref: number }> = {
  boy: { file: "/rooftop/runner.glb", hue: 268 / 360, width: 22 / 360, ref: 0.42 },
  girl: { file: "/rooftop/runner_girl.glb", hue: 330 / 360, width: 24 / 360, ref: 0.8 },
};
type Src = { scene: THREE.Group; clips: Map<string, THREE.AnimationClip> };
const srcs: Partial<Record<Char, Src>> = {};
const loadings: Partial<Record<Char, Promise<unknown>>> = {};

export function mocapReady(c: Char = "boy") {
  return !!srcs[c];
}
/** Load a character (the boy by default; the game waits for the one you play and fetches the other in the background). */
export function loadMocap(c: Char = "boy"): Promise<unknown> {
  if (srcs[c]) return Promise.resolve();
  const busy = loadings[c];
  if (busy) return busy;
  const ld = new GLTFLoader();
  ld.setMeshoptDecoder(MeshoptDecoder);
  const p = ld.loadAsync(CHARS[c].file).then((g) => {
    const clips = new Map<string, THREE.AnimationClip>();
    for (const c of g.animations) {
      // (no hips locking here: the clips are already in place, and holding the hips still made the feet slide side to side)
      // only what moves: every bone's rotation and the hips' position. The clips also carry a position and a scale for
      // every bone that never change; dropping them is two thirds less work for each runner's mixer every frame
      c.tracks = c.tracks.filter((t) => t.name.endsWith(".quaternion") || /Hips\.position$/.test(t.name));
      clips.set(c.name, c);
    }
    // mark the trainers (the lowest ~9% of the body in its rest pose) so they take the Shoes colour, not the hoodie's;
    // and mark which parts of the body are hoodie/trainers at all (`hood`), triangle by triangle from the colour at each
    // triangle's middle: the texture is cut into many small patches and the hoodie's colour bleeds a few pixels across
    // their edges into the hair and joggers, so a colour test alone tinted thin lines there
    const key = CHARS[c];
    g.scene.traverse((o) => {
      const m = o as THREE.SkinnedMesh;
      if (!m.isSkinnedMesh) return;
      const img = (m.material as THREE.MeshStandardMaterial).map?.image as CanvasImageSource & { width: number; height: number } | undefined;
      const uv = m.geometry.getAttribute("uv"), pos = m.geometry.getAttribute("position"), idx = m.geometry.index;
      const hood = new Float32Array(pos.count);
      if (!img || !uv || typeof document === "undefined") { hood.fill(1); m.geometry.setAttribute("hood", new THREE.BufferAttribute(hood, 1)); return; }
      const S = 512, cv = document.createElement("canvas");
      cv.width = cv.height = S;
      const ctx = cv.getContext("2d", { willReadFrequently: true })!;
      ctx.drawImage(img, 0, 0, S, S);
      const px = ctx.getImageData(0, 0, S, S).data;
      const isHood = (u: number, v: number) => {
        const x = Math.min(S - 1, Math.max(0, Math.floor(u * S))), y = Math.min(S - 1, Math.max(0, Math.floor(v * S)));
        const i = (y * S + x) * 4, r = px[i] / 255, gg = px[i + 1] / 255, b = px[i + 2] / 255;
        const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), d = mx - mn;
        if (mx < 0.27 || d / Math.max(mx, 1e-3) < 0.16 || d < 1e-4) return false;
        let h = mx === r ? ((gg - b) / d + 6) % 6 : mx === gg ? (b - r) / d + 2 : (r - gg) / d + 4;
        h /= 6;
        let dh = Math.abs(h - key.hue); dh = Math.min(dh, 1 - dh);
        return dh < key.width * 0.85;
      };
      const tri = idx ? idx.count / 3 : pos.count / 3;
      for (let t = 0; t < tri; t++) {
        const a = idx ? idx.getX(t * 3) : t * 3, bI = idx ? idx.getX(t * 3 + 1) : t * 3 + 1, cI = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
        const u = (uv.getX(a) + uv.getX(bI) + uv.getX(cI)) / 3, v = (uv.getY(a) + uv.getY(bI) + uv.getY(cI)) / 3;
        if (isHood(u, v)) { hood[a] = 1; hood[bI] = 1; hood[cI] = 1; }
      }
      m.geometry.setAttribute("hood", new THREE.BufferAttribute(hood, 1));
    });
    g.scene.traverse((o) => {
      const m = o as THREE.SkinnedMesh;
      if (!m.isSkinnedMesh) return;
      const pos = m.geometry.getAttribute("position");
      m.geometry.computeBoundingBox();
      const bb = m.geometry.boundingBox!, size = bb.getSize(new THREE.Vector3());
      const ax = size.y >= size.x && size.y >= size.z ? 1 : size.z >= size.x ? 2 : 0;
      const lo = bb.min.getComponent(ax), h = size.getComponent(ax);
      const shoe = new Float32Array(pos.count);
      for (let i = 0; i < pos.count; i++) {
        const f = (pos.getComponent(i, ax) - lo) / h;
        shoe[i] = f < 0.075 ? 1 : f < 0.1 ? (0.1 - f) / 0.025 : 0;
      }
      m.geometry.setAttribute("shoe", new THREE.BufferAttribute(shoe, 1));
    });
    srcs[c] = { scene: g.scene, clips };
  });
  loadings[c] = p;
  p.catch(() => { delete loadings[c]; });
  return p;
}

const HOODIE_FRAG = `
  {
    vec3 c = diffuseColor.rgb;
    // hue / saturation in sRGB-ish space: the texture's own hoodie and trainer colour (purple for the boy, pink for the
    // girl) is replaced, from deep shadow to the lightest highlight; skin, hair and the dark joggers (navy, hue ~240°, and darker than 0.22) are left alone
    vec3 g = pow(max(c, vec3(0.0)), vec3(0.4545));
    float mx = max(g.r, max(g.g, g.b)), mn = min(g.r, min(g.g, g.b)), d = mx - mn;
    float sat = d / max(mx, 1e-3);
    float h = 0.0;
    if (d > 1e-4) {
      if (mx == g.r) h = mod((g.g - g.b) / d, 6.0);
      else if (mx == g.g) h = (g.b - g.r) / d + 2.0;
      else h = (g.r - g.g) / d + 4.0;
      h /= 6.0;
    }
    float dh = abs(h - keyHue); dh = min(dh, 1.0 - dh);
    float hood = smoothstep(0.1, 0.22, sat) * smoothstep(0.22, 0.32, mx) * (1.0 - smoothstep(keyWidth * 0.7, keyWidth, dh)) * step(0.999, vHood);
    float lin = max(c.r, max(c.g, c.b));
    vec3 tint = mix(hoodieCol, shoeCol, vShoe) * clamp(lin / keyRef, 0.25, 1.7);
    diffuseColor.rgb = mix(c, tint, hood * hoodieMix);
  }
`;

export type MocapBody = {
  object: THREE.Object3D;
  mesh: THREE.SkinnedMesh;
  play: (clip: Clip, o?: { speed?: number; once?: boolean; from?: number; until?: number; fade?: number; restart?: boolean }) => void;
  /** A one-shot clip has played to its end (or its `until`). */
  finished: () => boolean;
  /** Step the clip. `plant`: keep the lowest foot on the floor (standing, running); off in the air, slides and climbs. */
  update: (dt: number, plant?: boolean) => void;
  setHoodie: (hex: string) => void;
  setShoes: (hex: string) => void;
  /** Where the two hands are gripping right now (world space): the middle of the palms. */
  grip: (out: THREE.Vector3) => THREE.Vector3;
  current: () => Clip | null;
  /** Which character this body actually is (a girl not loaded yet comes out as the boy). */
  char: Char;
};

/**
 * A runner's own copy: skeleton, mixer, material (hoodie colour in a uniform). `wrap` lets the world add its
 * own shader bits (the dither fade) to the material.
 */
export function makeMocapBody(hoodie: string, shoes: string, wrap: (m: THREE.MeshStandardMaterial) => THREE.MeshStandardMaterial, want: Char = "boy"): MocapBody | null {
  // a character that hasn't loaded (yet) falls back to the boy
  const ch: Char = srcs[want] ? want : "boy", src = srcs[ch];
  if (!src) return null;
  const key = CHARS[ch];
  const obj = cloneSkinned(src.scene);
  let mesh: THREE.SkinnedMesh | null = null;
  obj.traverse((o) => { if ((o as THREE.SkinnedMesh).isSkinnedMesh) mesh = o as THREE.SkinnedMesh; });
  if (!mesh) return null;
  const m0 = (mesh as THREE.SkinnedMesh).material as THREE.MeshStandardMaterial;
  const mat = m0.clone();
  const uCol = { value: new THREE.Color(hoodie) }, uMix = { value: 1 }, uShoe = { value: new THREE.Color(shoes) };
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.hoodieCol = uCol;
    sh.uniforms.hoodieMix = uMix;
    sh.uniforms.shoeCol = uShoe;
    sh.uniforms.keyHue = { value: key.hue };
    sh.uniforms.keyWidth = { value: key.width };
    sh.uniforms.keyRef = { value: key.ref };
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float shoe;\nvarying float vShoe;\nattribute float hood;\nvarying float vHood;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvShoe = shoe;\nvHood = hood;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 hoodieCol;\nuniform float hoodieMix;\nuniform vec3 shoeCol;\nvarying float vShoe;\nuniform float keyHue;\nuniform float keyWidth;\nuniform float keyRef;\nvarying float vHood;")
      .replace("#include <map_fragment>", "#include <map_fragment>" + HOODIE_FRAG);
  };
  mat.customProgramCacheKey = () => "mocapRunner";
  const wm = wrap(mat);
  const sm = mesh as THREE.SkinnedMesh;
  sm.material = wm;
  sm.castShadow = true;
  sm.frustumCulled = false;
  // file: +z forward, 1 m tall; game: -z forward, ~1.82 m
  const holder = new THREE.Group();
  obj.scale.setScalar(GAME_H / FILE_H);
  obj.rotation.y = Math.PI;
  holder.add(obj);
  const mixer = new THREE.AnimationMixer(obj);
  // feet: the toe and ankle bones, and how high each sits above the sole when the foot is flat (file metres)
  const feet: [THREE.Object3D, number][] = [];
  obj.traverse((o) => {
    if (/(Left|Right)ToeBase$/.test(o.name)) feet.push([o, 0.0078]);
    else if (/(Left|Right)Foot$/.test(o.name)) feet.push([o, 0.0887]);
  });
  const S = GAME_H / FILE_H, tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  // the palms: the hand bone and its index finger's root (the grip sits between them)
  const palm: THREE.Object3D[] = [];
  for (const n of ["LeftHand", "LeftHandIndex1", "RightHand", "RightHandIndex1"]) obj.traverse((o) => { if (o.name.endsWith(n) && !palm.includes(o) && new RegExp(n + "$").test(o.name)) palm.push(o); });
  let lift = 0;
  const acts = new Map<Clip, THREE.AnimationAction>();
  const act = (c: Clip) => {
    let a = acts.get(c);
    if (!a) {
      const clip = src.clips.get(c);
      if (!clip) return null;
      a = mixer.clipAction(clip);
      acts.set(c, a);
    }
    return a;
  };
  let cur: Clip | null = null;
  let curA: THREE.AnimationAction | null = null;
  let until = 1, once = false;
  return {
    object: holder,
    mesh: sm,
    current: () => cur,
    char: ch,
    play(c, o = {}) {
      const a = act(c);
      if (!a) return;
      if (o.speed !== undefined) a.timeScale = o.speed;
      if (cur === c && !o.restart) return;
      a.reset();
      a.setLoop(o.once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
      a.clampWhenFinished = !!o.once;
      if (o.from) a.time = o.from * a.getClip().duration;
      a.enabled = true;
      a.setEffectiveWeight(1);
      a.play();
      if (curA && curA !== a) curA.crossFadeTo(a, o.fade ?? 0.15, false);
      cur = c;
      curA = a;
      until = o.until ?? 1;
      once = !!o.once;
    },
    finished() {
      if (!curA || !once) return false;
      return curA.time >= curA.getClip().duration * until - 1e-3;
    },
    update(dt, plant = false) {
      mixer.update(dt);
      // a window of a clip: hold its last wanted frame
      if (curA && once && until < 1) {
        const end = curA.getClip().duration * until;
        if (curA.time > end) curA.time = end;
      }
      // feet planted: the lowest sole sits exactly on the floor (no hovering, no sinking)
      let want = 0;
      if (plant && feet.length) {
        obj.position.y = 0;
        // only the feet's own chains (hips → leg → foot), not the whole skeleton: the renderer updates the rest anyway
        let sole = Infinity;
        for (const [b, h] of feet) {
          b.updateWorldMatrix(true, false);
          tmp.setFromMatrixPosition(b.matrixWorld);
          holder.worldToLocal(tmp);
          sole = Math.min(sole, tmp.y - h * S);
        }
        if (Number.isFinite(sole)) want = -sole;
      }
      lift += (want - lift) * Math.min(1, plant ? 1 : dt * 10);
      obj.position.y = lift;
    },
    grip(out) {
      out.set(0, 0, 0);
      if (!palm.length) return out;
      holder.updateWorldMatrix(true, true);
      for (const b of palm) out.add(tmp2.setFromMatrixPosition(b.matrixWorld));
      return out.multiplyScalar(1 / palm.length);
    },
    setHoodie(hex) { uCol.value.set(hex); },
    setShoes(hex) { uShoe.value.set(hex); },
  };
}
