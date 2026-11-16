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

let src: { scene: THREE.Group; clips: Map<string, THREE.AnimationClip> } | null = null;
let loading: Promise<unknown> | null = null;

export function mocapReady() {
  return !!src;
}
export function loadMocap() {
  if (src) return Promise.resolve();
  if (loading) return loading;
  const ld = new GLTFLoader();
  ld.setMeshoptDecoder(MeshoptDecoder);
  loading = ld.loadAsync("/rooftop/runner.glb").then((g) => {
    const clips = new Map<string, THREE.AnimationClip>();
    for (const c of g.animations) {
      // keep the hips' height and sway, but never let a clip carry the runner along the roof
      for (const t of c.tracks) if (/Hips\.position$/.test(t.name)) {
        const v = t.values;
        // (the hips' parent is the rig node turned upright: x = across, y = along the run, z = height)
        for (let i = 0; i < v.length; i += 3) { v[i] = v[0]; v[i + 1] = v[1]; }
      }
      clips.set(c.name, c);
    }
    // mark the trainers (the lowest ~9% of the body in its rest pose) so they take the Shoes colour, not the hoodie's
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
    src = { scene: g.scene, clips };
  });
  loading.catch(() => { loading = null; });
  return loading;
}

const HOODIE_FRAG = `
  {
    vec3 c = diffuseColor.rgb;
    float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
    float sat = (mx - mn) / max(mx, 1e-3);
    // the purple of the hoodie and trainers, from deep shadow to lilac: blue clearly above green, some red in it
    float hood = smoothstep(0.12, 0.28, sat) * smoothstep(0.03, 0.08, c.b - c.g) * smoothstep(0.06, 0.18, c.r / max(c.b, 1e-3));
    vec3 tint = mix(hoodieCol, shoeCol, vShoe) * clamp(mx / 0.42, 0.25, 1.7);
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
  current: () => Clip | null;
};

/**
 * A runner's own copy: skeleton, mixer, material (hoodie colour in a uniform). `wrap` lets the world add its
 * own shader bits (the dither fade) to the material.
 */
export function makeMocapBody(hoodie: string, shoes: string, wrap: (m: THREE.MeshStandardMaterial) => THREE.MeshStandardMaterial): MocapBody | null {
  if (!src) return null;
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
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float shoe;\nvarying float vShoe;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvShoe = shoe;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 hoodieCol;\nuniform float hoodieMix;\nuniform vec3 shoeCol;\nvarying float vShoe;")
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
  const S = GAME_H / FILE_H, tmp = new THREE.Vector3();
  let lift = 0;
  const acts = new Map<Clip, THREE.AnimationAction>();
  const act = (c: Clip) => {
    let a = acts.get(c);
    if (!a) {
      const clip = src!.clips.get(c);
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
        obj.updateMatrixWorld(true);
        let sole = Infinity;
        for (const [b, h] of feet) {
          b.getWorldPosition(tmp);
          holder.worldToLocal(tmp);
          sole = Math.min(sole, tmp.y - h * S);
        }
        if (Number.isFinite(sole)) want = -sole;
      }
      lift += (want - lift) * Math.min(1, plant ? 1 : dt * 10);
      obj.position.y = lift;
    },
    setHoodie(hex) { uCol.value.set(hex); },
    setShoes(hex) { uShoe.value.set(hex); },
  };
}
