/**
 * Rooftop Rush: the 3D picture (three.js). Built from the same numbers as the engine: every roof, gap,
 * plank, girder and obstacle drawn here is one the runners can hit. Sections are built as runners reach them
 * and removed behind the last runner.
 */
import { quietShaders, releaseGL } from "@/games/shared/gl";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { CORNER, STACK_H, LANE_W, ROOF_W, ROLL_LEN, Race, swingX, ventActive, drumD, rollPhase, turbAngle, palletX, boardAngle, PALLET_HALF, Runner, Section, headingYaw, roofY, groundY, zipAt, type Hazard, type Power, type Throw, type Tile } from "./engine";
import { Flock, type Aim } from "./pigeons";
import { EYES, JOINTS, bandanaFor, coloredModel, runnerModel } from "./model";
import { makeMocapBody, mocapReady, type Char, type Clip } from "./mocap";
import { envTex, harbourTex } from "./assets";
import { containerDoors, containerSide, containerTop, skyEnvironment, treadPlate } from "./steel";

const rndOf = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

/** Touch screens (phones, tablets): lighter shadows. */
const phoneish = () => typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, repeat?: [number, number]) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  return t;
}

/** Brick facade with a grid of windows; one texture tile = 6.4 m wide, 5.2 m high (4 × 2 windows). */
function facadeTex(wall: string, seed: number) {
  const r = rndOf(seed);
  return canvasTex(512, 416, (g) => {
    g.fillStyle = wall;
    g.fillRect(0, 0, 512, 416);
    // bricks
    for (let y = 0; y < 416; y += 8)
      for (let x = (y / 8) % 2 ? -12 : 0; x < 512; x += 24) {
        g.fillStyle = `rgba(0,0,0,${0.04 + r() * 0.07})`;
        g.fillRect(x + 1, y + 1, 22, 6);
      }
    g.fillStyle = "rgba(255,255,255,.18)";
    for (let y = 0; y < 416; y += 8) g.fillRect(0, y, 512, 1);
    for (let row = 0; row < 2; row++)
      for (let col = 0; col < 4; col++) {
        const x = col * 128 + 34, y = row * 208 + 46;
        g.fillStyle = "#efe6d6";
        g.fillRect(x - 6, y - 6, 72, 122);
        const lit = r();
        g.fillStyle = lit > 0.82 ? "#d9cdb4" : lit > 0.5 ? "#5d7c99" : "#3e5875";
        g.fillRect(x, y, 60, 110);
        g.fillStyle = "rgba(255,255,255,.22)";
        g.fillRect(x, y, 60, 8);
        g.fillStyle = "#efe6d6";
        g.fillRect(x + 28, y, 4, 110);
        g.fillRect(x, y + 52, 60, 4);
        g.fillStyle = "#d9cbb8";
        g.fillRect(x - 10, y + 116, 80, 8);
      }
  }, [1, 1]);
}

/** Rooftop Scramble's maps: the look only. The course, obstacles and rules are the same on every map (so online
 *  tables and boards work on all of them); a map is the sky, light, buildings, the ground far below and music. */
export type MapId = "day" | "harbour";
export const MAPS: MapId[] = ["day", "harbour"];
/** Harbour Docks: the paint on the corrugated-steel warehouses (sea-faded teal, rust red, ochre, dock blue, cream, green). */
const PAINTS = ["#2f7480", "#b24a32", "#d49a3e", "#3d5f86", "#e2d5bc", "#5f7f4e", "#8e3b2e", "#41707a"];
/** Corrugated steel cladding: vertical ribs, a seam every floor, rust weeping from the seams and bolts, and a strip of
 *  high warehouse windows on some floors. One tile = 6.4 m wide, 5.2 m high (like the brick facade). */
function steelTex(seed: number) {
  const r = rndOf(seed + 140), paint = PAINTS[seed % PAINTS.length];
  return canvasTex(512, 416, (g) => {
    g.fillStyle = paint; g.fillRect(0, 0, 512, 416);
    // ribs: a light edge and a shadowed trough every 0.2 m
    for (let x = 0; x < 512; x += 16) {
      g.fillStyle = "rgba(255,255,255,0.16)"; g.fillRect(x, 0, 3, 416);
      g.fillStyle = "rgba(0,0,0,0.18)"; g.fillRect(x + 9, 0, 5, 416);
    }
    // sun-faded patches
    for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(255,248,230,${0.04 + r() * 0.06})`; g.fillRect(r() * 512, r() * 416, 60 + r() * 140, 40 + r() * 120); }
    // windows: a row of small frosted panes high on the wall (some tiles only)
    if (r() > 0.35) {
      const y = 40 + Math.floor(r() * 2) * 208;
      for (let x = 20; x < 512; x += 64) {
        g.fillStyle = "#3a3f44"; g.fillRect(x - 3, y - 3, 46, 30);
        g.fillStyle = r() > 0.8 ? "#f3dca0" : r() > 0.4 ? "#a9bcc4" : "#7d929c"; g.fillRect(x, y, 40, 24);
        g.fillStyle = "#3a3f44"; g.fillRect(x + 19, y, 2, 24);
      }
    }
    // floor seams with bolts, rust weeping down from them
    for (const y of [0, 208]) {
      g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(0, y, 512, 4);
      for (let x = 8; x < 512; x += 32) {
        g.fillStyle = "rgba(40,30,25,0.6)"; g.fillRect(x, y + 6, 3, 3);
        if (r() < 0.35) {
          const len = 20 + r() * 90, gr = g.createLinearGradient(0, y + 6, 0, y + 6 + len);
          gr.addColorStop(0, "rgba(122,62,30,0.55)"); gr.addColorStop(1, "rgba(122,62,30,0)");
          g.fillStyle = gr; g.fillRect(x - 2, y + 6, 6 + r() * 6, len);
        }
      }
    }
  }, [1, 1]);
}
/** Harbour Docks: the quay far below. One tile = a 32 m yard: concrete slabs, the yellow lanes the trucks use (on
 *  the same road grid as the city streets), two pairs of crane rails, oil stains and tyre marks. */
function quayTex() {
  // the scanned hangar concrete (Poly Haven, CC0) laid in 4 m slabs under the markings, when the harbour kit is in
  const scan = harbourTex("quay")?.map.image as CanvasImageSource | undefined;
  return canvasTex(1024, 1024, (g) => {
    const px = 1024 / 32, r = rndOf(91);
    g.fillStyle = "#8d877b"; g.fillRect(0, 0, 1024, 1024);
    if (scan) {
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
        // each slab its own turn of the scan and a touch lighter or darker, so the tiling doesn't show
        g.save(); g.translate(i * 128 + 64, j * 128 + 64); g.rotate(Math.floor(r() * 4) * Math.PI / 2);
        g.globalAlpha = 1; g.drawImage(scan, -64, -64, 128, 128);
        g.fillStyle = r() < 0.5 ? `rgba(255,248,236,${r() * 0.08})` : `rgba(30,26,22,${r() * 0.08})`; g.fillRect(-64, -64, 128, 128);
        g.restore();
      }
      g.fillStyle = "rgba(141,135,123,0.25)"; g.fillRect(0, 0, 1024, 1024);
    } else for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "40,36,30" : "255,250,240"},${r() * 0.06})`; g.fillRect(r() * 1024, r() * 1024, 2 + r() * 4, 2 + r() * 4); }
    // slab joints every 4 m
    g.fillStyle = "rgba(40,36,32,0.35)";
    for (let t = 0; t < 1024; t += px * 4) { g.fillRect(t, 0, 2, 1024); g.fillRect(0, t, 1024, 2); }
    for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(30,26,22,${0.06 + r() * 0.1})`; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 10 + r() * 50, 6 + r() * 30, r() * 3, 0, Math.PI * 2); g.fill(); }
    // the lanes (where the city has roads): yellow edge lines and dashes
    const a = (16 - 5) * px, b = (16 + 5) * px;
    g.fillStyle = "#e3b62e";
    for (const k of [a, b - 6]) { g.fillRect(k, 0, 6, 1024); g.fillRect(0, k, 1024, 6); }
    for (let t = 0; t < 1024; t += px * 3) { if (t > a - px * 2 && t < b + px) continue; g.fillRect(512 - 3, t, 6, px * 1.5); g.fillRect(t, 512 - 3, px * 1.5, 6); }
    // crane rails in the lanes
    g.fillStyle = "#5b5650";
    for (const k of [a + px * 1.2, b - px * 1.2]) { g.fillRect(k - 3, 0, 3, 1024); g.fillRect(k + 4, 0, 3, 1024); }
    // tyre marks
    g.strokeStyle = "rgba(25,22,20,0.12)"; g.lineWidth = 7;
    for (let i = 0; i < 8; i++) { const y = a + r() * (b - a); g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(300, y + (r() - 0.5) * 60, 700, y + (r() - 0.5) * 60, 1024, y); g.stroke(); }
  });
}
/** Harbour Docks: stone, brick and the gap floors become painted steel, dock concrete and safety yellow. */
const HARB_COL: Record<string, string> = {
  "#a5523c": "#55626b", "#6b5048": "#4b4642", "#4a4648": "#7d776c",
};
/** Harbour Docks: the rooftop kit's greys become real steel (colour, roughness, metalness). */
const STEELS: Record<string, [string, number, number]> = {
  "#3d434b": ["#454b53", 0.38, 0.85], "#5d646c": ["#6b7279", 0.35, 0.85], "#2a2d31": ["#2e3236", 0.45, 0.8], "#34383d": ["#383c41", 0.4, 0.85],
  "#ffcf3a": ["#e9b52c", 0.35, 0.5], "#e8b62e": ["#e2ad2c", 0.35, 0.5], "#b9c0c7": ["#b5bcc3", 0.3, 0.9],
};
/** Harbour Docks: how far the quay reaches either side of the track (m), and the water's height (the quay's top is
 *  the street level, 32.1 m under a roof at 0). */
const QUAY_X = ROOF_W / 2 + 74;
/** Harbour Docks: the quay is three containers under a roof at 0 (the course's stacks are 1–3 high), the sea 2 m below it. */
const FLOOR = -STACK_H * 6, SEA_Y = FLOOR - 2;
/** Container paints (sea-faded): red, blue, green, orange, white, teal, maroon, grey. */
const BOX_PAINT = ["#9a3a2c", "#2c5576", "#3b6a47", "#c07a30", "#d2cdc3", "#2f6866", "#6f2c27", "#58626b", "#a8562c", "#1f3f5e"];
/** A box whose faces have their UVs in metres over each picture's tile size, so one shared material covers any size
 *  (side tile su × sv, top tile tu × tv, ends eu × ev; ±x faces are the long sides). */
function tiledBox(w: number, h: number, l: number, side: [number, number], top: [number, number], end: [number, number], shift = 0) {
  // with the scanned steel loaded the pictures are real-size tiles (corrugated sides 2.6 m, roof plate 2.44 m), not
  // one drawn picture per container face
  if (harbourTex("rpaint") && harbourTex("roof")) {
    const scan = (t: [number, number]): [number, number] => t[0] === 6.1 && t[1] === STACK_H ? [2.6, 2.6] : (t[0] === 2.44 && t[1] === 6.1) || (t[0] === 6.1 && t[1] === 2.44) ? [2.44, 2.44] : t;
    side = scan(side); top = scan(top);
  }
  const g = new THREE.BoxGeometry(w, h, l);
  const uv = g.getAttribute("uv") as THREE.BufferAttribute;
  const sc: [number, number][] = [[l / side[0], h / side[1]], [l / side[0], h / side[1]], [w / top[0], l / top[1]], [w / top[0], l / top[1]], [w / end[0], h / end[1]], [w / end[0], h / end[1]]];
  // (`shift` slides the pictures by a fraction of a tile, so neighbouring boxes don't repeat the same rust streaks)
  const su = (shift * 0.37) % 1, sv = (shift * 0.61) % 1;
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * sc[f][0] + su, uv.getY(i) * sc[f][1] + sv); }
  return g;
}
/** A scanned steel picture whose alpha is a paint mask: where the mask is on, the picture's colour becomes the paint
 *  `c` (or, on an instanced mesh, each instance's colour) with the picture's own light and dark (`ref` = the picture paint's linear brightness); rust, scratches and
 *  stains (mask off) keep their own colour. `rough`/`metal` scale the scan's roughness map and add a little metal. */
function paintMat(t: { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture }, c: string, ref: number, rough: number, metal: number) {
  const m = new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughnessMap: t.roughnessMap, roughness: rough / 0.6, metalness: metal, normalScale: new THREE.Vector2(1, 1) });
  const paint = { value: new THREE.Color(c) }, uRef = { value: ref };
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uPaint = paint; sh.uniforms.uRef = uRef;
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 uPaint; uniform float uRef;")
      .replace("#include <map_fragment>", `#include <map_fragment>
        { vec3 paint = uPaint;
          #ifdef USE_COLOR
          paint = vColor.rgb;
          #endif
          float pm = sampledDiffuseColor.a; float l = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
          diffuseColor.rgb = mix(diffuseColor.rgb, paint * min(l / uRef, 1.7), pm); diffuseColor.a = opacity; }`)
      // (an instanced box's colour is its paint, used above: rust keeps its own colour instead of being tinted)
      .replace("#include <color_fragment>", "");
  };
  m.customProgramCacheKey = () => "hbpaint";
  return m;
}
/** A scanned material (map, normal, roughness) projected in world space at `tile` metres, tinted by `color`: for the
 *  harbour's cargo and steel that has no UVs worth using (wood, galvanised steel, rope reels). Not for instanced or
 *  moving meshes (the projection is in world space). */
function scanTri(t: { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture }, color: string, rough: number, metal: number, tile: number) {
  const m = new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughnessMap: t.roughnessMap, color, roughness: rough / 0.6, metalness: metal });
  m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace("#include <uv_vertex>", triUv(tile)); };
  m.customProgramCacheKey = () => "scanTri";
  return m;
}
/** The vertex code both world-projected materials use: picks the plane by the normal and sets every map's uv. */
function triUv(tile: number) {
  return `#include <uv_vertex>
      vec3 bpN = normalize(mat3(modelMatrix) * normal);
      vec3 bpP = (modelMatrix * vec4(position, 1.0)).xyz;
      vec3 bpA = abs(bpN);
      vec2 wuv = bpA.y > max(bpA.x, bpA.z) ? bpP.xz : (bpA.x > bpA.z ? vec2(bpP.z * sign(bpN.x), bpP.y) : vec2(-bpP.x * sign(bpN.z), bpP.y));
      wuv /= ${tile.toFixed(3)};
      #ifdef USE_MAP
        vMapUv = wuv;
      #endif
      #ifdef USE_NORMALMAP
        vNormalMapUv = wuv;
      #endif
      #ifdef USE_ROUGHNESSMAP
        vRoughnessMapUv = wuv;
      #endif`;
}
/** paintMat projected in world space (tile `tile` metres) like texMat, for big painted steel that has no UVs of its own
 *  worth using: crane girders at any angle, ship hulls, machinery houses. Not for instanced meshes. */
function paintTri(t: { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture }, c: string, ref: number, rough: number, metal: number, tile: number) {
  const m = paintMat(t, c, ref, rough, metal), base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    base.call(m, sh, r);
    sh.vertexShader = sh.vertexShader.replace("#include <uv_vertex>", triUv(tile));
  };
  m.customProgramCacheKey = () => "hbpaintTri";
  return m;
}
/** The sea round the docks: one big sheet that follows the camera, with slow moving ripples and the low sun's
 *  glitter (a small shader, nothing to download). */
function makeSea() {
  const m = new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, sunDir: { value: new THREE.Vector3(...DAYLIGHT.dir).normalize() } },
    vertexShader: `varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `
      uniform float t; uniform vec3 sunDir; varying vec3 vW;
      float h(vec2 p) { return sin(p.x * 0.31 + t * 0.9) * 0.5 + sin(p.y * 0.23 - t * 0.7) * 0.5 + sin((p.x + p.y) * 0.57 + t * 1.3) * 0.25 + sin((p.x - p.y * 1.7) * 1.1 - t * 1.7) * 0.12; }
      void main() {
        vec2 p = vW.xz;
        float e = 0.4;
        vec3 n = normalize(vec3(h(p - vec2(e, 0.0)) - h(p + vec2(e, 0.0)), 6.0, h(p - vec2(0.0, e)) - h(p + vec2(0.0, e))));
        vec3 v = normalize(cameraPosition - vW);
        float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
        vec3 deep = vec3(0.05, 0.22, 0.30), sky = vec3(0.70, 0.82, 0.93);
        vec3 col = mix(deep, sky, 0.15 + fres * 0.7);
        vec3 r = reflect(-v, n);
        col += vec3(1.0, 0.96, 0.88) * pow(max(dot(r, sunDir), 0.0), 90.0) * 1.6;
        float dist = length(cameraPosition.xz - vW.xz);
        col = mix(col, vec3(0.81, 0.88, 0.93), smoothstep(80.0, 300.0, dist));
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2), m);
  sea.frustumCulled = false;
  sea.renderOrder = -1;
  sea.name = "sea";
  return sea;
}
/** Roof paving and the cracked shortcut tiles (the artist's PBR sets), mapped from world X/Z so the tiles run on
 *  across every roof piece with no seams. Without the pictures it uses the drawn texture it's given. */
const ROOF_TILE_M = 3.2;
/** The look is "a bit smoothed": textures are pre-softened in /rooftop, bumps kept gentle, plain colours livelier. */
const SOFT_BUMP = 0.35;
/** Lite drawing: no bump or shine map (the runners' cloth shader samples its own maps, so it keeps them). */
function liteMat(m: THREE.Material, key: string) {
  if (key.startsWith("runnermodel")) return;
  const s = m as THREE.MeshStandardMaterial;
  if (!s.isMeshStandardMaterial || (!s.normalMap && !s.roughnessMap)) return;
  s.normalMap = null;
  s.roughnessMap = null;
  s.roughness = Math.max(s.roughness, 0.85);
  s.needsUpdate = true;
}
/** The sun's direction (towards it) and the two axes across its shadow map. */
// the sun: high on the day map, low and golden over the harbour (set by each World as it is made)
const SUN_DIR = new THREE.Vector3(-18, 34, 14).normalize();
const SUN_R = new THREE.Vector3(), SUN_U = new THREE.Vector3();
function setSun(x: number, y: number, z: number) {
  SUN_DIR.set(x, y, z).normalize();
  SUN_R.crossVectors(new THREE.Vector3(0, 1, 0), SUN_DIR).normalize();
  SUN_U.crossVectors(SUN_DIR, SUN_R).normalize();
}
setSun(-18, 34, 14);
/** Fine bump detail (pores, grain) fades out with distance: far away it only turns into flickering specks. */
function fadeBumps(sh: { fragmentShader: string }) {
  sh.fragmentShader = sh.fragmentShader.replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
    normal = normalize(mix(nonPerturbedNormal, normal, 1.0 - 0.85 * smoothstep(7.0, 28.0, length(vViewPosition))));`);
}
function vivid(c: string) {
  const k = new THREE.Color(c), hsl = { h: 0, s: 0, l: 0 };
  k.getHSL(hsl);
  return k.setHSL(hsl.h, Math.min(1, hsl.s * 1.3), Math.min(0.92, hsl.l * 1.06));
}
function groundMaterial(set: ReturnType<typeof envTex>, fallback: THREE.Texture, tile = ROOF_TILE_M, grime = true) {
  const m = new THREE.MeshStandardMaterial({ map: set?.map ?? fallback, normalMap: set?.normal ?? null, roughnessMap: set?.rough ?? null, roughness: set ? 1 : 0.9, side: THREE.DoubleSide, normalScale: new THREE.Vector2(DAYLIGHT.bump, DAYLIGHT.bump) });
  m.onBeforeCompile = (sh) => {
    fadeBumps(sh);
    if (grime) {
    // weathering over the tiles: big soft stains and damp patches, finer grime, a few brighter sun-bleached slabs, all
    // in world space so no two stretches of roof look the same and the tile repeat disappears
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vWxz;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvWxz = (modelMatrix * vec4(position, 1.0)).xz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
      varying vec2 vWxz;
      float gh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float gn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(gh(i), gh(i + vec2(1, 0)), f.x), mix(gh(i + vec2(0, 1)), gh(i + vec2(1, 1)), f.x), f.y); }`)
      .replace("#include <map_fragment>", `#include <map_fragment>
      float stain = gn(vWxz * 0.11) * 0.6 + gn(vWxz * 0.31 + 7.3) * 0.4;
      float grime = gn(vWxz * 1.7 + 3.1);
      float slab = gh(floor(vWxz / ${tile.toFixed(2)} * 2.0));
      float wx = smoothstep(0.45, 0.85, stain);
      diffuseColor.rgb *= mix(1.0, 0.72, wx) * mix(0.92, 1.04, grime) * (slab > 0.9 ? 1.07 : slab < 0.08 ? 0.9 : 1.0);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.93, 0.97, 0.9), smoothstep(0.6, 0.9, gn(vWxz * 0.07 + 11.0)) * 0.6);`)
      .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
      roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.72, wx);`);
    }
    sh.vertexShader = sh.vertexShader.replace("#include <uv_vertex>", `#include <uv_vertex>
      vec2 wuv = (modelMatrix * vec4(position, 1.0)).xz / ${tile.toFixed(2)};
      #ifdef USE_MAP
        vMapUv = wuv;
      #endif
      #ifdef USE_NORMALMAP
        vNormalMapUv = wuv;
      #endif
      #ifdef USE_ROUGHNESSMAP
        vRoughnessMapUv = wuv;
      #endif`);
  };
  return m;
}
/** A PBR set mapped by world position and facing (each face takes the two world axes it lies along), so any
 *  box, cylinder or ribbon gets the texture at real size with no UVs needed. `tile` = metres per repeat. */
function texMat(set: NonNullable<ReturnType<typeof envTex>>, tile: number, color: THREE.ColorRepresentation = "#ffffff", side: THREE.Side = THREE.FrontSide, metal = 0) {
  const m = new THREE.MeshStandardMaterial({ map: set.map, normalMap: set.normal ?? null, roughnessMap: set.rough ?? null, roughness: 1, metalness: metal, color, side, normalScale: new THREE.Vector2(DAYLIGHT.bump, DAYLIGHT.bump) });
  m.onBeforeCompile = (sh) => {
    fadeBumps(sh);
    sh.vertexShader = sh.vertexShader.replace("#include <uv_vertex>", `#include <uv_vertex>
      vec3 bpN = normalize(mat3(modelMatrix) * normal);
      vec3 bpP = (modelMatrix * vec4(position, 1.0)).xyz;
      vec3 bpA = abs(bpN);
      vec2 wuv = bpA.y > max(bpA.x, bpA.z) ? bpP.xz : (bpA.x > bpA.z ? vec2(bpP.z * sign(bpN.x), bpP.y) : vec2(-bpP.x * sign(bpN.z), bpP.y));
      wuv /= ${tile.toFixed(3)};
      #ifdef USE_MAP
        vMapUv = wuv;
      #endif
      #ifdef USE_NORMALMAP
        vNormalMapUv = wuv;
      #endif
      #ifdef USE_ROUGHNESSMAP
        vRoughnessMapUv = wuv;
      #endif`);
  };
  return m;
}
/** The runners' material: vertex colours per region, with a knit cotton (colour, normal, roughness) on the hoodie
 *  and joggers only. The knit is projected from the model's own rest pose (box-projected on the axis each face looks
 *  along), so it sticks to the body as it bends; skin, hair and shoes stay smooth. */
/** Each runner has its own copy of the cloth material (one shader for all) with a fade (0 = solid, 1 = gone), so a
 *  runner right in front of the low chase camera (someone close behind you) dissolves instead of filling the screen. */
const FADE_FRAG = `uniform float runnerFade;`;
const FADE_CUT = `
  if (runnerFade > 0.001) {
    // ordered 4x4 dither: a clean screen-door dissolve, no sorting needed
    vec2 fc = mod(floor(gl_FragCoord.xy), 4.0);
    float th = (fc.x * 4.0 + fc.y + mod(fc.x + fc.y, 2.0) * 8.0) / 16.0;
    if (fract(th + 0.03) < runnerFade) discard;
  }`;
function fadeable(m: THREE.MeshStandardMaterial) {
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    sh.uniforms.runnerFade = m.userData.fade ??= { value: 0 };
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n" + FADE_FRAG).replace("#include <clipping_planes_fragment>", "#include <clipping_planes_fragment>" + FADE_CUT);
  };
  return m;
}
function clothMaterial(set: ReturnType<typeof envTex>, den: ReturnType<typeof envTex>) {
  return fadeable(clothMaterialBase(set, den));
}
function clothMaterialBase(set: ReturnType<typeof envTex>, den: ReturnType<typeof envTex>) {
  if (!set) return new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.68 });
  const d = den ?? set;
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, map: set.map, normalMap: set.normal ?? null, roughnessMap: set.rough ?? null, roughness: 1, normalScale: new THREE.Vector2(0.4, 0.4) });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.denMap = { value: d.map };
    sh.uniforms.denNormal = { value: d.normal ?? set.normal };
    sh.uniforms.denRough = { value: d.rough ?? set.rough };
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float region;\nvarying float vCloth;\nvarying float vDenim;\nvarying float vMask;\nvarying vec3 vRest;\nattribute vec3 skinTone;\nvarying vec3 vSkinTone;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        // a slightly thicker neck: the neck part of the model (below the chin, y < 1.69 in the rest pose) widened
        // round its own axis, easing back to the true size at the chin
        if (region > 6.5 && position.y < 1.69) {
          float nk = 1.0 + 0.18 * (1.0 - smoothstep(1.665, 1.69, position.y));
          transformed.x *= nk;
          transformed.z = 0.015 + (transformed.z - 0.015) * nk;
        }`)
      .replace("#include <uv_vertex>", `#include <uv_vertex>
        vec3 cA = abs(normal);
        vec2 cuv = cA.y > max(cA.x, cA.z) ? position.xz : (cA.x > cA.z ? position.zy : position.xy);
        cuv /= 0.32;
        vMapUv = cuv; vNormalMapUv = cuv; vRoughnessMapUv = cuv;
        vMask = (region > 6.5) ? 1.0 : 0.0;
        vRest = position;
        vSkinTone = skinTone;
        vCloth = ((region > 0.5 && region < 2.5) || region > 6.5) ? 1.0 : 0.0;
        vDenim = (region > 1.5 && region < 2.5) ? 1.0 : 0.0;`);
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vCloth;\nvarying float vDenim;\nvarying float vMask;\nvarying vec3 vRest;\nvarying vec3 vSkinTone;\nuniform sampler2D denMap;\nuniform sampler2D denNormal;\nuniform sampler2D denRough;")
      .replace("#include <map_fragment>", `float skinOnly = 0.0;
        vec3 knit = mix(texture2D(map, vMapUv).rgb * 1.12, texture2D(denMap, vMapUv).rgb * 1.05, vDenim);
        diffuseColor.rgb *= mix(vec3(1.0), knit, vCloth);`)
      .replace("#include <color_fragment>", `#include <color_fragment>
        if (vMask > 0.5) {
          // bandana print on the rest-pose face: a grid of white dots with small four-point stars between
          vec2 q = vec2(vRest.x, vRest.y) / 0.05;
          vec2 g = fract(q) - 0.5, g2 = fract(q + 0.5) - 0.5;
          float dotP = 1.0 - smoothstep(0.17, 0.22, length(g));
          float star = 1.0 - smoothstep(0.1, 0.14, min(abs(g2.x) + abs(g2.y) * 2.6, abs(g2.y) + abs(g2.x) * 2.6));
          float print = max(dotP, star);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.97, 0.95, 0.9), print);
          // below the chin (y 1.685 in the rest pose) only the hanging point in front is bandana; the rest is neck
          float under = 1.0 - smoothstep(1.675, 1.69, vRest.y);
          float tri = smoothstep(-0.004, 0.004, (vRest.y - 1.605) * 0.95 - abs(vRest.x)) * (1.0 - smoothstep(-0.02, 0.01, vRest.z));
          skinOnly = under * (1.0 - tri);
          diffuseColor.rgb = mix(diffuseColor.rgb, vSkinTone, skinOnly);
        }`)
      .replace("#include <roughnessmap_fragment>", `float clothR = mix(texture2D(roughnessMap, vRoughnessMapUv).g, texture2D(denRough, vRoughnessMapUv).g, vDenim);
        float roughnessFactor = mix(0.6, 0.55 + clothR * 0.45, vCloth * (1.0 - skinOnly));`)
      .replace("#include <normal_fragment_maps>", `vec3 nBase = normal;
        vec3 mapN = mix(texture2D(normalMap, vNormalMapUv).xyz, texture2D(denNormal, vNormalMapUv).xyz, vDenim) * 2.0 - 1.0;
        mapN.xy *= normalScale;
        normal = normalize(mix(nBase, normalize(tbn * mapN), vCloth * (1.0 - skinOnly)));`);
  };
  return m;
}
/** Which plain colours become which texture set (and at what size), once the sets have loaded. */
const TEX_FOR: Record<string, [string, number, string, number?]> = {
  "#a5523c": ["pbrick", 2.5, "#ffffff"], // low walls (the parapets beside the track)
  "#9c3f2c": ["brick", 4.4, "#d9c4bc"], // chimneys
  "#b3593b": ["brick", 4.4, "#f2d8cc"],
  "#d9cbb8": ["precast", 2.4, "#ffffff"], // caps, ledges, sills
  "#b8664b": ["tie", 3.2, "#f3ebe2"], // stair huts
  "#3d434b": ["dark", 1.6, "#ffffff", 0.3], // frames, legs, rims
  "#b9c0c7": ["dark", 1.6, "#ffffff", 0.3], // AC units (brightened below)
  "#6b7279": ["dark", 1.6, "#ffffff", 0.3], // vent boxes
  "#5d646c": ["ymetal", 1.4, "#ffffff", 0.2], // hatch frame and lid
  "#ffcf3a": ["ymetal", 1.4, "#ffffff", 0.2], // barrier bars
  "#8a5a3a": ["rust", 2.2, "#ffffff", 0.3], // water tank
  "#5d3b30": ["rust", 2.2, "#a08070", 0.3], // tank roof
};
const BRIGHT: Record<string, number> = { "#b9c0c7": 2.4, "#6b7279": 1.6 };

/** City Rooftops' daylight: the sun, the sky's fill (hemisphere), its reflections (environment), exposure, and how
 *  strongly the bump maps show up close. */
export const DAYLIGHT = { grime: true, sun: 3.6, hemi: 0.55, env: 0.6, exposure: 1.0, bump: 0.85, shadow: 20, dir: [-26, 21, 17] as [number, number, number], warm: "#ffe6c2" };
/** The chase camera: metres behind and above the runner, and where it looks (metres ahead, height). */
export const CHASE = { back: 4.4, up: 2.7, ahead: 1, lookY: 1.2 };
/** The artist's brick wall with windows: one repeat is 6.4 × 6.4 m (two floors of four windows), five repeats
 *  down the 32 m wall. Buildings get a slight tint each so a street isn't all one colour. */
const WALL_TINTS = ["#ffffff", "#f3d9c8", "#e6ece9", "#ffe6c2", "#d9cfc4", "#f5c9b8", "#e9e0d2", "#cfd8dc"];
/** Facade per building number (k % 8): null = the red brick; otherwise [set, metres per repeat, tint]. */
const FACADES: ([string, number, string] | null)[] = [null, ["fac_ybrick", 1.5, "#ffffff"], null, ["fac_stucco", 3, "#f3e6cf"], ["fac_stone", 2.6, "#fff6ea"], ["fac_stucco", 3, "#e2b39a"], null, ["fac_stucco", 3, "#cfdac9"]];

function tarTex() {
  const r = rndOf(5);
  return canvasTex(512, 512, (g) => {
    g.fillStyle = "#8d837b";
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 4000; i++) {
      g.fillStyle = `rgba(${r() > 0.5 ? "255,255,255" : "0,0,0"},${r() * 0.06})`;
      g.fillRect(r() * 512, r() * 512, 2 + r() * 6, 2 + r() * 6);
    }
    for (let i = 0; i < 6; i++) {
      g.fillStyle = `rgba(40,30,25,${0.05 + r() * 0.06})`;
      g.beginPath();
      g.ellipse(r() * 512, r() * 512, 30 + r() * 80, 20 + r() * 50, r() * 3, 0, 7);
      g.fill();
    }
    g.strokeStyle = "rgba(50,44,40,.55)";
    g.lineWidth = 3;
    for (let k = 0; k <= 512; k += 128) {
      g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 512); g.stroke();
      g.beginPath(); g.moveTo(0, k); g.lineTo(512, k); g.stroke();
    }
  }, [1, 1]);
}

const WALLS = ["#b45f45", "#c9876a", "#a97f6b", "#d8b79a", "#9c7366", "#c4a48a", "#9aa3a8", "#b8664b"];

/** One window facing +z out of a wall at z = 0, as a single geometry with vertex colours (white frame, stone sill
 *  and lintel). Only the faces that can be seen are built. `flat` = the cheap distant version (front faces only). */
function windowGeometry(flat: boolean) {
  const pos: number[] = [], nor: number[] = [], col: number[] = [];
  const quad = (a: number[], b: number[], c: number[], d: number[], n: number[], k: THREE.Color) => {
    for (const v of [a, b, c, a, c, d]) { pos.push(...v); nor.push(...n); col.push(k.r, k.g, k.b); }
  };
  // faces: f front, t top, b bottom, l left, r right
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, faces: string, k: THREE.Color) => {
    if (faces.includes("f")) quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], k);
    if (flat) return;
    if (faces.includes("t")) quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], k);
    if (faces.includes("b")) quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], k);
    if (faces.includes("l")) quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], k);
    if (faces.includes("r")) quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], k);
  };
  const F = new THREE.Color("#f1ece2").convertSRGBToLinear(), St = new THREE.Color("#cdbfaa").convertSRGBToLinear();
  const d = flat ? 0.05 : 0.14;
  box(-0.48, 0.48, 0.68, 0.77, 0, d, "ftblr", F);
  box(-0.48, 0.48, -0.77, -0.68, 0, d, "ftlr", F);
  box(-0.48, -0.39, -0.68, 0.68, 0, d, "flr", F);
  box(0.39, 0.48, -0.68, 0.68, 0, d, "flr", F);
  box(-0.025, 0.025, -0.68, 0.68, 0.03, flat ? 0.05 : 0.09, "flr", F);
  box(-0.39, 0.39, 0.225, 0.275, 0.03, flat ? 0.05 : 0.09, "ftb", F);
  box(-0.56, 0.56, -0.865, -0.775, 0, flat ? 0.06 : 0.24, "ftblr", St);
  box(-0.55, 0.55, 0.78, 0.94, 0, flat ? 0.05 : 0.1, "ftblr", St);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  return g;
}

/** The sky: deep blue overhead fading to the hazy horizon colour of the fog, a soft glow around the sun, and
 *  slowly drifting cumulus clouds (noise in the shader, nothing to download). Follows the camera. */
function skyDome(gold = false) {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { t: { value: 0 }, sunDir: { value: SUN_DIR.clone() }, oct: { value: 5 }, gold: { value: gold ? 1 : 0 } },
    vertexShader: `varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w * 0.9999; }`,
    fragmentShader: `
      uniform float t; uniform vec3 sunDir; uniform int oct; uniform float gold; varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { if (i >= oct) break; v += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; } return v; }
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        if (gold > 0.5) {
          // Harbour Docks: golden hour. Peach-orange haze on the horizon (hottest towards the low sun), a dusty rose
          // band, a soft blue overhead; the sun a big warm disc; clouds lit orange from below, lilac on top.
          float sd = max(dot(d, sunDir), 0.0);
          float az = max(dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(sunDir.x, 0.0, sunDir.z))), 0.0);
          vec3 hor = mix(vec3(0.93, 0.74, 0.58), vec3(1.0, 0.66, 0.36), az * az), band = vec3(0.86, 0.58, 0.55), top = vec3(0.36, 0.52, 0.78);
          vec3 c = mix(hor, band, smoothstep(0.0, 0.16, h));
          c = mix(c, top, smoothstep(0.12, 0.75, h));
          c += vec3(1.0, 0.62, 0.3) * (pow(sd, 10.0) * 0.22 + pow(sd, 200.0) * 0.4) + vec3(1.0, 0.93, 0.78) * smoothstep(0.9988, 0.9993, sd);
          if (d.y > 0.0) {
            vec2 uv = d.xz / (d.y + 0.12) * 1.3 + vec2(t * 0.01, t * 0.004);
            float cv = smoothstep(0.52, 0.8, fbm(uv * 0.8)) * smoothstep(0.02, 0.2, d.y);
            float sh = fbm(uv * 0.8 + vec2(0.05, 0.03));
            vec3 cl = mix(vec3(1.0, 0.72, 0.5), vec3(0.62, 0.5, 0.66), smoothstep(0.4, 0.85, sh));
            cl += vec3(1.0, 0.6, 0.3) * pow(sd, 4.0) * 0.4;
            c = mix(c, cl, cv * 0.85);
          }
          gl_FragColor = vec4(c, 1.0);
          return;
        }
        vec3 zenith = vec3(0.22, 0.47, 0.86), mid = vec3(0.47, 0.7, 0.95), horizon = vec3(0.81, 0.88, 0.93);
        vec3 col = mix(horizon, mid, smoothstep(0.0, 0.25, h));
        col = mix(col, zenith, smoothstep(0.25, 0.85, h));
        float sd = max(dot(d, sunDir), 0.0);
        col += vec3(1.0, 0.86, 0.6) * (pow(sd, 8.0) * 0.25 + pow(sd, 120.0) * 0.6) + vec3(1.0) * smoothstep(0.9993, 0.9997, sd);
        if (d.y > 0.0) {
          // puffy cartoon clouds on a layer overhead, drifting with the wind: two noise layers, a crisp rounded edge,
          // bright tops, a soft blue-lilac underside (the side away from the sun) and a light rim
          vec2 uv = d.xz / (d.y + 0.12) * 1.3 + vec2(t * 0.012, t * 0.004);
          float c = noise(uv * 0.55) * 0.68 + noise(uv * 1.35 + 5.3) * 0.32;
          float cover = smoothstep(0.585, 0.615, c) * smoothstep(0.02, 0.18, d.y);
          vec2 toSun = normalize(sunDir.xz + 1e-4) * 0.35;
          float back = noise((uv - toSun) * 0.55) * 0.68 + noise((uv - toSun) * 1.35 + 5.3) * 0.32;
          float lit = smoothstep(-0.03, 0.06, c - back);
          vec3 cloud = mix(vec3(0.76, 0.81, 0.93), vec3(1.0, 0.995, 0.98), 0.35 + 0.65 * lit);
          cloud = mix(cloud, vec3(1.0), (1.0 - smoothstep(0.615, 0.68, c)) * 0.35);
          col = mix(col, cloud, cover);
        }
        // colours above are already display (sRGB) values, matched to the fog
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(380, 32, 16), m);
  sky.renderOrder = -1;
  sky.frustumCulled = false;
  sky.name = "sky";
  return sky;
}

