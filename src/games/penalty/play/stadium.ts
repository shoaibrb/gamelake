// Floodlit Final: the hall, pitch, goal and net. Built from numbers plus CC0 textures in public/penalty (ambientCG, Poly Haven).
import * as THREE from "three";
import { texPath } from "../../shared/phoneTex";
import { PHONE_TEX } from "../phoneTex";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { GOAL_H, GOAL_W, SPOT } from "../engine";

export const HOME = 0xff5a2c;
export const AWAY = 0x3fa9ff; // kit colours (banners, Hops' kit)

function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, srgb = true) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** A texture from /penalty/ (ambientCG / Poly Haven, CC0: public/penalty/LICENSES.txt). */
export function shipped(name: string, srgb = true, rep = 1): THREE.Texture {
  // phones load the half-size copy where there is one (scripts/textures/phone.py)
  const t = new THREE.TextureLoader().load(texPath("/penalty/", `${name}.webp`, PHONE_TEX));
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rep, rep);
  t.anisotropy = 8;
  return t;
}

/**
 * The turf (Shoaib, 22 Nov 2026: grass flooring indoors). Real grass (ambientCG Grass005, CC0) sampled at two scales so it never
 * shows a repeat, with the mown bands, chalk lines, the box and both marks painted over it; it runs to the walls into the dark.
 */
