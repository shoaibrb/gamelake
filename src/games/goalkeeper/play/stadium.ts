// The stadium on a wet night: a striped pitch painted in the shader (lines, mowing bands, puddles that mirror the floodlights),
// the goal with a real net that bulges where the ball hits, four floodlight masts, stands with a crowd, LED boards, and rain.
// Everything is built here from code and two CC0 scans (Poly Haven: sparse grass normals, worn concrete); repeated things are
// instanced and static parts merged, so the whole stadium is about twenty draw calls.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { GOAL_H, GOAL_W, HALF_W, NET_BACK, NET_TOP_BACK, POST_R } from "../engine";

export type StadiumOpts = {
  /** 0 light, 1 medium, 2 full */
  tier: 0 | 1 | 2;
  /** half-size textures (phones) */
  small: boolean;
  /** words on the LED boards (the game's name in the page's language) */
  board: string;
};
export type Stadium = {
  /** the net's bulge where the ball hit (a point on the net, its strength 0..1) */
  netHit(p: THREE.Vector3, k: number): void;
  /** the rain and boards move; the net settles */
  update(dt: number, t: number, cam: THREE.Camera): void;
  /** the floodlit sky's reflections, for the env map */
  envScene: THREE.Scene;
  dispose(): void;
};

const PITCH_W = 68;
const PITCH_L = 105;