/**
 * Phones choke on draw calls, and a section is hundreds of little meshes (walls, frames, props, street bits). Once a
 * section is built, every mesh that never moves is baked into one geometry per material (and shadow setting), so
 * the whole section draws in a few dozen calls. Meshes that move, or anything inside them, are left alone.
 */
function freezeStatic(G: THREE.Group, dyn: THREE.Object3D[]) {
  const skip = new Set<THREE.Object3D>();
  for (const d of dyn) d.traverse((o) => skip.add(o));
  G.updateMatrixWorld(true);
  const inv = G.matrixWorld.clone().invert();
  const groups = new Map<string, { m: THREE.Material; cast: boolean; geos: THREE.BufferGeometry[]; meshes: THREE.Mesh[] }>();
  const add = (me: THREE.Mesh, m: THREE.Material, g: THREE.BufferGeometry) => {
    const attrs = Object.keys(g.attributes).filter((k) => k === "position" || k === "normal" || k === "uv" || k === "color").sort().join(",");
    const key = `${m.uuid}|${me.castShadow}|${attrs}`;
    let e = groups.get(key);
    if (!e) groups.set(key, (e = { m, cast: me.castShadow, geos: [], meshes: [] }));
    for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv", "color"].includes(k)) g.deleteAttribute(k);
    g.clearGroups();
    const mx = inv.clone().multiply(me.matrixWorld);
    g.applyMatrix4(mx);
    if (mx.determinant() < 0) {
      // mirrored (a right-hand fork): reverse each triangle so it still faces the right way once baked
      for (const k of Object.keys(g.attributes)) {
        const a = g.getAttribute(k) as THREE.BufferAttribute, n = a.itemSize, arr = a.array as Float32Array;
        for (let t = 0; t + 3 * n <= arr.length; t += 3 * n) for (let c = 0; c < n; c++) { const tmp = arr[t + n + c]; arr[t + n + c] = arr[t + 2 * n + c]; arr[t + 2 * n + c] = tmp; }
      }
    }
    e.geos.push(g);
    if (!e.meshes.includes(me)) e.meshes.push(me);
  };
  const done: THREE.Mesh[] = [];
  G.traverse((o) => {
    const me = o as THREE.Mesh;
    if (!me.isMesh || skip.has(o) || (me as unknown as THREE.InstancedMesh).isInstancedMesh || (me as unknown as THREE.SkinnedMesh).isSkinnedMesh || me.renderOrder !== 0) return;
    // a mesh inside a moving group is dynamic too
    for (let p = o.parent; p && p !== G; p = p.parent) if (skip.has(p)) return;
    const g = me.geometry;
    if (Array.isArray(me.material)) {
      // one material per face (box sides): split into a piece per material
      if (!g.index || !g.groups.length) return;
      const mats = me.material, idx = g.index.array;
      const by = new Map<number, number[]>();
      for (const gr of g.groups) { const l = by.get(gr.materialIndex ?? 0) ?? []; for (let i = gr.start; i < gr.start + gr.count; i++) l.push(idx[i]); by.set(gr.materialIndex ?? 0, l); }
      for (const [mi, list] of by) {
        const part = new THREE.BufferGeometry();
        for (const k of ["position", "normal", "uv"]) {
          const a = g.getAttribute(k) as THREE.BufferAttribute | undefined;
          if (!a) continue;
          const arr = new Float32Array(list.length * a.itemSize);
          list.forEach((v, j) => { for (let c = 0; c < a.itemSize; c++) arr[j * a.itemSize + c] = a.array[v * a.itemSize + c] as number; });
          part.setAttribute(k, new THREE.BufferAttribute(arr, a.itemSize));
        }
        add(me, mats[mi], part);
      }
      done.push(me);
      return;
    }
    add(me, me.material, g.index ? g.toNonIndexed() : g.clone());
  });
  for (const e of groups.values()) {
    if (e.geos.length < 2 && !e.meshes.some((m) => done.includes(m))) { e.geos.forEach((g) => g.dispose()); continue; }
    const merged = mergeGeometries(e.geos);
    e.geos.forEach((g) => g.dispose());
    if (!merged) continue;
    for (const me of e.meshes) me.removeFromParent();
    const out = new THREE.Mesh(merged, e.m);
    out.castShadow = e.cast; out.receiveShadow = true; out.userData.merged = true; out.name = "static";
    G.add(out);
  }
}

/** The street grid: one texture tile is a 32 m city block corner with the roads crossing (centred at 16 m),
 *  dashed centre lines, zebra crossings, kerbs and paved pavements, the block's courtyard in between. */
const STREET_M = 32;
function streetTex() {
  return canvasTex(1024, 1024, (g) => {
    const px = 1024 / 32, r = rndOf(41);
    // courtyard / block paving
    g.fillStyle = "#8f8a82"; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() > 0.5 ? "255,255,255" : "0,0,0"},${r() * 0.07})`; g.fillRect(r() * 1024, r() * 1024, 2 + r() * 4, 2 + r() * 4); }
    const road = (vertical: boolean) => {
      const a = (16 - 5) * px, b = (16 + 5) * px, s0 = (16 - 7.5) * px, s1 = (16 + 7.5) * px;
      // pavement with joints
      g.fillStyle = "#b9b2a6";
      if (vertical) g.fillRect(s0, 0, s1 - s0, 1024); else g.fillRect(0, s0, 1024, s1 - s0);
      g.strokeStyle = "rgba(0,0,0,0.15)"; g.lineWidth = 2;
      for (let t = 0; t < 1024; t += px * 1.5) { g.beginPath(); if (vertical) { g.moveTo(s0, t); g.lineTo(s1, t); } else { g.moveTo(t, s0); g.lineTo(t, s1); } g.stroke(); }
      // asphalt
      g.fillStyle = "#3c3e42";
      if (vertical) g.fillRect(a, 0, b - a, 1024); else g.fillRect(0, a, 1024, b - a);
      for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.06})`; const t = r() * 1024, u = a + r() * (b - a); if (vertical) g.fillRect(u, t, 2, 2); else g.fillRect(t, u, 2, 2); }
      // kerbs
      g.fillStyle = "#d8d2c6";
      for (const k of [a - 5, b]) { if (vertical) g.fillRect(k, 0, 5, 1024); else g.fillRect(0, k, 1024, 5); }
    };
    road(true); road(false);
    // junction: plain asphalt, then lane markings stopping short of it, and zebra crossings
    const a = (16 - 5) * px, b = (16 + 5) * px;
    g.fillStyle = "#3c3e42"; g.fillRect(a, a, b - a, b - a);
    g.fillStyle = "#e8e4d8";
    for (let t = 0; t < 1024; t += px * 4) {
      if (t + px * 2 > a - px * 4 && t < b + px * 4) continue;
      g.fillRect(512 - 3, t, 6, px * 2); g.fillRect(t, 512 - 3, px * 2, 6);
    }
    for (let k = 0; k < 8; k++) {
      const u = a + px * 0.6 + k * px * 1.15;
      g.fillRect(u, a - px * 3.4, px * 0.6, px * 2.6); g.fillRect(u, b + px * 0.8, px * 0.6, px * 2.6);
      g.fillRect(a - px * 3.4, u, px * 2.6, px * 0.6); g.fillRect(b + px * 0.8, u, px * 2.6, px * 0.6);
    }
  });
}
/** Oil drums: barrel-sized. */
const DRUM_R = 0.42, DRUM_H = 1.25;
/** The billboard poster: GameLake's own, or the game's sponsor logo on a clean white board (set by World.setSponsor). */
function billboardTex(logo?: HTMLImageElement | null) {
  if (logo && logo.naturalWidth > 0) {
    return canvasTex(512, 372, (g) => {
      const gr = g.createLinearGradient(0, 0, 0, 372);
      gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#e9edf3");
      g.fillStyle = gr; g.fillRect(0, 0, 512, 372);
      // the logo fitted inside the board with a margin, keeping its shape
      const k = Math.min(420 / logo.naturalWidth, 280 / logo.naturalHeight);
      const w = logo.naturalWidth * k, h = logo.naturalHeight * k;
      g.drawImage(logo, (512 - w) / 2, (372 - h) / 2, w, h);
    });
  }
  return canvasTex(512, 372, (g) => {
    const gr = g.createLinearGradient(0, 0, 512, 372);
    gr.addColorStop(0, "#ff7a3d"); gr.addColorStop(0.55, "#ff3d7f"); gr.addColorStop(1, "#7a3dff");
    g.fillStyle = gr; g.fillRect(0, 0, 512, 372);
    g.fillStyle = "rgba(255,255,255,0.12)";
    for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(60 + i * 55, 300 - (i % 3) * 40, 40 + (i % 4) * 14, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = "#ffffff"; g.textAlign = "center";
    g.font = "900 70px system-ui, sans-serif"; g.fillText("GAMELAKE", 256, 160);
    g.font = "700 32px system-ui, sans-serif"; g.fillText("free games, no downloads", 256, 215);
    g.fillStyle = "#ffd23a"; g.fillRect(156, 250, 200, 56);
    g.fillStyle = "#1b1030"; g.font = "800 30px system-ui, sans-serif"; g.fillText("PLAY NOW", 256, 288);
  });
}

/** A tied garbage bag: a squashed lumpy sphere with creases, pinched into a knot on top. */
function binBagGeometry(r: number, seed: number) {
  const g = new THREE.SphereGeometry(r, 20, 14);
  const p = g.getAttribute("position") as THREE.BufferAttribute, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const a = Math.atan2(v.z, v.x), h = v.y / r;
    // creases running down from the knot, lumps, flattened where it sits, gathered at the top
    let k = 1 + 0.07 * Math.sin(a * 7 + seed) * (1 - Math.abs(h)) + 0.05 * Math.sin(a * 3 - h * 4 + seed * 2);
    if (h > 0.45) k *= 1 - (h - 0.45) * 1.25;
    v.set(v.x * k, (h < -0.4 ? -0.4 * r + (v.y + 0.4 * r) * 0.35 : v.y) * 0.82, v.z * k);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  // the knot: a short gathered neck and two little flaps
  const top = r * 0.82 * 0.45;
  const neck = new THREE.CylinderGeometry(r * 0.07, r * 0.13, r * 0.18, 8).translate(0, top + r * 0.07, 0);
  const ear1 = new THREE.SphereGeometry(r * 0.1, 8, 6).scale(1.4, 0.6, 0.8).translate(r * 0.09, top + r * 0.17, 0);
  const ear2 = new THREE.SphereGeometry(r * 0.1, 8, 6).scale(1.4, 0.6, 0.8).translate(-r * 0.09, top + r * 0.18, 0.01);
  return mergeGeometries([g.toNonIndexed(), neck.toNonIndexed(), ear1.toNonIndexed(), ear2.toNonIndexed()].map((x) => { x.deleteAttribute("uv"); return x; }))!;
}

/** A gold coin standing on its edge axis (y): a raised rim, a recessed face and a raised star on both sides. */
function coinGeometry() {
  // half profile from the centre of one face out over the rim and down the edge to the other face
  const p: [number, number][] = [[0, 0.022], [0.19, 0.022], [0.205, 0.036], [0.255, 0.036], [0.27, 0.026], [0.27, -0.026], [0.255, -0.036], [0.205, -0.036], [0.19, -0.022], [0, -0.022]];
  const body = new THREE.LatheGeometry(p.map(([r, y]) => new THREE.Vector2(r, y)), 16).toNonIndexed();
  const star = new THREE.Shape();
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2 + Math.PI / 2, r = k % 2 ? 0.065 : 0.15;
    if (k) star.lineTo(Math.cos(a) * r, Math.sin(a) * r); else star.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const parts: THREE.BufferGeometry[] = [body];
  for (const side of [1, -1]) {
    const g = new THREE.ExtrudeGeometry(star, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.006, bevelSegments: 1 });
    g.rotateX(-Math.PI / 2 * side);
    g.translate(0, 0.02 * side, 0);
    parts.push(g.toNonIndexed());
  }
  for (const g of parts) { g.deleteAttribute("uv"); }
  return mergeGeometries(parts)!;
}

export class World {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera;
  private sky: THREE.Mesh;
  /** 0–1: how far the phone camera has eased out to frame both branches of a fork. */
  /** How far the track building being built reaches down to the street (32 m from a roof at height 0). */
  private deep = 32;
  private camY = 0;
  private maxRatio = 1;
  /** Smoothed frame time; if it stays slow the pixel ratio steps down (never back up within a run). */
  private frameMs = 16;
  private slowFor = 0;
  private builtAt = -9;
  private frameN = 0;
  private fastFor = 0;
  private sun: THREE.DirectionalLight;
  private built = new Map<number, THREE.Group>();
  private mats: Record<string, THREE.Material> = {};
  geo: Record<string, THREE.BufferGeometry> = {};
  private facades: THREE.Texture[];
  private tar: THREE.Texture;
  runnerMeshes: RunnerMesh[] = [];
  private flock: Flock;
  /** The roof surface: one shared material, its tiles laid out in world space so every roof, fork and tile lines up. */
  private roofMat: THREE.MeshStandardMaterial;
  /** Pigeons in the flock (main swarm, scouts that close in on you, swarms over caught and mobbed runners). */
  static BIRDS = 52;
  private camYaw = 0;
  private fovKick = 0;
  private camPos = new THREE.Vector3();
  private camLook = new THREE.Vector3();
  private camSide = 0;
  private camSideV = 0;
  private camSideFor = -1;
  private camDip = 0;
  private camFloor = -1e9;
  private camWasAir = false;
  private camSlide = 0;
  private camJump = 0;
  private camFovSpd = 0;
  private tmpV = new THREE.Vector3();
  private coinMeshes = new Map<string, THREE.Object3D>();
  t = 0;

  /** Your own runner and shoe colour (from the Looks shop). */
  look: { shoes: string; char?: Char } = { shoes: "#f4f4f4" };
  /**
   * Show room (menu, shop, party lobby): the race doesn't run; the runners stand idle near the start of the first
   * roof, facing a camera placed ahead of them. `seats` says which runners stand there (lobby), `spin` turns your
   * runner (shop, dragged).
   */
  show: Show | null = null;
  static SHOW_D = 9;
  /** Where a runner stands in the show room (null: not shown). */
  showPlace(id: number): { x: number; y: number; z: number; yaw: number } | null {
    const sh = this.show;
    if (!sh) return null;
    let along = 0, x = 0;
    if (sh.mode !== "lobby") { if (id !== this.you) return null; }
    else { if (!sh.seats[id]) return null; [x, along] = lobbySpot(id, sh.teams, sh.narrow); }
    const p = this.race.course.pos(0, World.SHOW_D + along, x);
    return { x: p.x, y: p.y, z: p.z, yaw: p.yaw + (sh.mode === "lobby" ? 0 : sh.spin) };
  }
  /** Screen points of a show-room spot: head top, feet, in pixels (for the lobby's tags and empty-seat buttons). */
  showScreen(id: number, w: number, h: number): { x: number; head: number; feet: number; ok: boolean } {
    const sh = this.show;
    const [x, along] = sh?.mode === "lobby" ? lobbySpot(id, sh.teams, sh.narrow) : [0, 0];
    const p = this.race.course.pos(0, World.SHOW_D + along, x);
    const a = new THREE.Vector3(p.x, p.y + 2.05, p.z).project(this.camera), b = new THREE.Vector3(p.x, p.y, p.z).project(this.camera);
    return { x: ((a.x + 1) / 2) * w, head: ((1 - a.y) / 2) * h, feet: ((1 - b.y) / 2) * h, ok: a.z < 1 && b.z < 1 };
  }
  /** The show-room camera: in front of the runner(s), looking back at them; slow drift so the scene stays alive. */
  private showCamera(dt: number, w: number, h: number) {
    const sh = this.show!, c = this.race.course, D = World.SHOW_D, narrow = w / h < 0.95;
    const drift = Math.sin(this.t * 0.22) * 0.35;
    let cam: [number, number, number], look: [number, number, number];
    if (sh.mode === "lobby") {
      // back off far enough that the whole line-up (about 6.6 m with its tags) fits the screen's width
      const hf = 2 * Math.atan(Math.tan((46 * Math.PI) / 360) * (w / h));
      const back = Math.max(5.6, 3.4 / Math.tan(hf / 2) + 0.4);
      cam = narrow ? [drift * 0.4, D + 9.6, 6.0] : [drift * 0.5, D + back, 1.6 + back * 0.12];
      look = narrow ? [0, D - 0.8, -1.0] : [0, D, 0.75];
    } else if (sh.mode === "shop") {
      // computers: the runner stands on the left, the shop panel is on the right; phones: the runner at the top
      cam = narrow ? [0, D + 5.2, 1.3] : [-1.15, D + 3.9, 1.35];
      look = narrow ? [0, D, -0.35] : [-1.15, D, 0.9];
    } else {
      cam = narrow ? [drift * 0.6, D + 4.6, 1.6] : [drift, D + 4.1, 1.5];
      look = narrow ? [0, D, 0.5] : [0, D, 0.95];
    }
    const pc = c.pos(0, cam[1], cam[0]), pl = c.pos(0, look[1], look[0]);
    const target = new THREE.Vector3(pc.x, pc.y + cam[2], pc.z);
    if (!this.showCam) this.showPos.copy(target);
    this.showCam = true;
    this.showPos.lerp(target, Math.min(1, dt * 4));
    this.camera.position.copy(this.showPos);
    this.sky.position.copy(this.showPos);
    this.camera.lookAt(pl.x, pl.y + look[2], pl.z);
    this.camera.aspect = w / h;
    this.camera.fov = narrow ? 60 : 46;
    this.camera.updateProjectionMatrix();
    this.flock.group.visible = false;
    if (this.speedLines) this.speedLines.visible = false;
  }
  private showCam = false;
  private sizeW = 0;
  private sizeH = 0;
  private sizeR = 0;
  private warmed = false;
  /** Online: each seat's runner as its player picked it ("b" Rio, "g" Nova, "" unknown: by seat). */
  chars: readonly string[] = [];
  /** Kept so its materials (and their compiled shaders) stay alive. */
  warmKit: THREE.Group | null = null;
  private showPos = new THREE.Vector3();
  /** Which map's look (the course itself is the same on every map). */
  map: MapId = "day";
  private get harbour() { return this.map === "harbour"; }
  constructor(public canvas: HTMLCanvasElement, public race: Race, public you: number, quality: number, look?: { shoes: string; char?: Char }, map: MapId = "day") {
    if (look) this.look = look;
    this.map = map;
    // edge smoothing always on (on phones' tiled GPUs it costs little; without it everything shimmers like sand)
    const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    quietShaders(r);
    // phones: 2× on full quality (iPhones), 1.5× on light; the frame-time watch below can step down, never under 1×
    const phone = matchMedia("(pointer: coarse)").matches;
    // iPhones and iPads keep the sky reflections (their GPUs manage them easily; without them steel, glass and paint
    // look flat and dim: Shoaib on an iPhone 13 Pro Max, 17 Nov 2026); other phones still skip them
    const apple = /iPhone|iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    this.maxRatio = Math.min(window.devicePixelRatio, phone ? (quality > 0 ? 2 : 1.25) : 2);
    let wasSlow = false;
    try { wasSlow = localStorage.getItem("gl-rooftop-lite") === "1"; } catch { /* storage off */ }
    this.startLite = (phone && quality === 0) || wasSlow;
    r.setPixelRatio(this.maxRatio);
    r.shadowMap.enabled = quality > 0;
    r.shadowMap.type = phoneish() ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
    // (plain PCF on phones, softened with a radius below: smooth edges without the soft filter's cost)
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = DAYLIGHT.exposure;
    this.renderer = r;
    this.camera = new THREE.PerspectiveCamera(62, 1, 0.1, 420);
    // Harbour Docks: a low golden sun from the south-west, warm haze; the day map: high noon light, pale blue haze
    // (Harbour Docks has the same daylight and drawn sky as the city since the track was redone, 17 Nov 2026: the old
    // golden-hour haze washed the containers out)
    setSun(...DAYLIGHT.dir);
    this.scene.fog = new THREE.Fog("#cfe0ee", 70, this.harbour ? 280 : 260);
    this.sky = skyDome(false);
    this.scene.add(this.sky);
    this.scene.add(new THREE.HemisphereLight("#dfeaf7", this.harbour ? "#7d8288" : "#8a7b6c", DAYLIGHT.hemi));
    const sun = new THREE.DirectionalLight(DAYLIGHT.warm, DAYLIGHT.sun);
    sun.castShadow = true;
    sun.shadow.mapSize.setScalar(2048);
    if (phoneish()) sun.shadow.radius = 2.5;
    // the low chase camera only sees the roofs near the runner, so the shadow map covers less and is sharper
    const sh = DAYLIGHT.shadow;
    Object.assign(sun.shadow.camera, { left: -sh, right: sh, top: sh, bottom: -sh, near: 1, far: 120 });
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.03;
    this.scene.add(sun, sun.target);
    this.sun = sun;
    this.facades = this.harbour ? PAINTS.map((_, i) => steelTex(i)) : WALLS.map((w, i) => facadeTex(w, i + 3));
    this.tar = tarTex();
    this.roofMat = groundMaterial(this.harbour ? envTex("roof") : envTex("slab") ?? envTex("roof"), this.tar, !this.harbour && !!envTex("slab") ? 3 : ROOF_TILE_M, DAYLIGHT.grime && !phone && quality > 0);
    if (this.harbour) {
      // the sea all round the docks
      this.sea = makeSea();
      this.scene.add(this.sea);
      // reflections: the day sky over a grey quay, so painted and bare steel look like metal (phones and light
      // quality skip them like the city does)
      if ((!phone || apple) && quality > 0 && DAYLIGHT.env > 0) {
        this.scene.environment = skyEnvironment(r, this.sky, "#8a8d8f");
        this.scene.environmentIntensity = DAYLIGHT.env;
      }
    } else {
      // the day sky (and a warm grey city below it) lights and reflects in everything: glass, metal, wet-looking stone
      if ((!phone || apple) && quality > 0 && DAYLIGHT.env > 0) {
        this.scene.environment = skyEnvironment(r, this.sky, "#9a8a78");
        this.scene.environmentIntensity = DAYLIGHT.env;
      }
    }
    // the pigeon flock that chases everyone
    this.flock = new Flock(World.BIRDS);
    this.scene.add(this.flock.group);
    race.runners.forEach((rn) => {
      const m = makeRunnerMesh(rn, this);
      this.scene.add(m.root);
      this.runnerMeshes.push(m);
    });
  }

  /** The game's sponsor logo (gamelake.com only): shown on the spinning billboards. */
  sponsorLogo: HTMLImageElement | null = null;
  setSponsor(logo: HTMLImageElement | null) {
    if (logo === this.sponsorLogo) return;
    this.sponsorLogo = logo;
    const m = this.mats.billboard as THREE.MeshStandardMaterial | undefined;
    if (!m) return; // no billboard built yet: it picks the logo up when it is
    const old = m.map, oldE = m.emissiveMap;
    m.map = billboardTex(logo);
    m.needsUpdate = true;
    old?.dispose();
    if (oldE && oldE !== old) oldE.dispose();
  }
  mat(key: string, make: () => THREE.Material) {
    const m = this.mats[key] ?? (this.mats[key] = make());
    if (this.lite) liteMat(m, key);
    return m;
  }
  /**
   * Lite drawing for slow phones (switched on by the frame-rate watch once the resolution is already down at 1×):
   * world surfaces drop their bump and shine maps (colour textures stay), the sky's clouds use 2 noise layers
   * instead of 5, and the view ends sooner in the fog. Done once; every material recompiles once.
   */
  lite = false;
  private startLite = false;
  /** Too slow even at 1×: the next race starts lite (switching mid-run recompiled every shader at once, a freeze of
   *  seconds on phones; Shoaib, 17 Nov 2026). This run only goes down in resolution. */
  private liteNext = false;
  goLite() {
    if (this.lite) return;
    this.lite = true;
    this.scene.traverse((o) => {
      const mm = (o as THREE.Mesh).material;
      if (!mm) return;
      for (const m of Array.isArray(mm) ? mm : [mm]) liteMat(m, Object.keys(this.mats).find((k) => this.mats[k] === m) ?? "");
    });
    liteMat(this.roofMat, "roof");
    // windows already built: detailed frames become plain ones, plain ones (lower floors) go
    const g = this.geo;
    this.scene.traverse((o) => {
      const im = o as THREE.InstancedMesh;
      if (!im.isInstancedMesh || im.name !== "windows") return;
      if (im.geometry === g.winNear) im.geometry = g.winFar;
      else if (im.geometry === g.winFar) im.visible = false;
    });
    ((this.sky.material as THREE.ShaderMaterial).uniforms.oct.value = 2);
    const fog = this.scene.fog as THREE.Fog;
    fog.near = 50; fog.far = 170;
    this.camera.far = 190;
    this.camera.updateProjectionMatrix();
  }
  std(c: string, rough = 0.8, metal = 0, emissive?: string, ei = 0) {
    // Harbour Docks: the low walls are grey cast concrete
    if (this.harbour && c === "#a5523c" && envTex("precast")) return this.mat("hparapet", () => texMat(envTex("precast")!, 2.4, "#a7b0b5"));
    if (this.harbour && !emissive && STEELS[c]) return this.metal(STEELS[c][0], STEELS[c][1], STEELS[c][2]);
    if (this.harbour && HARB_COL[c] && !emissive) return this.mat(`h${c}${rough}${metal}`, () => new THREE.MeshStandardMaterial({ color: HARB_COL[c], roughness: rough, metalness: c === "#a5523c" ? 0.35 : metal }));
    const t = TEX_FOR[c], set = t && envTex(t[0]);
    if (t && set && !emissive) return this.mat(`t${c}`, () => {
      const m = texMat(set, t[1], t[2], THREE.FrontSide, t[3] ?? 0);
      if (BRIGHT[c]) m.color.multiplyScalar(BRIGHT[c]);
      return m;
    });
    return this.mat(`s${c}${rough}${metal}${emissive}${ei}`, () => new THREE.MeshStandardMaterial({ color: vivid(c), roughness: rough, metalness: metal, ...(emissive ? { emissive, emissiveIntensity: ei } : {}) }));
  }
  box(p: THREE.Object3D, w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, shadow = true) {
    const k = `b${w}|${h}|${d}`;
    const g = this.geo[k] ?? (this.geo[k] = new THREE.BoxGeometry(w, h, d));
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    o.castShadow = shadow;
    o.receiveShadow = true;
    p.add(o);
    return o;
  }
  cyl(p: THREE.Object3D, r1: number, r2: number, h: number, seg: number, m: THREE.Material, x: number, y: number, z: number) {
    const k = `c${r1}|${r2}|${h}|${seg}`;
    const g = this.geo[k] ?? (this.geo[k] = new THREE.CylinderGeometry(r1, r2, h, seg));
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    o.castShadow = true;
    o.receiveShadow = true;
    p.add(o);
    return o;
  }

  /** Is this ground point on (or within `pad` m of) any roof the runners use near section i? */
  private onTrack(i: number, wx: number, wz: number, pad: number) {
    const course = this.race.course;
    // the sections after this one may not exist yet: make them now (the course is seeded, so this changes nothing
    // about the run), otherwise a neighbour or its water tank could end up under a roof laid down later
    while (course.sections.length < i + 5) course.ensure(course.endOf(course.sections.length - 1));
    const secs = course.sections;
    for (let k = Math.max(0, i - 3); k <= Math.min(secs.length - 1, i + 4); k++) {
      const s = secs[k];
      const [dx, dz] = [[0, -1], [1, 0], [0, 1], [-1, 0]][s.h], [rx, rz] = [[1, 0], [0, 1], [-1, 0], [0, -1]][s.h];
      const vx = wx - s.x, vz = wz - s.z;
      const d = vx * dx + vz * dz, x = vx * rx + vz * rz;
      if (d < -pad - 1 || d > s.len + CORNER + pad) continue;
      const lo = -(ROOF_W / 2 + pad), hi = ROOF_W / 2 + pad;
      if (x > lo && x < hi) return true;
    }
    return false;
  }
  /** Footprints (world corners) of the neighbour buildings already placed, per section, so two never overlap. */
  private foot = new Map<number, [number, number][][]>();
  private overlapsFoot(i: number, q: [number, number][]) {
    const sep = (a: [number, number][], b: [number, number][]) => {
      for (const P of [a, b])
        for (let k = 0; k < P.length; k++) {
          const [x0, z0] = P[k], [x1, z1] = P[(k + 1) % P.length], nx = z1 - z0, nz = x0 - x1;
          let amin = Infinity, amax = -Infinity, bmin = Infinity, bmax = -Infinity;
          for (const [x, z] of a) { const v = x * nx + z * nz; amin = Math.min(amin, v); amax = Math.max(amax, v); }
          for (const [x, z] of b) { const v = x * nx + z * nz; bmin = Math.min(bmin, v); bmax = Math.max(bmax, v); }
          if (amax <= bmin || bmax <= amin) return true;
        }
      return false;
    };
    for (let k = i - 4; k <= i + 4; k++) for (const f of this.foot.get(k) ?? []) if (!sep(f, q)) return true;
    return false;
  }
  /** Section-local point (x across, d along) to world. */
  private toWorld(s: Section, x: number, d: number): [number, number] {
    const [dx, dz] = [[0, -1], [1, 0], [0, 1], [-1, 0]][s.h], [rx, rz] = [[1, 0], [0, 1], [-1, 0], [0, -1]][s.h];
    return [s.x + rx * x + dx * d, s.z + rz * x + dz * d];
  }

