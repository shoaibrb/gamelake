// Tripo + Mixamo characters: one GLB each (skinned mesh + every clip as an animation). The shirt's purple key colour is swapped
// for the kit in the shader, so one model wears any kit.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

const loader = new GLTFLoader();
// loaded only in the browser (this file comes in with the game's 3D chunk)
const badge = new Image();
badge.src = "/hop/face-idle.svg";
loader.setMeshoptDecoder(MeshoptDecoder);

export const FPS = 30;
let fab: THREE.Texture | null = null;
function fabric() {
  if (fab) return fab;
  fab = new THREE.TextureLoader().load("/penalty/knit.webp");
  fab.wrapS = fab.wrapT = THREE.RepeatWrapping;
  fab.anisotropy = 4;
  return fab;
}
const HEIGHT = 1.85; // the cleaned models' height (tools/penalty/rig/clean.py)

export class Actor {
  root = new THREE.Group(); // placed and turned by the game; mirrored with scale.x = -1
  body!: THREE.Object3D;
  mixer!: THREE.AnimationMixer;
  actions: Record<string, THREE.AnimationAction> = {};
  hips!: THREE.Object3D;
  hands: THREE.Object3D[] = [];
  foot!: THREE.Object3D;
  kit = { value: new THREE.Color(0xff5a2c) };
  /** Badge (left half) and back number (right half), painted onto the shirt in the shader. */
  decalCanvas = document.createElement("canvas");
  decal = { value: null as THREE.Texture | null };
  cur = "";

  static async load(url: string): Promise<Actor> {
    const a = new Actor();
    const gltf = await loader.loadAsync(url);
    a.body = gltf.scene;
    a.root.add(a.body);
    a.body.traverse((o) => {
      const m = o as THREE.SkinnedMesh;
      if (m.isMesh) {
        m.castShadow = true;
        m.frustumCulled = false;
        const mat = m.material as THREE.MeshStandardMaterial;
        // Tripo exports the body as BLEND + double-sided: depth sorting then shows the body through itself (arms over the chest)
        mat.transparent = false;
        mat.alphaTest = 0;
        mat.depthWrite = true;
        mat.side = THREE.FrontSide;
        mat.roughness = Math.max(mat.roughness, 0.55);
        mat.metalness = 0;
        // meshopt stores positions packed into -1..1 and moves the scale into the skeleton; every model was cleaned to stand
        // HEIGHT metres tall from the floor, centred, so the packed box maps back to metres with one scale
        m.geometry.computeBoundingBox();
        const q = m.geometry.boundingBox!.clone();
        mat.onBeforeCompile = (sh) => {
          sh.uniforms.uKit = a.kit;
          sh.uniforms.uDecal = a.decal;
          sh.uniforms.uFab = { value: fabric() };
          // the web model stores positions packed (meshopt quantization): map them back to metres with the two boxes
          sh.uniforms.uQy = { value: q.min.y };
          sh.uniforms.uQs = { value: HEIGHT / (q.max.y - q.min.y) };
          // the bind pose (metres, y up, facing +z) places the badge and the number, whatever the texture's layout
          sh.vertexShader = sh.vertexShader
            .replace("void main() {", "uniform float uQy; uniform float uQs; varying vec3 vBindPos; varying vec3 vBindNrm;\nvoid main() {")
            .replace("#include <begin_vertex>", "#include <begin_vertex>\n  vBindPos = vec3(position.x, position.y - uQy, position.z) * uQs;\n  vBindNrm = normal;");
          sh.fragmentShader = sh.fragmentShader
            .replace("void main() {", `uniform vec3 uKit; uniform sampler2D uDecal; uniform sampler2D uFab; varying vec3 vBindPos; varying vec3 vBindNrm;
vec3 glHsv(vec3 c){ vec4 K=vec4(0.,-1./3.,2./3.,-1.); vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));
  vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r)); float d=q.x-min(q.w,q.y); float e=1e-6;
  return vec3(abs(q.z+(q.w-q.y)/(6.*d+e)),d/(q.x+e),q.x); }
void main() {`)
            .replace("#include <map_fragment>", `#include <map_fragment>
  { vec3 h = glHsv(diffuseColor.rgb);
    float hue = smoothstep(0.66, 0.70, h.x) * (1. - smoothstep(0.84, 0.88, h.x));
    float k = hue * smoothstep(0.30, 0.45, h.y);
    vec3 kit = uKit * clamp(h.z / 0.62, 0.12, 1.25);
    // the knit: jersey melange (Poly Haven, CC0) projected along the bind pose's main axis, ~12 cm a repeat
    vec3 an = abs(vBindNrm);
    vec2 fuv = an.z > max(an.x, an.y) ? vBindPos.xy : (an.x > an.y ? vBindPos.zy : vBindPos.xz);
    kit *= clamp(1. + 1.6 * (texture2D(uFab, fuv / 0.12).r - 0.513), 0.7, 1.3);
    diffuseColor.rgb = mix(diffuseColor.rgb, kit, k);
    // badge on the left chest, number on the back: only on the shirt, and only on the side facing that way
    vec2 bu = vec2((vBindPos.x - 0.115) / 0.15 + 0.5, (vBindPos.y - 1.40) / 0.15 + 0.5);
    if (vBindNrm.z > 0.35 && all(greaterThan(bu, vec2(0.))) && all(lessThan(bu, vec2(1.)))) {
      vec4 d = texture2D(uDecal, vec2(bu.x * 0.5, 1. - bu.y)); diffuseColor.rgb = mix(diffuseColor.rgb, d.rgb, d.a * k); }
    vec2 nu = vec2(-vBindPos.x / 0.26 + 0.5, (vBindPos.y - 1.26) / 0.26 + 0.5); // the decal is painted upside down: both axes turn
    if (vBindNrm.z < -0.35 && all(greaterThan(nu, vec2(0.))) && all(lessThan(nu, vec2(1.)))) {
      vec4 d = texture2D(uDecal, vec2(0.5 + nu.x * 0.5, 1. - nu.y)); diffuseColor.rgb = mix(diffuseColor.rgb, d.rgb, d.a * k); } }`);
        };
        mat.needsUpdate = true;
      }
      if (o.name.endsWith("Hips") && !a.hips) a.hips = o;
      if (o.name.endsWith("LeftHand") || o.name.endsWith("RightHand")) a.hands.push(o);
      if (o.name.endsWith("RightFoot")) a.foot = o;
    });
    a.paintDecal(0xff5a2c, 10);
    a.mixer = new THREE.AnimationMixer(a.body);
    for (const clip of gltf.animations) {
      const act = a.mixer.clipAction(clip);
      act.clampWhenFinished = true;
      a.actions[clip.name] = act;
    }
    return a;
  }