export function buildStadium(scene: THREE.Scene, o: StadiumOpts): Stadium {
  const disposables: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x);
  const tex = new THREE.TextureLoader();

  scene.background = new THREE.Color(0x081016);
  scene.fog = new THREE.FogExp2(0x0b161d, 0.0058);

  // ---------------------------------------------------------------- lights
  scene.add(new THREE.HemisphereLight(0x8aa2bf, 0x16261a, 0.55));
  const key = new THREE.DirectionalLight(0xf2f6ff, 2.2);
  key.position.set(-34, 44, 26);
  key.target.position.set(0, 0, -7);
  key.castShadow = o.tier > 0;
  const sm = o.tier === 2 && !o.small ? 2048 : 1024;
  key.shadow.mapSize.set(sm, sm);
  const sc = key.shadow.camera as THREE.OrthographicCamera;
  sc.left = -15; sc.right = 15; sc.top = 16; sc.bottom = -16; sc.near = 20; sc.far = 110;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  scene.add(key, key.target);
  const fill = new THREE.DirectionalLight(0xdfe8ff, 1.1);
  fill.position.set(40, 40, -60);
  fill.target.position.set(0, 0, -8);
  scene.add(fill, fill.target);
  const back = new THREE.DirectionalLight(0xffe2c0, 0.45);
  back.position.set(10, 25, 40);
  scene.add(back);

  // ---------------------------------------------------------------- the pitch
  const grassN = tex.load("/goalkeeper/grass_n.webp");
  // a scanned short-cut lawn (ambientCG Grass005, CC0): the blades' colour, tiled in two sizes so no repeat shows
  const grassC = tex.load("/goalkeeper/grass.webp");
  grassC.wrapS = grassC.wrapT = THREE.RepeatWrapping;
  grassC.colorSpace = THREE.SRGBColorSpace;
  grassC.anisotropy = o.tier === 2 ? 8 : 4;
  keep(grassC);
  grassN.wrapS = grassN.wrapT = THREE.RepeatWrapping;
  grassN.anisotropy = o.tier === 2 ? 8 : 4;
  keep(grassN);
  const pitchMat = keep(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.52, metalness: 0, envMapIntensity: 0.6, normalMap: grassN, normalScale: new THREE.Vector2(0.85, 0.85) }));
  pitchMat.onBeforeCompile = (sh) => {
    sh.uniforms.uGrass = { value: grassC };
    sh.vertexShader = sh.vertexShader
      .replace("void main() {", "varying vec3 vWp;\nvoid main() {")
      .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\n vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    // the uv for the normal map comes from the world position (2 m a repeat)
    sh.vertexShader = sh.vertexShader.replace("#include <uv_vertex>", "#include <uv_vertex>\n#ifdef USE_NORMALMAP\n vNormalMapUv = (modelMatrix * vec4(position, 1.0)).xz / 1.7;\n#endif");
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "void main() {",
        `varying vec3 vWp;
uniform sampler2D uGrass;
float glH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float glN(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
  return mix(mix(glH(i), glH(i+vec2(1,0)), u.x), mix(glH(i+vec2(0,1)), glH(i+vec2(1,1)), u.x), u.y); }
float glLine(float d, float w){ float a = fwidth(d) * 1.2; return 1. - smoothstep(w - a, w + a, abs(d)); }
float glBox(vec2 p, vec2 lo, vec2 hi, float w){
  float l = 0.;
  if (p.y > lo.y - w && p.y < hi.y + w) { l = max(l, glLine(p.x - lo.x, w)); l = max(l, glLine(p.x - hi.x, w)); }
  if (p.x > lo.x - w && p.x < hi.x + w) { l = max(l, glLine(p.y - lo.y, w)); l = max(l, glLine(p.y - hi.y, w)); }
  return l; }
void main() {`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
  vec2 q = vWp.xz;
  float band = mod(floor(-q.y / 5.25), 2.);
  float n1 = glN(q * 0.11), n2 = glN(q * 0.9 + 7.3), n3 = glN(q * 3.1);
  vec3 g = mix(vec3(0.036, 0.112, 0.043), vec3(0.050, 0.140, 0.055), band);
  g *= 0.86 + 0.22 * n1 + 0.08 * n2 + 0.05 * n3;
  // the blades: the scan's own light and shade (two tile sizes, mixed), kept to the night palette above
  vec3 t1 = texture2D(uGrass, q / 1.7).rgb, t2 = texture2D(uGrass, q / 6.3 + 0.37).rgb;
  vec3 blades = mix(t1, t2, 0.35);
  float bl = dot(blades, vec3(0.3, 0.59, 0.11));
  g *= mix(vec3(1.0), blades / max(0.08, bl) * 0.55 + 0.45, 0.6) * (0.55 + 1.3 * bl);
  // a real lawn under lights is less saturated than paint, and a little yellower where it's thin
  g = mix(vec3(dot(g, vec3(0.3, 0.59, 0.11))), g, 0.8) * vec3(1.03, 1.0, 0.94);
  // the goalmouth is worn
  float worn = exp(-pow(q.x / 4.2, 2.) - pow((q.y + 2.2) / 3.0, 2.));
  g = mix(g, vec3(0.085, 0.10, 0.055), worn * (0.55 + 0.3 * n2));
  // the lines (12 cm): goal line, the two boxes, the spot, the D, the touchlines, halfway and the centre circle
  float w = 0.06, L = 0.;
  L = max(L, abs(q.x) < ${PITCH_W / 2 + 0.06} ? glLine(q.y, w) : 0.);
  L = max(L, glBox(q, vec2(-20.16, -16.5), vec2(20.16, 0.), w));
  L = max(L, glBox(q, vec2(-9.16, -5.5), vec2(9.16, 0.), w));
  L = max(L, 1. - smoothstep(0.1, 0.12, length(q - vec2(0., -11.))));
  float arc = length(q - vec2(0., -11.)) - 9.15;
  L = max(L, q.y < -16.5 ? glLine(arc, w) : 0.);
  L = max(L, glLine(abs(q.x) - ${PITCH_W / 2}., w) * step(-${PITCH_L}., q.y) * step(q.y, 0.));
  L = max(L, abs(q.x) < ${PITCH_W / 2}. ? glLine(q.y + ${PITCH_L / 2}, w) : 0.);
  L = max(L, glLine(length(q - vec2(0., -${PITCH_L / 2})) - 9.15, w));
  L = max(L, abs(q.x) < ${PITCH_W / 2}. ? glLine(q.y + ${PITCH_L}., w) : 0.);
  L *= 0.82 + 0.18 * n3;
  diffuseColor.rgb = mix(g, vec3(0.7, 0.72, 0.7), L);
  // puddles: darker, glassy
  // a wet sheen, not patches: a few small puddles, and only near the goal where the boots churn it
  float pud = smoothstep(0.86, 0.92, glN(q * 0.8 + 3.1) * 0.7 + n2 * 0.3) * (1. - L) * worn;
  diffuseColor.rgb *= 1. - 0.12 * pud;`,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
  roughnessFactor = mix(roughnessFactor, 0.16, pud);
  roughnessFactor = mix(roughnessFactor, 0.5, L);`,
      )
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n normal = normalize(mix(normal, normalize(vNormal), clamp(length(vViewPosition) / 80., 0., 1.) * 0.8 + pud * 0.9));");
  };
  const pitchGeo = keep(new THREE.PlaneGeometry(PITCH_W + 30, PITCH_L + 40, 1, 1));
  pitchGeo.rotateX(-Math.PI / 2);
  const pitch = new THREE.Mesh(pitchGeo, pitchMat);
  pitch.position.set(0, 0, -PITCH_L / 2 + 6);
  pitch.receiveShadow = true;
  scene.add(pitch);

  // ---------------------------------------------------------------- the goal and its net
  const white = keep(new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.24, metalness: 0.08, envMapIntensity: 1.1 }));
  const dark = keep(new THREE.MeshStandardMaterial({ color: 0x8c949a, roughness: 0.5, metalness: 0.5 }));
  const frameParts: THREE.BufferGeometry[] = [];
  for (const sx of [-1, 1]) {
    const post = new THREE.CylinderGeometry(POST_R, POST_R, GOAL_H + POST_R * 2, 20);
    post.translate(sx * (HALF_W + POST_R), (GOAL_H + POST_R * 2) / 2, 0);
    frameParts.push(post);
  }
  const bar = new THREE.CylinderGeometry(POST_R, POST_R, GOAL_W + POST_R * 4, 20);
  bar.rotateZ(Math.PI / 2);
  bar.translate(0, GOAL_H + POST_R, 0);
  frameParts.push(bar);
  const goalFrame = new THREE.Mesh(keep(mergeGeometries(frameParts)), white);
  goalFrame.castShadow = true;
  scene.add(goalFrame);
  frameParts.forEach((g) => g.dispose());
  // the steel stanchions holding the net up at the back
  const rods: THREE.BufferGeometry[] = [];
  const rod = (a: THREE.Vector3, b: THREE.Vector3) => {
    const d = b.clone().sub(a);
    const g = new THREE.CylinderGeometry(0.022, 0.022, d.length(), 8);
    g.translate(0, d.length() / 2, 0);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()));
    g.translate(a.x, a.y, a.z);
    rods.push(g);
  };
  for (const sx of [-1, 1]) {
    const x = sx * (HALF_W + 0.05);
    rod(new THREE.Vector3(x, GOAL_H, 0.05), new THREE.Vector3(x, GOAL_H, NET_TOP_BACK));
    rod(new THREE.Vector3(x, GOAL_H, NET_TOP_BACK), new THREE.Vector3(x, 0.02, NET_BACK));
    rod(new THREE.Vector3(x, 0.02, 0.05), new THREE.Vector3(x, 0.02, NET_BACK));
  }
  rod(new THREE.Vector3(-HALF_W, 0.02, NET_BACK), new THREE.Vector3(HALF_W, 0.02, NET_BACK));
  rod(new THREE.Vector3(-HALF_W, GOAL_H, NET_TOP_BACK), new THREE.Vector3(HALF_W, GOAL_H, NET_TOP_BACK));
  const rodMesh = new THREE.Mesh(keep(mergeGeometries(rods)), dark);
  scene.add(rodMesh);
  rods.forEach((g) => g.dispose());

  // the net: one mesh of panels (roof, sloping back, two sides), a knotted mesh texture, bulging where the ball lands
  const netCanvas = document.createElement("canvas");
  netCanvas.width = netCanvas.height = 128;
  {
    const g = netCanvas.getContext("2d")!;
    g.clearRect(0, 0, 128, 128);
    g.strokeStyle = "rgba(245,248,250,1)";
    g.lineWidth = 3.5;
    g.beginPath();
    g.moveTo(0, 64); g.lineTo(64, 0); g.lineTo(128, 64); g.lineTo(64, 128); g.closePath();
    g.moveTo(-64, 64); g.lineTo(0, 0);
    g.stroke();
    g.fillStyle = "#fff";
    for (const [x, y] of [[0, 64], [64, 0], [128, 64], [64, 128]]) { g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); }
  }
  const netTex = keep(new THREE.CanvasTexture(netCanvas));
  netTex.wrapS = netTex.wrapT = THREE.RepeatWrapping;
  netTex.anisotropy = 4;
  const hit = { p: new THREE.Vector3(0, 1, NET_BACK), k: 0, t: 0 };
  const netUni = { uHit: { value: hit.p }, uAmp: { value: 0 } };
  const netMat = keep(new THREE.MeshStandardMaterial({ map: netTex, color: 0xe9eef2, roughness: 0.7, transparent: true, side: THREE.DoubleSide, depthWrite: false, alphaTest: 0.08 }));
  netMat.onBeforeCompile = (sh) => {
    sh.uniforms.uHit = netUni.uHit;
    sh.uniforms.uAmp = netUni.uAmp;
    sh.vertexShader = sh.vertexShader
      .replace("void main() {", "uniform vec3 uHit; uniform float uAmp; attribute float aFade; varying float vFade;\nvoid main() {")
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
  { vec3 wp = (modelMatrix * vec4(position, 1.)).xyz;
    float d = length(wp - uHit);
    float k = uAmp * exp(-d * d / 0.55);
    // the net is pushed back (+z) and sags: the panels are all behind the goal line
    transformed.z += k * 0.45; transformed.y -= k * 0.15;
    // a hit net shows itself
    vFade = min(1., aFade + k * 1.6); }`,
      );
    sh.fragmentShader = sh.fragmentShader
      .replace("void main() {", "varying float vFade;\nvoid main() {")
      .replace("#include <alphatest_fragment>", "diffuseColor.a *= vFade;\n#include <alphatest_fragment>");
  };
  const netPanels: THREE.BufferGeometry[] = [];
  const panel = (pts: THREE.Vector3[], uvScale: number, sx = 26, sy = 12, fade = 1) => {
    // a bilinear quad subdivided so it can bulge; uvs in metres so the mesh is the same size everywhere
    const g = new THREE.BufferGeometry();
    const pos: number[] = [], uv: number[] = [], idx: number[] = [];
    const [a, b, c, d] = pts;
    for (let j = 0; j <= sy; j++)
      for (let i = 0; i <= sx; i++) {
        const u = i / sx, v = j / sy;
        const p = a.clone().lerp(b, u).lerp(d.clone().lerp(c, u), v);
        pos.push(p.x, p.y, p.z);
        const w = a.distanceTo(b), h = a.distanceTo(d);
        uv.push((u * w) / uvScale, (v * h) / uvScale);
      }
    for (let j = 0; j < sy; j++)
      for (let i = 0; i < sx; i++) {
        const k = j * (sx + 1) + i;
        idx.push(k, k + 1, k + sx + 2, k, k + sx + 2, k + sx + 1);
      }
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute("aFade", new THREE.Float32BufferAttribute(new Array(pos.length / 3).fill(fade), 1));
    g.setIndex(idx);
    g.computeVertexNormals();
    netPanels.push(g);
  };
  const H = GOAL_H, X = HALF_W + 0.04;
  const S = 0.16;
  panel([new THREE.Vector3(-X, H, 0.04), new THREE.Vector3(X, H, 0.04), new THREE.Vector3(X, H, NET_TOP_BACK), new THREE.Vector3(-X, H, NET_TOP_BACK)], S, 26, 4, 0.45);
  // the back hangs between the camera and the game: barely there until the ball hits it
  panel([new THREE.Vector3(-X, H, NET_TOP_BACK), new THREE.Vector3(X, H, NET_TOP_BACK), new THREE.Vector3(X, 0, NET_BACK), new THREE.Vector3(-X, 0, NET_BACK)], S, 30, 12, 0.2);
  for (const sx of [-1, 1]) {
    // sides: a quad from the post back to the stanchion, the roof edge folded into it
    panel([new THREE.Vector3(sx * X, 0, 0.04), new THREE.Vector3(sx * X, 0, NET_BACK), new THREE.Vector3(sx * X, H, NET_TOP_BACK), new THREE.Vector3(sx * X, H, 0.04)], S, 8, 10, 0.75);
  }
  const netMesh = new THREE.Mesh(keep(mergeGeometries(netPanels)), netMat);
  netMesh.renderOrder = 2;
  scene.add(netMesh);
  netPanels.forEach((g) => g.dispose());

  // ---------------------------------------------------------------- LED boards round the pitch
  const boardCanvas = document.createElement("canvas");
  boardCanvas.width = 4096;
  boardCanvas.height = 128;
  {
    const g = boardCanvas.getContext("2d")!;
    const grad = g.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, "#0d1e28");
    grad.addColorStop(1, "#04080b");
    g.fillStyle = grad;
    g.fillRect(0, 0, 4096, 128);
    const words = ["GAMELAKE", o.board.toUpperCase(), "GAMELAKE.COM", o.board.toUpperCase()];
    let x = 30;
    g.font = "800 84px 'Barlow Condensed', 'Arial Narrow', sans-serif";
    g.textBaseline = "middle";
    for (let i = 0; i < 8; i++) {
      const w = words[i % words.length];
      if (x > 4000) break;
      g.fillStyle = i % 2 ? "#ff8a2a" : "#e8f2f5";
      g.fillText(w, x, 68);
      x += g.measureText(w).width + 96;
      g.fillStyle = "#7fd6ff";
      g.fillRect(x - 58, 56, 20, 20);
    }
  }
  const boardTex = keep(new THREE.CanvasTexture(boardCanvas));
  boardTex.wrapS = THREE.RepeatWrapping;
  boardTex.colorSpace = THREE.SRGBColorSpace;
  boardTex.anisotropy = 8;
  const boardMat = keep(new THREE.MeshBasicMaterial({ map: boardTex, toneMapped: false }));
  const boards: THREE.BufferGeometry[] = [];
  const boardRun = (x0: number, z0: number, x1: number, z1: number) => {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const g = new THREE.PlaneGeometry(len, 0.9);
    const uv = g.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * (len / 30));
    g.translate(0, 0.45, 0);
    g.rotateY(Math.atan2(-(z1 - z0), x1 - x0));
    g.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
    boards.push(g);
  };
  boardRun(-37, 6, -37, -PITCH_L - 4);
  boardRun(37, -PITCH_L - 4, 37, 6);
  boardRun(-30, -PITCH_L - 5, 30, -PITCH_L - 5);
  const boardMesh = new THREE.Mesh(keep(mergeGeometries(boards)), boardMat);
  boardMesh.material.side = THREE.DoubleSide;
  scene.add(boardMesh);
  boards.forEach((g) => g.dispose());

  // ---------------------------------------------------------------- stands
  const conc = tex.load("/goalkeeper/concrete.webp");
  conc.wrapS = conc.wrapT = THREE.RepeatWrapping;
  conc.colorSpace = THREE.SRGBColorSpace;
  keep(conc);
  const standMat = keep(new THREE.MeshStandardMaterial({ map: conc, color: 0x5a636a, roughness: 0.9 }));
  const ROWS = 22, STEP_Y = 0.48, STEP_D = 0.82, FRONT = 2.2;
  /** a stepped stand along a line, rows going away from the pitch (+out) */
  const standGeos: THREE.BufferGeometry[] = [];
  const seats: { x: number; y: number; z: number; ry: number }[] = [];
  const stand = (x0: number, z0: number, x1: number, z1: number, outX: number, outZ: number) => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0, FRONT);
    for (let r = 0; r < ROWS; r++) {
      shape.lineTo(r * STEP_D, FRONT + r * STEP_Y);
      shape.lineTo((r + 1) * STEP_D, FRONT + r * STEP_Y);
    }
    shape.lineTo(ROWS * STEP_D, 0);
    shape.lineTo(0, 0);
    const len = Math.hypot(x1 - x0, z1 - z0);
    const g = new THREE.ExtrudeGeometry(shape, { depth: len, bevelEnabled: false });
    // shape x = out from the pitch, y = up, extrusion = along the stand
    const m = new THREE.Matrix4();
    const along = new THREE.Vector3(x1 - x0, 0, z1 - z0).normalize();
    const out = new THREE.Vector3(outX, 0, outZ).normalize();
    m.makeBasis(out, new THREE.Vector3(0, 1, 0), along);
    m.setPosition(x0, 0, z0);
    g.applyMatrix4(m);
    // uvs: tile the concrete
    const uv = g.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.25, uv.getY(i) * 0.25);
    standGeos.push(g);
    const ry = Math.atan2(-out.x, -out.z);
    const gap = o.tier === 0 ? 1.1 : 0.62;
    for (let r = 0; r < ROWS; r += o.tier === 0 ? 2 : 1)
      for (let s = 0.4; s < len - 0.4; s += gap) {
        const p = new THREE.Vector3(x0, 0, z0).addScaledVector(along, s).addScaledVector(out, r * STEP_D + 0.35);
        seats.push({ x: p.x, y: FRONT + r * STEP_Y + 0.02, z: p.z, ry });
      }
  };
  const SX = 41;
  stand(-SX, 4, -SX, -PITCH_L - 2, -1, 0);
  stand(SX, -PITCH_L - 2, SX, 4, 1, 0);
  stand(36, -PITCH_L - 9, -36, -PITCH_L - 9, 0, -1);
  const standMesh = new THREE.Mesh(keep(mergeGeometries(standGeos)), standMat);
  standMesh.receiveShadow = false;
  scene.add(standMesh);
  standGeos.forEach((g) => g.dispose());

  // the crowd: one quad per seat, a figure from a drawn atlas (coats, hoods, scarves), swaying a little
  const crowdCanvas = document.createElement("canvas");
  crowdCanvas.width = 1024;
  crowdCanvas.height = 128;
  {
    const g = crowdCanvas.getContext("2d")!;
    g.scale(2, 2);
    const coats = ["#1d2a3a", "#3a1416", "#2a2f36", "#5b1a1a", "#14303a", "#3b3f44", "#7a1f22", "#22262b"];
    for (let i = 0; i < 8; i++) {
      const x0 = i * 64;
      g.fillStyle = coats[i];
      g.beginPath();
      g.moveTo(x0 + 10, 64); g.quadraticCurveTo(x0 + 12, 30, x0 + 32, 30); g.quadraticCurveTo(x0 + 52, 30, x0 + 54, 64);
      g.fill();
      g.fillStyle = i % 3 === 0 ? "#2b2420" : "#c99a7c";
      g.beginPath(); g.arc(x0 + 32, 20, 10, 0, 7); g.fill();
      if (i % 2 === 0) { g.fillStyle = i % 4 === 0 ? "#b51f24" : "#d9dde0"; g.fillRect(x0 + 21, 31, 22, 5); }
      if (i === 5) { g.fillStyle = coats[i]; g.beginPath(); g.arc(x0 + 32, 17, 12, Math.PI, 0); g.fill(); }
    }
  }
  const crowdTex = keep(new THREE.CanvasTexture(crowdCanvas));
  crowdTex.colorSpace = THREE.SRGBColorSpace;
  const crowdGeo = keep(new THREE.PlaneGeometry(0.62, 0.9));
  crowdGeo.translate(0, 0.45, 0);
  const crowdUni = { uTime: { value: 0 } };
  const crowdMat = keep(new THREE.MeshBasicMaterial({ map: crowdTex, transparent: true, alphaTest: 0.4, color: 0x8a96a2 }));
  crowdMat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = crowdUni.uTime;
    sh.vertexShader = sh.vertexShader
      .replace("void main() {", "attribute vec2 aCell; uniform float uTime; varying float vLit;\nvoid main() {")
      .replace("#include <uv_vertex>", "#include <uv_vertex>\n vMapUv = vec2((uv.x + aCell.x) / 8., uv.y);")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\n transformed.x += sin(uTime * (1.3 + aCell.y) + aCell.y * 40.) * 0.04 * transformed.y;\n transformed.y += max(0., sin(uTime * 2.1 + aCell.y * 91.)) * 0.05;")
      .replace("#include <project_vertex>", "#include <project_vertex>\n vLit = 0.55 + 0.45 * fract(aCell.y * 13.7);");
    sh.fragmentShader = sh.fragmentShader
      .replace("void main() {", "varying float vLit;\nvoid main() {")
      .replace("#include <map_fragment>", "#include <map_fragment>\n diffuseColor.rgb *= vLit;");
  };
  const crowd = new THREE.InstancedMesh(crowdGeo, crowdMat, seats.length);
  const cell = new Float32Array(seats.length * 2);
  const m4 = new THREE.Matrix4();
  const qy = new THREE.Quaternion();
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let shown = 0;
  for (const s of seats) {
    if (rnd() < 0.1) continue; // empty seats
    qy.setFromAxisAngle(new THREE.Vector3(0, 1, 0), s.ry);
    m4.compose(new THREE.Vector3(s.x, s.y, s.z), qy, new THREE.Vector3(1, 0.9 + rnd() * 0.25, 1));
    crowd.setMatrixAt(shown, m4);
    cell[shown * 2] = Math.floor(rnd() * 8);
    cell[shown * 2 + 1] = rnd();
    shown++;
  }
  crowd.count = shown;
  crowdGeo.setAttribute("aCell", new THREE.InstancedBufferAttribute(cell, 2));
  crowd.frustumCulled = false;
  scene.add(crowd);

  // roofs over the stands, lit underneath
  const roofMat = keep(new THREE.MeshStandardMaterial({ color: 0x111820, roughness: 0.8, metalness: 0.3, side: THREE.DoubleSide }));
  const stripMat = keep(new THREE.MeshBasicMaterial({ color: 0xc9d8e6, toneMapped: false, fog: false }));
  const roofs: THREE.BufferGeometry[] = [], strips: THREE.BufferGeometry[] = [];
  const topY = FRONT + ROWS * STEP_Y + 3.5;
  const roof = (cx: number, cz: number, w: number, d: number, ry: number) => {
    const g = new THREE.BoxGeometry(w, 0.5, d);
    g.rotateX(0.12);
    g.rotateY(ry);
    g.translate(cx, topY, cz);
    roofs.push(g);
    const s = new THREE.BoxGeometry(w * 0.96, 0.08, 0.3);
    s.translate(0, -0.3, -d / 2 + 1.2);
    s.rotateX(0.12);
    s.rotateY(ry);
    s.translate(cx, topY, cz);
    strips.push(s);
  };
  roof(-SX - 10, -PITCH_L / 2 + 1, PITCH_L + 6, 22, Math.PI / 2);
  roof(SX + 10, -PITCH_L / 2 + 1, PITCH_L + 6, 22, -Math.PI / 2);
  roof(0, -PITCH_L - 20, 74, 22, 0);
  scene.add(new THREE.Mesh(keep(mergeGeometries(roofs)), roofMat), new THREE.Mesh(keep(mergeGeometries(strips)), stripMat));
  roofs.forEach((g) => g.dispose());
  strips.forEach((g) => g.dispose());

  // ---------------------------------------------------------------- floodlight masts
  const mastMat = keep(new THREE.MeshStandardMaterial({ color: 0x2a3038, roughness: 0.6, metalness: 0.6 }));
  const lampMat = keep(new THREE.MeshBasicMaterial({ color: 0xfafcff, toneMapped: false, fog: false }));
  const masts: THREE.BufferGeometry[] = [], lamps: THREE.BufferGeometry[] = [];
  const glowSpots: THREE.Vector3[] = [];
  const MASTS: [number, number][] = [[-52, 10], [52, 10], [-52, -PITCH_L - 6], [52, -PITCH_L - 6]];
  for (const [mx, mz] of MASTS) {
    const h = 44;
    const m = new THREE.CylinderGeometry(0.45, 1.1, h, 10);
    m.translate(mx, h / 2, mz);
    masts.push(m);
    // the head: a frame of lamps turned to the centre spot
    const face = new THREE.Vector3(-mx, -h + 4, -PITCH_L / 2 - mz).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), face);
    const frame = new THREE.BoxGeometry(9, 5.2, 0.5);
    frame.applyQuaternion(q);
    frame.translate(mx, h + 2, mz);
    masts.push(frame);
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 7; c++) {
        const l = new THREE.CircleGeometry(0.42, 12);
        l.translate(-3.6 + c * 1.2, -1.8 + r * 1.2, 0.27);
        l.applyQuaternion(q);
        l.translate(mx, h + 2, mz);
        lamps.push(l);
      }
    glowSpots.push(new THREE.Vector3(mx, h + 2, mz).addScaledVector(face, 1.5));
  }
  scene.add(new THREE.Mesh(keep(mergeGeometries(masts)), mastMat), new THREE.Mesh(keep(mergeGeometries(lamps)), lampMat));
  masts.forEach((g) => g.dispose());
  lamps.forEach((g) => g.dispose());
  // a soft glow round each head, and a cone of light through the rain
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = glowCanvas.height = 128;
  {
    const g = glowCanvas.getContext("2d")!;
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, "rgba(255,255,255,1)");
    r.addColorStop(0.18, "rgba(235,242,255,0.55)");
    r.addColorStop(0.5, "rgba(170,195,230,0.12)");
    r.addColorStop(1, "rgba(150,180,220,0)");
    g.fillStyle = r;
    g.fillRect(0, 0, 128, 128);
  }
  const glowTex = keep(new THREE.CanvasTexture(glowCanvas));
  for (const p of glowSpots) {
    const s = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: glowTex, color: 0xffffff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })));
    s.position.copy(p);
    s.scale.set(26, 26, 1);
    scene.add(s);
  }
  const coneMat = keep(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uTime: crowdUni.uTime },
    vertexShader: "varying float vY; varying vec3 vP; void main(){ vY = uv.y; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `uniform float uTime; varying float vY; varying vec3 vP;
      void main(){ float s = 0.5 + 0.5 * sin(vP.y * 0.9 + uTime * 3. + vP.x * 0.4);
        gl_FragColor = vec4(vec3(0.75,0.82,0.95), 0.045 * pow(vY, 1.6) * (0.7 + 0.3 * s)); }`,
  }));
  if (o.tier > 0)
    for (const p of glowSpots.slice(0, 2)) {
      const len = p.distanceTo(new THREE.Vector3(0, 0, -10));
      const g = new THREE.ConeGeometry(16, len, 24, 1, true);
      g.translate(0, -len / 2, 0);
      const m = new THREE.Mesh(keep(g), coneMat);
      m.position.copy(p);
      m.lookAt(0, 0, -10);
      m.rotateX(-Math.PI / 2);
      scene.add(m);
    }

  // the night sky: low cloud lit from below by the stadium
  const skyGeo = keep(new THREE.SphereGeometry(400, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2));
  const skyMat = keep(new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `varying vec3 vD;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 15843.7); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
        return mix(mix(h(i), h(i+vec2(1,0)), u.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), u.x), u.y); }
      void main(){ float y = max(vD.y, 0.);
        vec2 p = vD.xz / (y + 0.15) * 1.6;
        float c = n(p) * 0.55 + n(p * 2.3) * 0.3 + n(p * 5.1) * 0.15;
        vec3 base = mix(vec3(0.05, 0.075, 0.09), vec3(0.018, 0.026, 0.036), pow(y, 0.6));
        vec3 lit = vec3(0.16, 0.15, 0.14) * smoothstep(0.35, 0.85, c) * (1. - y * 0.8);
        gl_FragColor = vec4(base + lit, 1.); }`,
  }));
  const sky = new THREE.Mesh(skyGeo, skyMat);
  sky.renderOrder = -10;
  scene.add(sky);

  // ---------------------------------------------------------------- rain
  const DROPS = o.tier === 0 ? 900 : o.tier === 1 ? 1800 : 3000;
  const dropGeo = keep(new THREE.BufferGeometry());
  {
    const quad = new Float32Array([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0]);
    dropGeo.setAttribute("position", new THREE.BufferAttribute(quad, 3));
    dropGeo.setIndex([0, 1, 2, 0, 2, 3]);
    const seedA = new Float32Array(DROPS * 4);
    for (let i = 0; i < DROPS; i++) seedA.set([rnd(), rnd(), rnd(), rnd()], i * 4);
    const inst = new THREE.InstancedBufferGeometry();
    inst.index = dropGeo.index;
    inst.attributes.position = dropGeo.attributes.position;
    inst.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seedA, 4));
    inst.instanceCount = DROPS;
    (dropGeo as unknown as { inst: THREE.InstancedBufferGeometry }).inst = inst;
  }
  const rainUni = { uTime: { value: 0 }, uCam: { value: new THREE.Vector3() } };
  const rainMat = keep(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: rainUni,
    vertexShader: `attribute vec4 aSeed; uniform float uTime; uniform vec3 uCam; varying float vA; varying float vX;
      void main(){
        // a box of rain round the goalmouth and the camera: 34 wide, 22 high, 40 deep; drops wrap round it
        vec3 box = vec3(34., 22., 40.);
        vec3 c = vec3(0., 9., -12.);
        float fall = 11. + aSeed.w * 4.;
        vec3 p = vec3(aSeed.x, aSeed.y, aSeed.z) * box - box * 0.5;
        p.y = mod(p.y - uTime * fall, box.y) - box.y * 0.5;
        p.x = mod(p.x + uTime * 1.6 + box.x * 0.5, box.x) - box.x * 0.5;
        p += c;
        vec3 vel = normalize(vec3(1.6, -fall, 0.));
        vec3 toCam = normalize(uCam - p);
        vec3 side = normalize(cross(vel, toCam));
        float len = 0.38 + aSeed.w * 0.3;
        vec3 wp = p + side * position.x * 0.012 + vel * (position.y - 0.5) * len;
        vA = (0.22 + 0.4 * aSeed.x) * smoothstep(0.5, 6., distance(uCam, p));
        vX = position.x;
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.);
      }`,
    fragmentShader: `varying float vA; varying float vX; void main(){ gl_FragColor = vec4(vec3(0.8, 0.86, 0.95), vA * (1. - abs(vX) * 1.6)); }`,
  }));
  const rain = new THREE.Mesh((dropGeo as unknown as { inst: THREE.InstancedBufferGeometry }).inst, rainMat);
  rain.frustumCulled = false;
  rain.renderOrder = 5;
  scene.add(rain);
  // splashes on the grass round the goalmouth
  const SPL = o.tier === 0 ? 120 : 320;
  const splGeo = keep(new THREE.RingGeometry(0.6, 1, 16));
  splGeo.rotateX(-Math.PI / 2);
  const splInst = new THREE.InstancedBufferGeometry();
  splInst.index = splGeo.index;
  splInst.attributes.position = splGeo.attributes.position;
  const splSeed = new Float32Array(SPL * 3);
  for (let i = 0; i < SPL; i++) splSeed.set([(rnd() - 0.5) * 26, -rnd() * 26 + 2, rnd()], i * 3);
  splInst.setAttribute("aS", new THREE.InstancedBufferAttribute(splSeed, 3));
  splInst.instanceCount = SPL;
  keep(splInst);
  const splMat = keep(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: rainUni.uTime },
    vertexShader: `attribute vec3 aS; uniform float uTime; varying float vA;
      void main(){ float t = fract(uTime * 1.7 + aS.z * 13.); float s = 0.02 + t * 0.07;
        vec3 p = vec3(aS.x + fract(floor(uTime * 1.7 + aS.z * 13.) * 0.37) * 3., 0.012, aS.y);
        vA = (1. - t) * 0.35; gl_Position = projectionMatrix * viewMatrix * vec4(p + position * s, 1.); }`,
    fragmentShader: "varying float vA; void main(){ gl_FragColor = vec4(vec3(0.82,0.88,0.95), vA); }",
  }));
  const splash = new THREE.Mesh(splInst, splMat);
  splash.frustumCulled = false;
  scene.add(splash);

  // ---------------------------------------------------------------- the environment for reflections: the lamps against a dark sky
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x05080b);
  const envLamp = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (const [mx, mz] of MASTS) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), envLamp);
    p.position.set(mx, 46, mz);
    p.lookAt(0, 0, -PITCH_L / 2);
    envScene.add(p);
  }
  const envStand = new THREE.MeshBasicMaterial({ color: 0x232c34 });
  for (const sx of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(120, 18), envStand);
    p.position.set(sx * 50, 9, -50);
    p.rotation.y = -sx * Math.PI / 2;
    envScene.add(p);
  }

  return {
    netHit(p, k) {
      hit.p.copy(p);
      hit.k = Math.min(1.4, Math.max(hit.k, k));
    },
    update(dt, t, cam) {
      crowdUni.uTime.value = t;
      rainUni.uTime.value = t;
      rainUni.uCam.value.copy(cam.position);
      boardTex.offset.x = (t * 0.02) % 1;
      hit.k *= Math.exp(-dt * 5);
      netUni.uAmp.value = hit.k * (0.6 + 0.4 * Math.cos(Math.min(6, (1.4 - hit.k) * 9)));
    },
    envScene,
    dispose() {
      disposables.forEach((d) => d.dispose());
      envScene.traverse((x) => (x as THREE.Mesh).geometry?.dispose?.());
    },
  };
}