  /** Brick for building walls (a slight tint per building so a street isn't one colour). */
  private brickWall(k: number, double = false) {
    // Harbour Docks: painted corrugated steel (the fork branches and other walls drawn without the facade)
    if (this.harbour && k % 3 !== 0) return this.mat(`steelwall:${k % PAINTS.length}:${double}`, () => {
      const t = this.facades[k % this.facades.length].clone();
      t.needsUpdate = true;
      t.repeat.set(2, 6);
      return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, metalness: 0.25, side: double ? THREE.DoubleSide : THREE.FrontSide });
    });
    // City Rooftops: London-stock yellow brick, pale sandstone and painted stucco between the red brick buildings
    const alt = this.harbour ? null : FACADES[k % FACADES.length], aset = alt && envTex(alt[0]);
    if (alt && aset) return this.mat(`facade:${k % FACADES.length}:${double}`, () => texMat(aset, alt[1], alt[2], double ? THREE.DoubleSide : THREE.FrontSide));
    return this.mat(`brickwall:${k % WALL_TINTS.length}:${double}`, () => texMat(envTex("brick")!, 4.4, WALL_TINTS[k % WALL_TINTS.length], double ? THREE.DoubleSide : THREE.FrontSide));
  }
  /** Windows on every face of a building: real 3D frames, sills and lintels around recessed glass, every 1.6 m
   *  along and every 2.67 m down. Collected per section and drawn as a few instanced meshes. */
  private secG: THREE.Group | null = null;
  private win: { m: THREE.Matrix4; c: THREE.Color; near: boolean }[] = [];
  private windows(G: THREE.Group, x0: number, x1: number, d0: number, d1: number, floors: number, hide = "") {
    // the four faces as paths going round the box, each facing out; faces pressed against another building
    // (`hide`: a = d0 end, b = d1 end, l = x0 side, r = x1 side) get none
    if (!hide.includes("r")) this.windowsPath(G, [[x1, d0], [x1, d1]], 1, floors);
    if (!hide.includes("l")) this.windowsPath(G, [[x0, d1], [x0, d0]], 1, floors);
    if (!hide.includes("a")) this.windowsPath(G, [[x0, d0], [x1, d0]], 1, floors);
    if (!hide.includes("b")) this.windowsPath(G, [[x1, d1], [x0, d1]], 1, floors);
  }
  /** Windows along any wall line (section-local [x, d] points), every 1.6 m, facing out on side `out`
   *  (+1 = to the right of the direction of travel, -1 = to the left). Curved walls get them too. */
  private windowsPath(G: THREE.Object3D, pts: [number, number][], out: 1 | -1, floors: number, faceTo?: [number, number]) {
    let off = 0;
    for (let o: THREE.Object3D | null = G; o && o !== this.secG; o = o.parent) off += o.position.y;
    const segL: number[] = [];
    let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segL.push(l); L += l; }
    const n = Math.floor((L - 0.4) / 1.6);
    if (n < 1) return;
    const rnd = rndOf(Math.floor(pts[0][0] * 7 + pts[0][1] * 13 + L * 3));
    // daylight glass: the same blue-grey everywhere (it reflects the sky), a touch lighter or darker pane to pane,
    // and now and then a drawn blind (the harbour keeps its warm lit windows)
    const glass = this.harbour
      ? [new THREE.Color("#2e4a66"), new THREE.Color("#4f7396"), new THREE.Color("#d8c9a8"), new THREE.Color("#3a5878"), new THREE.Color("#ffd28a")]
      : [new THREE.Color("#3b5670"), new THREE.Color("#46637e"), new THREE.Color("#42607a"), new THREE.Color("#405c76"), new THREE.Color("#b9b2a4")];
    const q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
    const start = (L - n * 1.6) / 2 + 0.8;
    let seg = 0, acc = 0;
    for (let i = 0; i < n; i++) {
      const u = start + i * 1.6;
      while (seg < segL.length - 1 && acc + segL[seg] < u) { acc += segL[seg]; seg++; }
      const k = segL[seg] ? (u - acc) / segL[seg] : 0;
      const [ax, ad] = pts[seg], [bx, bd] = pts[seg + 1];
      const x = ax + (bx - ax) * k, d = ad + (bd - ad) * k;
      const tx = (bx - ax) / (segL[seg] || 1), td = (bd - ad) / (segL[seg] || 1);
      let nx = out * td, nd = -out * tx;
      if (faceTo && (faceTo[0] - x) * nx + (faceTo[1] - d) * nd < 0) { nx = -nx; nd = -nd; }
      q.setFromAxisAngle(up, Math.atan2(nx, -nd));
      for (let f = 0; f < floors; f++) {
        const r = rnd();
        this.win.push({ m: new THREE.Matrix4().compose(new THREE.Vector3(x, off - 2.2 - f * 2.667, -d), q, one), c: glass[r < 0.04 ? 4 : r < 0.22 ? 2 : r < 0.6 ? 0 : r < 0.85 ? 3 : 1], near: f < (off === 0 ? 2 : 1) });
      }
    }
  }
  /** Turn the collected windows into instanced meshes on the section: full 3D frames on the top floors (seen up
   *  close from the roofs), a flat frame lower down (only ever seen from a distance), one glass mesh for all. */
  private flushWindows(G: THREE.Group) {
    const all = this.win.slice(0, 9000);
    this.win = [];
    if (!all.length) return;
    const g = this.geo;
    if (!g.winNear) { g.winNear = windowGeometry(false); g.winFar = windowGeometry(true); g.winGlass = new THREE.PlaneGeometry(0.78, 1.36).translate(0, 0, 0.03); }
    const frameM = this.mat("winframe", () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 }));
    const glassM = this.mat("winglass", () => new THREE.MeshStandardMaterial({ roughness: 0.12, metalness: 0.35, envMapIntensity: 1.2 }));
    const near = all.filter((w) => w.near), far = all.filter((w) => !w.near);
    const glass = new THREE.InstancedMesh(g.winGlass, glassM, all.length);
    all.forEach((w, i) => { glass.setMatrixAt(i, w.m); glass.setColorAt(i, w.c); });
    const meshes: THREE.InstancedMesh[] = [glass];
    // lite: the upper floors get the plain frame, the lower floors only their glass (windows are most of the triangles)
    for (const [list, geo] of (this.lite ? [[near, g.winFar]] : [[near, g.winNear], [far, g.winFar]]) as [typeof near, THREE.BufferGeometry][]) {
      if (!list.length) continue;
      const im = new THREE.InstancedMesh(geo, frameM, list.length);
      list.forEach((w, i) => im.setMatrixAt(i, w.m));
      meshes.push(im);
    }
    for (const im of meshes) { im.name = "windows"; im.receiveShadow = true; im.computeBoundingSphere(); G.add(im); }
  }

  // ---- building the course ----
  private slab(G: THREE.Group, x0: number, x1: number, d0: number, d1: number, wall: number, hide = "") {
    if (this.harbour) { this.stack(G, x0, x1, d0, d1, wall); return; }
    // roof surface (tar tiles) on top of a brick building that goes down to the street
    const w = x1 - x0, l = d1 - d0;
    const nb = !!G.userData.nb;
    const gravel = nb ? envTex("gravel") : null;
    // the tiles only on top: the slab's edge is stone, like the ledge under it (roof tiles projected from above
    // smear into streaks on a vertical face)
    const top = gravel ? this.mat("gravelroof", () => texMat(gravel, 3, this.harbour ? "#e8d8c4" : "#ffffff")) : this.roofMat, edge = this.std("#d9cbb8", 0.8);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w, 0.3, l), [edge, edge, top, edge, edge, edge]);
    roof.position.set((x0 + x1) / 2, -0.15, -(d0 + d1) / 2);
    roof.receiveShadow = true;
    roof.name = "roof";
    G.add(roof);
    // a whole number of window tiles along every face (never a window cut in half at a corner)
    const brick = envTex("brick");
    // Harbour Docks: two in three buildings are corrugated-steel warehouses, the rest old brick ones with windows
    const steel = this.harbour && wall % 3 !== 0;
    const face = (len: number) => {
      if (brick && !steel) return this.brickWall(wall);
      const t = this.facades[wall % this.facades.length].clone();
      t.needsUpdate = true;
      t.repeat.set(Math.max(1, Math.round(len / 6.4)), 6);
      return new THREE.MeshStandardMaterial({ map: t, roughness: steel ? 0.6 : 0.85, metalness: steel ? 0.25 : 0 });
    };
    const fm = face(l), fe = face(w);
    const depth = this.deep;
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, depth, l), [fm, fm, this.std("#6b5048"), this.std("#6b5048"), fe, fe]);
    body.position.set((x0 + x1) / 2, -0.3 - depth / 2, -(d0 + d1) / 2);
    body.receiveShadow = true;
    body.name = "building";
    G.add(body);
    if (brick && !steel) this.windows(G, x0, x1, d0, d1, nb ? 6 : 11, hide);
    // cornice
    this.box(G, w + 0.3, 0.3, l + 0.3, this.std("#d9cbb8", 0.8), (x0 + x1) / 2, -0.5, -(d0 + d1) / 2, false).name = "cornice";
  }
  /** Soft contact shade where a wall meets the roof: a dark-to-clear strip on the floor and one up the foot of the
   *  wall (`along` = which way the wall runs: "d" along the track, "x" across it; `inX`/`inD` = the way into the roof). */
  private contactShade(G: THREE.Group, cx: number, cz: number, len: number, along: "d" | "x", inward: number) {
    const g = this.geo;
    if (!g.aoFloor) {
      // floor strip 0.6 m wide, dark at the wall edge (u = 0); wall strip 0.45 m high, dark at the floor (v = 0)
      g.aoFloor = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
      g.aoWall = new THREE.PlaneGeometry(1, 1);
    }
    const ramp = this.aoRamp ??= canvasTex(64, 4, (c) => { const gr = c.createLinearGradient(0, 0, 64, 0); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.35, "rgba(255,255,255,.45)"); gr.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = gr; c.fillRect(0, 0, 64, 4); });
    const mk = (k: string) => this.mat(k, () => new THREE.MeshBasicMaterial({ color: "#1d1a17", alphaMap: ramp, transparent: true, opacity: k === "aoF" ? 0.42 : 0.3, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, fog: true }));
    const f = new THREE.Mesh(g.aoFloor, mk("aoF")), w = new THREE.Mesh(g.aoWall, mk("aoW"));
    // the gradient runs along u; turn each strip so u points away from the wall (floor) or up (wall)
    if (along === "d") {
      f.scale.set(0.6, 1, len); f.position.set(cx + inward * 0.3, 0.004, cz); f.rotation.y = inward > 0 ? 0 : Math.PI;
      w.scale.set(0.45, len, 1); w.rotation.set(0, inward > 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI / 2); w.position.set(cx + inward * 0.004, 0.225, cz);
    } else {
      // (inward = the way into the roof along world z here)
      f.scale.set(0.6, 1, len); f.rotation.y = inward > 0 ? -Math.PI / 2 : Math.PI / 2; f.position.set(cx, 0.004, cz + inward * 0.3);
      w.scale.set(0.45, len, 1); w.rotation.set(0, inward > 0 ? 0 : Math.PI, Math.PI / 2); w.position.set(cx, 0.225, cz + inward * 0.004);
    }
    f.name = w.name = "contact";
    G.add(f, w);
    return [f, w] as const;
  }
  private aoRamp: THREE.Texture | null = null;
  /** Coping on a parapet: a stone cap overhanging both faces with a narrower raised top, so the edge catches light. */
  private coping(G: THREE.Group, w: number, l: number, x: number, z: number) {
    const stone = this.std("#d9cbb8", 0.8);
    this.box(G, w, 0.08, l, stone, x, 0.74, z).name = "parapet_cap";
    this.box(G, w - 0.1, 0.05, l, stone, x, 0.805, z, false).name = "parapet_cap";
  }
  private parapet(G: THREE.Group, x: number, d0: number, d1: number) {
    const l = d1 - d0;
    if (this.harbour) { this.rail(G, x, d0, d1, false); return; }
    this.box(G, 0.32, 0.7, l, this.std("#a5523c", 0.9), x, 0.35, -(d0 + d1) / 2).name = "parapet";
    this.coping(G, 0.46, l + 0.1, x, -(d0 + d1) / 2);
    this.contactShade(G, x - Math.sign(x) * 0.16, -(d0 + d1) / 2, l, "d", -Math.sign(x));
  }
  private sea: THREE.Mesh | null = null;
  private parapetX(G: THREE.Group, x0: number, x1: number, d: number) {
    if (this.harbour) { this.rail(G, d, x0, x1, true); return; }
    this.box(G, x1 - x0, 0.7, 0.32, this.std("#a5523c", 0.9), (x0 + x1) / 2, 0.35, -d).name = "parapet";
    const cap = this.box(G, 0.46, 0.08, x1 - x0 + 0.1, this.std("#d9cbb8", 0.8), (x0 + x1) / 2, 0.74, -d); cap.rotation.y = Math.PI / 2; cap.name = "parapet_cap";
    const top = this.box(G, 0.36, 0.05, x1 - x0 + 0.1, this.std("#d9cbb8", 0.8), (x0 + x1) / 2, 0.805, -d, false); top.rotation.y = Math.PI / 2;
    this.contactShade(G, (x0 + x1) / 2, -d + 0.16, x1 - x0, "x", 1);
  }

  buildSection(s: Section) {
    const G = new THREE.Group();
    G.name = `section_${s.i}`;
    this.secG = G;
    this.win = [];
    this.inst.clear();
    this.parts.clear();
    this.builtAt = this.frameN;
    const mark = { v: this.vents.length, sw: this.swings.length, sm: this.smokes.length, sh: this.sheets.length, ti: this.tiles.length, ro: this.rollers.length, tu: this.turbines.length, pa: this.pallets.length, bo: this.boards.length, co: this.coinMeshes.size };
    this.foot.delete(s.i);
    G.position.set(s.x, 0, s.z);
    G.rotation.y = headingYaw(s.h);
    const half = ROOF_W / 2;
    const rnd = rndOf(s.i * 97 + 11);
    const gaps = s.obs.filter((o) => o.kind === "gap");
    // roof pieces between gaps, and the fork's girder
    const cuts: [number, number][] = [];
    let d = 0;
    for (const g of gaps) { cuts.push([d, g.d]); d = g.d + (g.len ?? 4); }
    cuts.push([d, s.len]);
    const G0 = G;
    for (const [a, b] of cuts) {
      const wall = Math.floor(rnd() * 8);
      // each stretch between gaps is its own building at its own height
      const hy = roofY(s, a);
      const G = new THREE.Group(); G.position.y = hy; G0.add(G);
      this.deep = (this.harbour ? -FLOOR : 32.2) + hy;
      this.slab(G, -half, half, a, b, wall, (a === 0 ? "a" : "") + (b >= s.len ? "b" : ""));
      if (s.tiles && s.stripA! >= a && s.stripA! < b) this.stripTiles(G, s);
      this.parapet(G, -half + 0.16, a, b);
      this.parapet(G, half - 0.16, a, b);
    }
    // gaps: street far below, planks (sloping from one roof down or up to the next)
    for (const g of gaps) {
      const l = g.len ?? 4, ya = roofY(s, g.d), yb = ya + (g.rise ?? 0);
      if (g.ramp) { this.rampUp(G, g.d, l, ya, yb); continue; }
      if (!this.harbour) this.box(G, ROOF_W + 8, 0.2, l, this.std("#4a4648", 0.95), 0, -30, -(g.d + l / 2), false);
      if (g.plank) {
        const ws = envTex("wood");
        // flat ends resting on each roof, and the ramp exactly across the gap (the same line the runners follow)
        const pm = this.harbour ? this.tread(0.8 / 0.6, (l + 1) / 0.6) : ws ? this.mat("plank", () => texMat(ws, 1.4, "#e8d2b4")) : this.std("#a8743f", 0.75), px = (g.skin ?? 0) * LANE_W;
        this.box(G, 0.8, 0.12, 0.7, pm, px, ya + 0.06, -(g.d - 0.35));
        this.box(G, 0.8, 0.12, 0.7, pm, px, yb + 0.06, -(g.d + l + 0.35));
        const run = Math.hypot(l, yb - ya);
        const pl = this.box(G, 0.8, 0.12, run + 0.1, pm, px, (ya + yb) / 2 + 0.06, -(g.d + l / 2));
        pl.rotation.x = Math.atan2(yb - ya, l);
        // cleats across it, so it reads as a ramp
        if (Math.abs(yb - ya) > 0.3) for (let k = 1; k < run / 0.6; k++) {
          const t = (k * 0.6) / run;
          this.box(G, 0.8, 0.05, 0.06, this.std("#7a5a3c", 0.8), px, ya + (yb - ya) * t + 0.14, -(g.d + l * t), false);
        }
      }
    }
    // ziplines over the wide gaps: a steel mast on each roof, a cable per outer lane with a trolley handle
    for (const g of gaps) {
      if (!g.zip) continue;
      const l = g.len ?? 4, ya = roofY(s, g.d), yb = ya + (g.rise ?? 0), H = ZIP_H;
      const steel = this.std("#3d434b", 0.5, 0.5), yel = this.std("#ffcf3a", 0.6);
      const cableM = this.mat("zipcable", () => new THREE.MeshStandardMaterial({ color: "#2a2d31", metalness: 0.7, roughness: 0.35 }));
      const rod = (a: THREE.Vector3, b: THREE.Vector3, r0: number, m: THREE.Material) => {
        const mm = new THREE.Mesh(new THREE.CylinderGeometry(r0, r0, a.distanceTo(b), 6), m);
        mm.position.copy(a).add(b).multiplyScalar(0.5);
        mm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
        G.add(mm); return mm;
      };
      for (const [dd, yy] of [[g.d - 1.4, ya], [g.d + l + 1.4, yb]] as const) {
        // a gantry across the roof: two masts and a beam the cables hang from
        for (const sx of [-1, 1]) {
          this.cyl(G, 0.1, 0.13, H + 0.6, 10, yel, sx * (LANE_W + 0.9), yy + (H + 0.6) / 2, -dd);
          this.box(G, 0.5, 0.1, 0.5, steel, sx * (LANE_W + 0.9), yy + 0.05, -dd);
        }
        this.box(G, LANE_W * 2 + 2.1, 0.16, 0.16, yel, 0, yy + H + 0.55, -dd);
        for (const sx of [-1, 1]) {
          this.box(G, 0.08, 0.5, 0.08, steel, sx * LANE_W, yy + H + 0.3, -dd);
          // diagonal stays down to the roof so it looks braced
          rod(new THREE.Vector3(sx * (LANE_W + 0.9), yy + H + 0.4, -dd), new THREE.Vector3(sx * (LANE_W + 0.9), yy, -(dd + (dd < g.d ? -1.6 : 1.6))), 0.03, steel);
        }
      }
      for (const sx of [-1, 1]) {
        rod(new THREE.Vector3(sx * LANE_W, ya + H, -(g.d - 1.4)), new THREE.Vector3(sx * LANE_W, yb + H, -(g.d + l + 1.4)), 0.025, cableM);
        // (each runner brings its own trolley along the cable: see makeRunnerMesh)
      }
    }
    // drainpipes up the face of a higher building you can climb (steps up to about 2 m)
    for (const g of gaps) {
      if (g.zip || g.ramp || !g.rise || g.rise <= 0.6 || g.rise > 2.3) continue;
      const l = g.len ?? 4, ya = roofY(s, g.d), yb = ya + g.rise;
      const pipe = this.std("#5d646c", 0.45, 0.5);
      for (const lx of [-1, 0, 1]) {
        if (g.plank && lx === g.skin) continue;
        this.cyl(G, 0.07, 0.07, yb - ya + 6, 10, pipe, lx * LANE_W + 0.5, yb - (yb - ya + 6) / 2, -(g.d + l + 0.1));
        for (let k = 0; k < 4; k++) this.box(G, 0.22, 0.05, 0.1, pipe, lx * LANE_W + 0.5, yb - 0.4 - k * 1.2, -(g.d + l + 0.06));
        this.cyl(G, 0.09, 0.07, 0.25, 10, pipe, lx * LANE_W + 0.5, yb + 0.05, -(g.d + l + 0.1));
      }
    }
    // the corner square at the section's end height
    const GC = new THREE.Group(); GC.position.y = roofY(s, s.len); G.add(GC);
    {
    const G = GC;
    this.deep = (this.harbour ? -FLOOR : 32.2) + GC.position.y;
    // corner square with walls on the outside and an arrow sign
    const cm = this.slab(G, -half, half, s.len, s.len + CORNER, 4, "a" + (s.turn === "R" ? "r" : "l"));
    void cm;
    this.parapetX(G, -half, half, s.len + CORNER - 0.16);
    // corner fillers where walls meet, so no notch or open end shows
    const inner = s.turn === "R" ? half - 0.16 : -half + 0.16, outer = -inner;
    if (!this.harbour) for (const [px, pd] of [[inner, s.len + 0.16], [outer, s.len + CORNER - 0.16], [inner, s.len + CORNER - 0.16]] as const) {
      // exactly the parapet's size, so it fills the corner flush instead of standing up like a pillar
      this.box(G, 0.32, 0.7, 0.32, this.std("#a5523c", 0.9), px, 0.35, -pd);
      this.box(G, 0.44, 0.1, 0.44, this.std("#d9cbb8", 0.8), px, 0.75, -pd);
    }
    this.parapet(G, s.turn === "L" ? half - 0.16 : -half + 0.16, s.len, s.len + CORNER);
    }
    this.deep = 32;
    // props and obstacles
    for (const ob of s.obs) this.obstacle(G, s, ob);
    // scenery: lower neighbour buildings either side (if one would touch a roof the runners use, try it smaller
    // and further out before giving up), and a row of bigger blocks further away so neither side is ever empty
    // ring 0 = right beside the track, 1–3 = rows of blocks further out, so the city fills the view to the haze
    const place = (dd: number, side: number, ring: number) => {
      const near = ring === 0;
      for (let attempt = 0; attempt < 4; attempt++) {
        const w = this.harbour ? 2.44 * (near ? 2 + Math.floor(rnd() * 3) : 3 + Math.floor(rnd() * 4)) : (near ? 6 + rnd() * 6 : 10 + rnd() * 8) * (1 - attempt * 0.15);
        const l = this.harbour ? (rnd() < 0.5 ? 6.1 : 12.2) * (near ? 1 : 1 + Math.floor(rnd() * 2)) : (near ? 7 + rnd() * 5 : 10 + rnd() * 6) * (1 - attempt * 0.12);
        const drop = near ? 2 + rnd() * 9 : ring === 1 ? 6 + rnd() * 12 : -4 + rnd() * 18;
        const x = side * (half + [1.5, 25, 46, 68][ring] + w / 2 + rnd() * 3 + attempt * 5);
        const pts: [number, number][] = [];
        for (const fx of [-0.5, -0.25, 0, 0.25, 0.5]) for (const fd of [-0.1, 0.25, 0.5, 0.75, 1.1]) pts.push([x + fx * (w + 3.6), dd + fd * l]);
        if (pts.some(([px, pd]) => this.onTrack(s.i, ...this.toWorld(s, px, pd), 1.2))) continue;
        // keep a 0.8 m street between neighbours (cornices stick out 0.15)
        const m = 0.8, fp = [[x - w / 2 - m, dd - m], [x + w / 2 + m, dd - m], [x + w / 2 + m, dd + l + m], [x - w / 2 - m, dd + l + m]].map(([a, b]) => this.toWorld(s, a, b));
        if (this.overlapsFoot(s.i, fp)) continue;
        if (!this.foot.has(s.i)) this.foot.set(s.i, []);
        this.foot.get(s.i)!.push(fp);
        const N = new THREE.Group();
        N.name = near ? "neighbour" : "neighbour_far";
        // neighbours stand lower than the track roof beside them (wherever that roof is in its ups and downs)
        N.position.y = (ring === 0 ? roofY(s, Math.max(0, Math.min(s.len, dd + l / 2))) : 0) - drop;
        N.userData.nb = true;
        G.add(N);
        if (this.harbour) {
          // Harbour Docks: a stack of containers standing on the quay, never higher than the track beside it
          const top = Math.round((roofY(s, Math.max(0, Math.min(s.len, dd + l / 2))) - FLOOR) / STACK_H);
          const n = 1 + Math.floor(rnd() * Math.max(1, near ? top : 4));
          N.position.y = FLOOR + n * STACK_H;
          this.deep = n * STACK_H;
          this.stack(N, x - w / 2, x + w / 2, dd, dd + l, Math.floor(rnd() * 8));
          this.deep = 32;
          return;
        }
        this.slab(N, x - w / 2, x + w / 2, dd, dd + l, Math.floor(rnd() * 8));
        if (ring >= 2) return;
        if (near && drop > 7 && rnd() < 0.35) this.tank(N, x, -(dd + l / 2));
        else if (rnd() < 0.5) this.ac(N, x + (rnd() - 0.5) * 2, -(dd + l / 2), 0);
        return;
      }
    };
    for (let dd = -4; dd < s.len + CORNER; dd += 9 + rnd() * 6)
      for (const side of [-1, 1]) {
        place(dd, side, 0);
      }
    if (this.harbour) {
      // Harbour Docks: warehouses beside the track (rings 0–1), then the yard (sheds, tanks, chimneys), the quay edge
      // with its cranes, and ships moored in the water
      for (let dd = -10; dd < s.len + CORNER + 6; dd += 13 + rnd() * 5) for (const side of [-1, 1]) place(dd, side, 1);
      this.harbourYard(G, s, rnd);
      this.containerLife(G, s, rnd);
      // the quay: a 2.4 m thick slab so its edge shows as a concrete wall above the water
      const qm = this.mat("quay", () => texMat({ map: Object.assign(quayTex(), { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: 8 }) } as NonNullable<ReturnType<typeof envTex>>, STREET_M, "#ffffff"));
      const wallM = this.std("#8a8378", 0.95);
      const ground = new THREE.Mesh(new THREE.BoxGeometry(2 * QUAY_X, 2.4, s.len + CORNER + 140), [wallM, wallM, qm, wallM, wallM, wallM]);
      ground.position.set(0, FLOOR - 1.2 - (s.i % 4) * 0.03, -(s.len + CORNER) / 2);
      ground.receiveShadow = true;
      ground.renderOrder = -1;
      G.add(ground);
    } else {
      for (const ring of [1, 2, 3]) for (let dd = -10; dd < s.len + CORNER + 6; dd += 13 + rnd() * 5) for (const side of [-1, 1]) place(dd, side, ring);
      this.streetLife(G, s, rnd);
      // the street far below (so a gap in the buildings shows a street, not the sky)
      // wide enough for the far row of buildings and long enough to overlap the next section round the corner, so
      // every building stands on the ground and no edge of it ever shows
      const street = this.mat("street", () => texMat({ map: Object.assign(streetTex(), { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: 8 }) } as NonNullable<ReturnType<typeof envTex>>, STREET_M, "#ffffff"));
      const ground = this.box(G, 260, 0.2, s.len + CORNER + 140, street, 0, -32.2 - (s.i % 4) * 0.03, -(s.len + CORNER) / 2, false);
      ground.renderOrder = -1;
    }
    this.flushWindows(G);
    this.flushInst(G);
    // everything that moves or gets picked up stays a separate object; the rest is merged
    const dyn: THREE.Object3D[] = [
      ...this.vents.slice(mark.v).map((v) => v.plume), ...this.swings.slice(mark.sw).map((v) => v.bag), ...this.smokes.slice(mark.sm).map((v) => v.s),
      ...this.sheets.slice(mark.sh).map((v) => v.m), ...this.tiles.slice(mark.ti).flatMap((v) => (v.hole ? [v.m, v.hole] : [v.m])), ...this.rollers.slice(mark.ro).map((v) => v.m),
      ...this.turbines.slice(mark.tu).flatMap((v) => [v.cowl, v.arm]), ...this.pallets.slice(mark.pa).map((v) => v.load), ...this.boards.slice(mark.bo).map((v) => v.door),
      ...[...this.coinMeshes.values()].slice(mark.co),
    ];
    freezeStatic(G, dyn);
    this.scene.add(G);
    this.built.set(s.i, G);
    return G;
  }

  /** A smooth strip between two lines of points (roofs, walls, parapet tops), UVs along its length. */
  private strip(G: THREE.Object3D, a: THREE.Vector3[], b: THREE.Vector3[], m: THREE.Material, uLen: number, vLen: number, shadow = true, flat = false) {
    const pos: number[] = [], uv: number[] = [], idx: number[] = [];
    if (uLen < 0) {
      let total = 0;
      for (let i = 1; i < a.length; i++) total += a[i].distanceTo(a[i - 1]);
      uLen = total / Math.max(1, Math.round(total / -uLen));
    }
    let run = 0;
    for (let i = 0; i < a.length; i++) {
      if (i) run += a[i].distanceTo(a[i - 1]);
      const span = a[i].distanceTo(b[i]);
      pos.push(a[i].x, a[i].y, a[i].z, b[i].x, b[i].y, b[i].z);
      uv.push(run / uLen, 0, run / uLen, span / vLen);
      if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    // flat: every face keeps its own normal (sharp corners, e.g. the light well), so textures mapped by facing don't smear
    const gg = flat ? g.toNonIndexed() : g;
    gg.computeVertexNormals();
    const mesh = new THREE.Mesh(gg, m);
    mesh.receiveShadow = true;
    mesh.castShadow = shadow;
    G.add(mesh);
    return mesh;
  }

  /** Harbour Docks: the shipping containers' three materials in one paint. With the scans loaded: the sides are rusty
   *  painted corrugated steel (`rpaint`, a 2.6 m tile) and the roofs painted steel plate (`roof`, 2.44 m), both
   *  recoloured through their paint mask (rust and scratches keep their own colour); the roofs' paint is weathered
   *  towards grey, so the three lanes read as one worn deck rather than three stripes. */
  private boxMats(k: number) {
    const c = BOX_PAINT[((k % BOX_PAINT.length) + BOX_PAINT.length) % BOX_PAINT.length];
    const t = this.boxTex;
    t.side ??= containerSide(); t.top ??= containerTop(); t.end ??= containerDoors();
    const side = harbourTex("rpaint"), roof = harbourTex("roof");
    if (side && roof) {
      const sideM = this.mat(`hbside${c}`, () => paintMat(side, c, 0.079, 0.55, 0.45));
      const roofC = "#" + new THREE.Color(c).lerp(new THREE.Color("#8c8b86"), 0.72).getHexString();
      // the roofs: the same corrugated scan turned so its ribs run across the lane (a container roof's shallow
      // corrugation), in the weathered paint
      const across = this.roofScan ??= (() => {
        const o = {} as typeof side;
        for (const key of ["map", "normalMap", "roughnessMap"] as const) { const x = side[key].clone(); x.rotation = Math.PI / 2; x.needsUpdate = true; o[key] = x; }
        return o;
      })();
      const topM = this.mat(`hbroof${c}`, () => paintMat(across, roofC, 0.079, 0.62, 0.35));
      const endM = this.mat(`boxe${c}`, () => new THREE.MeshStandardMaterial({ ...t.end!, color: c, roughness: 1, metalness: 0.2, normalScale: new THREE.Vector2(1.2, 1.2) }));
      return { side: sideM, top: topM, end: endM, scan: true, c, roofC };
    }
    const mk = (key: string, m: { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture }) =>
      this.mat(`box${key}${c}`, () => new THREE.MeshStandardMaterial({ ...m, color: c, roughness: 1, metalness: 0.2, normalScale: new THREE.Vector2(1.2, 1.2) }));
    return { side: mk("s", t.side), top: mk("t", t.top), end: mk("e", t.end), scan: false, c, roofC: c };
  }
  private roofScan: { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture } | null = null;
  private boxTex: { side?: ReturnType<typeof containerSide>; top?: ReturnType<typeof containerTop>; end?: ReturnType<typeof containerDoors> } = {};
  /** The container materials unpainted (white), for instanced boxes that take their paint from instance colours. */
  private boxMatsWhite() {
    this.boxMats(0);
    const t = this.boxTex, sc = harbourTex("rpaint"), rf = harbourTex("roof");
    if (sc && rf) return { side: this.mat("boxws", () => paintMat(sc, "#ffffff", 0.079, 0.55, 0.45)), top: this.mat("boxwt", () => paintMat(rf, "#bdbcb6", 0.046, 0.6, 0.35)), end: this.mat("boxwe", () => new THREE.MeshStandardMaterial({ ...t.end!, roughness: 1, metalness: 0.2 })) };
    const mk = (k: string, m: NonNullable<typeof t.side>) => this.mat(`boxw${k}`, () => new THREE.MeshStandardMaterial({ ...m, roughness: 1, metalness: 0.2, normalScale: new THREE.Vector2(1.2, 1.2) }));
    return { side: mk("s", t.side!), top: mk("t", t.top!), end: mk("e", t.end!) };
  }
  /** Harbour Docks: diamond tread plate (ramps, planks, the speed strip's loose plates), tiled `rx` × `ry` times over a
   *  face (one tile ≈ 0.6 m), optionally tinted (the loose plates are rusty). */
  private tread(rx = 1, ry = 1, tint = "#ffffff") {
    const kx = Math.max(1, Math.round(rx * 2) / 2), ky = Math.max(1, Math.round(ry * 2) / 2);
    return this.mat(`tread${kx}x${ky}${tint}`, () => {
      const src = harbourTex("tread") ?? (this.treadMaps ??= treadPlate());
      const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: harbourTex("tread") ? 1 : 0.85, color: tint });
      for (const key of ["map", "normalMap", "roughnessMap", "metalnessMap"] as const) {
        const x = (src as Partial<Record<typeof key, THREE.Texture>>)[key];
        if (!x) continue;
        const cl = x.clone(); cl.repeat.set(kx, ky); cl.needsUpdate = true;
        m[key] = cl;
      }
      return m;
    });
  }
  private treadMaps: ReturnType<typeof treadPlate> | null = null;
  /** Harbour Docks: painted or bare steel (the shine comes from the sky reflected in it). */
  private metal(c: string, rough = 0.38, metal = 0.75) {
    return this.mat(`metal${c}${rough}${metal}`, () => new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: metal }));
  }
  /** Instanced container boxes for the section being built: per box geometry, the matrices (in the section group's
   *  space) and paints; `flushInst` turns them into one InstancedMesh each at the end of the build. */
  private inst = new Map<THREE.BufferGeometry, { m: THREE.Matrix4[]; c: THREE.Color[] }>();
  private gantries = new Set<string>();
  private instBox(P: THREE.Object3D, g: THREE.BufferGeometry, x: number, y: number, z: number, paint: string) {
    let ox = 0, oy = 0, oz = 0;
    for (let o: THREE.Object3D | null = P; o && o !== this.secG; o = o.parent) { ox += o.position.x; oy += o.position.y; oz += o.position.z; }
    let e = this.inst.get(g);
    if (!e) this.inst.set(g, (e = { m: [], c: [] }));
    e.m.push(new THREE.Matrix4().makeTranslation(x + ox, y + oy, z + oz));
    e.c.push(new THREE.Color(paint));
  }
  /** Small steel parts (container top rails, corner castings and posts) as instanced unit boxes per kind:
   *  "rail" takes a colour per part, "cast" is dark steel. */
  private parts = new Map<string, { m: THREE.Matrix4[]; c: THREE.Color[] }>();
  private instPart(P: THREE.Object3D, kind: "rail" | "cast", x: number, y: number, z: number, sx: number, sy: number, sz: number, col?: THREE.Color) {
    let ox = 0, oy = 0, oz = 0;
    for (let o: THREE.Object3D | null = P; o && o !== this.secG; o = o.parent) { ox += o.position.x; oy += o.position.y; oz += o.position.z; }
    let e = this.parts.get(kind);
    if (!e) this.parts.set(kind, (e = { m: [], c: [] }));
    e.m.push(new THREE.Matrix4().compose(new THREE.Vector3(x + ox, y + oy, z + oz), new THREE.Quaternion(), new THREE.Vector3(sx, sy, sz)));
    e.c.push(col ?? new THREE.Color(1, 1, 1));
  }
  private flushInst(G: THREE.Group) {
    for (const [kind, e] of this.parts) {
      const mat = kind === "rail" ? this.mat("partRail", () => new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.55, metalness: 0.45 })) : this.metal("#2b2f33", 0.5, 0.6);
      const im = new THREE.InstancedMesh(this.geo.unitBox ?? (this.geo.unitBox = new THREE.BoxGeometry(1, 1, 1)), mat, e.m.length);
      e.m.forEach((mx, k) => { im.setMatrixAt(k, mx); if (kind === "rail") im.setColorAt(k, e.c[k]); });
      im.receiveShadow = true; im.computeBoundingSphere(); im.name = "container_parts";
      G.add(im);
    }
    this.parts.clear();
    if (!this.inst.size) return;
    const w = this.boxMatsWhite(), mats = [w.side, w.side, w.top, w.top, w.end, w.end] as unknown as THREE.Material;
    for (const [g, e] of this.inst) {
      const im = new THREE.InstancedMesh(g, mats, e.m.length);
      e.m.forEach((mx, k) => { im.setMatrixAt(k, mx); im.setColorAt(k, e.c[k]); });
      im.receiveShadow = true; im.castShadow = false; im.computeBoundingSphere(); im.name = "containers_low";
      G.add(im);
    }
    this.inst.clear();
  }
  /** Harbour Docks: a stack of shipping containers standing side by side, a column per 2.44 m across (on the track,
   *  a column per lane) and this.deep metres high down to the quay: each column its own paint. */
  private stack(G: THREE.Group, x0: number, x1: number, d0: number, d1: number, seed: number) {
    // every box its own: 40 ft (12.2 m) or 20 ft (6.1 m) long, each in its own paint, a row per 2.6 m of height; the
    // steel frame where boxes meet (corner posts, rails, the dark corner castings on top) stands a hand's width proud
    const w = x1 - x0, n = Math.max(1, Math.round(w / 2.44)), cw = w / n, h = this.deep;
    const rows = Math.max(1, Math.round(h / STACK_H)), rh = h / rows;
    const r = rndOf(Math.floor(seed * 131 + d0 * 7 + x0 * 3));
    const geo = (len: number, v: number) => this.geo[`box${len.toFixed(2)}x${rh.toFixed(2)}x${cw.toFixed(2)}v${v}`] ??= tiledBox(cw - 0.03, rh - 0.01, len - 0.04, [6.1, STACK_H], [2.44, 6.1], [2.44, STACK_H], v);
    for (let c = 0; c < n; c++) {
      const cx = x0 + cw * (c + 0.5);
      for (let row = 0; row < rows; row++) {
        let d = d0;
        while (d < d1 - 0.05) {
          const len = Math.min(d1 - d, r() < 0.7 ? 12.2 : 6.1);
          const pk = Math.floor(r() * 1000), m = this.boxMats(pk), gv = geo(len, Math.floor(r() * 5));
          if (row > 0 && m.scan) {
            // the rows under the top one go into one instanced mesh per box size for the whole section (painted by
            // the instance colour): building a stack 6 high box by box made every new stretch a long freeze on phones
            this.instBox(G, gv, cx, -rh * (row + 0.5), -(d + len / 2), m.c);
          } else {
            const b = new THREE.Mesh(gv, [m.side, m.side, m.top, m.top, m.end, m.end]);
            b.position.set(cx, -rh * (row + 0.5), -(d + len / 2));
            b.receiveShadow = true;
            b.castShadow = row === 0;
            b.name = "containers";
            G.add(b);
          }
          // the top row's roof frame: top side rails along both long edges and the end rails, a shade darker than the
          // roof and standing a few centimetres proud (they're what you see between the lanes), and the dark corner
          // castings at the four corners
          if (row === 0) {
            // (instanced for the whole section: eight little boxes per container were most of the merge work)
            const trc = new THREE.Color(m.roofC).multiplyScalar(0.62);
            for (const ex of [-1, 1]) this.instPart(G, "rail", cx + ex * (cw / 2 - 0.05), 0.0125, -(d + len / 2), 0.07, 0.035, len - 0.3, trc);
            for (const ez of [d + 0.06, d + len - 0.06]) this.instPart(G, "rail", cx, 0.0125, -ez, cw - 0.3, 0.035, 0.09, trc);
            for (const ex of [-1, 1]) for (const ez of [d + 0.1, d + len - 0.1]) this.instPart(G, "cast", cx + ex * (cw / 2 - 0.09), 0.025, -ez, 0.18, 0.06, 0.18);
          }
          if (row < 2) for (const [edge, sx] of [[0, -1], [n - 1, 1]] as const) if (c === edge) for (const ez of [d + 0.06, d + len - 0.06]) this.instPart(G, "cast", cx + sx * (cw / 2 + 0.01), -rh * (row + 0.5), -ez, 0.08, rh - 0.02, 0.16);
          d += len;
        }
      }
    }
  }
  /** Harbour Docks: the safety rail along an edge: galvanised stanchions on base plates every 2.4 m, a safety-yellow
   *  handrail and knee rail (real tubes, so the light runs along them), a worn yellow toe board at the foot and soft
   *  contact shade on the roof inside it. `across`: the rail runs across the roof at distance a, from x = b to c;
   *  otherwise along it at x = a, from d = b to c. */
  private rail(G: THREE.Group, a: number, b: number, c: number, across: boolean) {
    const paint = this.metal("#e2ad2c", 0.32, 0.55), galv = this.metal("#a9afb5", 0.35, 0.9), L = c - b, mid = (b + c) / 2;
    const at = (u: number, y: number, o: THREE.Object3D) => { if (across) o.position.set(u, y, -a); else o.position.set(a, y, -u); };
    const tube = (u: number, y: number, r0: number, len: number, along: boolean, m: THREE.Material) => {
      const t = new THREE.Mesh(this.geo.tube ?? (this.geo.tube = new THREE.CylinderGeometry(1, 1, 1, 12)), m);
      t.scale.set(r0, len, r0);
      if (along) { if (across) t.rotation.z = Math.PI / 2; else t.rotation.x = Math.PI / 2; }
      at(u, y, t);
      t.castShadow = true;
      G.add(t);
    };
    tube(mid, 1.05, 0.04, L, true, paint);
    tube(mid, 0.56, 0.028, L, true, paint);
    for (let u = b + 0.15; u <= c - 0.05; u += 2.4) {
      tube(u, 0.53, 0.032, 1.04, false, galv);
      const bp = this.box(G, 0.16, 0.025, 0.16, galv, 0, 0, 0, false); at(u, 0.0125, bp);
    }
    // the toe board: a 15 cm steel kick plate in the same worn yellow paint as the scans
    const sc = harbourTex("rpaint");
    if (sc) {
      const tb = new THREE.Mesh(this.geo[`toe${L.toFixed(2)}`] ??= tiledBox(0.03, 0.15, L, [6.1, STACK_H], [2.44, 6.1], [2.44, STACK_H]), this.mat("hbtoe", () => paintMat(sc, "#d8a62a", 0.079, 0.5, 0.4)));
      if (across) tb.rotation.y = Math.PI / 2;
      at(mid, 0.075, tb);
      tb.receiveShadow = true; tb.castShadow = true; tb.name = "toeboard";
      G.add(tb);
    }
    // contact shade on the roof along the foot of the rail (only the floor strip: there's no wall above the toe board)
    const inward = across ? 1 : -Math.sign(a);
    const sh = this.contactShade(G, across ? mid : a + inward * 0.02, across ? -a + 0.02 : -mid, L, across ? "x" : "d", inward);
    sh[1].visible = false;
  }
  /** Harbour Docks: a steel ramp up onto a higher stack (or down onto a lower one), across the whole width, standing
   *  on the lower stack (which runs on under it to the higher one's face): a diamond tread deck between two yellow
   *  channel stringers, hazard-striped nosings where it meets each roof, two steel trestles under it and a sloping
   *  handrail along each side. */
  private rampUp(G0: THREE.Group, d: number, l: number, ya: number, yb: number) {
    const lo = Math.min(ya, yb);
    const G = new THREE.Group(); G.position.y = lo; G0.add(G);
    this.deep = -FLOOR + lo;
    this.stack(G, -ROOF_W / 2, ROOF_W / 2, d, d + l, Math.floor(d));
    this.deep = 32;
    const rise = yb - ya, run = Math.hypot(l, rise), ang = Math.atan2(rise, l), W = ROOF_W - 0.5;
    const at = (t: number) => new THREE.Vector3(0, ya + rise * t, -(d + l * t));
    const onSlope = (o: THREE.Object3D, t: number, up: number) => { o.position.copy(at(t)); o.position.y += up / Math.cos(ang); o.rotation.x = ang; G0.add(o); return o; };
    // the deck: tread plate, 6 cm thick, its top on the runners' line
    const deck = new THREE.Mesh(new THREE.BoxGeometry(W, 0.06, run + 0.3), this.tread(W / 0.6, run / 0.6));
    onSlope(deck, 0.5, -0.03).receiveShadow = true;
    deck.castShadow = true; deck.name = "ramp";
    // the stringers: deep steel channels along both sides in worn safety-yellow paint (the scan, tiled in metres)
    const sc = harbourTex("rpaint");
    const yel = sc ? this.mat("hbyel", () => paintMat(sc, "#d8a62a", 0.079, 0.5, 0.4)) : this.metal("#e2ad2c", 0.35, 0.5);
    for (const sx of [-1, 1]) {
      const st = new THREE.Mesh(this.geo[`str${run.toFixed(2)}`] ??= tiledBox(0.16, 0.42, run + 0.3, [6.1, STACK_H], [2.44, 6.1], [2.44, STACK_H]), yel);
      onSlope(st, 0.5, -0.1).position.x = sx * (W / 2 + 0.08);
      st.castShadow = st.receiveShadow = true;
    }
    // hazard nosings: a striped steel lip across each end of the deck
    const haz = this.mat("hazard", () => {
      const t = canvasTex(256, 32, (g) => { g.fillStyle = "#e9b52a"; g.fillRect(0, 0, 256, 32); g.fillStyle = "#1c1c1c"; for (let x = -32; x < 256; x += 32) { g.beginPath(); g.moveTo(x, 32); g.lineTo(x + 16, 32); g.lineTo(x + 32, 0); g.lineTo(x + 16, 0); g.fill(); } g.fillStyle = "rgba(60,40,20,.25)"; for (let i = 0; i < 60; i++) g.fillRect(Math.random() * 256, Math.random() * 32, 2 + Math.random() * 6, 1 + Math.random() * 2); });
      t.wrapS = THREE.RepeatWrapping; t.repeat.set(W / 1.2, 1); t.colorSpace = THREE.SRGBColorSpace;
      return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, metalness: 0.3 });
    });
    for (const [t, y] of [[0, ya], [1, yb]] as const) this.box(G0, W, 0.025, 0.36, haz, 0, y + 0.0125, -(d + l * t) + (t === 0 ? -0.18 : 0.18), false).name = "nosing";
    // trestles: two square-tube frames from the lower roof up to the stringers, with a cross brace
    const dark = this.metal("#3a3f45", 0.45, 0.8);
    for (const t of [0.35, 0.72]) {
      const tt = rise > 0 ? t : 1 - t, p = at(tt), h = p.y - lo - 0.25;
      if (h < 0.3) continue;
      for (const sx of [-1, 1]) this.box(G0, 0.14, h, 0.14, dark, sx * (W / 2 - 0.1), lo + h / 2, p.z);
      this.box(G0, W - 0.2, 0.12, 0.12, dark, 0, lo + h - 0.06, p.z);
      const br = this.box(G0, Math.hypot(W - 0.3, h - 0.2), 0.06, 0.06, dark, 0, lo + h / 2, p.z, false);
      br.rotation.z = Math.atan2(h - 0.2, W - 0.3);
    }
    // a sloping handrail on each stringer: posts every ~2 m, a top rail and a knee rail, painted like the edge rails
    const paint = this.metal("#e2ad2c", 0.32, 0.55), galv = this.metal("#a9afb5", 0.35, 0.9);
    const rod = (p0: THREE.Vector3, p1: THREE.Vector3, r0: number, m: THREE.Material) => {
      const t = new THREE.Mesh(this.geo.tube ?? (this.geo.tube = new THREE.CylinderGeometry(1, 1, 1, 12)), m);
      t.scale.set(r0, p0.distanceTo(p1), r0);
      t.position.copy(p0).add(p1).multiplyScalar(0.5);
      t.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1.clone().sub(p0).normalize());
      t.castShadow = true; G0.add(t);
    };
    for (const sx of [-1, 1]) {
      const x = sx * (W / 2 + 0.08), off = (v: THREE.Vector3, y: number) => new THREE.Vector3(x, v.y + y, v.z);
      rod(off(at(0), 1.05), off(at(1), 1.05), 0.04, paint);
      rod(off(at(0), 0.56), off(at(1), 0.56), 0.028, paint);
      const n = Math.max(2, Math.round(run / 2));
      for (let k = 0; k <= n; k++) { const p = at(k / n); rod(off(p, 0.1), off(p, 1.07), 0.032, galv); }
    }
  }
  /** Harbour Docks' crane container: a gantry straddling the track from the quay, a trolley on its beam and a 40 ft
   *  container hung across all three lanes at chest height (the obstacle's "high": slide under it). */
  /** The harbour's obstacle materials, all from the scans (17 Nov 2026, Shoaib: the new obstacles looked flat and
   *  lazy): painted steel plate in safety yellow, dark steel, galvanised grey and crane red, rusty cable black, and the
   *  weathered planks for timber; plain colours only if the scans didn't load. */
  private hb(kind: "yellow" | "dark" | "galv" | "red" | "cable" | "wood") {
    const plate = harbourTex("roof"), wood = harbourTex("wood");
    const col = { yellow: "#e2ad2c", dark: "#3a3f45", galv: "#a7adb3", red: "#a8392a", cable: "#1d1f22", wood: "#c49a6c" }[kind];
    return this.mat(`hb_${kind}`, () => {
      if (kind === "wood") return wood ? scanTri(wood, "#f3e2c8", 0.65, 0, 1.4) : new THREE.MeshStandardMaterial({ color: col, roughness: 0.85 });
      if (!plate) return new THREE.MeshStandardMaterial({ color: col, roughness: 0.5, metalness: kind === "galv" ? 0.85 : 0.4 });
      const [rough, metal, tile] = kind === "galv" ? [0.4, 0.8, 1.2] : kind === "cable" ? [0.5, 0.5, 0.6] : kind === "dark" ? [0.5, 0.6, 1.5] : [0.5, 0.35, 1.8];
      return paintTri(plate, col, 0.046, rough, metal, tile);
    });
  }
  private craneBox(G: THREE.Group, s: Section, ob: Section["obs"][number]) {
    const z = -ob.d, y0 = roofY(s, ob.d), floor = FLOOR - y0, half = ROOF_W / 2;
    const paint = this.hb("red"), dark = this.hb("dark");
    const top = 8.4;
    for (const sx of [-1, 1]) {
      this.box(G, 0.7, top - floor, 0.7, paint, sx * (half + 3.6), (top + floor) / 2, z - 1.6);
      this.box(G, 0.7, top - floor, 0.7, paint, sx * (half + 3.6), (top + floor) / 2, z + 1.6);
      this.box(G, 0.5, 0.5, 3.9, paint, sx * (half + 3.6), top - 0.6, z);
    }
    this.box(G, ROOF_W + 8.6, 0.9, 1.1, paint, 0, top, z - 1.1);
    this.box(G, ROOF_W + 8.6, 0.9, 1.1, paint, 0, top, z + 1.1);
    this.box(G, 2.2, 1.0, 3.4, dark, 0, top - 0.8, z);
    for (const sx of [-1.6, 1.6]) this.box(G, 0.05, top - 4.3, 0.05, dark, sx, (top - 0.8 + 3.75) / 2, z);
    // the spreader and the container: bottom 1.15 m above the roof (the same clearance as the barrier boards)
    this.box(G, 12.6, 0.3, 2.6, this.hb("yellow"), 0, 1.15 + STACK_H + 0.15, z);
    const m = this.boxMats(Math.floor(ob.d * 3));
    const c = new THREE.Mesh(tiledBox(12.2, STACK_H, 2.44, [12.2, STACK_H], [6.1, 2.44], [2.44, STACK_H]), [m.end, m.end, m.top, m.top, m.side, m.side]);
    c.position.set(0, 1.15 + STACK_H / 2, z);
    c.castShadow = true;
    c.name = "crane_container";
    G.add(c);
    // warning stripes on its underside edge, facing the runners
    this.box(G, 12.2, 0.12, 0.04, this.std("#ffcf3a", 0.6), 0, 1.21, z + 1.24, false);
  }
  /** The speed strip's floor: a row of loose tiles laid flush on the roof in the strip's lane (separate pieces so
   *  they can crack, drop into the building and slide back), each loose one over a dark hole you see when it's gone. */
  private stripTiles(G: THREE.Group, s: Section) {
    const crack = this.mat("crack", () => groundMaterial(envTex("crack"), canvasTex(128, 128, (g) => {
      g.fillStyle = "#8d837b"; g.fillRect(0, 0, 128, 128);
      g.strokeStyle = "#3b322c"; g.lineWidth = 3;
      g.beginPath(); g.moveTo(10, 20); g.lineTo(50, 60); g.lineTo(40, 110); g.moveTo(50, 60); g.lineTo(110, 70); g.lineTo(120, 30); g.stroke();
    })));
    // Harbour Docks: loose steel deck plates on the container (the loose ones rusty), never roof tiles
    const plain = this.harbour ? this.tread(4, 4) : this.roofMat, edge = this.harbour ? this.metal("#4a4f55", 0.45, 0.8) : this.std("#d9cbb8", 0.8), x = s.stripLane! * LANE_W;
    const chev = this.mat("chev", () => new THREE.MeshBasicMaterial({ map: canvasTex(128, 96, (g) => {
      g.clearRect(0, 0, 128, 96);
      g.fillStyle = "#ffd23a"; g.strokeStyle = "#ff8a00"; g.lineWidth = 6; g.lineJoin = "round";
      for (const y of [10, 46]) { g.beginPath(); g.moveTo(14, y + 36); g.lineTo(64, y); g.lineTo(114, y + 36); g.lineTo(96, y + 36); g.lineTo(64, y + 14); g.lineTo(32, y + 36); g.closePath(); g.fill(); g.stroke(); }
    }), transparent: true, depthWrite: false, fog: true }));
    // the hole a broken tile leaves: a painted shaft (jagged broken rim, the far wall catching light, the near wall in
    // shadow, darkness below), only shown once the tile has fallen in (shown earlier it fought with the shaking tile)
    const hole = this.mat("tilehole", () => new THREE.MeshBasicMaterial({ fog: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      map: canvasTex(256, 256, (g) => {
        g.clearRect(0, 0, 256, 256);
        // jagged rim
        const rim: [number, number][] = [];
        for (let i = 0; i < 40; i++) {
          const a = (i / 40) * Math.PI * 2, j = 0.86 + ((i * 37) % 11) / 11 * 0.14;
          const cx = Math.cos(a), cy = Math.sin(a), sq = 1 / Math.max(Math.abs(cx), Math.abs(cy));
          rim.push([128 + cx * sq * 118 * j, 128 + cy * sq * 118 * j]);
        }
        const path = () => { g.beginPath(); rim.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
        // broken concrete lip round the rim
        g.save(); path(); g.lineWidth = 14; g.strokeStyle = "#6e655d"; g.stroke(); g.restore();
        // the shaft: far wall (top of the picture, faces the camera) lit, near wall dark, then black
        g.save(); path(); g.clip();
        const gr = g.createLinearGradient(0, 0, 0, 256);
        gr.addColorStop(0, "#5a4a3e"); gr.addColorStop(0.28, "#2a211b"); gr.addColorStop(0.55, "#0b0807"); gr.addColorStop(1, "#050404");
        g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
        // brick courses on the far wall
        g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 2;
        for (let y = 22; y < 90; y += 12) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); for (let x = (y / 12) % 2 ? 0 : 16; x < 256; x += 32) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 12); g.stroke(); } }
        // depth: the sides close in toward the bottom
        const side = g.createLinearGradient(0, 0, 256, 0);
        side.addColorStop(0, "rgba(0,0,0,.6)"); side.addColorStop(0.2, "rgba(0,0,0,0)"); side.addColorStop(0.8, "rgba(0,0,0,0)"); side.addColorStop(1, "rgba(0,0,0,.6)");
        g.fillStyle = side; g.fillRect(0, 0, 256, 256);
        g.restore();
        // a few chunks of rubble caught on the lip
        g.fillStyle = "#8a8077";
        for (const [x, y, r] of [[40, 30, 7], [210, 46, 6], [30, 200, 8], [222, 214, 6], [130, 18, 5]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
      }) }));
    // a thin steel frame round the strip, so the loose floor reads as something different from the roof
    const L = s.stripB! - s.stripA!, frame = this.std("#ffcf3a", 0.6);
    for (const sx of [-1, 1]) this.box(G, 0.1, 0.06, L, frame, x + sx * 1.24, 0.03, -(s.stripA! + L / 2), false);
    for (const t of s.tiles ?? []) {
      const top = this.harbour ? (t.crumble ? this.tread(4, 4, "#c08a62") : plain) : t.crumble ? crack : plain;
      const tile = new THREE.Mesh(this.geo.tile ?? (this.geo.tile = new THREE.BoxGeometry(2.4, 0.3, 2.36)), [edge, edge, top, edge, edge, edge]);
      tile.position.set(x, -0.13, -(t.d + 1.2));
      tile.receiveShadow = true;
      tile.castShadow = true;
      tile.name = "tile";
      // a bright chevron on every tile, pointing the way (it falls with its tile)
      const arrow = new THREE.Mesh(this.geo.chev ?? (this.geo.chev = new THREE.PlaneGeometry(1.5, 1.1).rotateX(-Math.PI / 2)), chev);
      arrow.position.y = 0.155;
      tile.add(arrow);
      G.add(tile);
      let h: THREE.Mesh | undefined;
      if (t.crumble) {
        h = new THREE.Mesh(this.geo.tileHole ?? (this.geo.tileHole = new THREE.PlaneGeometry(2.5, 2.46).rotateX(-Math.PI / 2)), hole);
        h.position.set(x, 0.012, -(t.d + 1.2));
        h.name = "tile_hole";
        h.visible = false;
        G.add(h);
      }
      this.tiles.push({ t, m: tile, y: 0, hole: h, top });
    }
  }
  private tiles: { t: Tile; m: THREE.Mesh; y: number; hole?: THREE.Mesh; top: THREE.Material }[] = [];
  /** Chunks of a tile that broke, tumbling into the hole. */
  private chunks: { m: THREE.Mesh; v: THREE.Vector3; w: THREE.Vector3; t: number }[] = [];

  private tank(G: THREE.Object3D, x: number, z: number) {
    const T = new THREE.Group();
    T.name = "water_tank";
    T.position.set(x, 0, z);
    G.add(T);
    this.cyl(T, 1.4, 1.4, 2.6, 18, this.std("#8a5a3a", 0.8), 0, 4, 0);
    for (const y of [2.9, 3.7, 4.6]) this.cyl(T, 1.43, 1.43, 0.08, 18, this.std("#3d434b", 0.5, 0.5), 0, y, 0);
    this.cyl(T, 1.6, 0.05, 1.1, 18, this.std("#5d3b30", 0.7), 0, 5.85, 0);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) this.cyl(T, 0.09, 0.09, 2.7, 6, this.std("#3d434b", 0.5, 0.5), a * 0.8, 1.35, b * 0.8);
  }
  private ac(G: THREE.Object3D, x: number, z: number, y: number) {
    const A = new THREE.Group();
    A.name = "ac_unit";
    A.position.set(x, y, z);
    G.add(A);
    this.box(A, 1.7, 1.05, 1.3, this.std("#b9c0c7", 0.35, 0.7), 0, 0.6, 0);
    this.box(A, 1.9, 0.1, 1.5, this.std("#3d434b", 0.5, 0.5), 0, 0.05, 0);
    this.cyl(A, 0.45, 0.45, 0.06, 20, this.std("#3d434b", 0.5, 0.5), -0.35, 1.15, 0);
    for (let i = 0; i < 5; i++) this.box(A, 0.9, 0.03, 0.03, this.std("#b9c0c7", 0.35, 0.7), -0.35, 1.2, -0.3 + i * 0.15, false);
    return A;
  }
  private obstacle(G: THREE.Group, s: Section, ob: Section["obs"][number]) {
    const n0 = G.children.length, r0 = this.rollers.length;
    this.obstacleMesh(G, s, ob);
    // everything stands on its own roof's height (the obstacle's spot); a rolling drum keeps that as its base
    const oy = ob.kind === "gap" ? 0 : ob.kind === "coin" ? groundY(s, ob.d, ob.lane) : roofY(s, ob.d);
    if (oy) { for (const c of G.children.slice(n0)) c.position.y += oy; for (const v of this.rollers.slice(r0)) v.y = oy; }
    for (const c of G.children.slice(n0)) if (!c.name) c.name = `obstacle_${ob.kind}${ob.kind === "block" ? "_" + ["ac", "chimney", "stair_hut"][ob.skin ?? 0] : ""}`;
  }
  private obstacleMesh(G: THREE.Group, s: Section, ob: Section["obs"][number]) {
    const x = ob.lane * LANE_W, z = -ob.d;
    // on a fork branch the obstacle turns with the bend, so its ends never poke into the branch's walls
    const turnWith = (o: THREE.Object3D) => o;
    if (ob.kind === "block" && this.harbour) {
      // Harbour Docks: cargo on the container roofs instead of rooftop kit: a wooden crate, a pair of oil drums
      // stood on a pallet, or a little reefer box with its fan
      if (ob.skin === 4) return; // the second lane of a wide load (drawn with the first)
      const B = new THREE.Group(); B.position.set(x + (ob.skin === 3 ? LANE_W / 2 : 0), 0, z); G.add(B);
      if (ob.skin === 3) {
        // a wide load across two lanes: a long crate on timber dunnage, strapped down
        const wood = this.hb("wood");
        for (const o of [-1.4, 0, 1.4]) this.box(B, 0.25, 0.15, 1.3, this.hb("wood"), o, 0.075, 0);
        this.box(B, 3.9, 1.25, 1.3, wood, 0, 0.78, 0);
        for (const o of [-1.2, 1.2]) this.box(B, 0.06, 1.3, 1.34, this.hb("yellow"), o, 0.8, 0, false);
      } else if (ob.skin === 1) {
        // oil drums in scanned rusty paint (blue, red or green by the spot) when the harbour scans are in
        const sc = harbourTex("rpaint"), dc = ["#2f6f9a", "#9a3a2c", "#3b6a47"][Math.floor(ob.d) % 3];
        const drum = sc ? this.mat(`hbdrum${dc}`, () => paintMat(sc, dc, 0.079, 0.5, 0.45)) : this.std("#2f6f9a", 0.5, 0.5), ring = this.hb("dark");
        this.box(B, 1.3, 0.14, 1.1, this.hb("wood"), 0, 0.07, 0);
        for (const ox of [-0.32, 0.32]) for (const k of [0, 1]) { this.cyl(B, 0.3, 0.3, 0.88, 14, drum, ox, 0.6 + k * 0.9, 0); this.cyl(B, 0.31, 0.31, 0.05, 14, ring, ox, 0.6 + k * 0.9 + 0.25, 0); }
      } else if (ob.skin === 2) {
        const m = this.boxMats(Math.floor(ob.d));
        const c = new THREE.Mesh(tiledBox(1.9, 1.3, 1.5, [6.1, STACK_H], [2.44, 6.1], [2.44, STACK_H]), [m.side, m.side, m.top, m.top, m.end, m.end]);
        c.position.set(0, 0.65, 0); c.castShadow = true; B.add(c);
        this.cyl(B, 0.32, 0.32, 0.06, 16, this.hb("dark"), 0, 1.0, 0.76).rotation.x = Math.PI / 2;
      } else {
        // the one-lane cargo, picked by the spot so neighbouring blocks differ: a wooden crate, a cable drum standing
        // on its rim in chocks, or a yellow cage of gas cylinders (all the same 1.3 m block for the game)
        const wt = harbourTex("wood"), ws = envTex("wood");
        const wood = this.mat("crate", () => wt ? new THREE.MeshStandardMaterial({ map: wt.map, normalMap: wt.normalMap, roughnessMap: wt.roughnessMap, color: "#f0dcc0", roughness: 1 }) : ws ? texMat(ws, 1.1, "#e8cfa6") : new THREE.MeshStandardMaterial({ color: "#b08350", roughness: 0.8 }));
        const v = Math.floor(Math.abs(Math.sin(ob.d * 12.9898 + ob.lane * 4.1) * 43758.5)) % 3;
        if (v === 1) {
          // cable drum: two wooden flanges with a black cable wound round the core, in two timber chocks
          const D = new THREE.Group(); D.rotation.y = Math.PI / 2; D.position.y = 0.68; B.add(D);
          for (const o of [-0.5, 0.5]) { const f = this.cyl(D, 0.68, 0.68, 0.1, 22, wood, 0, 0, o); f.rotation.x = Math.PI / 2; }
          const core = this.cyl(D, 0.46, 0.46, 0.92, 22, this.hb("cable"), 0, 0, 0); core.rotation.x = Math.PI / 2;
          for (const o of [-0.6, 0.6]) this.box(B, 1.0, 0.22, 0.24, this.hb("wood"), 0, 0.11, o);
        } else if (v === 2) {
          // gas cylinder cage: a yellow steel frame round six tall grey cylinders with coloured shoulders
          const yel = this.hb("yellow"), gas = this.hb("galv");
          for (const ox of [-0.62, 0.62]) for (const oz of [-0.62, 0.62]) this.box(B, 0.07, 1.36, 0.07, yel, ox, 0.68, oz);
          for (const y of [0.05, 0.7, 1.33]) { this.box(B, 1.3, 0.06, 0.06, yel, 0, y, -0.62, false); this.box(B, 1.3, 0.06, 0.06, yel, 0, y, 0.62, false); this.box(B, 0.06, 0.06, 1.3, yel, -0.62, y, 0, false); this.box(B, 0.06, 0.06, 1.3, yel, 0.62, y, 0, false); }
          for (let i = 0; i < 6; i++) {
            const ox = (i % 3 - 1) * 0.38, oz = i < 3 ? -0.22 : 0.22;
            this.cyl(B, 0.15, 0.15, 1.05, 12, gas, ox, 0.6, oz);
            this.cyl(B, 0.15, 0.06, 0.16, 12, this.std(["#2f6f9a", "#b8463a", "#3b6a47"][i % 3], 0.5, 0.3), ox, 1.2, oz);
          }
        } else {
          this.box(B, 1.3, 1.3, 1.3, wood, 0, 0.65, 0);
          for (const y of [0.15, 1.15]) this.box(B, 1.34, 0.12, 1.34, this.hb("wood"), 0, y, 0, false);
          for (const o of [-0.4, 0.4]) this.box(B, 0.05, 1.32, 1.34, this.hb("dark"), o, 0.65, 0, false);
        }
      }
    } else if (ob.kind === "block") {
      if (ob.skin === 1) {
        const C = turnWith(new THREE.Group()); C.position.set(x, 0, z); G.add(C);
        this.box(C, 1.15, 2.4, 1.15, this.std("#9c3f2c", 0.9), 0, 1.2, 0);
        this.box(C, 1.4, 0.22, 1.4, this.std("#d9cbb8", 0.8), 0, 2.5, 0);
        // two clay chimney pots, each with a dark open flue, and smoke curling out of one
        const clay = this.std("#b4643c", 0.75), soot = this.std("#1c1614", 1);
        for (const [px, h] of [[-0.25, 0.55], [0.25, 0.42]] as const) {
          this.cyl(C, 0.17, 0.21, h, 14, clay, px, 2.61 + h / 2, 0);
          this.cyl(C, 0.2, 0.2, 0.06, 14, clay, px, 2.61 + h - 0.03, 0);
          const hole = new THREE.Mesh(this.geo.flue ?? (this.geo.flue = new THREE.CircleGeometry(0.13, 14)), soot);
          hole.rotation.x = -Math.PI / 2; hole.position.set(px, 2.61 + h + 0.001, 0); C.add(hole);
        }
        this.smoke(C, -0.25, 3.17, 0);
      } else if (ob.skin === 2 || ob.skin === 3) {
        // stair hut (skin 3: one wide hut over two lanes, with a big shutter across its front)
        const wide = ob.skin === 3, W = wide ? LANE_W + 1.7 : 1.7, sw = wide ? LANE_W + 0.95 : 1.0;
        const H = turnWith(new THREE.Group()); H.position.set(x + (wide ? LANE_W / 2 : 0), 0, z); G.add(H);
        this.box(H, W, 2.4, 1.7, this.std("#b8664b", 0.9), 0, 1.2, 0);
        this.box(H, W + 0.2, 0.16, 1.9, this.std("#3d434b", 0.5, 0.5), 0, 2.5, 0);
        // a roller shutter in a steel frame, with its housing box on top and a handle at the bottom
        const ss = envTex("shutter");
        const shut = this.mat("shutter", () => ss ? texMat(ss, 1.6, "#d6e2e6", THREE.FrontSide, 0.35) : new THREE.MeshStandardMaterial({ color: "#2f6f73", roughness: 0.5 }));
        this.box(H, sw, 1.85, 0.05, shut, 0, 0.925, 0.87);
        for (const o of [-(sw / 2 + 0.04), sw / 2 + 0.04]) this.box(H, 0.08, 1.95, 0.1, this.std("#3d434b", 0.5, 0.5), o, 0.975, 0.88);
        this.box(H, sw + 0.16, 0.2, 0.18, this.std("#3d434b", 0.5, 0.5), 0, 1.98, 0.9);
        this.box(H, 0.3, 0.04, 0.05, this.std("#b9c0c7", 0.35, 0.8), 0, 0.12, 0.92);
      } else if (ob.skin === 4) {
        // the other half of a wide hut: drawn with its first lane
      } else if (Math.floor(Math.abs(Math.sin(ob.d * 7.13 + ob.lane * 2.9) * 9301.7)) % 3 === 2) {
        // now and then a solar panel on its steel A-frame instead of an AC unit (the same block for the game)
        const P = turnWith(new THREE.Group()); P.position.set(x, 0, z); G.add(P);
        const steel = this.std("#9aa3ab", 0.4, 0.7);
        for (const o of [-0.75, 0.75]) {
          this.box(P, 0.08, 0.5, 0.08, steel, o, 0.25, -0.55);
          this.box(P, 0.08, 1.15, 0.08, steel, o, 0.575, 0.55);
          this.box(P, 0.1, 0.06, 1.3, steel, o, 0.03, 0);
        }
        const cells = this.mat("solarCells", () => {
          const tx = canvasTex(128, 96, (g) => {
            g.fillStyle = "#1b2f57"; g.fillRect(0, 0, 128, 96);
            g.strokeStyle = "#8ea6c8"; g.lineWidth = 1.2;
            for (let i = 0; i <= 6; i++) { g.beginPath(); g.moveTo(i * 128 / 6, 0); g.lineTo(i * 128 / 6, 96); g.stroke(); }
            for (let j = 0; j <= 4; j++) { g.beginPath(); g.moveTo(0, j * 24); g.lineTo(128, j * 24); g.stroke(); }
          });
          return new THREE.MeshStandardMaterial({ map: tx, roughness: 0.25, metalness: 0.4 });
        });
        const panel = this.box(P, 1.75, 0.05, 1.45, cells, 0, 0.88, 0);
        panel.rotation.x = -0.45;
        this.box(P, 1.8, 0.07, 0.05, steel, 0, 0.88 - Math.sin(0.45) * 0.72, -Math.cos(0.45) * 0.72, false);
      } else turnWith(this.ac(G, x, z, 0));
    } else if (ob.kind === "low" && this.harbour) {
      // Harbour Docks: a bundle of galvanised lashing rods lying across the lane on two timber dunnage blocks (jump it)
      const L = new THREE.Group(); L.position.set(x, 0, z); G.add(L);
      const galv = this.hb("galv"), timber = this.hb("wood");
      for (const o of [-0.7, 0.7]) this.box(L, 0.22, 0.16, 0.5, timber, o, 0.08, 0);
      for (let k = 0; k < 9; k++) {
        const rod = this.cyl(L, 0.045, 0.045, 2.15, 8, galv, 0, 0.2 + Math.floor(k / 3) * 0.09, (k % 3 - 1) * 0.095 + (Math.floor(k / 3) % 2) * 0.045);
        rod.rotation.z = Math.PI / 2;
      }
      for (const o of [-0.4, 0.4]) { const band = this.cyl(L, 0.2, 0.2, 0.04, 12, this.hb("dark"), o, 0.29, 0); band.rotation.z = Math.PI / 2; }
    } else if (ob.kind === "low" && ob.skin === 1) {
      // a pile of black garbage bags, knotted at the top (jump it)
      const L = turnWith(new THREE.Group()); L.position.set(x, 0, z); G.add(L);
      const ps = envTex("plastic");
      const plastic = this.mat("binbag", () => ps ? texMat(ps, 0.45, "#3d434c", THREE.FrontSide, 0.1) : new THREE.MeshStandardMaterial({ color: "#23262b", roughness: 0.32, metalness: 0.05 }));
      if (ps) (plastic as THREE.MeshStandardMaterial).normalScale.set(1.6, 1.6);
      const spots: [number, number, number, number][] = [[-0.55, 0.32, 0.05, 0.42], [0.1, 0.33, -0.08, 0.44], [0.62, 0.3, 0.1, 0.38], [-0.2, 0.62, 0.05, 0.32], [0.35, 0.6, 0.0, 0.3]];
      spots.forEach(([bx, by, bz, rr], i) => {
        const bagM = new THREE.Mesh(this.geo["binbag" + i] ?? (this.geo["binbag" + i] = binBagGeometry(rr, i)), plastic);
        bagM.position.set(bx, by, bz); bagM.rotation.y = i * 1.3; bagM.castShadow = true; L.add(bagM);
      });
    } else if (ob.kind === "low") {
      const L = turnWith(new THREE.Group()); L.position.set(x, 0, z); G.add(L);
      for (let k = -1; k <= 1; k++) this.cyl(L, 0.09, 0.09, 1.9, 10, this.std("#b9c0c7", 0.35, 0.8), 0, 0.22 + (k + 1) * 0.0, 0).rotation.z = Math.PI / 2;
      this.box(L, 1.9, 0.18, 0.18, this.std("#ffcf3a", 0.6), 0, 0.42, 0);
      for (const o of [-0.85, 0.85]) this.box(L, 0.12, 0.5, 0.4, this.std("#3d434b", 0.5, 0.5), o, 0.25, 0);
    } else if (ob.kind === "high" && ob.crane) {
      if (ob.lane === 0) this.craneBox(G, s, ob);
    } else if (ob.kind === "high" && this.harbour) {
      // Harbour Docks: a container spreader bar hanging across the lane (slide under it), on four wire ropes from the
      // trolley of a gantry that straddles the stack: its legs stand down on the quay either side, like the crane
      // container's (17 Nov 2026, Shoaib: the wires used to come out of thin air)
      const H = new THREE.Group(); H.position.set(x, 0, z); G.add(H);
      const yel = this.hb("yellow"), dark = this.hb("dark"), cable = this.hb("cable");
      this.box(H, 2.3, 0.38, 0.5, yel, 0, 1.36, 0);
      for (const o of [-1.05, 1.05]) this.box(H, 0.22, 0.22, 0.6, dark, o, 1.2, 0);
      this.box(H, 0.5, 0.3, 0.3, dark, 0, 1.68, 0);
      // the gantry (drawn once per obstacle, across the whole stack): two legs a side on the quay, the top girders,
      // the trolley over this lane and its wire ropes down to the bar
      const y0 = roofY(s, ob.d), floor = FLOOR - y0, half = ROOF_W / 2, top = 9.2;
      const P = new THREE.Group(); P.position.set(0, 0, z); G.add(P);
      // (two bars side by side at the same spot share one gantry: only the first draws its frame)
      const key = `${s.i}:${ob.d}`, frame = !this.gantries.has(key);
      this.gantries.add(key);
      if (frame) for (const sx of [-1, 1]) {
        for (const dz of [-1.4, 1.4]) this.box(P, 0.6, top - floor, 0.6, yel, sx * (half + 3.2), (top + floor) / 2, dz);
        this.box(P, 0.45, 0.45, 3.4, yel, sx * (half + 3.2), top - 0.5, 0);
        // a diagonal brace in each leg pair, and a small cab on one side
        const br = this.box(P, 0.22, Math.hypot(top - 2 - floor, 2.8) * 0.5, 0.22, yel, sx * (half + 3.2), (top + floor) / 2 + 1, 0, false);
        br.rotation.x = Math.atan2(2.8, top - 2 - floor);
      }
      if (frame) {
        this.box(P, ROOF_W + 7.6, 0.8, 0.9, yel, 0, top, -0.9);
        this.box(P, ROOF_W + 7.6, 0.8, 0.9, yel, 0, top, 0.9);
      }
      this.box(P, 2.0, 0.9, 2.6, dark, x, top - 0.75, 0);
      if (frame) this.box(P, 1.6, 1.4, 1.6, this.mat("cabGlass", () => new THREE.MeshStandardMaterial({ color: "#1d2a35", roughness: 0.08, metalness: 0.9 })), half + 3.2, top - 1.7, 1.9);
      for (const [wx, wz] of [[-0.75, -0.18], [0.75, -0.18], [-0.75, 0.18], [0.75, 0.18]]) {
        const len = top - 1.2 - 1.75;
        this.box(P, 0.05, len, 0.05, cable, x + wx, 1.75 + len / 2, wz, false);
      }
      const red = this.mat("warnLight", () => new THREE.MeshStandardMaterial({ color: "#ff3b2a", emissive: "#ff2a1a", emissiveIntensity: 1.6 }));
      if (frame) for (const sx of [-1, 1]) this.cyl(P, 0.18, 0.18, 0.25, 8, red, sx * (half + 3.2), top + 0.55, 0);
    } else if (ob.kind === "high") {
      const H = turnWith(new THREE.Group()); H.position.set(x, 0, z); G.add(H);
      // a painted steel board, red and white stripes with rust coming through the paint
      const bs = envTex("barrier");
      const t = this.mat("stripe", () => bs ? new THREE.MeshStandardMaterial({ map: bs.map, normalMap: bs.normal ?? null, roughnessMap: bs.rough ?? null, roughness: 1, metalness: 0.1, normalScale: new THREE.Vector2(SOFT_BUMP, SOFT_BUMP) }) : new THREE.MeshStandardMaterial({ roughness: 0.5, map: canvasTex(256, 32, (g) => { g.fillStyle = "#fff"; g.fillRect(0, 0, 256, 32); g.fillStyle = "#e8392e"; for (let i = -1; i < 10; i++) { g.beginPath(); g.moveTo(i * 32, 32); g.lineTo(i * 32 + 16, 0); g.lineTo(i * 32 + 30, 0); g.lineTo(i * 32 + 14, 32); g.fill(); } }) }));
      this.box(H, 2.0, 0.4, 0.12, t, 0, 1.35, 0);
      for (const o of [-0.92, 0.92]) this.cyl(H, 0.06, 0.06, 1.6, 8, this.std("#3d434b", 0.5, 0.5), o, 0.8, 0);
    } else if (ob.kind === "net" && this.harbour) {
      // Harbour Docks: a rope cargo net slung between two steel stanchions (run in and you're tangled)
      const N = new THREE.Group(); N.position.set(x, 0, z); G.add(N);
      const post = this.hb("yellow"), rope = this.mat("rope", () => new THREE.MeshStandardMaterial({ color: "#6b5a43", roughness: 0.95 }));
      for (const o of [-1.0, 1.0]) { this.cyl(N, 0.06, 0.06, 2.2, 10, post, o, 1.1, 0); this.box(N, 0.4, 0.06, 0.4, this.hb("dark"), o, 0.03, 0); }
      const pts: THREE.Vector3[] = [];
      const sag = (u: number) => 0.18 * Math.sin(u * Math.PI);
      for (let i = 0; i <= 8; i++) { const u = i / 8, xx = -0.95 + u * 1.9; pts.push(new THREE.Vector3(xx, 2.05 - sag(u), 0), new THREE.Vector3(xx, 0.25, 0.05 * Math.sin(i))); }
      for (let j = 0; j <= 7; j++) { const yy = 0.25 + j * 0.257; for (let i = 0; i < 8; i++) { const u0 = i / 8, u1 = (i + 1) / 8; pts.push(new THREE.Vector3(-0.95 + u0 * 1.9, yy - sag(u0) * (yy - 0.25) / 1.8, 0), new THREE.Vector3(-0.95 + u1 * 1.9, yy - sag(u1) * (yy - 0.25) / 1.8, 0)); } }
      const lines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), this.mat("ropeline", () => new THREE.LineBasicMaterial({ color: "#5a4a36" })));
      N.add(lines);
      this.cyl(N, 0.035, 0.035, 2.0, 6, rope, 0, 2.08, 0).rotation.z = Math.PI / 2;
    } else if (ob.kind === "net") {
      const N = turnWith(new THREE.Group()); N.position.set(x, 0, z); G.add(N);
      // a wooden drying frame: two posts on splayed feet, a top rail, the line and pegged washing
      const ws = envTex("wood"), fs = envTex("fabric");
      const wood = this.mat("laundrywood", () => ws ? texMat(ws, 1.1, "#ffffff") : new THREE.MeshStandardMaterial({ color: "#7a5a3c", roughness: 0.85 }));
      for (const o of [-0.95, 0.95]) {
        this.box(N, 0.1, 2.05, 0.1, wood, o, 1.025, 0);
        this.box(N, 0.1, 0.08, 0.7, wood, o, 0.04, 0);
        const brace = this.box(N, 0.06, 0.5, 0.06, wood, o, 0.28, 0.18); brace.rotation.x = -0.75;
        const brace2 = this.box(N, 0.06, 0.5, 0.06, wood, o, 0.28, -0.18); brace2.rotation.x = 0.75;
      }
      this.box(N, 2.06, 0.08, 0.1, wood, 0, 2.06, 0);
      this.cyl(N, 0.012, 0.012, 1.9, 5, this.std("#e9e4da", 0.8), 0, 1.98, 0).rotation.z = Math.PI / 2;
      const cols = ["#ff7aa8", "#ffd166", "#1fd1c1", "#ffffff"];
      for (let i = 0; i < 3; i++) {
        const h = 1.0 + (i % 2) * 0.2;
        const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.6, h, 6, 6), this.mat("cloth" + i, () => fs ? texMat(fs, 0.14, cols[i], THREE.DoubleSide) : new THREE.MeshStandardMaterial({ color: cols[i], side: THREE.DoubleSide, roughness: 0.9 })));
        // a little sag and ripple so it hangs like cloth, not a board
        const pa = sheet.geometry.getAttribute("position") as THREE.BufferAttribute;
        for (let v = 0; v < pa.count; v++) { const px = pa.getX(v), py = pa.getY(v); pa.setZ(v, Math.sin(px * 9 + i) * 0.03 + (0.5 - py / h) * 0.05 * Math.sin(px * 5)); }
        sheet.geometry.computeVertexNormals();
        this.sheets.push({ m: sheet, base: Float32Array.from(pa.array as Float32Array), h, ph: i * 1.7 + ob.d });
        sheet.position.set(-0.65 + i * 0.65, 1.98 - h / 2, 0);
        sheet.rotation.y = (i - 1) * 0.15;
        sheet.castShadow = true;
        N.add(sheet);
        for (const pg of [-0.24, 0.24]) this.box(N, 0.03, 0.08, 0.04, wood, -0.65 + i * 0.65 + pg, 1.99, 0);
      }
    } else if (ob.kind === "hatch") {
      // an open roof hatch: a dark hole in a steel frame, its lid flipped open on the far side
      const H = turnWith(new THREE.Group()); H.position.set(x, 0, z); G.add(H);
      const hole = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.3), this.std("#0d0b0c", 1)); hole.rotation.x = -Math.PI / 2; hole.position.y = 0.012; H.add(hole);
      const steel = this.std("#5d646c", 0.45, 0.6), stripe = this.mat("hazard", () => new THREE.MeshStandardMaterial({ roughness: 0.6, map: canvasTex(64, 16, (g) => { g.fillStyle = "#ffcf3a"; g.fillRect(0, 0, 64, 16); g.fillStyle = "#1b1b1b"; for (let i = -1; i < 6; i++) { g.beginPath(); g.moveTo(i * 14, 16); g.lineTo(i * 14 + 7, 0); g.lineTo(i * 14 + 14, 0); g.lineTo(i * 14 + 7, 16); g.fill(); } }) }));
      for (const [w, d, px, pz] of [[1.75, 0.14, 0, -0.72], [1.75, 0.14, 0, 0.72], [0.14, 1.3, -0.82, 0], [0.14, 1.3, 0.82, 0]] as const) this.box(H, w, 0.1, d, px === 0 ? stripe : steel, px, 0.05, pz);
      const lid = new THREE.Group(); lid.position.set(0, 0.1, -0.72); lid.rotation.x = -1.9; H.add(lid);
      this.box(lid, 1.5, 0.06, 1.3, steel, 0, 0, 0.65);
      this.box(lid, 0.5, 0.05, 0.05, this.std("#2f343b", 0.4, 0.7), 0, 0.06, 1.1);
    } else if (ob.kind === "vent") {
      // a steam vent: a steel grate on a low box, with a plume that bursts on its beat
      const V = turnWith(new THREE.Group()); V.position.set(x, 0, z); G.add(V);
      this.box(V, 1.3, 0.16, 1.1, this.std("#6b7279", 0.45, 0.6), 0, 0.08, 0);
      for (let i = -2; i <= 2; i++) this.box(V, 1.15, 0.03, 0.06, this.std("#2a2e33", 0.5, 0.5), 0, 0.17, i * 0.2, false);
      const plume = new THREE.Group(); plume.position.y = 0.2; V.add(plume);
      const sm = this.mat("steam", () => new THREE.MeshLambertMaterial({ color: "#f2f4f6", transparent: true, opacity: 0.55, depthWrite: false }));
      for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(this.geo.steam ?? (this.geo.steam = new THREE.IcosahedronGeometry(0.35, 1)), sm); b.position.set(Math.sin(i * 2.3) * 0.25, 0.3 + i * 0.32, Math.cos(i * 1.7) * 0.2); b.userData.k = i; plume.add(b); }
      this.vents.push({ ob, plume });
    } else if (ob.kind === "swing") {
      // a wrecking ball on a chain from a crane far above, swinging across all three lanes (slide under it)
      const S = new THREE.Group(); S.position.set(0, 0, z); G.add(S);
      const bag = new THREE.Group(); S.add(bag);
      const ds = envTex("dark"), rs = envTex("rust");
      // weathered steel: scuffed dark paint worn through to rust
      const steel = this.mat("wball", () => rs ? texMat(rs, 0.75, "#d4d8dd", THREE.FrontSide, 0.15) : ds ? texMat(ds, 0.9, "#8a9099", THREE.FrontSide, 0.55) : new THREE.MeshStandardMaterial({ color: "#3a3f46", metalness: 0.6, roughness: 0.4 }));
      const rusty = this.mat("wchain", () => rs ? texMat(rs, 0.6, "#e0ccbc", THREE.FrontSide, 0.2) : new THREE.MeshStandardMaterial({ color: "#6b4a34", metalness: 0.5, roughness: 0.6 }));
      const ball = new THREE.Mesh(this.geo.wball ?? (this.geo.wball = new THREE.SphereGeometry(0.5, 28, 20)), steel); ball.position.y = 1.15; ball.castShadow = true; bag.add(ball);
      // the welded collar and shackle on top
      this.cyl(bag, 0.16, 0.22, 0.14, 16, steel, 0, 1.66, 0);
      const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 8, 16, Math.PI), rusty); shackle.position.y = 1.73; bag.add(shackle);
      // chain links up to the cable
      const link = this.geo.wlink ?? (this.geo.wlink = new THREE.TorusGeometry(0.07, 0.022, 6, 12));
      for (let i = 0; i < 16; i++) {
        const lk = new THREE.Mesh(link, rusty); lk.scale.set(0.75, 1.25, 1); lk.position.y = 1.86 + i * 0.15; lk.rotation.y = (i % 2) * Math.PI / 2; bag.add(lk);
      }
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 12, 6), this.std("#3d434b", 0.5, 0.5)); rope.position.y = 4.2 + 6; bag.add(rope);
      this.swings.push({ ob, bag });
    } else if (ob.kind === "drum") {
      // a big steel drum rack tipped over in the lane, drums spilled out of it; one keeps rolling back down the lane
      const R = new THREE.Group(); R.position.set(x, 0, z); G.add(R);
      const frame = this.std("#3d434b", 0.5, 0.5);
      for (const sx of [-1.0, 1.0]) {
        this.box(R, 0.12, 2.0, 0.12, frame, sx, 1.0, -0.55);
        const leg = this.box(R, 0.12, 1.8, 0.12, frame, sx, 0.8, 0.25); leg.rotation.x = 0.5;
        this.box(R, 0.12, 0.12, 1.3, frame, sx, 0.06, -0.15);
      }
      for (const yy of [0.5, 1.35, 1.95]) this.box(R, 2.12, 0.1, 0.12, frame, 0, yy, -0.55);
      const d1 = this.drumMesh(R, 0); d1.rotation.z = Math.PI / 2; d1.position.set(0.48, DRUM_R, -0.95);
      const d2 = this.drumMesh(R, 1); d2.rotation.z = Math.PI / 2; d2.position.set(-0.5, DRUM_R, -1.0);
      const d3 = this.drumMesh(R, 2); d3.position.set(0.15, DRUM_H / 2 + DRUM_R * 2 - 0.05, -0.98); d3.rotation.z = 0.25;
      const roll = this.drumMesh(G, 3); roll.rotation.z = Math.PI / 2;
      this.rollers.push({ ob, m: roll, x });
    } else if (ob.kind === "turbine") {
      // a big roof turbine vent in the middle: louvred cowl spinning on top, a two-bladed striped arm sweeping
      // both outer lanes at shin height
      const T = new THREE.Group(); T.position.set(0, 0, z); G.add(T);
      const ym = this.std("#5d646c", 0.5, 0.4);
      this.box(T, 1.5, 0.12, 1.5, this.std("#3d434b", 0.5, 0.5), 0, 0.06, 0);
      this.cyl(T, 0.55, 0.62, 1.1, 22, ym, 0, 0.67, 0);
      this.cyl(T, 0.66, 0.66, 0.08, 22, this.std("#3d434b", 0.5, 0.5), 0, 1.24, 0);
      const cowl = new THREE.Group(); cowl.position.y = 1.6; T.add(cowl);
      const fins = this.geo.fin ?? (this.geo.fin = new THREE.BoxGeometry(0.06, 0.62, 0.26));
      const finM = this.std("#b9c0c7", 0.35, 0.8);
      for (let i = 0; i < 16; i++) { const f = new THREE.Mesh(fins, finM); const a = (i / 16) * Math.PI * 2; f.position.set(Math.cos(a) * 0.5, 0, Math.sin(a) * 0.5); f.rotation.y = -a + 0.55; f.castShadow = true; cowl.add(f); }
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.56, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), finM); dome.position.y = 0.3; cowl.add(dome);
      const arm = new THREE.Group(); arm.position.y = 0.45; T.add(arm);
      const bs = envTex("barrier");
      const stripe = this.mat("turbarm", () => bs ? new THREE.MeshStandardMaterial({ map: bs.map, normalMap: bs.normal ?? null, roughness: 0.5, metalness: 0.2 }) : new THREE.MeshStandardMaterial({ color: "#e8392e" }));
      const bar = this.box(arm, ROOF_W - 1.2, 0.18, 0.18, stripe, 0, 0, 0); bar.castShadow = true;
      for (const ex of [-1, 1]) this.box(arm, 0.14, 0.26, 0.26, this.std("#ffd23a", 0.4, 0.3, "#ffb000", 0.5), ex * (ROOF_W / 2 - 0.62), 0, 0);
      this.cyl(arm, 0.7, 0.7, 0.22, 22, ym, 0, 0, 0);
      this.turbines.push({ ob, cowl, arm });
    } else if (ob.kind === "pallet") {
      // a big loaded pallet slung on four cables from a crane hook, dragged back and forth across the roof (jump it)
      const P = new THREE.Group(); P.position.set(0, 0, z); G.add(P);
      const load = new THREE.Group(); P.add(load);
      const ws = envTex("wood"), fs = envTex("fabric"), ds = envTex("dark");
      const wood = this.mat("palletwood", () => ws ? texMat(ws, 0.9, "#ffe9cc") : new THREE.MeshStandardMaterial({ color: "#c08a50" }));
      const slat = this.mat("crateslat", () => ws ? texMat(ws, 0.6, "#f2d2a6") : new THREE.MeshStandardMaterial({ color: "#d0a060" }));
      const steel = this.mat("cablesteel", () => ds ? texMat(ds, 0.5, "#c9ced4", THREE.FrontSide, 0.4) : new THREE.MeshStandardMaterial({ color: "#555", metalness: 0.6, roughness: 0.4 }));
      const W = PALLET_HALF * 2, D = 1.8;
      // the pallet: three runners and a deck of boards
      for (const zz of [-D / 2 + 0.08, 0, D / 2 - 0.08]) this.box(load, W, 0.12, 0.14, wood, 0, 0.07, zz);
      for (let i = 0; i < 7; i++) this.box(load, 0.3, 0.04, D, wood, -W / 2 + 0.15 + i * ((W - 0.3) / 6), 0.155, 0);
      // two crates with slatted sides and frames
      const crate = (cx: number, cz: number, w: number, h: number, d: number) => {
        const C = new THREE.Group(); C.position.set(cx, 0.175, cz); load.add(C);
        this.box(C, w - 0.04, h - 0.04, d - 0.04, this.std("#5a4028", 0.9), 0, h / 2, 0);
        for (let k = 0; k < 4; k++) { const y = 0.05 + k * ((h - 0.1) / 3); this.box(C, w, 0.1, d, slat, 0, y + 0.05, 0); }
        for (const ex of [-w / 2 + 0.04, w / 2 - 0.04]) for (const ez of [-d / 2 + 0.04, d / 2 - 0.04]) this.box(C, 0.09, h, 0.09, wood, ex, h / 2, ez);
        this.box(C, w, 0.04, d, slat, 0, h - 0.02, 0);
      };
      crate(-0.62, 0, 1.1, 0.62, 1.5);
      crate(0.55, -0.35, 1.05, 0.5, 0.75);
      // a tarp-wrapped bale held down with straps
      const tarp = this.mat("tarp", () => fs ? texMat(fs, 0.25, "#2f73c4") : new THREE.MeshStandardMaterial({ color: "#2f6fae", roughness: 0.85 }));
      const bale = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.55, 6, 12), tarp); bale.rotation.x = Math.PI / 2; bale.scale.set(1.25, 1, 0.95); bale.position.set(0.55, 0.47, 0.45); bale.castShadow = true; load.add(bale);
      for (const sz of [0.25, 0.65]) { const st = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.02, 6, 20), this.std("#ffb000", 0.6)); st.position.set(0.55, 0.47, sz); st.scale.set(1.0, 0.85, 1); load.add(st); }
      // the sling: a cable from each corner of the pallet up to one hook, then the crane cable straight up
      const hook = new THREE.Vector3(0, 3.4, 0);
      const rod = (a: THREE.Vector3, b: THREE.Vector3, r: number) => {
        const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, a.distanceTo(b), 6), steel);
        m.position.copy(a).add(b).multiplyScalar(0.5);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
        m.castShadow = true; load.add(m);
      };
      for (const [cx, cz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        const corner = new THREE.Vector3((cx * W) / 2 - cx * 0.06, 0.16, (cz * D) / 2 - cz * 0.06);
        rod(corner, hook, 0.02);
        const lug = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.015, 6, 10), steel); lug.position.copy(corner).add(new THREE.Vector3(0, 0.03, 0)); load.add(lug);
      }
      // the hook block, painted crane yellow
      const ym = this.std("#ffcf3a", 0.6);
      this.box(load, 0.34, 0.42, 0.22, ym, 0, hook.y + 0.25, 0);
      const hk = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.03, 8, 14, Math.PI * 1.5), steel); hk.position.set(0, hook.y + 0.02, 0); load.add(hk);
      rod(new THREE.Vector3(-0.07, hook.y + 0.46, 0), new THREE.Vector3(-0.07, hook.y + 18, 0), 0.03);
      rod(new THREE.Vector3(0.07, hook.y + 0.46, 0), new THREE.Vector3(0.07, hook.y + 18, 0), 0.03);
      this.pallets.push({ ob, load });
    } else if (ob.kind === "billboard") {
      // a billboard on a tall pole rising from the street just outside the building; the board turns all the way
      // round on an arm at the top, sweeping over the outer lane (slide under it)
      const side = Math.sign(ob.lane), hx = side * (ROOF_W / 2 + 0.95);
      const B = new THREE.Group(); B.position.set(hx, 0, z); G.add(B);
      const post = this.std("#3d434b", 0.5, 0.5);
      this.cyl(B, 0.2, 0.28, 42.4, 14, post, 0, -38 + 21.2, 0);
      this.cyl(B, 0.3, 0.3, 0.3, 14, post, 0, 3.55, 0);
      const door = new THREE.Group(); door.position.y = 3.55; B.add(door);
      // the board hangs from an arm off the turning head: it reaches from 0.3 m to 3.5 m out from the pole
      const W = 3.2, H = 1.85, x0 = 0.3, cx = x0 + W / 2, cy = 1.15 + H / 2 - 3.55;
      this.box(door, W + 0.3, 0.14, 0.14, post, cx - 0.15, 0, 0);
      for (const t of [0.15, 0.85]) this.box(door, 0.06, -cy - H / 2, 0.06, post, x0 + t * W, (cy + H / 2) / 2, 0);
      this.box(door, W + 0.16, H + 0.16, 0.12, post, cx, cy, 0);
      const face = this.mat("billboard", () => new THREE.MeshStandardMaterial({ map: billboardTex(this.sponsorLogo), roughness: 0.55 }));
      for (const fz of [0.065, -0.065]) {
        const f = new THREE.Mesh(this.geo.bface3 ?? (this.geo.bface3 = new THREE.PlaneGeometry(W, H)), face);
        f.position.set(cx, cy, fz); if (fz < 0) f.rotation.y = Math.PI; f.castShadow = true; door.add(f);
      }
      for (const t of [0.2, 0.5, 0.8]) for (const fz of [0.3, -0.3]) this.box(door, 0.22, 0.08, 0.12, this.std("#ffe9a8", 0.4, 0.3, "#ffd060", 0.7), x0 + t * W, cy + H / 2 + 0.12, fz);
      this.boards.push({ ob, door, side });
    } else if (ob.kind === "coin") {
      const c = new THREE.Mesh(this.geo.coin ?? (this.geo.coin = coinGeometry()), this.mat("coin", () => new THREE.MeshStandardMaterial({ color: "#ffc93f", metalness: 0.45, roughness: 0.28, emissive: "#b87800", emissiveIntensity: 0.45 })));
      c.rotation.x = Math.PI / 2;
      c.position.set(x, 0.85, z);
      c.castShadow = true;
      G.add(c);
      this.coinMeshes.set(`${s.i}:${ob.d}:${ob.lane}`, c);
    } else if (ob.kind === "box") {
      const b = this.itemMesh(ob.item ?? "shield");
      b.userData.item = ob.item ?? "shield";
      b.position.set(x, 1.15, z);
      b.userData.spin = true;
      G.add(b);
      this.coinMeshes.set(`${s.i}:${ob.d}:${ob.lane}`, b);
    } else if (ob.kind === "skylight") {
      // a glass skylight set into the roof: steel frame, panes on a shallow pitch, slick to step on
      const L = ob.len ?? 5, K = new THREE.Group(); K.position.set(x, 0, z); G.add(K);
      const frame = this.std("#3d434b", 0.45, 0.6);
      const glass = this.mat("skyglass", () => new THREE.MeshStandardMaterial({ color: "#9fd8ff", metalness: 0.6, roughness: 0.05, transparent: true, opacity: 0.7, emissive: "#3c7fb3", emissiveIntensity: 0.2 }));
      this.box(K, 2.0, 0.12, L, frame, 0, 0.06, -L / 2);
      for (const sx of [-1, 1]) {
        const pane = this.box(K, 0.92, 0.04, L - 0.2, glass, sx * 0.47, 0.2, -L / 2, false);
        pane.rotation.z = sx * -0.12;
      }
      this.box(K, 0.08, 0.1, L, frame, 0, 0.27, -L / 2);
      for (let k = 0; k <= Math.floor(L / 1.2); k++) this.box(K, 2.0, 0.06, 0.06, frame, 0, 0.21, -k * 1.2);
    }
    // (the speed strip's "boost" is drawn with its tiles: see stripTiles)
  }

  /** Each power-up floats as its own icon (with a glow ring), so you can tell what you're running for. */
  itemMesh(p: Power) {
    const G = new THREE.Group();
    const glow = (c: string) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.55, roughness: 0.35 });
    const ext = (pts: number[][], depth: number, c: string) => {
      const sh = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
      const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 });
      g.center();
      const m = new THREE.Mesh(g, glow(c));
      m.castShadow = true;
      return m;
    };
    if (p === "speed") G.add(ext([[0.08, 0.42], [-0.22, -0.02], [-0.02, -0.02], [-0.12, -0.42], [0.24, 0.06], [0.03, 0.06]], 0.12, "#ffd23a"));
    if (p === "shield") G.add(ext([[0, 0.38], [0.3, 0.26], [0.28, -0.05], [0, -0.36], [-0.28, -0.05], [-0.3, 0.26]], 0.12, "#5fe3ff"));
    if (p === "double") {
      const a = ext([[-0.28, 0], [0, 0.22], [0.28, 0], [0.18, 0], [0, 0.12], [-0.18, 0]], 0.12, "#ff7aa8");
      const b2 = a.clone(); a.position.y = 0.12; b2.position.y = -0.14; G.add(a, b2);
    }
    if (p === "bread") G.add(this.breadMesh(0.75));
    if (p === "balloon") G.add(this.balloonMesh(0.8));
    if (p === "sticky") {
      const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(0.26, 2), glow("#5ed12f"));
      ball.castShadow = true;
      G.add(ball);
      for (let i = 0; i < 6; i++) { const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(0.07, 1), glow("#9cf05a")); blob.position.setFromSphericalCoords(0.27, (i * 1.3) % 3, i * 1.9); G.add(blob); }
      const pin = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 6, 12), this.std("#d0d4d8", 0.3, 0.8)); pin.position.y = 0.3; G.add(pin);
    }
    if (p === "ice") {
      const cube = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.46), new THREE.MeshStandardMaterial({ color: "#bfefff", emissive: "#6fd3ff", emissiveIntensity: 0.4, roughness: 0.05, transparent: true, opacity: 0.85 }));
      cube.rotation.set(0.5, 0.6, 0.2);
      G.add(cube);
      const flake = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(64, 64, (g) => { g.strokeStyle = "#fff"; g.lineWidth = 5; g.translate(32, 32); for (let i = 0; i < 3; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(-26, 0); g.lineTo(26, 0); g.stroke(); } }) }));
      flake.position.z = 0.24; G.add(flake);
    }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.025, 6, 32), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.55 }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.55;
    G.add(ring);
    return G;
  }
  private hazardMeshes = new Map<Hazard, THREE.Object3D>();
  private hazardMesh(h: Hazard) {
    const G = new THREE.Group();
    if (h.kind === "goo") {
      // sticky goo: the edge oozes in and out, the surface glistens, bubbles swell up and pop
      const gm = new THREE.MeshStandardMaterial({ color: "#5ed12f", emissive: "#2e7d12", emissiveIntensity: 0.3, roughness: 0.12, metalness: 0.1 });
      const m = new THREE.Mesh(new THREE.CircleGeometry(1, 48), gm);
      m.rotation.x = -Math.PI / 2; m.scale.set(1.0, h.len / 2 + 0.2, 1); m.position.y = 0.03;
      G.add(m);
      const pa = m.geometry.getAttribute("position") as THREE.BufferAttribute, base = Float32Array.from(pa.array as Float32Array);
      const bubbles: THREE.Mesh[] = [];
      for (let i = 0; i < 7; i++) {
        const bb = new THREE.Mesh(new THREE.SphereGeometry(0.1 + (i % 3) * 0.04, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), gm);
        bb.position.set(Math.sin(i * 2.1) * 0.6, 0.03, Math.cos(i * 1.7) * 0.5 * (h.len / 2));
        G.add(bb); bubbles.push(bb);
      }
      G.userData.anim = (t: number) => {
        for (let v = 1; v < pa.count; v++) {
          const x = base[v * 3], y = base[v * 3 + 1], a = Math.atan2(y, x);
          const k = 1 + 0.07 * Math.sin(a * 3 + t * 1.6) + 0.05 * Math.sin(a * 5 - t * 2.3);
          pa.setXY(v, x * k, y * k);
        }
        pa.needsUpdate = true;
        gm.emissiveIntensity = 0.3 + 0.08 * Math.sin(t * 2.5);
        bubbles.forEach((bb, i) => {
          const q = (t * 0.7 + i * 0.37) % 1, sc = q < 0.85 ? 0.3 + q : Math.max(0.01, (1 - q) * 6);
          bb.scale.set(sc, sc * (0.8 + 0.4 * q), sc);
        });
      };
    } else if (h.kind === "crumbs") {
      const cm = this.mat("crumb", () => new THREE.MeshStandardMaterial({ color: "#d9a65a", roughness: 0.8, flatShading: true }));
      for (let i = 0; i < 26; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.04 + (i % 3) * 0.02, 0), cm); b.position.set(Math.sin(i * 2.7) * 0.75, 0.04, Math.cos(i * 1.9) * h.len * 0.45); G.add(b); }
      const torn = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.12, 8), new THREE.MeshStandardMaterial({ color: "#c9a06a", roughness: 0.9, flatShading: true }));
      torn.position.set(0.3, 0.06, 0.2); torn.rotation.z = 1.4; G.add(torn);
    } else if (h.kind === "puddle") {
      // water: the surface sways and glints, rings ripple out from where drops land
      const wm = new THREE.MeshStandardMaterial({ color: "#7cc8ff", emissive: "#3a8fd6", emissiveIntensity: 0.2, roughness: 0.02, metalness: 0.4, transparent: true, opacity: 0.75 });
      const m = new THREE.Mesh(new THREE.CircleGeometry(1, 40), wm);
      m.rotation.x = -Math.PI / 2; m.scale.set(0.95, h.len / 2, 1); m.position.y = 0.03;
      G.add(m);
      const pa = m.geometry.getAttribute("position") as THREE.BufferAttribute, base = Float32Array.from(pa.array as Float32Array);
      const rub = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.03, 6, 12), new THREE.MeshStandardMaterial({ color: "#3fb6ff", roughness: 0.3 }));
      rub.rotation.x = Math.PI / 2; rub.position.set(-0.3, 0.04, 0.2); G.add(rub);
      const rings: THREE.Mesh[] = [];
      for (let i = 0; i < 4; i++) {
        const rg = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 28), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0, depthWrite: false }));
        rg.rotation.x = -Math.PI / 2; rg.position.y = 0.04; G.add(rg); rings.push(rg);
      }
      const glint = new THREE.Mesh(new THREE.CircleGeometry(0.12, 12), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.6, depthWrite: false }));
      glint.rotation.x = -Math.PI / 2; glint.position.y = 0.042; glint.scale.set(2.2, 0.6, 1); G.add(glint);
      G.userData.anim = (t: number) => {
        for (let v = 1; v < pa.count; v++) {
          const x = base[v * 3], y = base[v * 3 + 1], a = Math.atan2(y, x);
          const k = 1 + 0.035 * Math.sin(a * 4 + t * 2.2);
          pa.setXY(v, x * k, y * k);
        }
        pa.needsUpdate = true;
        wm.emissiveIntensity = 0.2 + 0.07 * Math.sin(t * 3.1);
        rings.forEach((rg, i) => {
          const q = (t * 0.8 + i * 0.25) % 1, n = Math.floor(t * 0.8 + i * 0.25) * 7 + i;
          rg.position.x = Math.sin(n * 1.9) * 0.45; rg.position.z = Math.cos(n * 2.7) * (h.len / 2) * 0.5;
          rg.scale.setScalar(0.06 + q * 0.42);
          (rg.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - q);
        });
        glint.position.x = Math.sin(t * 0.9) * 0.35; glint.position.z = Math.cos(t * 0.7) * (h.len / 2) * 0.35;
      };
    } else {
      // ice: the whole roof, or a single lane on a fork branch
      const w = h.lane === null ? ROOF_W - 0.8 : LANE_W - 0.15;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h.len), new THREE.MeshStandardMaterial({ color: "#cdf3ff", emissive: "#8fdfff", emissiveIntensity: 0.25, roughness: 0.02, metalness: 0.3, transparent: true, opacity: 0.85 }));
      m.rotation.x = -Math.PI / 2; m.position.y = 0.035;
      G.add(m);
      for (let i = 0; i < 14; i++) { const sp = new THREE.Mesh(new THREE.OctahedronGeometry(0.07), new THREE.MeshBasicMaterial({ color: "#ffffff" })); sp.position.set((Math.sin(i * 7.1) * w) / 2.2, 0.12, Math.cos(i * 3.3) * h.len * 0.4); sp.userData.tw = i; G.add(sp); }
    }
    this.scene.add(G);
    return G;
  }
  /** Speed lines in front of the camera while boosting. */
  private speedLines: THREE.Group | null = null;
  private puffs: { m: THREE.Mesh; t: number }[] = [];
  private dustMats: THREE.MeshLambertMaterial[] = [];
  private ringMats: THREE.MeshBasicMaterial[] = [];
  /** A ring of air (jumps, boosts), or a soft little cloud of dust (`dust`). */
  puff(x: number, y: number, z: number, color: string, dust = false) {
    // materials come from a pool and go back to it (never disposed): disposing the last one released its shader
    // program, so every new puff compiled it again (a hitch each time, 17 Nov 2026)
    const pool = dust ? this.dustMats : this.ringMats;
    const mat = pool.pop() ?? (dust ? new THREE.MeshLambertMaterial({ transparent: true, depthWrite: false }) : new THREE.MeshBasicMaterial({ transparent: true }));
    mat.color.set(color); mat.opacity = dust ? 0.55 : 0.9;
    const m = dust
      ? new THREE.Mesh(this.geo.dust ?? (this.geo.dust = new THREE.IcosahedronGeometry(0.09, 1)), mat)
      : new THREE.Mesh(this.geo.ring ?? (this.geo.ring = new THREE.TorusGeometry(0.4, 0.06, 6, 24)), mat);
    if (!dust) m.rotation.x = Math.PI / 2;
    m.position.set(x, y, z);
    this.scene.add(m);
    this.puffs.push({ m, t: 0 });
  }

  // ---- per frame ----
  update(dt: number, w: number, h: number) {
    if (this.startLite) { this.startLite = false; this.goLite(); }
    this.t += dt;
    this.frameN++;
    const race = this.race, c = race.course;
    const live = race.runners.filter((r) => !r.out);
    const minSec = Math.min(...live.map((r) => r.sec), ...race.runners.map((r) => (r.id === this.you ? r.sec : 999)));
    const maxSec = Math.max(...live.map((r) => r.sec));
    // build what's needed now at once (start, respawns); further ahead only one section per frame, so a ~30 ms build
    // never piles up with another in the same frame
    let ahead = 0;
    for (let i = Math.max(0, minSec - 1); i <= Math.min(c.sections.length - 1, maxSec + 3); i++) {
      if (this.built.has(i)) continue;
      if (i > maxSec + 1 && ahead++ > 0) break;
      const G = this.buildSection(c.sections[i]);
      // a stretch built ahead of the runners: have its shaders compiled now (it's still out of sight), rather than in the
      // frame it first comes into view. compile() starts the same programs compileAsync would (linking runs in the
      // background where the browser can), without compileAsync's polling, which threw from a timer on materials that
      // got no program ("reading 'isReady'")
      if (this.warmed && G) this.renderer.compile(G, this.camera, this.scene);
    }
    for (const [i, G] of this.built) if (i < minSec - 1) { this.scene.remove(G); G.traverse((o) => { if (o.userData.merged) (o as THREE.Mesh).geometry.dispose(); }); this.built.delete(i); this.foot.delete(i - 6); }
    // coins and boxes picked up by the player disappear
    const me = race.runners[this.you];
    for (const s of c.sections.slice(Math.max(0, me.sec - 1), me.sec + 3))
      for (const ob of s.obs) {
        if (ob.kind !== "coin" && ob.kind !== "box") continue;
        const key = `${s.i}:${ob.d}:${ob.lane}`;
        let m = this.coinMeshes.get(key);
        if (!m) continue;
        if (ob.kind === "box" && !me.out) {
          // a box shows what it would give you from where you are in the race (front, middle or back)
          const it = race.itemFor(ob, me);
          if (m.userData.item !== it && m.parent) {
            const nb = this.itemMesh(it);
            nb.position.copy(m.position);
            nb.userData.item = it;
            m.parent.add(nb);
            m.parent.remove(m);
            this.coinMeshes.set(key, nb);
            m = nb;
          }
        }
        m.visible = !ob.taken?.[this.you];
        if (ob.kind === "coin") m.rotation.z = this.t * 3; else m.rotation.y = this.t * 2;
      }
    for (const m of this.runnerMeshes) m.update(dt, this);
    // goo and ice patches
    for (const h of race.hazards) {
      let m = this.hazardMeshes.get(h);
      if (!m) { m = this.hazardMesh(h); this.hazardMeshes.set(h, m); }
      const p = c.pos(h.sec, h.d + h.len / 2, h.lane === null ? 0 : h.lane * LANE_W);
      m.position.set(p.x, p.y, p.z);
      m.rotation.y = p.yaw;
      const fade = Math.min(1, (h.until - race.t) / 2);
      m.scale.setScalar(Math.min(1, (race.t - h.born) * 4) * fade + 0.001);
      for (const ch of m.children) if (ch.userData.tw !== undefined) ch.visible = Math.sin(this.t * 8 + ch.userData.tw) > 0.3;
      m.userData.anim?.(this.t);
    }
    for (const [h, m] of this.hazardMeshes) if (!race.hazards.includes(h)) { this.scene.remove(m); this.hazardMeshes.delete(h); }
    // crumbling tiles: shake, then drop away
    this.tiles = this.tiles.filter((x) => x.m.parent);
    for (const x of this.tiles) {
      // cracking: shaking, sinking a little (never below the roof's own surface, so nothing flickers through it)
      if (x.t.state === 1) { x.m.position.y = -0.11 + Math.sin(this.t * 60) * 0.015; x.m.rotation.z = Math.sin(this.t * 47) * 0.025; }
      if (x.t.state === 2 && x.y === 0) {
        // it gives way: the tile bursts into chunks that tumble down the shaft, a cloud of dust, and the hole is there
        x.y = 1; x.m.visible = false;
        if (x.hole) x.hole.visible = true;
        const p = new THREE.Vector3(); x.m.getWorldPosition(p);
        const g = this.geo.chunk ?? (this.geo.chunk = new THREE.BoxGeometry(1, 1, 1));
        for (let k = 0; k < 9; k++) {
          const c = new THREE.Mesh(g, x.top);
          const sx = 0.35 + Math.random() * 0.45, sz = 0.35 + Math.random() * 0.45;
          c.scale.set(sx, 0.16 + Math.random() * 0.1, sz);
          c.position.set(p.x + (Math.random() - 0.5) * 1.8, p.y + 0.08, p.z + (Math.random() - 0.5) * 1.8);
          c.rotation.set(Math.random() * 0.4, Math.random() * 3, Math.random() * 0.4);
          c.castShadow = true;
          this.scene.add(c);
          this.chunks.push({ m: c, v: new THREE.Vector3((Math.random() - 0.5) * 1.5, 1 + Math.random() * 1.6, (Math.random() - 0.5) * 1.5), w: new THREE.Vector3((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 9), t: 0 });
        }
        for (let k = 0; k < 6; k++) this.puff(p.x + (Math.random() - 0.5) * 1.6, p.y + 0.1 + Math.random() * 0.3, p.z + (Math.random() - 0.5) * 1.6, "#bfb3a6", true);
      }
      if (x.t.state === 0 && x.y > 0) {
        // the tile slides back into place over the hole
        x.y = 0; x.m.visible = true; x.m.rotation.set(0, 0, 0); x.m.position.y = -0.4; x.m.userData.back = 1;
        if (x.hole) x.hole.visible = false;
      }
      if (x.m.userData.back) { x.m.position.y += (-0.13 - x.m.position.y) * Math.min(1, dt * 8); if (Math.abs(x.m.position.y + 0.13) < 0.005) x.m.userData.back = 0; }
    }
    // tile chunks: fall in under gravity, tumbling, and are gone once they're down the shaft
    for (const c of this.chunks) {
      c.t += dt; c.v.y -= 22 * dt;
      c.m.position.addScaledVector(c.v, dt);
      c.m.rotation.x += c.w.x * dt; c.m.rotation.y += c.w.y * dt; c.m.rotation.z += c.w.z * dt;
      // pulled toward the hole's middle as they drop, so they go down it rather than sliding over the roof
      if (c.m.position.y < 0.05) c.v.multiplyScalar(1 - Math.min(1, dt * 3));
    }
    this.chunks = this.chunks.filter((c) => { if (c.t > 1.1) { this.scene.remove(c.m); return false; } return true; });
    // ring puffs (double jump)
    for (const p of this.puffs) { p.t += dt; p.m.scale.setScalar(1 + p.t * 5); p.m.position.y += dt * 0.25; (p.m.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.9 - p.t * 2.2) * (p.m.geometry === this.geo.dust ? 0.6 : 1); }
    this.puffs = this.puffs.filter((p) => { if (p.t > 0.45) { this.scene.remove(p.m); (p.m.geometry === this.geo.dust ? this.dustMats : this.ringMats).push(p.m.material as never); return false; } return true; });
    // camera behind the followed runner
    const caughtView = me.out && race.t - me.outAt < 1.9;
    const mate = me.team >= 0 ? live.find((o) => o.team === me.team) : undefined;
    const follow = me.out && !caughtView ? mate ?? live.sort((a, b) => race.S(b) - race.S(a))[0] ?? me : me;
    const p0 = drawPos(race, follow);
    // sideways the camera follows the runner's lane all the way but a clear beat behind (the runner moves first on
    // screen, then the camera catches up), staying level
    const sideTarget = follow.x;
    if (this.camSideFor !== follow.id) { this.camSideFor = follow.id; this.camSide = sideTarget; this.camSideV = 0; }
    const prevSide = this.camSide;
    this.camSide += (sideTarget - this.camSide) * (1 - Math.exp(-5.5 * dt));
    this.camSideV = (this.camSide - prevSide) / Math.max(dt, 1e-3);
    const pc = c.pos(follow.sec, follow.d, this.camSide, follow.straight);
    const p = follow.fall > 0 ? { ...p0, yaw: this.camYaw } : pc;
    // the roof height under the runner (eased, so drops and climbs glide)
    const ease = (k: number) => 1 - Math.exp(-k * dt);
    this.camY += (p0.y - this.camY) * ease(4);
    // (no lean for a turn pressed early any more, 17 Nov 2026, Shoaib: the view swung before the corner; an early swipe is
    // still remembered by the engine and the camera goes round when you do)
    let dy = p.yaw - this.camYaw;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    this.camYaw += dy * ease(6.5);
    const fx = -Math.sin(this.camYaw), fz = -Math.cos(this.camYaw);
    // caught: the camera swings round in front of you to face the flock coming over you
    const pRun = follow.fall > 0 ? p : c.pos(follow.sec, follow.d, follow.x, follow.straight);
    const lookX = pRun.x + fx * 13, lookZ = pRun.z + fz * 13;
    // a closer, lower chase camera (the ground rushes by, so speed reads), riding the jump arc, dipping on landing
    // and low in a slide
    const grounded = follow.y <= 0.001 && follow.fall <= 0;
    if (this.camWasAir && grounded) this.camDip = 0.32;
    this.camWasAir = follow.y > 0.05;
    this.camDip *= Math.exp(-7 * dt);
    this.camSlide += ((follow.slide > 0 && grounded ? 1 : 0) - this.camSlide) * ease(10);
    this.camJump += (follow.y * 0.75 - this.camJump) * ease(5);
    const back = CHASE.back, up = CHASE.up + this.camJump - this.camDip - this.camSlide * 0.55;
    const target = caughtView ? new THREE.Vector3(p.x + fx * 6.5 - fz * 2, this.camY + 5.6, p.z + fz * 6.5 + fx * 2) : new THREE.Vector3(p.x - fx * back, this.camY + up, p.z - fz * back);
    // the camera rides low behind the runner: after a drop to a lower roof it stays clear of the higher roof (and its
    // parapets) it is still over, instead of ending up inside that building
    if (!caughtView && follow.fall <= 0) {
      const S = race.S(follow);
      let top = -1e9;
      for (let k = 0.5; k <= back + 0.6; k += 0.7) top = Math.max(top, this.posAtS(S - k, this.camSide).y);
      this.camFloor = this.camFloor < -1e8 ? top + 1.7 : this.camFloor + (top + 1.7 - this.camFloor) * ease(8);
      if (target.y < this.camFloor) target.y = this.camFloor;
    }
    // the look point glides too (it used to snap with every sideways move while the camera eased)
    const look = caughtView ? this.tmpV.set(p.x - fx * 1.5, this.camY + 0.8, p.z - fz * 1.5) : this.tmpV.set(lookX - fx * CHASE.ahead, this.camY + CHASE.lookY + follow.y * 0.3 - this.camSlide * 0.25, lookZ - fz * CHASE.ahead);
    if (this.camPos.lengthSq() === 0) { this.camPos.copy(target); this.camLook.copy(look); }
    // tight follow (the sideways ease is already done above), so the runner holds its place on screen
    this.camPos.lerp(target, ease(caughtView ? 3.2 : 14));
    this.camLook.lerp(look, ease(caughtView ? 4 : 14)); // the look point is on the runner's own lane: while the camera catches up it pans a little that way (never tilts)
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camLook);
    // (no banking and no bob: the horizon always stays level; a tilting view made players motion sick)
    this.camera.aspect = w / h;
    const fast = me.boost > 0 || (race.onStrip(me) && !me.out);
    this.fovKick += ((fast ? 8 : 0) - this.fovKick) * ease(4);
    // a wider view the faster you go
    const spd = Math.max(0, Math.min(6, (follow.speed - 9) * 0.9));
    this.camFovSpd += (spd - this.camFovSpd) * ease(2);
    this.camera.fov = (w / h < 0.7 ? 70 : 58) + this.fovKick + this.camFovSpd;
    if (!this.speedLines) {
      this.speedLines = new THREE.Group();
      for (let i = 0; i < 26; i++) {
        const l = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.5), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.28, depthTest: false }));
        const a = (i / 26) * Math.PI * 2;
        l.position.set(Math.cos(a) * (1.35 + (i % 3) * 0.2), Math.sin(a) * (2.0 + (i % 4) * 0.15), -2.5);
        l.rotation.z = a + Math.PI / 2;
        l.userData.a = a;
        this.speedLines.add(l);
      }
      this.camera.add(this.speedLines);
      this.scene.add(this.camera);
    }
    this.speedLines.visible = this.fovKick > 2;
    if (this.speedLines.visible) for (const l of this.speedLines.children) { l.position.z = -2.5 + ((this.t * 6 + l.userData.a) % 1.6); (l as THREE.Mesh).scale.y = 0.6 + this.fovKick / 8; }
    this.camera.updateProjectionMatrix();
    // the sun's shadow box follows the runner in whole shadow-map texels, so shadow edges don't crawl as you move
    {
      const L = SUN_DIR, tex = 60 / 2048;
      const a = p.x * SUN_R.x + p.z * SUN_R.z, b = p.x * SUN_U.x + p.z * SUN_U.z;
      const da = Math.round(a / tex) * tex - a, db = Math.round(b / tex) * tex - b;
      const cx = p.x + SUN_R.x * da + SUN_U.x * db, cy = SUN_U.y * db, cz = p.z + SUN_R.z * da + SUN_U.z * db;
      this.sun.position.set(cx + L.x * 46, cy + L.y * 46, cz + L.z * 46);
      this.sun.target.position.set(cx, cy, cz);
    }
    this.sky.position.copy(this.camera.position);
    if (this.sea) {
      this.sea.position.set(this.camera.position.x, SEA_Y, this.camera.position.z);
      (this.sea.material as THREE.ShaderMaterial).uniforms.t.value = this.t;
    }
    (this.sky.material as THREE.ShaderMaterial).uniforms.t.value = this.t;
    if (this.show) this.showCamera(dt, w, h);
    else { this.showCam = false; this.flock.group.visible = true; this.updateFlock(dt, me); }
    // steam vents puff on their beat; wrecking balls swing (both from the race's clock, so they match the rules)
    // chimney smoke and laundry in the breeze (only what's still in the scene)
    this.smokes = this.smokes.filter((k) => k.s.parent?.parent?.parent);
    for (const k of this.smokes) {
      const q = (this.t * 0.32 + k.ph) % 1;
      k.s.position.y = k.y0 + q * 2.6;
      k.s.position.x = -0.25 + Math.sin(q * 5 + k.ph * 9) * 0.12 + q * q * 0.9;
      k.s.scale.setScalar(0.35 + q * 1.5);
      (k.s.material as THREE.SpriteMaterial).opacity = Math.min(1, q * 6) * (1 - q) * 0.55;
    }
    this.sheets = this.sheets.filter((k) => k.m.parent?.parent?.parent);
    for (const k of this.sheets) {
      const pa = k.m.geometry.getAttribute("position") as THREE.BufferAttribute, b = k.base;
      for (let v = 0; v < pa.count; v++) {
        const x = b[v * 3], y = b[v * 3 + 1], free = Math.max(0, (k.h / 2 - y) / k.h); // 0 at the line, 1 at the bottom
        pa.setZ(v, b[v * 3 + 2] + free * (0.09 * Math.sin(this.t * 3.1 + k.ph + x * 6 - y * 2.5) + 0.05 * Math.sin(this.t * 5.3 + k.ph * 2 + x * 11)));
        pa.setX(v, x + free * free * 0.03 * Math.sin(this.t * 2.2 + k.ph));
      }
      pa.needsUpdate = true;
      k.m.geometry.computeVertexNormals();
    }
    this.vents = this.vents.filter((v) => v.plume.parent?.parent);
    for (const v of this.vents) {
      const on = ventActive(v.ob, race.t);
      for (const b of v.plume.children) {
        const k = b.userData.k as number;
        const tgt = on ? 1 : 0.001;
        b.scale.setScalar(b.scale.x + (tgt * (0.7 + k * 0.12) - b.scale.x) * Math.min(1, dt * (on ? 14 : 5)));
        b.position.y = 0.3 + k * 0.32 + (on ? Math.sin(this.t * 6 + k) * 0.08 : 0);
      }
    }
    this.swings = this.swings.filter((v) => v.bag.parent?.parent);
    for (const v of this.swings) {
      const sx = swingX(v.ob, race.t);
      v.bag.position.x = sx;
      // tilt with the swing, as if hanging from far above
      v.bag.rotation.z = -sx * 0.06;
    }
    // rolling drums come out of the rack, roll down the lane toward the runners, and topple away at the end
    this.rollers = this.rollers.filter((v) => v.m.parent?.parent);
    for (const v of this.rollers) {
      const ph = rollPhase(v.ob, race.t), dd = drumD(v.ob, race.t);
      const sc = Math.min(1, ph / 0.05, (1 - ph) / 0.05);
      v.m.position.set(v.x, (v.y ?? 0) + DRUM_R * sc, -dd);
      v.m.scale.setScalar(Math.max(0.01, sc));
      v.m.rotation.set(-(ph * ROLL_LEN) / DRUM_R, 0, Math.PI / 2, "YXZ");
    }
    this.turbines = this.turbines.filter((v) => v.arm.parent?.parent);
    for (const v of this.turbines) {
      const a = turbAngle(v.ob, race.t);
      // arm direction (cos a across, sin a along); in the section, along = -z
      v.arm.rotation.y = a;
      v.cowl.rotation.y = race.t * 9;
    }
    this.pallets = this.pallets.filter((v) => v.load.parent?.parent);
    for (const v of this.pallets) { const px = palletX(v.ob, race.t); v.load.position.x = px; v.load.rotation.z = -Math.cos(race.t * 1.15 + v.ob.d * 0.9) * 0.05; }
    this.boards = this.boards.filter((v) => v.door.parent?.parent);
    for (const v of this.boards) { const a = boardAngle(v.ob, race.t); v.door.rotation.y = Math.atan2(Math.sin(a), -v.side * Math.cos(a)); }
    this.updateThrows(dt);
    // hold a steady frame rate: when frames start dropping (average over ~18 ms, i.e. under ~55 fps) for a second,
    // draw at a slightly lower resolution (never under 1×); after a long smooth spell, step back up
    // (a frame that built a stretch of track, and the one after it, is a one-off freeze, not a slow phone: it never
    // counts, and no single frame counts as more than 34 ms. Hitches used to trip the lite drawing, which flattened
    // and dimmed everything for the rest of the run)
    if (this.frameN - this.builtAt > 1) this.frameMs += (Math.min(dt * 1000, 34) - this.frameMs) * 0.08;
    this.slowFor = this.frameMs > 18.5 ? this.slowFor + dt : 0;
    this.fastFor = this.frameMs < 15.5 ? this.fastFor + dt : 0;
    const pr0 = this.renderer.getPixelRatio();
    if (this.slowFor > 1 && pr0 > 1.01) { this.renderer.setPixelRatio(Math.max(1, pr0 - 0.15)); this.slowFor = 0; this.fastFor = 0; }
    else if (this.slowFor > 1.5 && !this.lite && !this.liteNext) { this.liteNext = true; try { localStorage.setItem("gl-rooftop-lite", "1"); } catch { /* storage off */ } }
    else if (this.slowFor > 2 && pr0 > 0.8) { this.renderer.setPixelRatio(Math.max(0.8, pr0 - 0.1)); this.slowFor = 0; this.fastFor = 0; }
    else if (this.fastFor > 8 && pr0 < this.maxRatio - 0.01) { this.renderer.setPixelRatio(Math.min(this.maxRatio, pr0 + 0.15)); this.fastFor = 0; }
    const pr = this.renderer.getPixelRatio();
    if (w !== this.sizeW || h !== this.sizeH || pr !== this.sizeR) { this.sizeW = w; this.sizeH = h; this.sizeR = pr; this.renderer.setSize(w, h, false); }
    this.renderer.render(this.scene, this.camera);
    // the first frames: compile every shader in the scene now (during the countdown) rather than the moment each
    // kind of object first comes into view
    if (!this.warmed && this.built.size >= 3) {
      this.warmed = true;
      // also every power-up item and both puffs, which first appear mid-run (each used to compile a new shader the
      // moment it showed up: a freeze on phones). The kit leaves the scene but its materials stay alive, so the
      // compiled programs are kept.
      const kit = new THREE.Group();
      for (const p of ["speed", "shield", "sticky", "ice", "double", "bread", "balloon"] as Power[]) kit.add(this.itemMesh(p));
      this.puff(0, -50, 0, "#ffffff", true); this.puff(0, -50, 0, "#ffffff");
      // plus the shadow pass's own shaders (compile() leaves those out): one box per face side, plain and instanced,
      // all casting shadows; the kit sits 2 m under the roof where the sun's shadow camera is aimed (out of sight)
      // for one extra countdown frame
      const box = new THREE.BoxGeometry(0.2, 0.2, 0.2), one = new THREE.Matrix4();
      const px = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); px.needsUpdate = true;
      for (const side of [THREE.FrontSide, THREE.BackSide, THREE.DoubleSide])
        for (const cut of [0, 1, 2]) {
          // (1: a cut-out texture, whose shadow shader reads the texture too; 2: a see-through textured one)
          const m = new THREE.MeshStandardMaterial(cut === 1 ? { side, map: px, alphaTest: 0.5 } : cut === 2 ? { side, map: px, transparent: true, opacity: 0.8 } : { side });
          const a = new THREE.Mesh(box, m), b = new THREE.InstancedMesh(box, m, 1);
          b.setMatrixAt(0, one);
          for (const o of [a, b]) { o.castShadow = true; kit.add(o); }
        }
      // and sprites (smoke, glows) with and without a picture
      kit.add(new THREE.Sprite(new THREE.SpriteMaterial({ map: px })), new THREE.Sprite(new THREE.SpriteMaterial({ map: px, transparent: true, depthWrite: false })));
      kit.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
      kit.position.copy(this.sun.target.position); kit.position.y -= 2; this.scene.add(kit);
      try { this.renderer.compile(this.scene, this.camera); this.renderer.render(this.scene, this.camera); } catch { /* not supported */ }
      this.scene.remove(kit); this.warmKit = kit;
    }
  }
  /** The drawing resolution right now (device pixels per CSS pixel). */
  pixelRatio() { return this.renderer.getPixelRatio(); }
  /** A point on the course at course distance S (any section), x across. */
  private posAtS(S: number, x: number) {
    const c = this.race.course, secs = c.sections;
    let i = secs.findIndex((s) => S < s.start + s.len + CORNER);
    if (i < 0) i = secs.length - 1;
    return c.pos(i, S - secs[i].start, x);
  }
  /** Where every pigeon flies this frame. */
  private updateFlock(dt: number, me: Runner) {
    const race = this.race, c = race.course, N = World.BIRDS;
    const aims: (Aim | null)[] = new Array(N).fill(null);
    const bursts: THREE.Vector3[] = [];
    let next = N - 1;
    // swarms over runners just caught (for a couple of seconds) and over anyone mobbed after bread crumbs
    const swarms = race.runners.filter((r) => (r.out && race.t - r.outAt < 2.4) || (!r.out && r.mob > 0)).slice(0, 3);
    for (const r of swarms) {
      const p = drawPos(race, r);
      const cnt = r.out ? 14 : 8;
      for (let j = 0; j < cnt && next >= 0; j++, next--) {
        const a = this.t * (1.8 + (j % 3) * 0.45) + j * 2.4, rad = 0.55 + (j % 4) * 0.3;
        aims[next] = { x: p.x + Math.cos(a) * rad, y: p.y + 0.5 + ((j * 0.37) % 1.8) + Math.sin(this.t * 3 + j) * 0.2 + r.y, z: p.z + Math.sin(a) * rad, yaw: -a };
      }
      if (Math.random() < dt * 7) bursts.push(new THREE.Vector3(p.x, p.y + 1.2 + r.y, p.z));
    }
    // pigeons pecking at bread crumbs on the roof
    for (const h of race.hazards) {
      if (h.kind !== "crumbs" || Math.abs(c.sections[h.sec].start + h.d - race.S(me)) > 60) continue;
      for (let j = 0; j < 3 && next >= 0; j++, next--) {
        const p = c.pos(h.sec, h.d + h.len * (0.2 + 0.3 * j), (h.lane ?? 0) * LANE_W + (j - 1) * 0.45);
        aims[next] = { x: p.x, y: p.y, z: p.z, yaw: this.t * 0.7 + j * 2.1, perch: true };
      }
    }
    // the main flock streams along the course behind its front (the chase line); when it is close to you,
    // the leading birds sweep past your shoulders so you can see it coming
    const gap = race.S(me) - race.chase;
    // how far the scouts have come forward (eases, so birds never flick between the flock and you)
    const want = me.out ? 0 : Math.max(0, Math.min(1, 1 - (gap - 2) / 12));
    this.scoutK += (want - this.scoutK) * Math.min(1, dt * 0.9);
    const pm = drawPos(race, me), mfx = -Math.sin(pm.yaw), mfz = -Math.cos(pm.yaw);
    for (let i = 0; i <= next; i++) {
      const h1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1, h2 = Math.abs(Math.sin(i * 78.233) * 12543.21) % 1;
      const back = Math.pow(h1, 1.4) * 14, x = ((i % 7) - 3) * 0.95 + Math.sin(this.t * 0.7 + i) * 0.5;
      const fp = this.posAtS(race.chase - back + Math.sin(this.t * 1.1 + i) * 0.6, x);
      const main: Aim = { x: fp.x, y: fp.y + 0.9 + h2 * 2.6 + Math.sin(this.t * 2.3 + i * 1.7) * 0.25, z: fp.z, yaw: fp.yaw };
      // the leading birds peel off one by one to sweep past your shoulders as the flock closes in
      const wgt = i < 10 ? Math.max(0, Math.min(1, this.scoutK * 10 - i)) : 0;
      if (wgt > 0) {
        const side = i % 2 ? 1 : -1, ahead = -1.5 + h1 * 4 + Math.sin(this.t * 1.3 + i) * 0.8, out = side * (1.1 + h2 * 1.3);
        const sx = pm.x + mfx * ahead + mfz * -out, sy = pm.y + 1.3 + h2 * 1.5 + Math.sin(this.t * 2.5 + i) * 0.25, sz = pm.z + mfz * ahead + mfx * out;
        main.x += (sx - main.x) * wgt; main.y += (sy - main.y) * wgt; main.z += (sz - main.z) * wgt;
        if (wgt > 0.5) main.yaw = pm.yaw + side * 0.25;
      }
      aims[i] = main;
    }
    this.flock.update(dt, aims, this.t, bursts);
  }
  /** Bread bags and water balloons in the air: the thing itself on its arc and a red ring where it will land. */
  private scoutK = 0;
  private vents: { ob: Section["obs"][number]; plume: THREE.Group }[] = [];
  private swings: { ob: Section["obs"][number]; bag: THREE.Group }[] = [];
  /** Down in the streets: cars parked along the kerbs and driving the roads, street trees and lamp posts, all on
   *  the same 32 m road grid the street texture draws (in world space, so it lines up across sections). */
  private streetLife(G: THREE.Group, s: Section, rnd: () => number) {
    const [dx, dz] = [[0, -1], [1, 0], [0, 1], [-1, 0]][s.h], [rx, rz] = [[1, 0], [0, 1], [-1, 0], [0, -1]][s.h];
    const local = (wx: number, wz: number) => { const vx = wx - s.x, vz = wz - s.z; return [vx * rx + vz * rz, vx * dx + vz * dz] as const; };
    const [cx, cz] = this.toWorld(s, 0, (s.len + CORNER) / 2);
    const Y = -32.1, paints = ["#d23b30", "#f2f2f2", "#2f63c4", "#1f2329", "#f2c230", "#7a8590", "#2e8f5a", "#e8742a"].map((c) => vivid(c));
    const g = this.geo;
    if (!g.carAll) {
      // one car as a single geometry: body white (tinted per car), glass and tyres dark
      const part = (geo: THREE.BufferGeometry, col: string) => {
        const n = geo.toNonIndexed(); n.deleteAttribute("uv");
        const c = new THREE.Color(col), arr = new Float32Array(n.getAttribute("position").count * 3);
        for (let i = 0; i < arr.length; i += 3) { arr[i] = c.r; arr[i + 1] = c.g; arr[i + 2] = c.b; }
        n.setAttribute("color", new THREE.BufferAttribute(arr, 3));
        return n;
      };
      const parts = [part(new THREE.BoxGeometry(1.8, 0.65, 4.2).translate(0, 0.55, 0), "#ffffff"), part(new THREE.BoxGeometry(1.6, 0.55, 2.1).translate(0, 1.12, 0.15), "#ffffff"), part(new THREE.BoxGeometry(1.64, 0.42, 1.9).translate(0, 1.12, 0.15), "#1d2733"), part(new THREE.BoxGeometry(1.84, 0.12, 0.08).translate(0, 0.62, -2.1), "#fff4c8")];
      for (const [tx, tz] of [[-0.8, 1.35], [0.8, 1.35], [-0.8, -1.35], [0.8, -1.35]]) parts.push(part(new THREE.CylinderGeometry(0.33, 0.33, 0.25, 10).rotateZ(Math.PI / 2).translate(tx, 0.33, tz), "#16181b"));
      g.carAll = mergeGeometries(parts)!;
      g.trunk = new THREE.CylinderGeometry(0.12, 0.16, 2.2, 6).translate(0, 1.1, 0);
      g.crown = new THREE.IcosahedronGeometry(1.5, 1).scale(1, 1.15, 1).translate(0, 3.2, 0);
      g.pole = new THREE.CylinderGeometry(0.07, 0.09, 4.2, 6).translate(0, 2.1, 0);
      g.lampHead = new THREE.BoxGeometry(0.5, 0.12, 0.25).translate(0, 4.2, 0);
    }
    const cars: [THREE.Matrix4, THREE.Color][] = [], trees: THREE.Matrix4[] = [], lamps: THREE.Matrix4[] = [];
    const q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
    const at = (wx: number, wz: number, yaw = 0) => { const [x, d] = local(wx, wz); q.setFromAxisAngle(up, yaw); return new THREE.Matrix4().compose(new THREE.Vector3(x, Y, -d), q, one); };
    const turn = s.h % 2 ? Math.PI / 2 : 0;
    const G0 = Math.floor((cx - 120) / 32), G1 = Math.ceil((cx + 120) / 32), H0 = Math.floor((cz - 120) / 32), H1 = Math.ceil((cz + 120) / 32);
    for (let i = G0; i <= G1; i++) for (let j = H0; j <= H1; j++) {
      if (rnd() < 0.45) cars.push([at(i * 32 + 16 + (rnd() < 0.5 ? -3.4 : 3.4), j * 32 + 4 + rnd() * 20, turn + (rnd() < 0.5 ? 0 : Math.PI)), paints[Math.floor(rnd() * 8)]]);
      if (rnd() < 0.45) cars.push([at(i * 32 + 4 + rnd() * 20, j * 32 + 16 + (rnd() < 0.5 ? -3.4 : 3.4), turn + Math.PI / 2 + (rnd() < 0.5 ? 0 : Math.PI)), paints[Math.floor(rnd() * 8)]]);
      // trees and lamps on the pavements at the block corners
      for (const [ox, oz] of [[9.2, 9.2], [22.8, 22.8], [9.2, 22.8]]) (rnd() < 0.6 ? trees : lamps).push(at(i * 32 + ox, j * 32 + oz));
    }
    const inst = (geo: THREE.BufferGeometry, m: THREE.Material, list: THREE.Matrix4[], cols?: THREE.Color[]) => {
      if (!list.length) return;
      const im = new THREE.InstancedMesh(geo, m, list.length);
      list.forEach((mx, k) => { im.setMatrixAt(k, mx); if (cols) im.setColorAt(k, cols[k]); });
      im.name = "street"; im.computeBoundingSphere(); G.add(im);
    };
    inst(g.carAll, this.mat("cars", () => new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.45, roughness: 0.35 })), cars.map((c) => c[0]), cars.map((c) => c[1]));
    inst(g.trunk, this.std("#5a4030", 0.9), trees);
    inst(g.crown, this.mat("leaf", () => new THREE.MeshStandardMaterial({ color: vivid("#4f8f3a"), roughness: 0.9, flatShading: true })), trees);
    inst(g.pole, this.std("#3d434b", 0.5, 0.5), lamps);
    inst(g.lampHead, this.std("#ffe9a8", 0.4, 0.3, "#ffd060", 0.5), lamps);
  }
  /** Harbour Docks: a rectangle of ground (section-local x across, d along) that nothing else stands on and no roof
   *  of the track is over; it is taken if so. */
  private claim(s: Section, x: number, d: number, w: number, l: number, pad = 1.2) {
    const pts: [number, number][] = [];
    for (const fx of [-0.5, -0.25, 0, 0.25, 0.5]) for (const fd of [0, 0.25, 0.5, 0.75, 1]) pts.push([x + fx * w, d + fd * l]);
    if (pts.some(([px, pd]) => this.onTrack(s.i, ...this.toWorld(s, px, pd), pad))) return false;
    const m = 0.8, fp = [[x - w / 2 - m, d - m], [x + w / 2 + m, d - m], [x + w / 2 + m, d + l + m], [x - w / 2 - m, d + l + m]].map(([a, b]) => this.toWorld(s, a, b));
    if (this.overlapsFoot(s.i, fp)) return false;
    if (!this.foot.has(s.i)) this.foot.set(s.i, []);
    this.foot.get(s.i)!.push(fp);
    return true;
  }
  /** Harbour Docks beyond the warehouses: the yard (Kenney's sheds, tanks, chimneys and water towers), gantry cranes
   *  on the quay edge and ships moored off it. */
  private harbourYard(G: THREE.Group, s: Section, rnd: () => number) {
    const half = ROOF_W / 2, Y = FLOOR;
    // the yard: blocks of containers in rows, 2–5 high (real terminals are mostly containers, nothing else)
    for (let dd = -6; dd < s.len + CORNER; dd += 16 + rnd() * 10)
      for (const side of [-1, 1]) {
        const w = 2.44 * (4 + Math.floor(rnd() * 5)), l = 12.2 * (2 + Math.floor(rnd() * 3)), n = 2 + Math.floor(rnd() * 4);
        const x = side * (half + 46 + w / 2 + rnd() * 5);
        if (Math.abs(x) + w / 2 > QUAY_X - 18) continue;
        if (!this.claim(s, x, dd, w, l)) continue;
        const N = new THREE.Group(); N.position.y = Y + n * STACK_H; N.name = "yard"; G.add(N);
        this.deep = n * STACK_H;
        this.stack(N, x - w / 2, x + w / 2, dd, dd + l, Math.floor(rnd() * 999));
        this.deep = 32;
      }
    // gantry cranes on the quay edge, their booms out over the water
    for (const side of [-1, 1]) {
      if (rnd() < 0.3 || s.len + CORNER < 22) continue;
      const dd = 4 + rnd() * (s.len + CORNER - 22), x = side * (QUAY_X - 8);
      if (this.claim(s, x, dd, 16, 18)) this.crane(G, x, dd + 9, side, rnd);
    }
    // ships moored alongside, bows either way (only where no other quay is: the water must really be water there)
    for (const side of [-1, 1]) {
      if (rnd() < 0.3) continue;
      const w = 30, l = 120 + Math.floor(rnd() * 3) * 20;
      const x = side * (QUAY_X + 4 + w / 2), dd = -20 + rnd() * Math.max(1, s.len + CORNER + 40 - l);
      if (!this.claim(s, x, dd, w, l, QUAY_X - half + 1)) continue;
      this.ship(G, x, dd, w, l, rnd() < 0.5 ? 1 : -1, rnd);
      for (const f of [0.15, 0.85]) this.box(G, 0.5, 0.5, 0.5, this.metal("#2e3236", 0.45, 0.8), x - side * (w / 2 + 2), Y + 0.3, -(dd + l * f), false);
    }
    // bollards along the quay edge
    for (const side of [-1, 1]) for (let dd = -60; dd < s.len + CORNER + 60; dd += 12) this.cyl(G, 0.28, 0.32, 0.7, 8, this.std("#2a2d31", 0.6, 0.4), side * (QUAY_X - 0.7), Y + 0.35, -dd);
  }
  /** A container ship moored alongside: a dark hull with its red boot-top at the waterline and a raked bow, hatch
   *  bays stacked with containers (one instanced mesh, the same scanned steel, painted per box), and the white
   *  accommodation block with its bridge and funnel aft. `dir` = which end the bow is (+1: far end). */
  private ship(G: THREE.Group, x: number, d0: number, w: number, l: number, dir: number, rnd: () => number) {
    const S = new THREE.Group(); S.position.set(x, SEA_Y, -(d0 + l / 2)); S.rotation.y = dir > 0 ? 0 : Math.PI; S.name = "ship"; G.add(S);
    // the hull and superstructure in the scanned painted plate (navy hull, red boot-top, white decks with rows of
    // windows), when the harbour kit is in
    const plate = harbourTex("roof");
    const hullM = plate ? this.mat("shipHull", () => paintTri(plate, "#1d2836", 0.046, 0.55, 0.3, 4)) : this.metal("#1d2836", 0.5, 0.35);
    const red = plate ? this.mat("shipBoot", () => paintTri(plate, "#7a2a24", 0.046, 0.6, 0.2, 4)) : this.metal("#7a2a24", 0.6, 0.2);
    const white = this.mat("shipWhite", () => {
      const t = canvasTex(256, 256, (c) => {
        c.fillStyle = "#e8e6e0"; c.fillRect(0, 0, 256, 256);
        for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(120,100,80,${Math.random() * 0.05})`; c.fillRect(Math.random() * 256, Math.random() * 256, 2, 6 + Math.random() * 20); }
        // one deck of windows per 64 px (a deck is 2.8 m), a window per 32 px
        for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 32) { c.fillStyle = "#26323d"; c.fillRect(x + 8, y + 22, 16, 18); c.fillStyle = "rgba(160,200,230,0.35)"; c.fillRect(x + 9, y + 23, 6, 8); }
        c.fillStyle = "rgba(0,0,0,0.12)"; for (let y = 0; y < 256; y += 64) c.fillRect(0, y + 60, 256, 4);
      });
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.5, metalness: 0.15 });
      m.onBeforeCompile = (sh) => {
        sh.vertexShader = sh.vertexShader.replace("#include <uv_vertex>", `#include <uv_vertex>
          vec3 bpN = normalize(mat3(modelMatrix) * normal); vec3 bpP = (modelMatrix * vec4(position, 1.0)).xyz; vec3 bpA = abs(bpN);
          #ifdef USE_MAP
          vMapUv = (bpA.x > bpA.z ? vec2(bpP.z, bpP.y) : vec2(bpP.x, bpP.y)) / 11.2;
          #endif`);
      };
      m.customProgramCacheKey = () => "shipWhite";
      return m;
    });
    const deck = this.metal("#5a3b30", 0.6, 0.3);
    const fb = 11, body = l - 22;
    this.box(S, w, fb + 3, body, hullM, 0, fb / 2 - 1.5, 11);
    this.box(S, w + 0.2, 1.4, body, red, 0, 0.1, 11);
    // the bow: a wedge narrowing forward, raked out above the water
    const bow = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, 22)]);
    const bg = new THREE.ExtrudeGeometry(bow, { depth: fb + 3, bevelEnabled: false });
    bg.rotateX(-Math.PI / 2); bg.translate(0, -1.5, 0);
    const bm = new THREE.Mesh(bg, hullM); bm.position.z = 11 - body / 2; bm.castShadow = true; S.add(bm);
    this.box(S, w - 1, 0.4, body, deck, 0, fb + 1.6, 11);
    // accommodation aft: white block, dark window band, bridge wings, funnel
    const az = 11 + body / 2 - 14;
    this.box(S, w - 6, 18, 12, white, 0, fb + 10.5, az);
    this.box(S, w - 5.8, 1.6, 12.2, this.metal("#1b2026", 0.2, 0.6), 0, fb + 17, az);
    this.box(S, w + 4, 1.2, 4, white, 0, fb + 18.4, az - 4);
    this.box(S, 4, 7, 5, this.metal("#a8392a", 0.45, 0.3), 0, fb + 22, az + 4);
    this.box(S, 4.1, 1.2, 5.1, this.metal("#e8e6e0", 0.45, 0.2), 0, fb + 23.6, az + 4, false);
    // radar mast on the bridge top, lifeboats in their davits either side
    this.cyl(S, 0.18, 0.25, 7, 8, this.metal("#e8e6e0", 0.45, 0.2), 0, fb + 22.5, az - 2);
    this.box(S, 3.2, 0.18, 0.4, this.metal("#2e3236", 0.4, 0.6), 0, fb + 25.2, az - 2, false);
    for (const sx of [-1, 1]) {
      this.box(S, 1.8, 1.5, 6, this.std("#f07a1e", 0.5), sx * (w / 2 - 2.6), fb + 8, az + 1);
      this.box(S, 1.9, 0.3, 6.2, this.std("#e9e5dc", 0.5), sx * (w / 2 - 2.6), fb + 8.8, az + 1, false);
    }
    // containers on deck: bays of stacks 3–6 high, a gap between bays for the lashing bridges
    const geo = this.geo.shipBox ??= tiledBox(2.42, STACK_H - 0.02, 12.1, [6.1, STACK_H], [2.44, 6.1], [2.44, STACK_H]);
    const m = this.boxMatsWhite(), mats = [m.side, m.side, m.top, m.top, m.end, m.end];
    const cols = Math.floor((w - 2) / 2.44), mats4: THREE.Matrix4[] = [], colours: THREE.Color[] = [];
    const q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
    for (let bz = 11 - body / 2 + 6; bz < az - 12; bz += 13) {
      const hgt = 3 + Math.floor(rnd() * 4);
      for (let c = 0; c < cols; c++) {
        const hc = Math.max(1, hgt - (c === 0 || c === cols - 1 ? 1 : 0) - (rnd() < 0.15 ? 1 : 0));
        for (let r = 0; r < hc; r++) {
          mats4.push(new THREE.Matrix4().compose(new THREE.Vector3(-w / 2 + 1 + 2.44 * (c + 0.5), fb + 1.8 + STACK_H * (r + 0.5), bz + 6.1), q, one));
          colours.push(new THREE.Color(BOX_PAINT[Math.floor(rnd() * BOX_PAINT.length)]));
        }
      }
    }
    const im = new THREE.InstancedMesh(geo, mats as unknown as THREE.Material, mats4.length);
    mats4.forEach((mm, i) => { im.setMatrixAt(i, mm); im.setColorAt(i, colours[i]); });
    im.castShadow = true; im.receiveShadow = true; im.computeBoundingSphere(); im.name = "ship_boxes";
    S.add(im);
  }
  /** A ship-to-shore gantry crane, 60 m tall, in scanned painted steel: four box-section legs braced in X on the quay
   *  rails with their bogies, the portal, a box-truss boom (top and bottom chords, verticals and diagonals) from the
   *  backreach out 52 m over the water with a walkway rail, the A-frame and its stays, a corrugated machinery house,
   *  the glazed operator's cab, red warning lights, and the trolley with its spreader (often holding a container). */
  private crane(G: THREE.Group, x: number, d: number, side: number, rnd: () => number) {
    const Y = FLOOR, blue = rnd() < 0.4;
    const plate = harbourTex("roof"), corr = harbourTex("rpaint");
    const pc = blue ? "#2f5f9a" : "#c9432f";
    const paint = plate ? this.mat(`crane${pc}`, () => paintTri(plate, pc, 0.046, 0.55, 0.35, 3)) : this.std(pc, 0.55, 0.35);
    const white = corr ? this.mat("craneHouse", () => paintTri(corr, "#e9e5dc", 0.079, 0.6, 0.25, 2.6)) : this.std("#ece6da", 0.6, 0.2);
    const trim = this.std("#ece6da", 0.6, 0.2), dark = this.metal("#34383d", 0.5, 0.7);
    const beam = (a: THREE.Vector3, b: THREE.Vector3, r: number, m: THREE.Material, shadow = true) => {
      const mesh = new THREE.Mesh(this.geo.unitBox ?? (this.geo.unitBox = new THREE.BoxGeometry(1, 1, 1)), m);
      mesh.scale.set(r, r, a.distanceTo(b));
      mesh.position.copy(a).add(b).multiplyScalar(0.5);
      mesh.lookAt(b);
      mesh.castShadow = shadow;
      G.add(mesh);
      return mesh;
    };
    const v = (ax: number, ay: number, ad: number) => new THREE.Vector3(x + side * ax, Y + ay, -(d + ad));
    // legs, bogies on the rails, and X bracing between each pair of legs (sea side and land side)
    for (const ax of [-7, 7]) for (const ad of [-8, 8]) {
      beam(v(ax, 1.6, ad), v(ax, 38, ad), 1.4, paint);
      this.box(G, 2.4, 1.6, 4.4, dark, x + side * ax, Y + 0.8, -(d + ad));
      for (const w of [-1.4, 1.4]) this.cyl(G, 0.45, 0.45, 0.4, 12, dark, x + side * ax, Y + 0.45, -(d + ad + w)).rotation.z = Math.PI / 2;
    }
    for (const ax of [-7, 7]) { beam(v(ax, 14, -8), v(ax, 36, 8), 0.5, paint); beam(v(ax, 14, 8), v(ax, 36, -8), 0.5, paint); beam(v(ax, 14, -8), v(ax, 14, 8), 0.9, paint); }
    // portal ties and the sill beams
    for (const ad of [-8, 8]) { beam(v(-7, 38, ad), v(7, 38, ad), 1.7, paint); beam(v(-7, 14, ad), v(7, 14, ad), 1, paint); }
    for (const ax of [-7, 7]) beam(v(ax, 38, -8), v(ax, 38, 8), 1.5, paint);
    // the boom: a box truss from the backreach (-24) to the tip (52), 2.2 m deep, chords on both sides
    const B0 = -24, B1 = 52, top = 43.4, bot = 41.2;
    for (const ad of [-2.2, 2.2]) {
      beam(v(B0, top, ad), v(B1, top, ad), 0.7, paint);
      beam(v(B0, bot, ad), v(B1, bot, ad), 1.0, paint);
      for (let ax = B0, k = 0; ax < B1; ax += 4, k++) {
        beam(v(ax, bot, ad), v(ax, top, ad), 0.28, paint, false);
        beam(v(ax, k % 2 ? bot : top, ad), v(ax + 4, k % 2 ? top : bot, ad), 0.24, paint, false);
      }
    }
    for (let ax = B0; ax <= B1; ax += 8) { beam(v(ax, top, -2.2), v(ax, top, 2.2), 0.3, paint, false); beam(v(ax, bot, -2.2), v(ax, bot, 2.2), 0.4, paint, false); }
    // walkway handrail along the top of the boom
    for (const ad of [-2.6, 2.6]) { beam(v(B0, top + 1.1, ad), v(B1, top + 1.1, ad), 0.07, trim, false); for (let ax = B0; ax <= B1; ax += 4) beam(v(ax, top + 0.35, ad), v(ax, top + 1.1, ad), 0.06, trim, false); }
    // the A-frame and its stays down to the boom tip and the backreach
    for (const ad of [-6, 6]) { beam(v(-6, 38, ad), v(0, 61, ad * 0.35), 1.1, paint); beam(v(6, 38, ad), v(0, 61, ad * 0.35), 1.1, paint); }
    beam(v(0, 61, -2.3), v(0, 61, 2.3), 1.2, paint);
    for (const ad of [-2.1, 2.1]) { beam(v(0, 61, ad), v(48, top + 0.4, ad), 0.4, trim); beam(v(0, 61, ad), v(-22, top + 0.4, ad), 0.4, trim); }
    // machinery house on the backreach (corrugated, with a darker roof and a door), the cab under the boom
    this.box(G, 11, 5.4, 7.6, white, x - side * 17, Y + top + 2.9, -d);
    this.box(G, 11.4, 0.35, 8, this.std("#7d8288", 0.6, 0.4), x - side * 17, Y + top + 5.75, -d, false);
    this.box(G, 1.2, 2.2, 0.08, dark, x - side * 13, Y + top + 1.3, -(d - 3.82), false);
    const cab = this.box(G, 3.2, 2.8, 3.4, trim, x + side * 20, Y + bot - 2.2, -(d + 2.9));
    cab.castShadow = true;
    this.box(G, 3.25, 1.3, 3.45, this.mat("cabGlass", () => new THREE.MeshStandardMaterial({ color: "#1d2a35", roughness: 0.08, metalness: 0.9 })), x + side * 20, Y + bot - 1.9, -(d + 2.9), false);
    // red warning lights on the A-frame top and the boom tip
    const red = this.mat("warnLight", () => new THREE.MeshStandardMaterial({ color: "#ff3b2a", emissive: "#ff2a1a", emissiveIntensity: 1.6 }));
    for (const p of [v(0, 62, 0), v(B1, top + 0.8, -2.2), v(B1, top + 0.8, 2.2)]) this.cyl(G, 0.3, 0.3, 0.4, 10, red, p.x, p.y, p.z);
    // trolley, wire ropes and the spreader (holding a container more often than not)
    const tx = 28 + rnd() * 18, drop = 6 + rnd() * 18;
    this.box(G, 4.4, 1.6, 5.6, dark, x + side * tx, Y + bot - 0.6, -d);
    for (const ad of [-1.4, -0.6, 0.6, 1.4]) beam(v(tx, bot - 1.2, ad), v(tx, bot - 1.2 - drop, ad * 0.8), 0.06, dark, false);
    this.box(G, 2.7, 0.5, 12.4, this.metal("#e2ad2c", 0.45, 0.4), x + side * tx, Y + bot - 1.4 - drop, -d);
    if (rnd() < 0.6) {
      const m = this.boxMats(Math.floor(rnd() * 1000));
      const c = new THREE.Mesh(tiledBox(2.44, STACK_H, 12.2, [6.1, STACK_H], [2.44, 6.1], [2.44, STACK_H], 1), [m.side, m.side, m.top, m.top, m.end, m.end]);
      c.position.set(x + side * tx, Y + bot - 1.65 - drop - STACK_H / 2, -d); c.castShadow = true; G.add(c);
    }
  }
  /** Harbour Docks down on the quay: stacked containers along the lanes (the same 32 m grid the quay texture draws,
   *  in world space so it lines up across sections) and tall floodlight masts at the corners. */
  private containerLife(G: THREE.Group, s: Section, rnd: () => number) {
    const [dx, dz] = [[0, -1], [1, 0], [0, 1], [-1, 0]][s.h], [rx, rz] = [[1, 0], [0, 1], [-1, 0], [0, -1]][s.h];
    const local = (wx: number, wz: number) => { const vx = wx - s.x, vz = wz - s.z; return [vx * rx + vz * rz, vx * dx + vz * dz] as const; };
    const [cx, cz] = this.toWorld(s, 0, (s.len + CORNER) / 2);
    const Y = FLOOR, g = this.geo;
    if (!g.box20) {
      g.box20 = tiledBox(2.44, STACK_H, 6.1, [6.1, STACK_H], [2.44, 6.1], [2.44, STACK_H]).translate(0, STACK_H / 2, 0);
      // a 30 m floodlight mast: tapered pole, a service platform with its rail, and a bank of six lamps tilted down
      g.mast = mergeGeometries([
        new THREE.CylinderGeometry(0.22, 0.42, 30, 10).translate(0, 15, 0),
        new THREE.CylinderGeometry(1.5, 1.5, 0.12, 14).translate(0, 29.2, 0),
        new THREE.CylinderGeometry(1.5, 1.5, 0.05, 14, 1, true).translate(0, 30.1, 0),
        new THREE.BoxGeometry(3.4, 0.14, 0.14).translate(0, 30.4, 0.3), new THREE.BoxGeometry(3.4, 0.14, 0.14).translate(0, 31.4, 0.3),
      ].map((x) => x.index ? x.toNonIndexed() : x))!;
      const lamps: THREE.BufferGeometry[] = [];
      for (let k = 0; k < 6; k++) lamps.push(new THREE.BoxGeometry(0.9, 0.6, 0.35).rotateX(0.5).translate(-1.15 + (k % 3) * 1.15, 30.55 + Math.floor(k / 3) * 0.95, 0.55));
      g.mastHead = mergeGeometries(lamps.map((x) => x.toNonIndexed()))!;
    }
    const tex = this.mat("container", () => {
      const t = canvasTex(256, 128, (c) => {
        c.fillStyle = "#ffffff"; c.fillRect(0, 0, 256, 128);
        for (let x = 0; x < 256; x += 8) { c.fillStyle = "rgba(0,0,0,0.16)"; c.fillRect(x + 4, 0, 3, 128); c.fillStyle = "rgba(255,255,255,0.5)"; c.fillRect(x, 0, 2, 128); }
        c.fillStyle = "rgba(0,0,0,0.3)"; c.fillRect(0, 0, 256, 6); c.fillRect(0, 122, 256, 6);
        const gr = c.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, "rgba(90,50,30,0)"); gr.addColorStop(1, "rgba(90,50,30,0.25)");
        c.fillStyle = gr; c.fillRect(0, 0, 256, 128);
      });
      return new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, metalness: 0.25 });
    });
    const cols = BOX_PAINT.map((c) => new THREE.Color(c));
    // the same scanned steel as the track's containers, white here and painted per box by the instance colour
    const w = this.boxMats(-1).side ? (() => { const m = this.boxMatsWhite(); return [m.side, m.side, m.top, m.top, m.end, m.end]; })() : tex;
    const boxes: [THREE.Matrix4, THREE.Color][] = [], masts: THREE.Matrix4[] = [];
    const q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
    const turn = s.h % 2 ? Math.PI / 2 : 0;
    const G0 = Math.floor((cx - 90) / 32), G1 = Math.ceil((cx + 90) / 32), H0 = Math.floor((cz - 90) / 32), H1 = Math.ceil((cz + 90) / 32);
    const free = (x: number, d: number, r: number) => {
      if (Math.abs(x) > QUAY_X - 18) return false;
      if (this.onTrack(s.i, ...this.toWorld(s, x, d), r + 1)) return false;
      const fp = [[x - r, d - r], [x + r, d - r], [x + r, d + r], [x - r, d + r]].map(([a, b]) => this.toWorld(s, a, b));
      return !this.overlapsFoot(s.i, fp);
    };
    const stack = (wx: number, wz: number, yaw: number) => {
      const [x, d] = local(wx, wz);
      if (!free(x, d, 3.4)) return;
      const n = 1 + Math.floor(rnd() * 3.4);
      q.setFromAxisAngle(up, yaw);
      for (let k = 0; k < n; k++) boxes.push([new THREE.Matrix4().compose(new THREE.Vector3(x, Y + k * 2.6, -d), q, one), cols[Math.floor(rnd() * cols.length)]]);
    };
    for (let i = G0; i <= G1; i++) for (let j = H0; j <= H1; j++) {
      // container rows along both lanes of the block, leaving the middle of the lane for the trucks
      for (const off of [-3.2, 3.2]) for (let t = 3; t < 29; t += 6.6) {
        if (rnd() < 0.55) stack(i * 32 + 16 + off, j * 32 + t, turn);
        if (rnd() < 0.55) stack(i * 32 + t, j * 32 + 16 + off, turn + Math.PI / 2);
      }
      const [mx, md] = local(i * 32 + 9, j * 32 + 9);
      if (free(mx, md, 1)) { q.setFromAxisAngle(up, mx > 0 ? -Math.PI / 2 : Math.PI / 2); masts.push(new THREE.Matrix4().compose(new THREE.Vector3(mx, Y, -md), q, one)); }
    }
    const inst = (geo: THREE.BufferGeometry, m: THREE.Material, list: THREE.Matrix4[], c?: THREE.Color[]) => {
      if (!list.length) return;
      const im = new THREE.InstancedMesh(geo, m, list.length);
      list.forEach((mx, k) => { im.setMatrixAt(k, mx); if (c) im.setColorAt(k, c[k]); });
      im.name = "street"; im.castShadow = true; im.receiveShadow = true; im.computeBoundingSphere(); G.add(im);
    };
    inst(g.box20, w as unknown as THREE.Material, boxes.map((b) => b[0]), boxes.map((b) => b[1]));
    inst(g.mast, this.metal("#8e959c", 0.4, 0.8), masts);
    inst(g.mastHead, this.std("#fff6dc", 0.3, 0.2, "#ffe7b0", 0.9), masts);
  }
  private rollers: { ob: Section["obs"][number]; m: THREE.Object3D; x: number; y?: number }[] = [];
  private turbines: { ob: Section["obs"][number]; cowl: THREE.Object3D; arm: THREE.Object3D }[] = [];
  private pallets: { ob: Section["obs"][number]; load: THREE.Object3D }[] = [];
  private boards: { ob: Section["obs"][number]; door: THREE.Object3D; side: number }[] = [];
  /** An oil drum, barrel-sized (origin at its centre): ribbed, in worn paint with rust coming through (or all
 *  rust), with lids and bungs. */
  private drumMesh(P: THREE.Object3D, k: number) {
    const rs = envTex("rust"), ps = envTex("paint");
    const paints = ["#3f7fe0", "#e04a3a", "#f0b020"];
    const m = this.mat("drum" + k, () => k === 3
      ? (rs ? texMat(rs, 0.9, "#ffffff", THREE.FrontSide, 0.3) : new THREE.MeshStandardMaterial({ color: "#8a5a3a" }))
      : ps ? Object.assign(texMat(ps, 0.9, paints[k], THREE.FrontSide, 0.25), {}) : new THREE.MeshStandardMaterial({ color: vivid(paints[k]), roughness: 0.45, metalness: 0.3 }));
    if (ps && k !== 3) (m as THREE.MeshStandardMaterial).normalScale.set(0.7, 0.7);
    const D = new THREE.Group(); P.add(D);
    const body = new THREE.Group(); body.position.y = -DRUM_H / 2; D.add(body);
    this.cyl(body, DRUM_R, DRUM_R, DRUM_H, 24, m, 0, DRUM_H / 2, 0);
    for (const f of [0.03, 0.34, 0.66, 0.97]) this.cyl(body, DRUM_R + 0.022, DRUM_R + 0.022, 0.05, 24, m, 0, f * DRUM_H, 0);
    const lidM = this.std("#3d434b", 0.5, 0.5);
    for (const ly of [DRUM_H + 0.001, -0.001]) {
      const lid = new THREE.Mesh(this.geo.drumLid ?? (this.geo.drumLid = new THREE.CircleGeometry(DRUM_R - 0.02, 24)), lidM);
      lid.rotation.x = ly > 0 ? -Math.PI / 2 : Math.PI / 2; lid.position.y = ly; body.add(lid);
    }
    this.cyl(body, 0.06, 0.06, 0.04, 10, lidM, DRUM_R * 0.55, DRUM_H + 0.02, 0);
    return D;
  }
  /** Smoke from chimney pots: soft puffs that rise, swell, drift and fade, on a loop. */
  private smokes: { s: THREE.Sprite; ph: number; y0: number }[] = [];
  private smoke(P: THREE.Object3D, x: number, y: number, z: number) {
    const tex = this.geo.smokeTex as unknown as THREE.Texture ?? null;
    const t = tex ?? canvasTex(64, 64, (g) => {
      const r = g.createRadialGradient(32, 32, 2, 32, 32, 31);
      r.addColorStop(0, "rgba(255,255,255,0.9)"); r.addColorStop(0.5, "rgba(255,255,255,0.45)"); r.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = r; g.fillRect(0, 0, 64, 64);
    });
    (this.geo as Record<string, unknown>).smokeTex = t;
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color: "#d8d4cf", transparent: true, depthWrite: false, opacity: 0 }));
      sp.position.set(x, y, z);
      P.add(sp);
      this.smokes.push({ s: sp, ph: i / 6 + Math.random() * 0.05, y0: y });
    }
  }
  /** Laundry that moves in the breeze: every sheet's vertices ripple, more at the free bottom edge. */
  private sheets: { m: THREE.Mesh; base: Float32Array; h: number; ph: number }[] = [];
  private throwMeshes = new Map<Throw, { ball: THREE.Object3D; ring: THREE.Mesh }>();
  private updateThrows(dt: number) {
    void dt;
    const race = this.race, c = race.course;
    for (const th of race.throws) {
      let m = this.throwMeshes.get(th);
      if (!m) {
        const ball = th.kind === "bread" ? this.breadMesh(0.55) : this.balloonMesh(0.55);
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.85, 32), new THREE.MeshBasicMaterial({ color: "#ff3b3b", transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
        ring.rotation.x = -Math.PI / 2;
        this.scene.add(ball, ring);
        m = { ball, ring };
        this.throwMeshes.set(th, m);
      }
      const q = Math.min(1, (race.t - th.t0) / (th.t1 - th.t0));
      const a = c.pos(th.sec, th.fromD, th.fromX), b = c.pos(th.sec, th.d, th.lane * LANE_W);
      const peak = th.kind === "bread" ? 3.6 : 1.4;
      m.ball.position.set(a.x + (b.x - a.x) * q, a.y + (b.y - a.y) * q + 1.4 + (0.2 - 1.4) * q + peak * 4 * q * (1 - q), a.z + (b.z - a.z) * q);
      m.ball.rotation.set(this.t * 7, this.t * 5, 0);
      m.ring.position.set(b.x, b.y + 0.05, b.z);
      m.ring.scale.setScalar(1.25 - q * 0.45 + Math.sin(this.t * 18) * 0.05);
      (m.ring.material as THREE.MeshBasicMaterial).opacity = 0.45 + q * 0.45;
    }
    for (const [th, m] of this.throwMeshes) {
      if (race.throws.includes(th)) continue;
      // landed: a splash of water, or a puff of crumbs
      const b = c.pos(th.sec, th.d, th.lane * LANE_W);
      if (th.kind === "balloon") { this.puff(b.x, b.y + 0.25, b.z, "#5fc8ff"); this.puff(b.x, b.y + 0.6, b.z, "#ffffff"); }
      else this.puff(b.x, b.y + 0.2, b.z, "#e8c27a");
      this.scene.remove(m.ball, m.ring);
      this.throwMeshes.delete(th);
    }
  }
  private breadMesh(s: number) {
    const G = new THREE.Group();
    // a brown paper bag, top twisted shut, with a loaf sticking out
    const bag = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.42, 8), new THREE.MeshStandardMaterial({ color: "#c9a06a", roughness: 0.9, flatShading: true }));
    G.add(bag);
    const twist = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.16, 8), bag.material); twist.position.y = 0.27; twist.rotation.x = Math.PI; G.add(twist);
    const loaf = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.22, 4, 8), new THREE.MeshStandardMaterial({ color: "#e0a54f", roughness: 0.6 }));
    loaf.position.set(0.1, 0.25, 0); loaf.rotation.z = -0.5; G.add(loaf);
    for (let i = 0; i < 5; i++) { const cr = new THREE.Mesh(new THREE.IcosahedronGeometry(0.035, 0), loaf.material); cr.position.set(Math.sin(i * 2.3) * 0.22, -0.1 + i * 0.07, Math.cos(i * 2.3) * 0.22); G.add(cr); }
    G.scale.setScalar(s / 0.55);
    G.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
    return G;
  }
  private balloonMesh(s: number) {
    const G = new THREE.Group();
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), new THREE.MeshStandardMaterial({ color: "#3fb6ff", emissive: "#1a6fd0", emissiveIntensity: 0.25, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.92 }));
    ball.scale.y = 1.15;
    G.add(ball);
    const knot = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.08, 8), ball.material); knot.position.y = -0.3; knot.rotation.x = Math.PI; G.add(knot);
    const shine = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffffff" })); shine.position.set(-0.09, 0.12, 0.17); G.add(shine);
    G.scale.setScalar(s / 0.55);
    G.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
    return G;
  }
  /** Screen position of a runner's head, for its name tag. */
  project(r: Runner, w: number, h: number): [number, number, boolean] {
    const p = drawPos(this.race, r);
    const v = new THREE.Vector3(p.x, p.y + 2.5 + r.y, p.z).project(this.camera);
    return [((v.x + 1) / 2) * w, ((1 - v.y) / 2) * h, v.z < 1 && v.z > -1];
  }
  dispose() {
    releaseGL(this.renderer);
  }
}

