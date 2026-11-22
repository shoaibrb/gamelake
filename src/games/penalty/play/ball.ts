// The match ball: a classic 32-panel ball (12 black pentagons, 20 white hexagons) worked out per pixel from the sphere's own normal,
// so the stitched seams stay sharp however close the camera gets. The panels are the truncated icosahedron: pentagons sit on the
// icosahedron's corners, hexagons on its faces.
import * as THREE from "three";

function centres() {
  const ico = new THREE.IcosahedronGeometry(1, 0); // non-indexed: 20 faces × 3 corners
  const p = ico.attributes.position as THREE.BufferAttribute;
  const corners: THREE.Vector3[] = [];
  const faces: THREE.Vector3[] = [];
  for (let f = 0; f < p.count / 3; f++) {
    const c = new THREE.Vector3();
    for (let k = 0; k < 3; k++) {
      const v = new THREE.Vector3().fromBufferAttribute(p, f * 3 + k).normalize();
      c.add(v);
      if (!corners.some((q) => q.distanceToSquared(v) < 1e-6)) corners.push(v);
    }
    faces.push(c.normalize());
  }
  return { corners, faces };
}

const glsl = (vs: THREE.Vector3[]) => vs.map((v) => `vec3(${v.x.toFixed(6)},${v.y.toFixed(6)},${v.z.toFixed(6)})`).join(",");

export function makeBall(radius: number): THREE.Mesh {
  const { corners, faces } = centres();
  const mat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.35 });
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace("void main() {", "varying vec3 vBallN;\nvoid main() {")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\n  vBallN = normalize(position);");
    sh.fragmentShader = sh.fragmentShader
      .replace("void main() {", `varying vec3 vBallN;
const vec3 PENT[12] = vec3[12](${glsl(corners)});
const vec3 HEX[20] = vec3[20](${glsl(faces)});
float ballHash(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
void main() {`)
      .replace("#include <map_fragment>", `#include <map_fragment>
  float ballSeam = 0.; float ballEdge = 0.;
  { vec3 n = normalize(vBallN); float d1 = -2., d2 = -2.; bool pent = false;
    for (int i = 0; i < 12; i++) { float d = dot(n, PENT[i]); if (d > d1) { d2 = d1; d1 = d; pent = true; } else if (d > d2) d2 = d; }
    for (int i = 0; i < 20; i++) { float d = dot(n, HEX[i]); if (d > d1) { d2 = d1; d1 = d; pent = false; } else if (d > d2) d2 = d; }
    float gap = d1 - d2;
    ballSeam = 1. - smoothstep(0.0015, 0.009, gap);      // the stitched groove
    ballEdge = 1. - smoothstep(0.009, 0.07, gap);        // panels puff up: a little darker towards their edges
    vec3 col = pent ? vec3(0.018, 0.02, 0.026) : vec3(0.92, 0.92, 0.9);
    // a fine pebbled grain on the leather
    col *= 0.96 + 0.04 * ballHash(floor(n * 900.));
    col *= 1. - 0.18 * ballEdge;
    col = mix(col, vec3(0.05), ballSeam * 0.85);
    diffuseColor.rgb = col; }`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n  roughnessFactor = mix(roughnessFactor, 0.85, ballSeam);");
  };
  const ball = new THREE.Mesh(new THREE.SphereGeometry(radius, 64, 40), mat);
  ball.castShadow = true;
  return ball;
}