export const HALL = { hw: 15.5, front: 9.2, back: -25 }; // walls: x ±hw, z = front (behind the goal), z = back
/** The LED boards' inner faces round the turf: the ball can't pass them. */
export const BOARDS = { x: 13.4, zFront: 4.95, zBack: -24.4 };
function court(): THREE.Object3D {
  const g = new THREE.Group();
  const PX = 40;
  const W = HALL.hw * 2, D = HALL.front - HALL.back;
  const TILE = 2.2; // metres of turf per texture repeat
  const grassMat = new THREE.MeshStandardMaterial({
    map: shipped("grass", true, 1), normalMap: shipped("grass-n", false, 1), roughnessMap: shipped("grass-r", false, 1),
    color: 0xb8d0a8, roughness: 1, normalScale: new THREE.Vector2(0.9, 0.9),
  });
  grassMat.onBeforeCompile = (sh) => {
    // the map once more at a quarter of the scale, blended in: breaks up the repeat across the whole hall
    sh.fragmentShader = sh.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
  { vec4 far = texture2D(map, vMapUv * 0.23 + vec2(0.37, 0.61)); diffuseColor.rgb *= mix(vec3(1.), clamp(far.rgb / vec3(0.133, 0.232, 0.025), 0.4, 1.8), 0.35); }`);
  };
  const geo = new THREE.PlaneGeometry(W, D);
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * W) / TILE, (uv.getY(i) * D) / TILE);
  const m = new THREE.Mesh(geo, grassMat);
  m.rotation.x = -Math.PI / 2;
  m.rotation.z = Math.PI;
  m.position.set(0, 0, (HALL.front + HALL.back) / 2);
  m.receiveShadow = true;
  g.add(m);
  // the paint: bands, lines, marks and the dark towards the walls, on a sheet just above the grass
  const paint = canvasTex(Math.round(W * PX), Math.round(D * PX), (c) => {
    const X = (x: number) => (W / 2 - x) * PX;
    const Y = (z: number) => (HALL.front - z) * PX;
    const w = W * PX, h = D * PX;
    for (let i = 0; i * 2.5 < D; i++) { c.fillStyle = i % 2 ? "rgba(255,255,235,0.07)" : "rgba(0,20,0,0.10)"; c.fillRect(0, i * 2.5 * PX, w, 2.5 * PX); }
    c.strokeStyle = "rgba(244,246,240,0.92)"; c.lineWidth = 0.1 * PX; c.lineCap = "round";
    c.beginPath();
    c.moveTo(X(12.5), Y(0)); c.lineTo(X(-12.5), Y(0));
    c.moveTo(X(12.5), Y(0)); c.lineTo(X(12.5), Y(HALL.back + 1.2));
    c.moveTo(X(-12.5), Y(0)); c.lineTo(X(-12.5), Y(HALL.back + 1.2));
    c.stroke();
    const R = 8.0, hw = GOAL_W / 2;
    c.beginPath(); c.arc(X(hw), Y(0), R * PX, Math.PI / 2, Math.PI, false); c.stroke();
    c.beginPath(); c.arc(X(-hw), Y(0), R * PX, 0, Math.PI / 2, false); c.stroke();
    c.beginPath(); c.moveTo(X(hw), Y(-R)); c.lineTo(X(-hw), Y(-R)); c.stroke();
    c.fillStyle = "rgba(244,246,240,0.95)";
    for (const z of [-SPOT, -SPOT - 4]) { c.beginPath(); c.arc(X(0), Y(z), 0.11 * PX, 0, Math.PI * 2); c.fill(); }
    c.beginPath(); c.arc(X(0), Y(HALL.back + 1.2), 3 * PX, Math.PI, 0); c.stroke();
    const v = c.createRadialGradient(X(0), Y(-5), 7 * PX, X(0), Y(-5), 26 * PX);
    v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.6)");
    c.fillStyle = v; c.fillRect(0, 0, w, h);
  });
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshStandardMaterial({ map: paint, transparent: true, depthWrite: false, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2 }));
  pm.rotation.copy(m.rotation);
  pm.position.copy(m.position).setY(0.004);
  pm.receiveShadow = true;
  pm.renderOrder = 1;
  g.add(pm);
  return g;
}

export type Net = { mesh: THREE.Mesh; base: Float32Array; hit: (x: number, y: number, s: number) => void; step: (dt: number) => void };
/** Hide the roof and back of the net (the keeper's camera sits behind the goal and looks through it). */
export const netOpen = (n: Net, open: boolean) => { n.mesh.visible = !open; };

/** Goal frame and a net that bulges where the ball lands (world coordinates: goal line z = 0, net back at z = DEPTH). */
function goal(): { group: THREE.Group; net: Net } {
  const g = new THREE.Group();
  // painted aluminium: white with a clear lacquer, as real match goals are
  const white = new THREE.MeshPhysicalMaterial({ color: 0xf4f5f6, roughness: 0.32, metalness: 0.05, clearcoat: 0.8, clearcoatRoughness: 0.15 });
  const R = 0.06, H = GOAL_H, HW = GOAL_W / 2; // 12 cm posts and bar
  for (const s of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H + R, 32), white);
    p.position.set(s * (HW + R), (H + R) / 2, 0);
    p.castShadow = true;
    g.add(p);
    // a rounded corner where post meets bar
    const k = new THREE.Mesh(new THREE.SphereGeometry(R, 24, 12), white);
    k.position.set(s * (HW + R), H + R, 0);
    g.add(k);
  }
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(R, R, GOAL_W + 2 * R, 32), white);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(0, H + R, 0);
  bar.castShadow = true;
  g.add(bar);
  const DEPTH = 2.0;
  const top = H, backTop = H - 0.25;
  // the net's frame behind the goal: support bars from the bar's ends back and down, and the ground frame
  const frame = new THREE.MeshStandardMaterial({ color: 0xd9dde2, roughness: 0.45, metalness: 0.35 });
  const tube = (a: THREE.Vector3, b: THREE.Vector3, r: number) => {
    const len = a.distanceTo(b);
    const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 12), frame);
    t.position.copy(a).add(b).multiplyScalar(0.5);
    t.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    t.castShadow = true;
    g.add(t);
  };
  for (const s of [-1, 1]) {
    const x = s * (HW + R * 0.5);
    const p0 = new THREE.Vector3(x, top + R * 0.5, 0.03), p1 = new THREE.Vector3(x, backTop, DEPTH * 0.55), p2 = new THREE.Vector3(x, 0.02, DEPTH);
    tube(p0, p1, 0.022); tube(p1, p2, 0.022);
    tube(new THREE.Vector3(x, 0.02, 0.04), p2, 0.025); // ground bar along the side
  }
  tube(new THREE.Vector3(-HW - R, 0.02, DEPTH), new THREE.Vector3(HW + R, 0.02, DEPTH), 0.025); // ground bar at the back
  // knotted square mesh, 12 cm squares of twisted cord (drawn soft so it stays smooth when the mipmaps shrink it)
  const MESH = 0.12;
  const netTex = canvasTex(128, 128, (c) => {
    c.clearRect(0, 0, 128, 128);
    c.lineCap = "butt";
    for (const [w, a] of [[9, 0.25], [6, 0.7], [3.5, 1]] as const) {
      c.strokeStyle = `rgba(250,250,246,${a})`; c.lineWidth = w;
      c.beginPath(); c.moveTo(0, 64); c.lineTo(128, 64); c.moveTo(64, 0); c.lineTo(64, 128); c.stroke();
    }
    c.fillStyle = "rgba(250,250,246,1)";
    c.beginPath(); c.arc(64, 64, 4.5, 0, Math.PI * 2); c.fill();
  });
  netTex.wrapS = netTex.wrapT = THREE.RepeatWrapping;
  netTex.anisotropy = 16;
  // no alpha test: at distance the mipmaps fade the cords below any cut-off and the net vanished; blend it instead
  const netMat = new THREE.MeshStandardMaterial({ map: netTex, transparent: true, opacity: 0.92, depthWrite: false, side: THREE.DoubleSide, roughness: 0.85, emissive: 0x23262b });
  // one sheet: roof → back → floor folded into a strip; sides separate
  const SX = 36, SY = 30;
  const geo = new THREE.PlaneGeometry(GOAL_W, 1, SX, SY);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  // param v in [0,1]: 0..0.35 roof (from bar to back top), 0.35..1 back (top to ground), sloping back
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const v = 0.5 - pos.getY(i); // 0 at top row
    let y: number, z: number;
    if (v < 0.3) { const k = v / 0.3; y = top + (backTop - top) * k; z = DEPTH * 0.55 * k; }
    else { const k = (v - 0.3) / 0.7; y = backTop * (1 - k); z = DEPTH * 0.55 + DEPTH * 0.45 * k; }
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * GOAL_W) / MESH, (uv.getY(i) * (H + DEPTH)) / MESH);
  const netMesh = new THREE.Mesh(geo, netMat);
  g.add(netMesh);
  for (const s of [-1, 1]) {
    const sg = new THREE.BufferGeometry();
    const N = 12, verts: number[] = [], uvs: number[] = [], idx: number[] = [];
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
      const u = i / N, w = j / N;
      const y = H * (1 - w);
      const zMax = y > backTop ? DEPTH * 0.55 * (top - y) / (top - backTop) : DEPTH * 0.55 + DEPTH * 0.45 * (1 - y / backTop);
      verts.push(s * HW, y, zMax * u);
      uvs.push((zMax * u) / MESH, y / MESH);
    }
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    sg.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    sg.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    sg.setIndex(idx);
    sg.computeVertexNormals();
    g.add(new THREE.Mesh(sg, netMat));
  }
  const base = new Float32Array(pos.array as Float32Array);
  const vel = new Float32Array(pos.count);
  const off = new Float32Array(pos.count);
  const net: Net = {
    mesh: netMesh,
    base,
    hit(x, y, s) {
      for (let i = 0; i < pos.count; i++) {
        const dx = base[i * 3] - x, dy = base[i * 3 + 1] - y;
        vel[i] += s * Math.exp(-(dx * dx + dy * dy) / 0.55);
      }
    },
    step(dt) {
      let moving = false;
      for (let i = 0; i < pos.count; i++) {
        vel[i] += (-60 * off[i] - 7 * vel[i]) * dt;
        off[i] += vel[i] * dt;
        if (Math.abs(off[i]) > 1e-4 || Math.abs(vel[i]) > 1e-4) moving = true;
        pos.setZ(i, base[i * 3 + 2] + Math.max(-0.1, off[i]));
      }
      if (moving) { pos.needsUpdate = true; geo.computeVertexNormals(); }
    },
  };
  return { group: g, net };
}

function glowTex() {
  return canvasTex(128, 128, (c) => {
    const r = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, "rgba(255,255,255,1)");
    r.addColorStop(0.18, "rgba(255,246,220,0.85)");
    r.addColorStop(0.5, "rgba(255,230,180,0.18)");
    r.addColorStop(1, "rgba(255,230,180,0)");
    c.fillStyle = r;
    c.fillRect(0, 0, 128, 128);
  });
}



/**
 * The hall: padded walls with a rail of LED boards, bleachers behind the goal and down one side with a small crowd, a steel truss
 * roof with rows of panel lights, banners in the kit colours, dark netting behind the goal.
 */
function hall(glow: THREE.Texture) {
  const g = new THREE.Group();
  const H = 11; // roof
  const W = HALL.hw * 2, D = HALL.front - HALL.back + 8;
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x252b36, roughness: 0.95 });
  const padMat = new THREE.MeshStandardMaterial({ color: 0x18325e, roughness: 0.7 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x5a6271, roughness: 0.5, metalness: 0.5 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x2a2f38, roughness: 0.6, metalness: 0.4 });
  // walls (inside faces) and ceiling
  const zc = (HALL.front + 8 + HALL.back) / 2;
  for (const [x, z, ry, len] of [[-HALL.hw - 0.2, zc, Math.PI / 2, D], [HALL.hw + 0.2, zc, -Math.PI / 2, D], [0, HALL.back - 0.2, 0, W + 1], [0, HALL.front + 8, Math.PI, W + 1]] as const) {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(len, H), wallMat);
    w.position.set(x, H / 2, z); w.rotation.y = ry; g.add(w);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(len, 1.6, 0.12), padMat);
    pad.position.set(x, 0.8, z); pad.rotation.y = ry; pad.translateZ(0.06); g.add(pad);
  }
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W + 1, D), new THREE.MeshStandardMaterial({ color: 0x141922, roughness: 0.95 }));
  ceil.rotation.x = Math.PI / 2; ceil.position.set(0, H, zc); g.add(ceil);
  // roof trusses across the hall, with panel lights hanging between them
  const lightMat = new THREE.MeshBasicMaterial({ color: 0xfffaf0 });
  for (let z = HALL.back + 2; z < HALL.front + 7; z += 4.5) {
    const chord = new THREE.Mesh(new THREE.BoxGeometry(W, 0.18, 0.18), darkSteel); chord.position.set(0, H - 0.4, z); g.add(chord);
    const low = new THREE.Mesh(new THREE.BoxGeometry(W, 0.14, 0.14), darkSteel); low.position.set(0, H - 1.6, z); g.add(low);
    for (let x = -HALL.hw + 1; x < HALL.hw; x += 2.2) {
      const v = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.4, 0.08), darkSteel); v.position.set(x, H - 1.0, z); v.rotation.z = ((x / 2.2) | 0) % 2 ? 0.6 : -0.6; g.add(v);
    }
    for (const x of [-9, -3, 3, 9]) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.06, 0.9), lightMat);
      panel.position.set(x, H - 2.0, z + 2.2); g.add(panel);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xfff6e6, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.55 }));
      sp.scale.set(5, 2.5, 1); sp.position.set(x, H - 2.1, z + 2.2); g.add(sp);
    }
  }
  // LED boards along the court edge
  // one strip with each phrase whole, spaced evenly, so where the strip repeats nothing is cut
  const BW = 2048;
  const drawBoards = (c: CanvasRenderingContext2D) => {
    // the game's name in the page's language, and the site's
    const words = [boardTitle, "GAMELAKE.COM", boardTitle, "GAMELAKE.COM"];
    c.fillStyle = "#050912"; c.fillRect(0, 0, BW, 64);
    c.textBaseline = "middle";
    // the largest size that leaves at least 140 px between phrases (the fallback font is wider than Barlow)
    let size = 46, widths: number[] = [];
    for (; size > 20; size -= 2) {
      c.font = `italic 800 ${size}px 'Barlow Condensed', sans-serif`;
      widths = words.map((w) => c.measureText(w).width);
      if (widths.reduce((a, b) => a + b, 0) + 140 * words.length <= BW) break;
    }
    const gap = (BW - widths.reduce((a, b) => a + b, 0)) / words.length;
    let x = gap / 2;
    words.forEach((w, i) => { c.fillStyle = i % 2 ? "#ffb547" : "#f4f6fb"; c.fillText(w, x, 34); x += widths[i] + gap; });
  };
  const boards = canvasTex(BW, 64, drawBoards);
  // drawn again once the font has arrived (measured with the fallback font, the words overlapped)
  document.fonts?.load("italic 800 44px 'Barlow Condensed'").then(() => { drawBoards((boards.image as HTMLCanvasElement).getContext("2d")!); boards.needsUpdate = true; }).catch(() => {});
  boards.wrapS = THREE.RepeatWrapping;
  const boardMat = new THREE.MeshBasicMaterial({ map: boards });
  // a closed ring (Shoaib, 22 Nov 2026: a ball got out through the corner gap): the ball's walls in BOARDS sit on their inner faces
  const { x: bx, zFront: bf, zBack: bb } = BOARDS;
  const ring: [number, number, number, number][] = [
    [0, bf + 0.06, Math.PI, 2 * bx + 0.24], [0, bb - 0.06, 0, 2 * bx + 0.24],
    [-bx - 0.06, (bf + bb) / 2, -Math.PI / 2, bf - bb + 0.24], [bx + 0.06, (bf + bb) / 2, Math.PI / 2, bf - bb + 0.24],
  ];
  let front: THREE.Mesh | null = null;
  for (const [x, z, ry, len] of ring) {
    const geo = new THREE.BoxGeometry(len, 0.8, 0.12);
    // the same lettering size on every board: the strip repeats by length, not stretched to it
    const uv = geo.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setX(i, (uv.getX(i) * len) / 17.3);
    const b = new THREE.Mesh(geo, boardMat);
    b.position.set(x, 0.4, z); b.rotation.y = ry; g.add(b);
    if (!front) { front = b; b.userData.keep = true; }
  }
  // banners on the walls in the kit colours
  const banner = (col: string, text: string) => canvasTex(256, 512, (c) => {
    c.fillStyle = col; c.fillRect(0, 0, 256, 512);
    c.fillStyle = "rgba(255,255,255,0.9)"; c.font = "italic 800 56px 'Barlow Condensed', sans-serif"; c.textAlign = "center";
    c.save(); c.translate(128, 256); c.rotate(-Math.PI / 2); c.fillText(text, 0, 20); c.restore();
  });
  const bannerSpots: [number, number, number, string, string][] = [
    [-HALL.hw + 0.05, -4, Math.PI / 2, "#ff5a2c", "HOME"], [-HALL.hw + 0.05, -16, Math.PI / 2, "#3fa9ff", "AWAY"],
    [HALL.hw - 0.05, -4, -Math.PI / 2, "#3fa9ff", "AWAY"], [HALL.hw - 0.05, -16, -Math.PI / 2, "#ff5a2c", "HOME"],
  ];
  for (const [x, z, ry, col, text] of bannerSpots) {
    const b = new THREE.Mesh(new THREE.PlaneGeometry(2, 4), new THREE.MeshStandardMaterial({ map: banner(col, text), roughness: 0.8 }));
    b.position.set(x, 6.5, z); b.rotation.y = ry; g.add(b);
  }
  // netting behind the goal, floor to roof: hidden while the in-goal camera sits behind it
  const fence = canvasTex(64, 64, (c) => { c.strokeStyle = "rgba(18,22,30,1)"; c.lineWidth = 3; c.strokeRect(0, 0, 64, 64); });
  fence.wrapS = fence.wrapT = THREE.RepeatWrapping; fence.repeat.set(26 * 3, 8 * 3);
  const fenceGroup = new THREE.Group();
  const fm = new THREE.Mesh(new THREE.PlaneGeometry(26, 8), new THREE.MeshBasicMaterial({ map: fence, transparent: true, opacity: 0.5, depthWrite: false }));
  fm.position.set(0, 4.8, 5.4); fm.rotation.y = Math.PI; fm.userData.keep = true; fenceGroup.add(fm);
  for (let i = 0; i <= 4; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 8.8, 8), steel); p.position.set(-13 + i * 6.5, 4.4, 5.45); p.userData.keep = true; fenceGroup.add(p); }
  // the board behind the goal goes with the netting: hidden while the in-goal camera sits behind it (it filled the screen)
  if (front) fenceGroup.add(front);
  g.add(fenceGroup);

  // empty bleachers: behind the goal (past the netting) and down the left touchline
  type Stand = { o: THREE.Vector3; ry: number; len: number; rows: number };
  const stands: Stand[] = [
    { o: new THREE.Vector3(0, 0, 6.4), ry: Math.PI, len: 24, rows: 7 },
    { o: new THREE.Vector3(-13.9, 0, -12), ry: -Math.PI / 2, len: 22, rows: 3 },
  ];
  const ROW_H = 0.45, ROW_D = 0.8;
  const benchMat = new THREE.MeshStandardMaterial({ color: 0x8e96a3, roughness: 0.5, metalness: 0.3 });
  for (const s of stands) {
    const st = new THREE.Group();
    st.position.copy(s.o); st.rotation.y = s.ry;
    for (let r = 0; r < s.rows; r++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(s.len, 0.08, ROW_D), darkSteel);
      step.position.set(0, (r + 1) * ROW_H, -(r * ROW_D)); st.add(step);
      const bench = new THREE.Mesh(new THREE.BoxGeometry(s.len, 0.06, 0.32), benchMat);
      bench.position.set(0, (r + 1) * ROW_H + 0.42, -(r * ROW_D) - 0.2); st.add(bench);
      const rise = new THREE.Mesh(new THREE.BoxGeometry(s.len, ROW_H, 0.05), darkSteel);
      rise.position.set(0, (r + 0.5) * ROW_H, -(r * ROW_D) + ROW_D / 2); st.add(rise);
    }
    g.add(st);
  }
  mergeStatic(g);
  return {
    group: g,
    fence: fenceGroup,
    cheer: (_k: number) => {}, // no crowd: the hall is empty
    step(t: number) { boards.offset.x = (t * 0.03) % 1; },
  };
}

/** Fold every plain mesh under `g` into one mesh per material (dozens of rows and posts → a handful of draw calls). */
function mergeStatic(g: THREE.Group) {
  g.updateMatrixWorld(true);
  const by = new Map<THREE.Material, THREE.BufferGeometry[]>();
  const drop: THREE.Mesh[] = [];
  g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh || m.userData.keep || (m as unknown as THREE.InstancedMesh).isInstancedMesh || Array.isArray(m.material)) return;
    const geo = m.geometry.clone().applyMatrix4(m.matrixWorld);
    for (const k of Object.keys(geo.attributes)) if (!["position", "normal", "uv"].includes(k)) geo.deleteAttribute(k);
    const gi = geo.index ? geo.toNonIndexed() : geo;
    (by.get(m.material) ?? by.set(m.material, []).get(m.material)!).push(gi);
    drop.push(m);
  });
  for (const m of drop) m.removeFromParent();
  const inv = new THREE.Matrix4().copy(g.matrixWorld).invert();
  for (const [mat, list] of by) {
    const merged = mergeGeometries(list);
    if (!merged) continue;
    merged.applyMatrix4(inv);
    g.add(new THREE.Mesh(merged, mat));
  }
}

/** The boards' words: the game's name in the page's language (set by buildStadium before the hall is built). */
let boardTitle = "PENALTY SHOOTOUT";

export function buildStadium(scene: THREE.Scene, phone = false, title = "PENALTY SHOOTOUT") {
  boardTitle = title;
  scene.background = new THREE.Color(0x0a0e15);
  scene.fog = new THREE.Fog(0x0a0e15, 16, 46); // everything behind the play fades into the dark
  const glow = glowTex();
  scene.add(court());
  const gl = goal();
  scene.add(gl.group);
  const h = hall(glow);
  scene.add(h.group);
  // indoor light: bright, even, slightly warm from the panels; a soft key for contact shadows
  scene.add(new THREE.HemisphereLight(0xf4f6ff, 0x2a3a26, 0.95));
  const key = new THREE.DirectionalLight(0xfff6e8, 1.6);
  key.position.set(-4, 14, 6);
  key.target.position.set(0, 0, -5);
  key.castShadow = true;
  key.shadow.mapSize.set(phone ? 1024 : 2048, phone ? 1024 : 2048);
  const sc = key.shadow.camera as THREE.OrthographicCamera;
  sc.left = -10; sc.right = 10; sc.top = 16; sc.bottom = -10; sc.near = 2; sc.far = 40;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 4;
  scene.add(key, key.target);
  const fill = new THREE.DirectionalLight(0xe8efff, 0.5);
  fill.position.set(6, 10, -20);
  scene.add(fill);
  return { net: gl.net, stands: h };
}