/** Where a runner is drawn: falling ones stay where they fell until they climb back up. */
/** Zipline cables run this high over the roof (the gantries are built to it), and the trolley's bar hangs this far under the cable. */
const ZIP_H = 2.55, BAR_DROP = 0.42;
let trolleyM: { steel: THREE.MeshStandardMaterial; yel: THREE.MeshStandardMaterial; grip: THREE.MeshStandardMaterial } | null = null;
const trolleyMats = () => trolleyM ??= {
  steel: new THREE.MeshStandardMaterial({ color: "#3d434b", metalness: 0.6, roughness: 0.4 }),
  yel: new THREE.MeshStandardMaterial({ color: "#ffcf3a", metalness: 0.2, roughness: 0.5 }),
  grip: new THREE.MeshStandardMaterial({ color: "#1c1d21", roughness: 0.8 }),
};
export function drawPos(race: Race, r: Runner) {
  if (r.fall > 0 && r.fallFrom && 2.0 - r.fall < 1.0) return race.course.pos(r.fallFrom.sec, r.fallFrom.d, r.fallFrom.x);
  return race.course.pos(r.sec, r.d + (r.visD ?? 0), r.x + (r.visX ?? 0), r.straight);
}

export type Show = { mode: "menu" | "shop" | "lobby"; seats: boolean[]; teams: boolean; narrow: boolean; spin: number };
/**
 * Where seat i stands in the lobby: [across the roof, along it]. Wide screens: one row of 8 (pairs close together
 * for teams); upright phones: two rows of 4 (seats 0–3 at the back, 4–7 in front).
 */
