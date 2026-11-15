import * as THREE from "three";

/**
 * The runner model (Shoaib's hooded character, rigged in Blender with automatic weights), packed into a small
 * binary: positions, normals, four bone indices and weights per vertex (bones in the order of BONES below),
 * a region per vertex (skin, hoodie, joggers, hair, shoes, drawstrings, laces) so each runner gets its own
 * colours, and the triangles. Built by the Blender rig script; served from /rooftop/runner.bin.
 */
export const BONES = ["hips", "torso", "head", "aL", "eL", "aR", "eR", "lL", "kL", "lR", "kR", "fL", "fR"] as const;
/** Joint positions of the model (metres, facing -z): the skeleton the game builds must match them. */
export const JOINTS = {
  hips: [0, 0.99], neck: [0, 1.55], shoulder: [0.29, 1.4], elbow: [0.35, 1.2], hip: [0.126, 0.99], knee: [0.16, 0.535], ankle: [0.18, 0.175],
} as const;
export const REGION = { skin: 0, hoodie: 1, joggers: 2, hair: 3, shoes: 4, cord: 5, laces: 6, mask: 7 } as const;
/** Where the eyes sit on the model (just under the fringe, above the mask). */
export const EYES = { x: 0.055, y: 1.792, z: -0.112 } as const;

let geo: THREE.BufferGeometry | null = null;
let loading: Promise<THREE.BufferGeometry> | null = null;

export function runnerModel() {
  return geo;
}
export function loadRunnerModel(): Promise<THREE.BufferGeometry> {
  if (geo) return Promise.resolve(geo);
  if (loading) return loading;
  loading = fetch("/rooftop/runner.bin")
    .then((r) => {
      if (!r.ok) throw new Error("runner model " + r.status);
      return r.arrayBuffer();
    })
    .then((buf) => {
      const h = new DataView(buf);
      const nv = h.getUint32(4, true), ni = h.getUint32(8, true);
      let o = 12;
      const pos = new Float32Array(buf, o, nv * 3); o += nv * 12;
      const nor = new Int8Array(buf, o, nv * 3); o += nv * 3;
      const ji = new Uint8Array(buf, o, nv * 4); o += nv * 4;
      const jw = new Uint8Array(buf, o, nv * 4); o += nv * 4;
      const reg = new Uint8Array(buf, o, nv); o += nv;
      o += (4 - (o % 4)) % 4;
      const idx = new Uint16Array(buf, o, ni);
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      g.setAttribute("normal", new THREE.BufferAttribute(nor, 3, true));
      g.setAttribute("skinIndex", new THREE.BufferAttribute(ji, 4));
      g.setAttribute("skinWeight", new THREE.BufferAttribute(jw, 4, true));
      g.setAttribute("region", new THREE.BufferAttribute(reg, 1));
      g.setIndex(new THREE.BufferAttribute(idx, 1));
      g.computeBoundingSphere();
      geo = g;
      return g;
    });
  loading.catch(() => { loading = null; });
  return loading;
}

/** A runner's copy of the model with its own colours. */
/** Bandana colours (classic red, navy, teal, mustard, purple, forest): one per runner, never the hoodie's own. */
export const BANDANAS = ["#c62f35", "#1f3f86", "#0f8a7c", "#d6a018", "#6a3fb0", "#2f7a3a"];
export function bandanaFor(id: number, hoodie: string) {
  const h = new THREE.Color(hoodie);
  for (let k = 0; k < BANDANAS.length; k++) {
    const b = BANDANAS[(id + k) % BANDANAS.length], c = new THREE.Color(b);
    if (Math.abs(c.r - h.r) + Math.abs(c.g - h.g) + Math.abs(c.b - h.b) > 0.6) return b;
  }
  return BANDANAS[id % BANDANAS.length];
}
export function coloredModel(base: THREE.BufferGeometry, c: { skin: string; hoodie: string; joggers: string; hair: string; shoes: string; laces: string; mask?: string }) {
  const g = base.clone();
  const reg = base.getAttribute("region") as THREE.BufferAttribute;
  const cols = [c.skin, c.hoodie, c.joggers, c.hair, c.shoes, "#f2f2f2", c.laces, c.mask ?? "#c62f35"].map((s) => new THREE.Color(s));
  const out = new Float32Array(reg.count * 3);
  for (let i = 0; i < reg.count; i++) { const k = cols[reg.getX(i)]; out[i * 3] = k.r; out[i * 3 + 1] = k.g; out[i * 3 + 2] = k.b; }
  g.setAttribute("color", new THREE.BufferAttribute(out, 3));
  // the skin colour on every vertex too: the bandana covers the face down to the chin and hangs as a point in front;
  // the rest of the neck (same region in the model) shows skin, cut in the shader
  const sk = cols[0], tone = new Float32Array(reg.count * 3);
  for (let i = 0; i < reg.count; i++) { tone[i * 3] = sk.r; tone[i * 3 + 1] = sk.g; tone[i * 3 + 2] = sk.b; }
  g.setAttribute("skinTone", new THREE.BufferAttribute(tone, 3));
  return g;
}
