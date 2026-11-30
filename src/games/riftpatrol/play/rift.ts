// A rift: a torn, swirling tear standing in the street (or hanging in the sky), its jagged rim and the glow on the ground.
// The light it throws comes from the game's small pool of lights (a fixed number, so no shader ever recompiles mid-run).
import * as THREE from "three";

const VERT = /* glsl */ `
varying vec2 vP;
void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const FRAG = /* glsl */ `
uniform float uTime; uniform vec3 uCol; uniform float uR; uniform float uFade;
varying vec2 vP;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float s = 0., a = .5; for (int k = 0; k < 4; k++) { s += a * n(p); p *= 2.03; a *= .5; } return s; }
void main() {
  float r = length(vP / vec2(1., 1.25)) / uR;
  float a = atan(vP.y, vP.x);
  // a slow swirl: the angle turns more near the middle
  vec2 q = vec2(a * 1.3 + uTime * .55 + (1. - r) * 2.6, r * 2.2 - uTime * .35);
  float f = fbm(q * 1.6 + fbm(q * 2.4) * 1.3);
  vec3 dark = vec3(.02, 0., .05);
  vec3 c = mix(dark, uCol, smoothstep(.42, .72, f));
  c = mix(c, vec3(1., .92, 1.), smoothstep(.74, .9, f) * .8);
  // dark heart, bright towards the rim
  c *= mix(.25, 2.2, smoothstep(0., 1., r));
  gl_FragColor = vec4(c * uFade, 1.);
}`;

export class Rift {
  group = new THREE.Group();
  mat: THREE.ShaderMaterial;
  rimMat: THREE.MeshBasicMaterial;
  glow: THREE.Mesh;
  /** 0 → 1 while it tears open, back to 0 when it seals */
  open = 0;
  sealing = false;
  /** the game's pooled light for this rift, if it got one */
  light: THREE.PointLight | null = null;
  rim: THREE.Vector2[] = [];

  constructor(
    public at: THREE.Vector3,
    public r: number,
    public color: THREE.Color,
    seed: number,
    /** radians round the vertical (0 faces down the street); `flat` = a tear in the sky facing down */
    public turn = 0,
    public flat = false,
  ) {
    const n = 28;
    let s = seed;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const pts: number[] = [0, 0, 0];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const rr = r * (0.82 + 0.22 * rnd()) * (i % 2 ? 1 : 0.9);
      const p = new THREE.Vector2(Math.cos(a) * rr, Math.sin(a) * rr * (flat ? 1 : 1.25));
      this.rim.push(p);
      pts.push(p.x, p.y, 0);
    }
    const idx: number[] = [];
    for (let i = 0; i < n; i++) idx.push(0, 1 + i, 1 + ((i + 1) % n));
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    g.setIndex(idx);
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: { uTime: { value: 0 }, uCol: { value: color.clone() }, uR: { value: r }, uFade: { value: 1 } },
      side: THREE.DoubleSide,
      fog: false,
    });
    const face = new THREE.Group();
    face.add(new THREE.Mesh(g, this.mat));
    // jagged rim: a band between 0.97 and 1.08 of the outline
    const rp: number[] = [];
    const ri: number[] = [];
    this.rim.forEach((p) => rp.push(p.x * 0.97, p.y * 0.97, 0.01, p.x * 1.08, p.y * 1.08, 0.01));
    for (let i = 0; i < n; i++) {
      const a = i * 2, b = ((i + 1) % n) * 2;
      ri.push(a, a + 1, b + 1, a, b + 1, b);
    }
    const rg = new THREE.BufferGeometry();
    rg.setAttribute("position", new THREE.Float32BufferAttribute(rp, 3));
    rg.setIndex(ri);
    this.rimMat = new THREE.MeshBasicMaterial({ color: color.clone().lerp(new THREE.Color(1, 1, 1), 0.55), side: THREE.DoubleSide, fog: false });
    face.add(new THREE.Mesh(rg, this.rimMat));
    if (flat) face.rotation.x = Math.PI / 2;
    this.group.add(face);
    // glow on the ground in front (or under a tear in the sky)
    const gc = document.createElement("canvas");
    gc.width = gc.height = 64;
    const cx = gc.getContext("2d")!;
    const grd = cx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,255,255,0.9)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    cx.fillStyle = grd;
    cx.fillRect(0, 0, 64, 64);
    const gt = new THREE.CanvasTexture(gc);
    this.glow = new THREE.Mesh(
      new THREE.PlaneGeometry(r * 4.4, r * 3),
      new THREE.MeshBasicMaterial({ map: gt, color, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    this.glow.rotation.x = -Math.PI / 2;
    this.glow.position.set(0, -at.y + 0.03, flat ? 0 : 0.6);
    this.group.add(this.glow);
    this.group.position.copy(at);
    this.group.rotation.y = turn;
  }

  /** The ground just in front of it, where what comes through lands. */
  foot(): THREE.Vector3 {
    const p = new THREE.Vector3(0, 0, this.flat ? 0 : 0.8).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.turn).add(this.at);
    p.y = 0;
    return p;
  }

  update(t: number, dt: number) {
    this.mat.uniforms.uTime.value = t;
    if (this.sealing) this.open = Math.max(0, this.open - dt * 1.6);
    else this.open = Math.min(1, this.open + dt * 2.2);
    // tearing open: overshoots a little, then settles
    const o = this.open;
    const k = this.sealing ? o : Math.min(1.12, o * (1 + 0.5 * Math.sin(o * Math.PI)));
    this.group.scale.set(k, this.flat ? 1 : k, this.flat ? k : 1);
    if (this.light) this.light.intensity = (this.flat ? 3 : 9) * k + (this.sealing ? 30 * k * (1 - k) * 4 : 0);
    this.glow.visible = k > 0.02;
    this.group.visible = k > 0.01;
  }

  get gone() {
    return this.sealing && this.open <= 0;
  }

  dispose() {
    this.group.parent?.remove(this.group);
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
    });
    this.mat.dispose();
  }
}