export function lobbySpot(i: number, teams: boolean, narrow: boolean): [number, number] {
  if (narrow) {
    const row = i < 4 ? 0 : 1, k = i % 4;
    const xs = teams ? [-2.65, -1.6, 1.6, 2.65] : [-2.6, -0.87, 0.87, 2.6];
    // the front row is nearer the camera, so it's drawn wider: pull it in to keep it on screen
    return [-xs[k] * (row ? 0.68 : 1), row ? 2.8 : -2.6];
  }
  // kept off the walls; teams: partners 0.62 m apart, a clear 1.1 m between teams (solo: evenly spread)
  const xs = teams ? [-2.72, -2.1, -1.13, -0.51, 0.51, 1.13, 2.1, 2.72] : [-2.66, -1.9, -1.14, -0.38, 0.38, 1.14, 1.9, 2.66];
  return [-xs[i], 0];
}
export type RunnerMesh = { root: THREE.Group; update: (dt: number, w: World) => void };

const SKINS = ["#f0c29b", "#c98d63", "#8d5a3b", "#e8b48f", "#b97a55", "#f2d0b0", "#a8714d", "#d9a07a"];
// denim washes: raw indigo, mid, light, black, grey, dark, stone, deep navy
const JOGGERS = ["#2c3e66", "#4a6fa5", "#7c9cc9", "#25272d", "#585d66", "#34507e", "#5f84b8", "#1e2a44"];
const HAIR = ["#3b2a22", "#1c1410", "#5a3220", "#2a1a12", "#7a4a26", "#141414", "#4a2d1c", "#b0703a"];

