// A character from one GLB: the skinned body (Tripo model, Mixamo rig) and every clip it uses. Hair is marked per vertex in the
// model (`_hair`, made in Blender from the texture and the head bone) and tinted in the shader, so every shooter can have his own.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);

/** Mixamo clips are 30 fps. */
export const FPS = 30;

export class Actor {
  /** placed and turned by the game */
  root = new THREE.Group();
  /** the dive's aim: a roll and a shift applied round the feet, inside the root */
  aim = new THREE.Group();
  body!: THREE.Object3D;
  mixer!: THREE.AnimationMixer;
  actions: Record<string, THREE.AnimationAction> = {};
  clips: Record<string, THREE.AnimationClip> = {};
  bones: Record<string, THREE.Bone> = {};
  mesh!: THREE.SkinnedMesh;
  hair = { value: new THREE.Color(0x1a1410) };
  cur = "";

  static async load(url: string, height: number): Promise<Actor> {
    const a = new Actor();
    const gltf = await loader.loadAsync(url);
    a.body = gltf.scene;
    a.root.add(a.aim);
    a.aim.add(a.body);
    a.body.traverse((o) => {
      const b = o as THREE.Bone;
      if (b.isBone) a.bones[b.name.replace(/^mixamorig:?/, "")] = b;
      const m = o as THREE.SkinnedMesh;
      if (m.isSkinnedMesh) {
        a.mesh = m;
        m.castShadow = true;
        m.frustumCulled = false;
        const mat = m.material as THREE.MeshStandardMaterial;
        mat.transparent = false;
        mat.side = THREE.FrontSide;
        mat.metalness = 0;
        mat.roughness = 0.64;
        mat.envMapIntensity = 0.7;
        if (mat.map) mat.map.anisotropy = 8;
        mat.onBeforeCompile = (sh) => {
          sh.uniforms.uHair = a.hair;
          sh.vertexShader = sh.vertexShader
            .replace("void main() {", "attribute float _hair; varying float vHair;\nvoid main() {")
            .replace("#include <begin_vertex>", "#include <begin_vertex>\n vHair = _hair;");
          sh.fragmentShader = sh.fragmentShader
            .replace("void main() {", "uniform vec3 uHair; varying float vHair;\nvoid main() {")
            .replace(
              "#include <map_fragment>",
              `#include <map_fragment>
  { float lum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
    // only the dark strands within the marked hair take the colour; their light and shade stay
    float k = smoothstep(0.35, 0.8, vHair) * (1. - smoothstep(0.05, 0.16, lum));
    diffuseColor.rgb = mix(diffuseColor.rgb, uHair * (0.45 + 9. * lum), k); }`,
            );
          // a cool rim from the floodlights behind, so the players stand off the dark stands; the rain's damp sheen on the kit
          sh.fragmentShader = sh.fragmentShader.replace(
            "#include <aomap_fragment>",
            `{ float fr = pow(1. - abs(dot(normal, normalize(vViewPosition))), 3.);
    totalEmissiveRadiance += vec3(0.42, 0.5, 0.6) * fr * (0.18 + 0.5 * dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11))); }
  #include <aomap_fragment>`,
          );
        };
        mat.needsUpdate = true;
      }
    });
    a.mixer = new THREE.AnimationMixer(a.body);
    for (const clip of gltf.animations) {
      a.clips[clip.name] = clip;
      const act = a.mixer.clipAction(clip);
      act.clampWhenFinished = true;
      act.setLoop(THREE.LoopOnce, 1);
      a.actions[clip.name] = act;
    }
    // stand him up at `height` metres: measure the idle pose's head to feet
    const idle = a.actions.idle;
    idle.play();
    a.mixer.update(0);
    a.root.updateMatrixWorld(true);
    const top = a.boneWorld("HeadTop_End", new THREE.Vector3()).y;
    const foot = Math.min(a.boneWorld("LeftToeBase", new THREE.Vector3()).y, a.boneWorld("RightToeBase", new THREE.Vector3()).y);
    const s = height / Math.max(0.1, top - foot + 0.04);
    a.body.scale.multiplyScalar(s);
    a.root.updateMatrixWorld(true);
    const f2 = Math.min(a.boneWorld("LeftToeBase", new THREE.Vector3()).y, a.boneWorld("RightToeBase", new THREE.Vector3()).y);
    a.body.position.y -= f2 - 0.03;
    idle.stop();
    return a;
  }

  boneWorld(name: string, v: THREE.Vector3) {
    const b = this.bones[name];
    return b ? b.getWorldPosition(v) : v.set(0, 0, 0);
  }

  /** Play a clip once (or looping), crossfading from the one before. */
  play(name: string, o: { loop?: boolean; fade?: number; speed?: number; at?: number } = {}) {
    const act = this.actions[name];
    if (!act) return;
    const prev = this.actions[this.cur];
    act.reset();
    act.setLoop(o.loop ? THREE.LoopRepeat : THREE.LoopOnce, o.loop ? Infinity : 1);
    act.timeScale = o.speed ?? 1;
    act.time = o.at ?? 0;
    act.setEffectiveWeight(1);
    act.play();
    if (prev && prev !== act) {
      const fade = o.fade ?? 0.18;
      if (fade > 0) prev.crossFadeTo(act, fade, false);
      else prev.stop();
    }
    this.cur = name;
  }

  /**
   * Where a bone is at `t` seconds into a clip, in the root's space (the aim group untouched): used to read each dive's reach
   * before playing it. Everything playing is put back as it was.
   */
  sample(name: string, t: number, bones: string[]): THREE.Vector3[] {
    const act = this.actions[name];
    const saved = Object.values(this.actions).map((x) => [x, x.time, x.isRunning(), x.getEffectiveWeight(), x.timeScale] as const);
    const aimP = this.aim.position.clone(), aimR = this.aim.rotation.clone();
    this.aim.position.set(0, 0, 0);
    this.aim.rotation.set(0, 0, 0);
    for (const x of Object.values(this.actions)) x.stop();
    act.reset().play();
    act.time = t;
    act.setEffectiveWeight(1);
    this.mixer.update(0);
    this.root.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(this.root.matrixWorld).invert();
    const out = bones.map((b) => this.boneWorld(b, new THREE.Vector3()).applyMatrix4(inv));
    act.stop();
    for (const [x, tm, run, w, ts] of saved)
      if (run) {
        x.play();
        x.time = tm;
        x.setEffectiveWeight(w);
        x.timeScale = ts;
      }
    this.aim.position.copy(aimP);
    this.aim.rotation.copy(aimR);
    this.mixer.update(0);
    return out;
  }

  update(dt: number) {
    this.mixer.update(dt);
  }

  dispose() {
    this.mixer.stopAllAction();
    this.body.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.geometry.dispose();
        const mat = m.material as THREE.MeshStandardMaterial;
        mat.map?.dispose();
        mat.normalMap?.dispose();
        mat.dispose();
      }
    });
  }
}