  setKit(hex: number, number?: number) {
    this.kit.value.set(hex).convertSRGBToLinear();
    if (number !== undefined) this.paintDecal(hex, number);
  }

  /** Hops' face badge and a back number in a colour that reads on the shirt (dark ink on light kits). */
  paintDecal(hex: number, number: number) {
    const c = this.decalCanvas;
    c.width = 512; c.height = 256;
    const g = c.getContext("2d")!;
    g.clearRect(0, 0, 512, 256);
    const col = new THREE.Color(hex);
    const light = col.r * 0.3 + col.g * 0.59 + col.b * 0.11 > 0.62;
    // canvas y runs down, the shader's v runs up: draw upside down
    g.save(); g.translate(0, 256); g.scale(1, -1);
    if (badge.complete && badge.naturalWidth) g.drawImage(badge, 28, 28, 200, 200);
    g.fillStyle = light ? "#0b1326" : "#f4f6fb";
    g.strokeStyle = light ? "rgba(255,255,255,0.6)" : "rgba(5,9,18,0.45)";
    g.lineWidth = 8;
    g.font = "italic 800 230px 'Barlow Condensed', system-ui, sans-serif";
    g.textAlign = "center"; g.textBaseline = "middle";
    g.strokeText(String(number), 384, 138);
    g.fillText(String(number), 384, 138);
    g.restore();
    if (!this.decal.value) {
      this.decal.value = new THREE.CanvasTexture(c);
      this.decal.value.colorSpace = THREE.SRGBColorSpace;
      this.decal.value.anisotropy = 4;
    }
    this.decal.value.needsUpdate = true;
    if (!badge.complete) badge.addEventListener("load", () => this.paintDecal(hex, number), { once: true });
  }

  hipsWorld(v = new THREE.Vector3()) {
    this.root.updateMatrixWorld(true);
    return this.hips.getWorldPosition(v);
  }
  handsWorld(v = new THREE.Vector3()) {
    this.root.updateMatrixWorld(true);
    const a = new THREE.Vector3(), b = new THREE.Vector3();
    this.hands[0].getWorldPosition(a);
    this.hands[1].getWorldPosition(b);
    return v.copy(a).add(b).multiplyScalar(0.5);
  }

  /**
   * Play a clip. `keep` moves the root so the hips stay where they were (a clip that ends far from its start, like the kick or a dive,
   * carries on from there instead of snapping back).
   */
  play(name: string, o: { loop?: boolean; fade?: number; speed?: number; from?: number; keep?: boolean } = {}) {
    const act = this.actions[name];
    if (!act) return;
    const before = o.keep ? this.hipsWorld().clone() : null;
    const prev = this.actions[this.cur];
    act.reset();
    act.setLoop(o.loop ? THREE.LoopRepeat : THREE.LoopOnce, Infinity);
    act.timeScale = o.speed ?? 1;
    act.time = (o.from ?? 0) / FPS;
    act.enabled = true;
    act.setEffectiveWeight(1);
    act.play();
    const fade = o.fade ?? 0.15;
    if (prev && prev !== act) {
      if (fade > 0 && !o.keep) prev.crossFadeTo(act, fade, false);
      else prev.stop();
    }
    this.cur = name;
    if (before) {
      this.mixer.update(0);
      const after = this.hipsWorld();
      this.root.position.x += before.x - after.x;
      this.root.position.z += before.z - after.z;
    }
  }

  /** World position of the hands' midpoint at `frame` of a clip, from the root's current place (for aiming dives). */
  handsAt(name: string, frame: number): THREE.Vector3 {
    const act = this.actions[name];
    const saved = this.cur;
    const savedTimes = Object.values(this.actions).map((x) => [x, x.time, x.isRunning(), x.getEffectiveWeight()] as const);
    for (const x of Object.values(this.actions)) x.stop();
    act.reset().play();
    act.time = frame / FPS;
    act.setEffectiveWeight(1);
    this.mixer.update(0);
    const v = this.handsWorld();
    act.stop();
    for (const [x, t, run, w] of savedTimes) if (run) { x.play(); x.time = t; x.setEffectiveWeight(w); }
    this.cur = saved;
    this.mixer.update(0);
    return v;
  }

  update(dt: number) {
    this.mixer.update(dt);
  }
}