/**
 * The run as a gait, not a loop of poses: each foot lands ahead of the hip, stays planted on the roof while the
 * body passes over it (moving back exactly as fast as the runner moves forward, so nothing slides), peels off
 * heel first and pushes off the toes, then swings through: heel up behind, knee driven forward, shin reaching
 * out, down onto the next step. Hip and knee come from where the ankle is (two-bone IK), the foot bone keeps the
 * sole flat on the ground and rolls onto the toes at push-off.
 */
export type Gait = { s: number; D: number; Z0: number; k: number; bx: number };
export function gaitFor(speed: number): Gait {
  const k = Math.max(0, Math.min(1, (speed - 5) / 8));
  // stance share of the cycle shrinks and the ground stride lengthens as the runner speeds up (jog → sprint)
  return { s: 0.32 - 0.1 * k, D: 0.85 + 0.2 * k, Z0: 0.4, k, bx: -(0.17 + 0.1 * k) };
}
/** Steps per second follow from the speed: one stance covers D metres of roof. */
export const cycleHz = (speed: number, g: Gait) => Math.max(1.1, Math.min(3.4, (speed * g.s) / g.D));
export const gaitBob = (u: number, g: Gait) => -0.085 - 0.035 * Math.cos((((u - g.s / 2 + 1) % 0.5) / 0.5) * Math.PI * 2);
const LT = Math.hypot(JOINTS.knee[0] - JOINTS.hip[0], JOINTS.hip[1] - JOINTS.knee[1]);
const LS = Math.hypot(JOINTS.ankle[0] - JOINTS.knee[0], JOINTS.knee[1] - JOINTS.ankle[1]);
const ANK = JOINTS.ankle[1];
const smooth = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
/** Getting up off your back: key poses (body lean bx / height by, chest tx, legs, arms) and how long it takes. */
type Pose = Record<"bx" | "by" | "byaw" | "tx" | "lL" | "lR" | "kL" | "kR" | "aL" | "aR" | "eL" | "eR" | "azL" | "azR", number>;
const GETUP = 0.85;
const STAND: Pose = { bx: -0.1, by: 0, byaw: 0, tx: -0.2, lL: 0, lR: 0, kL: -0.1, kR: -0.1, aL: 0, aR: 0, eL: 0.6, eR: 0.6, azL: -0.1, azR: 0.1 };
const LIE: Pose = { bx: 1.45, by: 0.2, byaw: 0, tx: 0.1, lL: 0.35, lR: 0.15, kL: -0.3, kR: -0.2, aL: -1.9, aR: -1.6, eL: 0.3, eR: 0.3, azL: -0.9, azR: 0.9 };
// sitting up: hips on the roof, knees bent with the feet flat, chest curled forward, hands pushing behind
const SIT: Pose = { bx: 0.35, by: -0.78, byaw: 0, tx: -0.55, lL: 1.1, lR: 1.15, kL: -1.7, kR: -1.6, aL: -0.9, aR: -0.85, eL: 0.2, eR: 0.2, azL: -0.3, azR: 0.3 };
// turned onto the left knee (shin flat behind), right foot planted in front, right hand on the knee, left on the roof
const KNEEL: Pose = { bx: -0.25, by: -0.41, byaw: 0.35, tx: -0.35, lL: 0.25, lR: 1.45, kL: -1.75, kR: -1.6, aL: 0.45, aR: 0.9, eL: 0.3, eR: 1.0, azL: -0.2, azR: 0.1 };
// pushing up through the front leg, already leaning into the run
const RISE: Pose = { bx: -0.22, by: -0.12, byaw: 0.08, tx: -0.3, lL: 0.45, lR: 0.85, kL: -0.9, kR: -0.8, aL: 0.4, aR: -0.3, eL: 1.2, eR: 1.2, azL: -0.1, azR: 0.1 };
const blendPose = (a: Pose, b: Pose, t: number) => Object.fromEntries((Object.keys(a) as (keyof Pose)[]).map((k) => [k, a[k] + (b[k] - a[k]) * t])) as Pose;
/** Where the ankle is (forward of the hip, height above the roof) and how the foot is pitched (− = toes down). */
function footAt(u: number, g: Gait): [number, number, number] {
  const lift = 0.85, TF = 0.27, TD = ANK; // toe: 0.27 m ahead of the ankle, on the sole
  /** Ankle position with the foot rolled onto its toe (toe fixed at toeF on the roof), pitched −b. */
  const roll = (toeF: number, b: number): [number, number, number] => {
    const c = Math.cos(-b), sn = Math.sin(-b);
    return [toeF - (TF * c + TD * sn), -(TF * sn - TD * c), -b];
  };
  if (u < g.s) {
    // planted: the sole stays put on the roof (moving back past the hip at running speed), then the heel
    // peels up and the foot rolls over the toe, which doesn't move
    const q = u / g.s;
    return roll(g.Z0 - g.D * q + TF, lift * smooth((q - 0.5) / 0.5));
  }
  const v = (u - g.s) / (1 - g.s), k = g.k;
  const off = roll(g.Z0 - g.D + TF, lift);
  // just before landing the foot sweeps back at the speed of the roof under it, so it touches down without a skid
  const sweep = (g.D * (1 - g.s)) / g.s;
  const land = (w: number): [number, number, number] => [g.Z0 + (1 - w) * sweep, ANK + ((1 - w) / 0.06) * 0.03, 0.04 * (1 - w) / 0.06];
  const P: [number, number, number][] = [
    off,
    [off[0] - 0.08, 0.48 + 0.1 * k, -0.7],
    [-0.36, 0.58 + 0.2 * k, -0.45],
    [0.06 + 0.06 * k, 0.52 + 0.1 * k, -0.1],
    [g.Z0 + 0.16, 0.3, 0.12],
    land(0.94),
  ];
  if (v >= 0.94) return land(v);
  const x = (v / 0.94) * (P.length - 1), n = P.length - 1, i = Math.min(n - 1, Math.floor(x)), t = x - i;
  const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = i + 2 <= n ? P[i + 2] : land(1);
  const cr = (p0: number, p1: number, p2: number, p3: number) => 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
  return [cr(a[0], b[0], c[0], d[0]), cr(a[1], b[1], c[1], d[1]), cr(a[2], b[2], c[2], d[2])];
}
/** Hip swing, knee fold and foot pitch (bone rotations) that put this leg's ankle where footAt says. */
export function legIK(u: number, g: Gait, by: number): [number, number, number] {
  const [f, y, pitch] = footAt(u, g);
  // the foot target is measured from the hip, which carries the whole body's lean
  const hy = by + JOINTS.hips[1] * Math.cos(g.bx);
  const dF = f, dY = hy - y;
  const dist = Math.max(0.25, Math.min(LT + LS - 0.002, Math.hypot(dF, dY)));
  const a = Math.atan2(dF, dY);
  const thigh = a + Math.acos(Math.max(-1, Math.min(1, (LT * LT + dist * dist - LS * LS) / (2 * LT * dist))));
  const knee = -(Math.PI - Math.acos(Math.max(-1, Math.min(1, (LT * LT + LS * LS - dist * dist) / (2 * LT * LS)))));
  const lb = thigh - g.bx;
  return [lb, knee, pitch - g.bx - lb - knee];
}

const NO_IK: [number, number, number] = [0, 0, 0];
function makeRunnerMesh(r: Runner, w: World): RunnerMesh {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  // the skeleton, at the joints of the runner model (bones instead of plain groups, so its skinned body follows
  // the poses below); every bone rests unrotated, so a pose is just rotations from standing straight
  const bone = (parent: THREE.Object3D, x: number, y: number, z = 0) => { const b = new THREE.Bone(); b.position.set(x, y, z); parent.add(b); return b; };
  const Jt = JOINTS;
  const hips = bone(body, 0, Jt.hips[1]);
  const torso = bone(hips, 0, 0);
  const head = bone(torso, 0, Jt.neck[1] - Jt.hips[1]);
  const aL = bone(torso, -Jt.shoulder[0], Jt.shoulder[1] - Jt.hips[1]), eL = bone(aL, -(Jt.elbow[0] - Jt.shoulder[0]), Jt.elbow[1] - Jt.shoulder[1]);
  const aR = bone(torso, Jt.shoulder[0], Jt.shoulder[1] - Jt.hips[1]), eR = bone(aR, Jt.elbow[0] - Jt.shoulder[0], Jt.elbow[1] - Jt.shoulder[1]);
  const lL = bone(hips, -Jt.hip[0], Jt.hip[1] - Jt.hips[1]), kL = bone(lL, -(Jt.knee[0] - Jt.hip[0]), Jt.knee[1] - Jt.hip[1]);
  const lR = bone(hips, Jt.hip[0], Jt.hip[1] - Jt.hips[1]), kR = bone(lR, Jt.knee[0] - Jt.hip[0], Jt.knee[1] - Jt.hip[1]);
  const fL = bone(kL, -(Jt.ankle[0] - Jt.knee[0]), Jt.ankle[1] - Jt.knee[1]), fR = bone(kR, Jt.ankle[0] - Jt.knee[0], Jt.ankle[1] - Jt.knee[1]);
  root.updateMatrixWorld(true);
  const base = runnerModel();
  const paint = (hoodie: string) => coloredModel(base!, {
    skin: SKINS[r.id % SKINS.length], hoodie, joggers: JOGGERS[r.id % JOGGERS.length], hair: HAIR[r.id % HAIR.length], shoes: r.id === w.you ? w.look.shoes : "#f4f4f4", laces: r.id === w.you && w.look.shoes !== "#f4f4f4" ? "#f4f4f4" : hoodie,
    mask: bandanaFor(r.id, hoodie),
  });
  const paintKey = () => r.color + (r.id === w.you ? w.look.shoes : "");
  let painted = paintKey();
  let skinned: THREE.SkinnedMesh | null = null;
  /** Dissolve while right in front of the chase camera (someone close behind you); never your own runner. */
  let fade = 0;
  // the motion-captured runner when its file has loaded (the procedural body below is the fallback)
  const shoeOf = () => (r.id === w.you ? w.look.shoes : "#f4f4f4");
  // which character: yours from Looks; online the one each person picked (`chars`), otherwise boy / girl by seat
  const charOf = (): Char => (r.id === w.you ? w.look.char ?? "boy" : w.chars[r.id] === "g" ? "girl" : w.chars[r.id] === "b" ? "boy" : r.id % 2 ? "girl" : "boy");
  const buildMc = () => {
    const b = makeMocapBody(r.color, shoeOf(), (m) => fadeable(m), charOf());
    if (b) {
      body.add(b.object);
      const fadeU = (b.mesh.material as THREE.Material).userData.fade ??= { value: 0 };
      b.mesh.onBeforeRender = () => { (fadeU as { value: number }).value = fade; };
    }
    return b;
  };
  let mc = buildMc();
  let mcAnim = -1, mcSlide = 0, mcVy = 0, mcAcc = 0, mcTick = false;
  /** Swap the body when the character changes (picked in Looks) or the wanted one has finished loading. */
  const checkChar = () => {
    if (!mc) return;
    const want = charOf();
    if (want === mc.char || !mocapReady(want)) return;
    body.remove(mc.object);
    (mc.mesh.material as THREE.Material).dispose();
    mc = buildMc();
    mcAnim = -1;
  };
  if (base && !mc) {
    const mesh = new THREE.SkinnedMesh(paint(r.color), w.mat(`runnermodel${r.id}`, () => clothMaterial(envTex("fabric"), envTex("denim"))));
    skinned = mesh;
    const fadeU = ((mesh.material as THREE.Material).userData.fade ??= { value: 0 }) as { value: number };
    mesh.onBeforeRender = () => { fadeU.value = fade; };
    mesh.castShadow = true;
    mesh.frustumCulled = false;
    body.add(mesh);
    mesh.bind(new THREE.Skeleton([hips, torso, head, aL, eL, aR, eR, lL, kL, lR, kR, fL, fR]));
    // eyes above the mask: white, a dark iris looking ahead and a tiny glint
    const white = w.mat("eyewhite", () => new THREE.MeshStandardMaterial({ color: "#f7f4ee", roughness: 0.35 }));
    const iris = w.mat("eyeiris", () => new THREE.MeshStandardMaterial({ color: "#2a1d16", roughness: 0.2 }));
    const glint = w.mat("eyeglint", () => new THREE.MeshBasicMaterial({ color: "#ffffff" }));
    for (const sx of [-1, 1]) {
      const e = new THREE.Mesh(w.geo.eye ?? (w.geo.eye = new THREE.SphereGeometry(0.021, 14, 10)), white);
      e.scale.set(1, 1.18, 0.7);
      e.position.set(sx * EYES.x, EYES.y - Jt.neck[1], EYES.z);
      const ir = new THREE.Mesh(w.geo.iris ?? (w.geo.iris = new THREE.SphereGeometry(0.013, 12, 8)), iris);
      ir.position.set(0, -0.002, -0.017); e.add(ir);
      const gl = new THREE.Mesh(w.geo.glint ?? (w.geo.glint = new THREE.SphereGeometry(0.0045, 6, 4)), glint);
      gl.position.set(0.005, 0.006, -0.026); e.add(gl);
      head.add(e);
    }
  }
  // shield bubble and trap net
  // (a smooth, faint bubble standing on the roof: the old faceted one sank into the floor and read as a pale blob round
  // the runner, Shoaib 2 Dec 2026)
  const bubble = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshStandardMaterial({ color: "#9feaff", emissive: "#33c9ff", emissiveIntensity: 0.35, transparent: true, opacity: 0.12, depthWrite: false }));
  bubble.scale.set(0.72, 1.02, 0.72);
  bubble.position.y = 1.04;
  bubble.castShadow = false;
  root.add(bubble);
  const net = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.0, 1)), new THREE.LineBasicMaterial({ color: "#efe3c8" }));
  net.position.y = 1.0;
  net.scale.set(0.85, 1.05, 0.85);
  root.add(net);
  const gooM = new THREE.MeshStandardMaterial({ color: "#5ed12f", roughness: 0.15, emissive: "#2e7d12", emissiveIntensity: 0.3 });
  const goo = new THREE.Group();
  for (const sx of [-0.14, 0.14]) for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1 + k * 0.03, 1), gooM); b.position.set(sx + (k - 1) * 0.06, 0.08 + k * 0.05, (k - 1) * 0.08); goo.add(b); }
  root.add(goo);
  const trail = new THREE.Group();
  for (let k = 0; k < 4; k++) {
    const st = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 2.4), new THREE.MeshBasicMaterial({ color: k % 2 ? "#ffd23a" : "#ffffff", transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide }));
    st.rotation.x = Math.PI / 2;
    st.position.set(-0.3 + k * 0.2, 0.6 + (k % 2) * 0.6, 1.5);
    trail.add(st);
  }
  root.add(trail);
  // a thin ring at the feet (it was thick and bright enough to read as a coloured blob under the runner from the chase camera)
  const aura = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.022, 6, 40), new THREE.MeshBasicMaterial({ color: "#ff7aa8", transparent: true, opacity: 0.55, depthWrite: false }));
  aura.rotation.x = Math.PI / 2;
  aura.position.y = 0.05;
  root.add(aura);
  const grabRing = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.03, 6, 40), new THREE.MeshBasicMaterial({ color: "#ff6b2c", transparent: true, opacity: 0.75, depthWrite: false }));
  grabRing.rotation.x = Math.PI / 2;
  grabRing.position.y = 0.06;
  root.add(grabRing);
  // the zipline trolley this runner rides: a pulley block on the cable, two straps and the handlebar the hands hold
  // (the body is moved so the palms sit on the bar; Shoaib, 17 Nov 2026: hands holding thin air)
  const trolley = new THREE.Group();
  {
    const m = trolleyMats();
    const block = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.15, 0.3), m.yel); block.position.y = -0.02; trolley.add(block);
    for (const z of [-0.1, 0.1]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.13, 14), m.steel); wh.rotation.z = Math.PI / 2; wh.position.set(0, 0.0, z); trolley.add(wh); }
    for (const sx of [-1, 1]) {
      const a = new THREE.Vector3(sx * 0.04, -0.08, 0), b = new THREE.Vector3(sx * 0.24, -BAR_DROP, 0);
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, a.distanceTo(b), 6), m.steel);
      st.position.copy(a).add(b).multiplyScalar(0.5); st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      trolley.add(st);
      const gripM = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.16, 10), m.grip); gripM.rotation.z = Math.PI / 2; gripM.position.set(sx * 0.17, -BAR_DROP, 0); trolley.add(gripM);
    }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.54, 10), m.yel); bar.rotation.z = Math.PI / 2; bar.position.y = -BAR_DROP; trolley.add(bar);
    trolley.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
  }
  trolley.visible = false;
  root.add(trolley);
  const zipOff = new THREE.Vector3(), zipWant = new THREE.Vector3(), cableP = new THREE.Vector3(), gripP = new THREE.Vector3();
  let puffed = -1, kicked = -1;
  let phase = r.id * 0.7;
  // the body casts its shadow; the see-through effects (bubble, rings, speed streaks) never do: an effect's shadow fell on
  // the roof as a dark blob under the runner
  root.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
  for (const fx of [bubble, aura, grabRing, trail, goo, net]) fx.traverse((o) => { (o as THREE.Mesh).castShadow = false; });
  // every joint eases toward its target pose, so poses blend instead of snapping
  const J = { bx: 0, bz: 0, by: 0, byaw: 0, tx: -0.18, ty: 0, lL: 0, lR: 0, kL: 0, kR: 0, fL: 0, fR: 0, lzL: 0, lzR: 0, aL: 0, aR: 0, eL: 1, eR: 1, azL: -0.1, azR: 0.1 };
  const T = { ...J };
  /** Joint speeds: every joint is a spring toward its pose, so bodies react, overshoot and flop (a light ragdoll). */
  const Vj = Object.fromEntries(Object.keys(J).map((k) => [k, 0])) as Record<keyof typeof J, number>;
  let runT = 0;
  let yaw = 0, lastX = r.x, fallY = 0, fallV = 0, wasFall = false, wasAir = false, landT = 0, dustT = 0, lc = 0, laneWas = r.lane;
  return {
    root,
    update(dt, W) {
      const race = W.race;
      // online, a player's hoodie colour can arrive after the race was built: repaint
      checkChar();
      if (mc && paintKey() !== painted) { painted = paintKey(); mc.setHoodie(r.color); mc.setShoes(shoeOf()); }
      if (skinned && paintKey() !== painted) {
        painted = paintKey();
        const old = skinned.geometry;
        skinned.geometry = paint(r.color);
        old.dispose();
      }
      // show room: stand idle where the room puts you, facing the camera (breathing, weight shifting, looking about)
      if (W.show) {
        const pl = W.showPlace(r.id);
        root.visible = !!pl;
        if (!pl) return;
        root.position.set(pl.x, pl.y, pl.z);
        yaw = pl.yaw;
        root.rotation.y = yaw;
        bubble.visible = goo.visible = trail.visible = aura.visible = grabRing.visible = false;
        net.visible = false;
        const tt = W.t + r.id * 1.7, br = Math.sin(tt * 1.7), sway = Math.sin(tt * 0.45);
        Object.assign(T, {
          bx: 0, by: br * 0.006, bz: sway * 0.02, byaw: Math.sin(tt * 0.31) * 0.09, tx: -0.04 + br * 0.015, ty: Math.sin(tt * 0.23) * 0.12,
          lL: 0.02, lR: -0.02, kL: 0, kR: 0, fL: 0, fR: 0, lzL: 0.06 + sway * 0.02, lzR: -0.06 + sway * 0.02,
          aL: 0.08 + br * 0.03, aR: 0.08 - br * 0.03, eL: 0.35, eR: 0.35, azL: -0.16, azR: 0.16,
        });
        if (mc) {
          body.rotation.set(0, 0, 0); body.position.y = 0;
          mc.play("idle");
          mc.update(Math.max(dt, 1 / 120), true);
          return;
        }
        const kS = 160, cS = 2 * Math.sqrt(kS) * 0.9, h = Math.min(dt, 1 / 30);
        for (const key of Object.keys(J) as (keyof typeof J)[]) { Vj[key] += (kS * (T[key] - J[key]) - cS * Vj[key]) * h; J[key] += Vj[key] * h; }
        body.rotation.set(J.bx, J.byaw, J.bz);
        body.position.y = J.by;
        torso.rotation.set(J.tx, J.ty, 0);
        lL.rotation.set(J.lL, 0, J.lzL); lR.rotation.set(J.lR, 0, J.lzR); kL.rotation.x = J.kL; kR.rotation.x = J.kR; fL.rotation.x = J.fL; fR.rotation.x = J.fR;
        aL.rotation.set(J.aL, 0, J.azL); aR.rotation.set(J.aR, 0, J.azR);
        eL.rotation.x = J.eL; eR.rotation.x = J.eR;
        return;
      }
      const falling = r.fall > 0;
      if (falling && !wasFall) { fallV = 2.5; fallY = r.y; }
      wasFall = falling;
      const fallT = falling ? 2.0 - r.fall : 0;
      // falling: tumble down out of sight (0–1 s), then drop back in from above and land (1.35–2 s)
      const climbing = falling && fallT >= 1.35;
      const caught = r.out && race.t - r.outAt < 2.4;
      root.visible = (!r.out || caught) && (!falling || fallT < 1.0 || climbing);
      if (!root.visible) return;
      const p = drawPos(race, r);
      if (falling && !climbing) { fallV -= 22 * dt; fallY += fallV * dt; }
      else if (climbing) { const q = (fallT - 1.35) / 0.65; fallY = 4.5 * (1 - q) * (1 - q); }
      else fallY = r.y + (r.visY ?? 0);
      // climbing: from the foot of the step up to the roof edge
      const climbY = (r.climb ?? 0) > 0 ? -(r.climbH ?? 0) * Math.min(1, (r.climb ?? 0) / (0.35 + 0.18 * (r.climbH ?? 0))) : 0;
      root.position.set(p.x, p.y + fallY + climbY - (r.trapped > 0 && r.trapKind === "hatch" ? 0.95 : 0), p.z);
      if (r.id !== W.you && !W.show) {
        const cam = W.camera.position, dx = root.position.x - cam.x, dz = root.position.z - cam.z, dyc = root.position.y + 1 - cam.y;
        const dist = Math.hypot(dx, dz, dyc * 0.6);
        fade = Math.min(1, Math.max(0, (4.6 - dist) / 2.0));
        if (fade >= 0.98) { root.visible = false; return; }
      } else fade = 0;
      let dy = p.yaw - yaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      yaw += dy * Math.min(1, dt * 14);
      root.rotation.y = yaw;
      bubble.visible = r.shield > 0;
      net.visible = false; // the laundry itself shows the trap; the runner just wriggles
      const tAnim = r.anim ? race.t - r.anim.t : 99;
      const k = r.anim?.k;
      const moving = r.trapped <= 0 && r.speed > 0.5 && r.hold <= 0;
      const gait = gaitFor(r.speed);
      phase += dt * (moving ? Math.PI * 2 * cycleHz(r.speed, gait) : 0);
      const sn = Math.sin(phase);
      const sliding = r.slide > 0 && r.y <= 0.01;
      const drawX = r.x + (r.visX ?? 0), sideV = (drawX - lastX) / Math.max(dt, 1e-3);
      // a lane change on the ground kicks a little dust off the push-off foot
      if (r.lane !== laneWas) {
        if (r.y <= 0.001 && r.fall <= 0 && Math.abs(r.lane - laneWas) === 1 && root.visible) {
          const back = r.lane > laneWas ? -0.25 : 0.25;
          for (let k = 0; k < 3; k++) W.puff(root.position.x + Math.cos(yaw) * back + (Math.random() - 0.5) * 0.2, root.position.y + 0.06, root.position.z - Math.sin(yaw) * back + (Math.random() - 0.5) * 0.2, "#cfc6b8", true);
        }
        laneWas = r.lane;
      }
      lastX = drawX;
      // defaults: running
      // the run cycle, from key poses (contact, down, push-off, flight) like a hand-animated sprint: the
      // planted leg pushes back under the body, the other knee drives forward and up, the heel kicks to the
      // seat, the body dips on landing and floats in the air, the arms pump from the shoulder, elbows at 90°
      const u = (((phase / (Math.PI * 2)) % 1) + 1) % 1;
      const bob = gaitBob(u, gait);
      // (the motion-captured body has its own clips: none of the hand-made pose maths below is needed for it)
      const L = mc ? NO_IK : legIK(u, gait, bob), R = mc ? NO_IK : legIK((u + 0.5) % 1, gait, bob);
      // arms: each swings with the opposite leg, a full swing from the shoulder: forward until the fist is at
      // chest height, back until the elbow is behind the body, elbows bent at about 90° all the way; the chest
      // turns a little against the hips; knees track straight ahead (no waddle)
      Object.assign(T, {
        bx: gait.bx, by: bob, bz: 0, byaw: 0, tx: -0.27 - 0.05 * gait.k, ty: (L[0] - R[0]) * 0.12,
        lL: L[0], kL: L[1], lR: R[0], kR: R[1], fL: L[2], fR: R[2], lzL: 0.07, lzR: -0.07,
        aL: 0.05 + R[0] * (R[0] > 0 ? 1.15 : 1.9), aR: 0.05 + L[0] * (L[0] > 0 ? 1.15 : 1.9), eL: 1.4 + Math.max(0, R[0]) * 0.35, eR: 1.4 + Math.max(0, L[0]) * 0.35, azL: 0.06, azR: -0.06,
      });
      // changing lane: the body leans into the move from the ankles up, knees bend to push off, the chest
      // inclines further toward the new lane, the head turns that way, and the arms open out a little for
      // balance (eased in and out, so it flows)
      lc += ((Math.max(-1, Math.min(1, sideV / 9))) - lc) * Math.min(1, dt * 9);
      const la = Math.abs(lc), ls = Math.sign(lc);
      T.bz = -ls * 0.42 * la; T.byaw = -ls * 0.22 * la; T.ty += -ls * 0.12 * la;
      T.by += 0.05 * la; T.kL -= 0.45 * la; T.kR -= 0.45 * la; T.lL += 0.15 * la; T.lR += 0.15 * la;
      T.azL -= 0.32 * la + (ls > 0 ? 0.18 * la : 0); T.azR += 0.32 * la + (ls < 0 ? 0.18 * la : 0);
      if (caught || r.mob > 0) {
        // pigeons all over you: hunched over, arms flapping over your head (still shuffling on when mobbed)
        const w = Math.sin(W.t * 16);
        Object.assign(T, { bx: caught ? 0.55 : -0.35, by: caught ? -0.35 : 0, bz: w * 0.1, tx: caught ? 0.3 : -0.2,
          lL: caught ? 1.4 : sn * 0.5, lR: caught ? 0.2 : -sn * 0.5, kL: caught ? -2.0 : -0.6, kR: caught ? -1.2 : -0.6,
          aL: -2.7 + w * 0.5, aR: -2.7 - w * 0.5, eL: 1.2 + w * 0.4, eR: 1.2 - w * 0.4, azL: -0.5, azR: 0.5 });
      } else if (r.trapped > 0) {
        const w = Math.sin(W.t * 18);
        Object.assign(T, { bx: 0, bz: w * 0.08, tx: -0.1, lL: 0.25 + w * 0.2, lR: -0.2 - w * 0.2, kL: -0.4, kR: -0.4, aL: -2.6 + w * 0.4, aR: -2.6 - w * 0.4, eL: 0.3, eR: 0.3, azL: -0.3, azR: 0.3 });
      } else if (climbing) {
        // dropping back in: arms up for balance, knees bending for the landing
        const q = (fallT - 1.35) / 0.65;
        Object.assign(T, { bx: 0, by: q > 0.85 ? -0.25 : 0, lL: 0.4, lR: 0.2, kL: -0.5 - q * 0.6, kR: -0.4 - q * 0.6, aL: -2.2 + q, aR: -2.0 + q, eL: 0.4, eR: 0.4, azL: -0.6, azR: 0.6 });
      } else if (falling) {
        // tumbling down: arms and legs flailing
        const w = Math.sin(W.t * 16);
        Object.assign(T, { bx: -0.3 - fallT * 1.4, bz: 0.25 * w, tx: 0, lL: 0.9 + w * 0.5, lR: -0.5 - w * 0.5, kL: -0.9, kR: -0.5, aL: -2.7 + w * 0.6, aR: -2.4 - w * 0.6, eL: 0.2, eR: 0.2, azL: -0.7, azR: 0.7 });
      } else if (k === "down" && tAnim < (r.anim?.dur ?? 1.2)) {
        // knocked flat on the back; then gets up the way a person does in the same time: sits up with the knees
        // bent and the hands pushing behind, turns onto one knee with a hand on the other knee, and rises
        const dur = r.anim?.dur ?? 1.2, up0 = dur - GETUP;
        if (tAnim < up0) {
          const q = Math.min(1, tAnim / 0.32);
          Object.assign(T, blendPose(STAND, LIE, smooth(q)));
        } else {
          const g = (tAnim - up0) / GETUP;
          const P = g < 0.35 ? blendPose(LIE, SIT, smooth(g / 0.35)) : g < 0.65 ? blendPose(SIT, KNEEL, smooth((g - 0.35) / 0.3)) : blendPose(KNEEL, RISE, smooth((g - 0.65) / 0.35));
          Object.assign(T, P);
        }
      } else if (r.slip > 0) {
        // on ice: arms windmilling, wobbling, feet skating apart
        const w = W.t * 13;
        Object.assign(T, { bx: Math.sin(W.t * 9) * 0.2, bz: Math.sin(W.t * 7) * 0.3, tx: 0, lL: 0.3, lR: -0.3, kL: -0.2, kR: -0.2, aL: Math.sin(w) * 2.5, aR: Math.sin(w + Math.PI) * 2.5, eL: 0.2, eR: 0.2, azL: -0.9, azR: 0.9 });
      } else if (r.stuck > 0) {
        // stuck in goo: heavy slow steps, pulling the feet up
        const w = Math.sin(W.t * 5);
        Object.assign(T, { bx: -0.25, lL: 0.5 + w * 0.4, lR: 0.5 - w * 0.4, kL: -1.2, kR: -1.2, aL: -0.6 - w, aR: -0.6 + w, eL: 0.8, eR: 0.8 });
      } else if (r.floatT > 0 && r.y > 0.05) {
        // double jump: a tight tuck on the way up (a little forward roll), then opening out to float down
        const up = r.vy > 0;
        Object.assign(T, up
          ? { bx: -0.35, tx: -0.4, ty: 0, lL: 1.75, lR: 1.65, kL: -2.25, kR: -2.2, lzL: 0.04, lzR: -0.04, aL: 0.85, aR: 0.85, eL: 1.3, eR: 1.3, azL: -0.16, azR: 0.16 }
          : { bx: -0.05, tx: -0.2, ty: 0, lL: 0.9, lR: 0.55, kL: -1.0, kR: -0.8, lzL: 0.08, lzR: -0.08, aL: 0.75, aR: 0.75, eL: 1.25, eR: 1.25, azL: -0.16 - Math.sin(W.t * 7) * 0.05, azR: 0.16 + Math.sin(W.t * 7) * 0.05 });
      } else if (k === "push" && tAnim < 0.5) {
        // a quick gather (hands pulled in), then both hands thrust out at the other runner and the body goes with
        // them: beside you = arms reach out to that side, the chest turns and tilts into it; ahead = arms straight
        // out in front, leaning forward into the shove. The legs keep running.
        const side = r.anim?.side ?? 0;
        const gather = smooth(tAnim / 0.1) * (1 - smooth((tAnim - 0.1) / 0.08));
        const q = smooth((tAnim - 0.1) / 0.1) * (1 - smooth((tAnim - 0.36) / 0.14));
        // arm swings are measured from the leaning chest: add the lean back so "straight out" is level with the roof
        if (side === 0) {
          const bx = T.bx - 0.3 * q, tx = -0.27 - 0.3 * q + 0.1 * gather, lev = 1.55 - (bx + tx) * q;
          Object.assign(T, {
            bx, tx, ty: 0,
            aL: 0.5 * gather + lev * q, aR: 0.5 * gather + lev * q, eL: 1.7 * gather + 0.06 * q, eR: 1.7 * gather + 0.06 * q,
            azL: 0.12 * q, azR: -0.12 * q,
          });
        } else {
          // side +1 = to the right (+x): the near arm goes straight out to that side, the far arm sweeps across the
          // chest to push too; the upper body tilts and turns into the shove
          const bx = T.bx - 0.05 * q, tx = -0.27 - 0.08 * q, lev = -(bx + tx) * q;
          const nearA = 0.3 * gather + (0.25 + lev) * q, nearZ = 0.35 * gather + 1.4 * q;
          const farA = 0.6 * gather + (1.3 + lev) * q, farZ = 0.7 * q;
          Object.assign(T, {
            bx, tx, bz: -0.38 * q * side, ty: -0.5 * q * side,
            aR: side > 0 ? nearA : farA, azR: side > 0 ? nearZ : -farZ,
            aL: side > 0 ? farA : nearA, azL: side > 0 ? farZ : -nearZ,
            eL: 1.4 * gather + 0.1 * q, eR: 1.4 * gather + 0.1 * q,
          });
        }
      } else if (k === "elbow" && tAnim < 0.45) {
        // counter: a sharp elbow back at the pusher
        const q = Math.sin((tAnim / 0.45) * Math.PI);
        Object.assign(T, { bz: 0.25 * q, tx: -0.1, aL: -1.4 * q, aR: -1.6 * q, eL: 2.2 * q, eR: 2.2 * q, azL: -0.9 * q, azR: 0.9 * q });
      } else if (k === "lob" && tAnim < 0.45) {
        // overarm throw forward: wind up behind the head, then whip the arm over
        const q = tAnim / 0.45;
        T.aR = q < 0.35 ? -2.9 : -2.9 + (q - 0.35) / 0.65 * 4.2; T.eR = q < 0.35 ? 1.6 : 0.2; T.tx = q < 0.35 ? 0.15 : -0.45; T.aL = 0.9; T.bz = 0.12;
      } else if (k === "throw" && tAnim < 0.4) {
        // tosses the goo/ice back over the shoulder
        const q = Math.sin((tAnim / 0.4) * Math.PI);
        T.aR = -2.8 * q; T.eR = 0.2; T.tx = 0.1 * q;
      } else if (r.launch > 0 && r.y > 0.05) {
        // launched by a teammate: flying flat out, arms forward like a superhero
        Object.assign(T, { bx: -1.15, by: 0.2, tx: -0.2, lL: -0.25, lR: -0.1, kL: -0.2, kR: -0.4, aL: 2.5, aR: 2.5, eL: 0.05, eR: 0.05, azL: 0.15, azR: -0.15 });
      } else if (race.zipping(r)) {
        // hanging from the zipline trolley: arms straight up, knees tucked a little, legs swinging with the ride
        const w = Math.sin(W.t * 3.1) * 0.12;
        Object.assign(T, { bx: 0.05 + w, by: 0.35, bz: 0, byaw: 0, tx: 0.05, ty: 0, lL: 0.55 + w, lR: 0.35 + w, kL: -0.9, kR: -0.7, fL: -0.3, fR: -0.3, aL: 3.0, aR: 3.0, eL: 0.05, eR: 0.05, azL: 0.12, azR: -0.12 });
      } else if ((r.climb ?? 0) > 0) {
        // up the drainpipe: hand over hand, knees driving up, body pressed to the wall
        const c = Math.sin(W.t * 16);
        Object.assign(T, { bx: -0.15, by: 0, tx: -0.1, lL: 1.1 + c * 0.5, lR: 1.1 - c * 0.5, kL: -1.4, kR: -1.4, aL: 2.6 + c * 0.4, aR: 2.6 - c * 0.4, eL: 0.6, eR: 0.6, azL: 0.2, azR: -0.2 });
      } else if (k === "shove" && tAnim < 0.45) {
        // two-handed shove to launch a teammate
        const q = Math.sin((tAnim / 0.45) * Math.PI);
        Object.assign(T, { bx: -0.35 * q, by: -0.2 * q, aL: 1.6 * q, aR: 1.6 * q, eL: 0.1, eR: 0.1, lL: 0.6 * q, lR: -0.5 * q, kL: -0.8 * q, kR: -0.3 });
      } else if (r.grabbing >= 0) {
        // holding someone's backpack: arms straight out, leaning back and dragging the feet
        Object.assign(T, { bx: 0.5, by: -0.1, tx: 0.15, lL: 0.9 + sn * 0.15, lR: -0.1 - sn * 0.15, kL: -0.6, kR: -0.4, aL: 1.65, aR: 1.6, eL: 0.05, eR: 0.05, azL: 0.18, azR: -0.18 });
      } else if (r.grabbedBy >= 0) {
        // being held back: straining forward, arms swinging back to shake free
        const w = Math.sin(W.t * 20);
        Object.assign(T, { bx: -0.55, tx: -0.4, lL: sn * 1.3, lR: -sn * 1.3, aL: -1.6 + w * 0.7, aR: -1.6 - w * 0.7, eL: 0.6, eR: 0.6, bz: w * 0.14 });
      } else if (k === "trip" && tAnim < 0.5) {
        const q = Math.sin((tAnim / 0.5) * Math.PI);
        Object.assign(T, { bx: -0.55 * q, tx: -0.4 * q, aL: 1.6 * q, aR: 1.4 * q, eL: 0.4, eR: 0.4 });
      } else if (k === "shoved" && tAnim < 0.75) {
        // ragdoll stagger: the body is thrown toward the push, head and arms whip the other way and flail, the
        // legs scramble to catch the fall (a crossed step), then it all springs back into the run
        const sd = r.anim?.side ?? 0, q = Math.sin(Math.min(1, tAnim / 0.75) * Math.PI), w = Math.sin(tAnim * 22);
        if (sd) Object.assign(T, {
          bz: -0.55 * sd * q, byaw: -0.35 * sd * q, by: -0.1 * q, tx: -0.1, ty: 0.3 * sd * q,
          lL: 0.35 * q + w * 0.4 * q, lR: -0.2 * q - w * 0.4 * q, lzL: 0.07 + (sd > 0 ? 0.45 : -0.15) * q, lzR: -0.07 + (sd > 0 ? 0.15 : -0.45) * q, kL: -0.7 * q, kR: -0.5 * q,
          aL: -1.2 * q + w * 0.6, aR: -1.0 * q - w * 0.6, azL: -1.3 * q, azR: 1.3 * q, eL: 0.4, eR: 0.4,
        });
        else Object.assign(T, {
          bx: -0.42 * q, by: -0.1 * q, tx: -0.25 * q, bz: w * 0.08,
          lL: 1.1 * q + w * 0.5 * q, lR: -0.6 * q - w * 0.5 * q, kL: -1.0 * q, kR: -0.4 * q,
          aL: 2.2 * q + w * 0.5, aR: 1.6 * q - w * 0.5, azL: -0.6 * q, azR: 0.6 * q, eL: 0.3, eR: 0.3,
        });
      } else if (k === "bumped" && tAnim < 0.55) {
        const q = Math.sin((tAnim / 0.55) * Math.PI);
        T.bz = -r.push * 0.45 * q;
        T.azL = -0.2 - (r.push > 0 ? 0.9 : 0.3) * q;
        T.azR = 0.2 + (r.push < 0 ? 0.9 : 0.3) * q;
        T.aL -= 0.8 * q; T.aR -= 0.8 * q;
      } else if (sliding) {
        // a real feet-first slide: dropping onto the hip, the lead leg out straight along the roof, the other
        // folded under it, leaning back
        const q = Math.min(1, (0.5 - r.slide) / 0.12 + 0.35);
        Object.assign(T, {
          bx: 1.0 * q, by: -0.42 * q, bz: 0.12, byaw: -0.2, tx: -0.38, ty: 0.18,
          lL: 0.62, kL: -0.08, lR: 0.35, kR: -1.75, lzL: 0.1, lzR: -0.25,
          // like a footballer's sliding tackle: the near arm reaches forward and down, hand toward the floor,
          // elbow soft; the other arm out to the side for balance (nothing crosses the body)
          aL: 0.5, eL: 0.55, azL: -0.1, aR: 0.35, eR: 0.6, azR: 0.3,
        });
      } else if (r.y > 0.05) {
        // in the air the arms reach forward and a little out (elbows soft, a gentle flap), never back;
        // knees pulled up, legs reaching down to land
        const land = r.vy < -2 && r.y < 1.0, fl = Math.sin(W.t * 6) * 0.04;
        Object.assign(T, land
          ? { bx: -0.05, tx: -0.2, ty: 0, lL: 0.75, lR: 0.35, kL: -0.7, kR: -0.55, lzL: 0.05, lzR: -0.05, aL: 0.7, aR: 0.7, eL: 1.25, eR: 1.25, azL: -0.14 - fl, azR: 0.14 + fl }
          : { bx: -0.08, tx: -0.3, ty: 0, lL: 1.55, lR: 1.35, kL: -2.1, kR: -2.0, lzL: 0.04, lzR: -0.04, aL: 0.8, aR: 0.8, eL: 1.3, eR: 1.3, azL: -0.16 - fl, azR: 0.16 + fl });
      } else if (r.hold > 0) {
        Object.assign(T, { lL: 0.1, lR: -0.1, kL: -0.2, kR: -0.2, aL: 0, aR: 0 });
      }
      const boosted = r.boost > 0 || race.onStrip(r);
      if (boosted && !r.trapped && r.hold <= 0 && r.slip <= 0 && r.stuck <= 0 && !sliding && r.y <= 0.05 && k !== "down") {
        // sprinting: leaning right into it, big fast arm pumps
        T.tx = -0.42; T.aL = 0.1 + (T.aL - 0.1) * 1.35; T.aR = 0.1 + (T.aR - 0.1) * 1.35; T.lL *= 1.15; T.lR *= 1.15;
      }
      trail.visible = r.boost > 0 && !falling;
      if (trail.visible) trail.children.forEach((c, i) => { (c as THREE.Mesh).scale.y = 0.7 + Math.abs(Math.sin(W.t * 20 + i)) * 0.6; });
      goo.visible = r.stuck > 0;
      if (k === "float" && r.anim && puffed !== r.anim.t) { puffed = r.anim.t; W.puff(p.x, p.y + fallY - 0.2, p.z, "#ff7aa8"); W.puff(p.x, p.y + fallY + 0.4, p.z, "#ffffff"); }
      // ragdoll kicks when something hits the body
      if (r.anim && kicked !== r.anim.t && ["down", "bumped", "shoved", "fall", "grabbed", "launch", "slip"].includes(r.anim.k)) {
        kicked = r.anim.t;
        const hard = r.anim.k === "down" || r.anim.k === "fall" || r.anim.k === "shoved" ? 1 : 0.6;
        for (const key of ["aL", "aR", "lL", "lR", "eL", "eR", "azL", "azR"] as const) Vj[key] += (Math.random() - 0.5) * 30 * hard;
        Vj.bz += (r.anim.k === "bumped" ? -r.push : r.anim.k === "shoved" ? -(r.anim.side ?? 0) * 1.6 : Math.random() - 0.5) * 12 * hard;
        if (r.anim.k === "shoved") { Vj.byaw -= (r.anim.side ?? 0) * 10; Vj.bx -= r.anim.side ? 0 : 14; }
        Vj.tx += 8 * hard;
        if (r.anim.k === "launch") W.puff(p.x, p.y + fallY + 0.1, p.z, "#c8f53b");
      }
      const floppy = falling || r.slip > 0 || (k === "down" && tAnim < (r.anim?.dur ?? 1.2) - GETUP) || (k === "bumped" && tAnim < 0.6) || (k === "shoved" && tAnim < 0.7) || r.grabbedBy >= 0 || r.pushedBy >= 0;
      const running = moving && !floppy && r.y <= 0.05 && !sliding && !r.anim?.k?.match(/push|elbow|lob|throw|shove/);
      const kS = floppy ? 70 : running ? 900 : 260, cS = 2 * Math.sqrt(kS) * (floppy ? 0.45 : 0.85);
      const n = dt > 1 / 50 ? 2 : 1, h = Math.min(dt, 1 / 30) / n;
      // running follows the cycle exactly (springs would round it off into a jog); everything else stays springy
      // landing: knees give and the body dips for a moment, then springs back into the stride
      const air = r.y > 0.05;
      if (wasAir && !air && !falling) landT = 0.2;
      wasAir = air;
      if (landT > 0) {
        landT -= dt;
        const q = Math.sin(Math.max(0, landT / 0.2) * Math.PI);
        T.by -= 0.16 * q; T.kL -= 0.7 * q; T.kR -= 0.7 * q; T.lL += 0.35 * q; T.lR += 0.35 * q; T.tx -= 0.2 * q; T.aL += 0.3 * q; T.aR += 0.3 * q;
      }
      // dust kicked up while sliding
      if (sliding && (dustT -= dt) < 0) { dustT = 0.09; W.puff(p.x + (Math.random() - 0.5) * 0.4, p.y + 0.12, p.z + (Math.random() - 0.5) * 0.4, "#cbbba5", true); }
      if (!running) { T.fL = -0.15; T.fR = -0.15; }
      runT = running ? runT + dt : 0;
      if (mc) { /* the clips pose the body */ }
      else if (running) for (const key of Object.keys(J) as (keyof typeof J)[]) {
        // after a moment in the stride the legs, feet and bob follow the gait exactly (any lag = sliding feet)
        const exact = runT > 0.18 && (key[0] === "l" || key[0] === "k" || key[0] === "f" || key === "by" || key === "bx") && landT <= 0;
        J[key] = exact ? T[key] : J[key] + (T[key] - J[key]) * Math.min(1, dt * 22);
        Vj[key] = 0;
      }
      else for (let it = 0; it < n; it++)
        for (const key of Object.keys(J) as (keyof typeof J)[]) {
          Vj[key] += (kS * (T[key] - J[key]) - cS * Vj[key]) * h;
          J[key] += Vj[key] * h;
        }
      // auras: pink ring with double jump, gold with speed; orange ring under someone being grabbed
      aura.visible = (r.double > 0 || r.boost > 0 || r.floatT > 0) && !falling;
      if (aura.visible) {
        (aura.material as THREE.MeshBasicMaterial).color.set(r.boost > 0 ? "#ffd23a" : "#ff7aa8");
        aura.scale.setScalar(1 + Math.sin(W.t * 8) * 0.12);
        aura.position.y = 0.05 - fallY + Math.max(0, fallY) * 0;
      }
      grabRing.visible = r.grabbedBy >= 0 || r.pushedBy >= 0;
      if (grabRing.visible) grabRing.scale.setScalar(1 + Math.abs(Math.sin(W.t * 10)) * 0.35);
      if (mc) {
        // pick the clip from what the runner is doing; one-shot clips restart when a new event starts them
        const fresh = !!r.anim && r.anim.t !== mcAnim;
        if (r.anim) mcAnim = r.anim.t;
        // a new slide or jump while the last one's clip is still playing starts the clip again (spamming slide)
        const newSlide = r.slide > mcSlide + 0.1, newJump = r.vy > mcVy + 3;
        mcSlide = r.slide; mcVy = r.vy;
        const dur = r.anim?.dur ?? 1.2;
        // the race hasn't started: crouched at the line in the set position; the first moment of the run bursts out of it
        const atLine = race.t <= 0.001, burst = race.t < 0.45 && !k;
        let c: Clip = "idle", sp = 1, once = false, from = 0, until = 1, restart = false;
        if (atLine) { c = "start"; sp = 0; once = true; }
        // (the "hit" clip ends in a boxer's guard that reads as holding a rifle: Shoaib, 17 Nov 2026. Caught by the flock or
        // mobbed by pigeons = a stagger, swatting at the birds)
        else if (caught || r.mob > 0) { c = "stumble"; sp = 0.9; }
        else if (r.trapped > 0) c = "push";
        else if (falling) c = "fall";
        else if (k === "down" && tAnim < dur) {
          // the clip lies still for 1.7 s, rises from 1.7 s, then settles into a guard stance from ~5.5 s: play only the rise (to 5.4 s), in the time the game gives
          c = "getup"; once = true; from = 1.7 / 8.6; until = 5.4 / 8.6; sp = (5.4 - 1.7) / dur; restart = fresh;
        }
        else if (r.slip > 0) c = "stumble";
        else if (r.stuck > 0) { c = "run"; sp = 0.45; }
        else if (r.floatT > 0 && r.y > 0.05) { c = "flip"; once = true; from = 0.15; sp = 1.3; restart = fresh || newJump; }
        else if ((k === "push" || k === "shove" || k === "elbow") && tAnim < 0.5) { c = "push"; from = 0.1; sp = 2; restart = fresh; }
        else if (r.launch > 0 && r.y > 0.05) c = "fall";
        else if (race.zipping(r)) c = "hang";
        else if ((r.climb ?? 0) > 0) { c = "climb"; sp = 1.6; }
        else if (r.grabbing >= 0) c = "push";
        else if (r.grabbedBy >= 0) c = "stumble";
        else if ((k === "shoved" || k === "trip") && tAnim < 0.6) { c = "stumble"; once = true; sp = 1.3; restart = fresh; }
        else if (k === "bumped" && tAnim < 0.45) { c = "stumble"; once = true; sp = 1.6; restart = fresh; }
        else if (sliding) { c = "slide"; once = true; from = 0.22; until = 0.6; restart = newSlide; }
        else if (r.y > 0.05) { c = "jump"; once = true; from = 0.3; sp = 0.9; restart = newJump; }
        else if (r.hold > 0 && !r.out) c = "idle";
        else if (burst) { c = "start"; once = true; sp = 1.1; }
        // otherwise running: straight back into the stride after any of the above, whatever the speed
        else { c = "run"; sp = Math.max(0.75, Math.min(1.5, r.speed / 11)) * (boosted ? 1.12 : 1); }
        // a one-shot clip that ran out while the state goes on: don't freeze on its last frame
        if (once && !restart && mc.current() === c && mc.finished() && c !== "getup" && c !== "slide") { c = "run"; once = false; sp = 1; }
        mc.play(c, { speed: sp, once, from, until, restart, fade: c === "run" ? (mc.current() === "getup" ? 0.25 : 0.12) : c === "start" || c === "hang" ? 0.05 : 0.18 });
        const planted = !atLine && (c === "run" || c === "idle" || c === "start" || c === "stumble" || c === "push" || c === "getup") && r.y <= 0.05 && !falling;
        // far runners (small on screen) animate at half rate: every other frame with twice the step
        const far = r.id !== W.you && root.position.distanceToSquared(W.camera.position) > 28 * 28;
        mcAcc += dt;
        if (!far || (mcTick = !mcTick)) { mc.update(mcAcc, planted || (atLine && c === "start")); mcAcc = 0; }
        // lean into lane changes
        body.rotation.set(0, -ls * 0.18 * la, -ls * 0.3 * la);
        // on a zipline: the trolley rides the cable over this runner and the body hangs so the palms are on its bar
        const zg = race.zipping(r) ? zipAt(race.course.sections[r.sec], r.d) : undefined;
        if (zg) {
          const s = race.course.sections[r.sec], l = zg.len ?? 4, ya = roofY(s, zg.d), yb = ya + (zg.rise ?? 0);
          const u = (r.d - (zg.d - 1.4)) / (l + 2.8);
          const cp = race.course.pos(r.sec, r.d, Math.sign(r.lane) * LANE_W);
          cableP.set(cp.x, ya + (yb - ya) * u + ZIP_H, cp.z);
          root.worldToLocal(cableP);
          trolley.position.copy(cableP);
          trolley.rotation.set(Math.atan2(yb - ya, l + 2.8), 0, 0);
          trolley.visible = true;
          body.position.set(0, 0, 0);
          root.worldToLocal(mc.grip(gripP));
          zipWant.set(cableP.x - gripP.x, cableP.y - BAR_DROP - gripP.y, cableP.z - gripP.z);
          zipOff.lerp(zipWant, zipOff.lengthSq() === 0 ? 1 : Math.min(1, dt * 18));
        } else {
          trolley.visible = false;
          zipOff.multiplyScalar(Math.max(0, 1 - dt * 12));
          if (zipOff.lengthSq() < 1e-6) zipOff.set(0, 0, 0);
        }
        body.position.copy(zipOff);
        return;
      }
      // the somersault turns more than once round: don't ease it, set it
      body.rotation.set(J.bx, J.byaw, J.bz);
      body.position.y = J.by;
      torso.rotation.set(J.tx, J.ty, 0);
      lL.rotation.set(J.lL, 0, J.lzL); lR.rotation.set(J.lR, 0, J.lzR); kL.rotation.x = J.kL; kR.rotation.x = J.kR; fL.rotation.x = J.fL; fR.rotation.x = J.fR;
      aL.rotation.set(J.aL, 0, J.azL); aR.rotation.set(J.aR, 0, J.azR);
      eL.rotation.x = J.eL; eR.rotation.x = J.eR;
    },

  };
}
