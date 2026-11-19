/**
 * Dune Canyon (golden-hour desert) and Frost Pass (alpine dawn) worlds. Both share one base (road, kerbs, verges,
 * barriers, boards, start gantry, grandstand) and add their own scenery along the track samples.
 */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { boards, canvasTex, catchFence, grandstand, straightAt, rng, rubberLine, skyDome, strip, wallBand, markScenery } from "./kit";
import { KERB, type Track } from "./track";
import type { Quality } from "./quality";

function nearTrack(T: Track, x: number, z: number): number {
  let d = 1e9;
  for (let i = 0; i < T.S.length; i += 3) d = Math.min(d, Math.hypot(T.S[i].x - x, T.S[i].z - z));
  return d;
}
function clean(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const n = g.index ? g.toNonIndexed() : g;
  for (const k of Object.keys(n.attributes)) if (k !== "position" && k !== "normal" && k !== "color") n.deleteAttribute(k);
  return n;
}
function paint(g: THREE.BufferGeometry, c: THREE.Color | number): THREE.BufferGeometry {
  const col = new THREE.Color(c);
  const n = g.getAttribute("position").count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    a[i * 3] = col.r;
    a[i * 3 + 1] = col.g;
    a[i * 3 + 2] = col.b;
  }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3));
  return g;
}
/** A strip along the track between laps distances s0..s1 (metres). */
function stripRange(T: Track, a0: number, a1: number, y: number, s0: number, s1: number, vScale = 8): THREE.BufferGeometry {
  const S = T.S;
  const n = S.length;
  const k = T.len / n;
  const o0 = Math.max(a0, a1);
  const o1 = Math.min(a0, a1);
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  let c = 0;
  for (let i = Math.floor(s0 / k); i <= Math.ceil(s1 / k) && i <= n; i++) {
    const p = S[i % n];
    for (const o of [o0, o1]) {
      pos.push(p.x + p.nx * o, y, p.z + p.nz * o);
      uv.push(o === o0 ? 0 : 1, (i * k) / vScale);
    }
    if (i < Math.ceil(s1 / k) && i < n) idx.push(c, c + 2, c + 1, c + 1, c + 2, c + 3);
    c += 2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
function jitter(g: THREE.BufferGeometry, amt: number, rand: () => number, keepY = false) {
  const p = g.getAttribute("position") as THREE.BufferAttribute;
  const seen = new Map<string, [number, number, number]>();
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    let d = seen.get(key);
    if (!d) {
      d = [(rand() - 0.5) * amt, keepY ? 0 : (rand() - 0.5) * amt, (rand() - 0.5) * amt];
      seen.set(key, d);
    }
    p.setXYZ(i, p.getX(i) + d[0], p.getY(i) + d[1], p.getZ(i) + d[2]);
  }
  g.computeVertexNormals();
}

type Base = {
  sky: [number, number, number];
  sunPos: [number, number, number];
  sunCol: [string, string];
  ground: { base: string; speck: [number, number, number][]; scale: number; ripple?: boolean };
  asphalt: string;
  asphaltTint: number;
  verge: string;
  kerb: [string, string];
  wall: { body: string; stripe: string; cap: number };
  fence: number;
  board: { words: string[]; cols: [string, string][] };
  stand: [number, number];
  name: string;
  gantryCol: string;
};

function sunSprite(sc: THREE.Scene, pos: [number, number, number], cols: [string, string], size: number) {
  const sun = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: canvasTex(128, 128, (g) => {
        const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
        gr.addColorStop(0, cols[0]);
        gr.addColorStop(0.22, cols[0]);
        gr.addColorStop(0.45, cols[1]);
        gr.addColorStop(1, "rgba(255,200,140,0)");
        g.fillStyle = gr;
        g.fillRect(0, 0, 128, 128);
      }),
      fog: false,
      depthWrite: false,
    }),
  );
  sun.position.set(...pos);
  sun.scale.setScalar(size);
  sc.add(sun);
}

function base(sc: THREE.Scene, T: Track, q: Quality, b: Base) {
  const hw = T.hw;
  const phone = q < 2;
  sc.add(skyDome(...b.sky));
  sunSprite(sc, b.sunPos, b.sunCol, 300);

  // ground
  const gT = canvasTex(256, 256, (g) => {
    g.fillStyle = b.ground.base;
    g.fillRect(0, 0, 256, 256);
    const r = rng(3);
    for (let i = 0; i < 9000; i++) {
      const [R, G, B] = b.ground.speck[Math.floor(r() * b.ground.speck.length)];
      g.fillStyle = `rgba(${R},${G},${B},${0.25 + r() * 0.4})`;
      g.fillRect(r() * 256, r() * 256, 2, 2);
    }
    if (b.ground.ripple) {
      g.strokeStyle = "rgba(120,70,30,.12)";
      g.lineWidth = 2;
      for (let y = 0; y < 256; y += 9) {
        g.beginPath();
        g.moveTo(0, y);
        for (let x = 0; x <= 256; x += 16) g.lineTo(x, y + Math.sin(x * 0.07 + y) * 3);
        g.stroke();
      }
    }
  });
  gT.repeat.set(b.ground.scale, b.ground.scale);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(2800, 2800), new THREE.MeshStandardMaterial({ map: gT, roughness: 0.97 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.04;
  ground.receiveShadow = true;
  ground.userData.surf = "ground";
  ground.userData.span = [2800, 2800];
  sc.add(ground);

  // asphalt
  const grain = canvasTex(512, 512, (g) => {
    g.fillStyle = b.asphalt;
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 60000; i++) {
      const v = 70 + Math.random() * 90;
      g.fillStyle = `rgba(${v},${v},${v + 4},.55)`;
      g.fillRect(Math.random() * 512, Math.random() * 512, 1.4, 1.4);
    }
    g.strokeStyle = "rgba(20,20,26,.3)";
    g.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.moveTo(Math.random() * 512, 0);
      g.bezierCurveTo(Math.random() * 512, 170, Math.random() * 512, 340, Math.random() * 512, 512);
      g.stroke();
    }
  });
  grain.repeat.set(2, 1);
  const road = new THREE.Mesh(strip(T, -hw, hw, 0, 14), new THREE.MeshStandardMaterial({ color: b.asphaltTint, map: grain, roughnessMap: grain, roughness: 0.88 }));
  road.receiveShadow = true;
  road.userData.surf = "road";
  road.userData.span = [hw * 2, 14];
  sc.add(road);
  rubberLine(sc, T, 0.26);

  // verges between kerb and barrier
  const vT = canvasTex(128, 128, (g) => {
    g.fillStyle = b.verge;
    g.fillRect(0, 0, 128, 128);
    const r = rng(8);
    for (let i = 0; i < 1800; i++) {
      g.fillStyle = `rgba(0,0,0,${r() * 0.07})`;
      g.fillRect(r() * 128, r() * 128, 2, 2);
    }
  });
  for (const s of [-1, 1]) {
    const g = strip(T, s * (hw + KERB), s * (T.wall + 0.6), -0.01, 3);
    const uv = g.getAttribute("uv") as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 4);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: vT, roughness: 0.95 }));
    m.userData.surf = "verge";
    m.userData.span = [(T.wall + 0.6 - hw - KERB) / 4, 3];
    m.receiveShadow = true;
    sc.add(m);
  }
  // kerbs and lines
  const kerbT = canvasTex(16, 128, (g) => {
    for (let i = 0; i < 4; i++) {
      g.fillStyle = i % 2 ? b.kerb[1] : b.kerb[0];
      g.fillRect(0, i * 32, 16, 32);
    }
  });
  for (const s of [-1, 1]) {
    const m = new THREE.Mesh(strip(T, s * hw, s * (hw + KERB), 0.025, 4), new THREE.MeshStandardMaterial({ map: kerbT, roughness: 0.55 }));
    m.receiveShadow = true;
    sc.add(m);
  }
  const lineMat = new THREE.MeshStandardMaterial({ color: 0xf4f4ee, roughness: 0.6 });
  for (const s of [-1, 1]) sc.add(new THREE.Mesh(strip(T, s * (hw - 0.45), s * (hw - 0.25), 0.012, 8), lineMat));
  {
    const n = T.S.length;
    const dash = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.18, 3).rotateX(-Math.PI / 2), lineMat, Math.ceil(n / 9));
    const m4 = new THREE.Matrix4();
    const qq = new THREE.Quaternion();
    let k = 0;
    for (let i = 0; i < n; i += 9) {
      const p = T.S[i];
      qq.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(p.tx, p.tz));
      m4.compose(new THREE.Vector3(p.x, 0.012, p.z), qq, new THREE.Vector3(1, 1, 1));
      dash.setMatrixAt(k++, m4);
    }
    dash.count = k;
    sc.add(dash);
  }

  // barriers
  const wallT = canvasTex(128, 64, (g) => {
    g.fillStyle = b.wall.body;
    g.fillRect(0, 0, 128, 64);
    g.fillStyle = b.wall.stripe;
    g.fillRect(0, 6, 128, 8);
    const r = rng(6);
    for (let i = 0; i < 500; i++) {
      g.fillStyle = `rgba(60,50,40,${r() * 0.1})`;
      g.fillRect(r() * 128, 16 + r() * 48, 3, 2);
    }
    g.fillStyle = "rgba(0,0,0,.2)";
    g.fillRect(0, 0, 2, 64);
  });
  const concrete = new THREE.MeshStandardMaterial({ map: wallT, roughness: 0.85, side: THREE.DoubleSide });
  const capMat = new THREE.MeshStandardMaterial({ color: b.wall.cap, roughness: 0.85 });
  for (const s of [-1, 1]) {
    const o = s * (T.wall + 0.3);
    const face = new THREE.Mesh(wallBand(T, o, 0, 1.0), concrete);
    face.userData.surf = "wall";
    face.userData.span = [8 * (T.len / T.S.length), 1];
    face.castShadow = true;
    face.receiveShadow = true;
    sc.add(face);
    sc.add(new THREE.Mesh(strip(T, o - 0.3, o + 0.3, 1.0, 8, 2), capMat));
    if (q > 0) catchFence(sc, T, s * (T.wall + 0.45), 1.05, 3.4, b.fence);
  }
  const board = (bg: string, fg: string, word: string) => (g: CanvasRenderingContext2D) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, 256, 64);
    g.fillStyle = fg;
    g.font = "bold 32px system-ui, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(word, 128, 34);
  };
  for (const s of [-1, 1]) boards(sc, T, s * (T.wall + 0.29), 36, b.board.words.map((w, i) => board(b.board.cols[i][0], b.board.cols[i][1], w)));
  const inStand = grandstand(sc, T, straightAt(T, 80, -0.1, 0.06).i, -1, b.stand[0], b.stand[1], 80);

  // start gantry
  {
    const p = T.S[0];
    const lg = new THREE.Group();
    lg.position.set(p.x, 0, p.z);
    lg.rotation.y = Math.atan2(p.tx, p.tz);
    const chk = canvasTex(256, 32, (g) => {
      for (let x = 0; x < 16; x++)
        for (let y = 0; y < 2; y++) {
          g.fillStyle = (x + y) % 2 ? "#111" : "#eee";
          g.fillRect(x * 16, y * 16, 16, 16);
        }
    });
    const line = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, 1.2).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: chk, roughness: 0.6 }));
    line.position.y = 0.02;
    lg.add(line);
    const steel = new THREE.MeshStandardMaterial({ color: 0x3c4049, metalness: 0.7, roughness: 0.35 });
    for (const s of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7, 0.5), steel);
      leg.position.set(s * (T.wall + 0.3), 3.5, 0);
      lg.add(leg);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry((T.wall + 0.3) * 2 + 0.5, 1.1, 0.6), steel);
    beam.position.set(0, 7, 0);
    lg.add(beam);
    const banner = new THREE.Mesh(
      new THREE.PlaneGeometry(hw * 2, 1.05),
      new THREE.MeshStandardMaterial({
        map: canvasTex(512, 64, (g) => {
          g.fillStyle = b.gantryCol;
          g.fillRect(0, 0, 512, 64);
          g.fillStyle = "#ffffff";
          g.font = "bold 40px system-ui, sans-serif";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText(b.name, 256, 34);
        }),
        roughness: 0.6,
        side: THREE.DoubleSide,
      }),
    );
    banner.position.set(0, 7, 0.32);
    banner.rotation.y = Math.PI;
    lg.add(banner);
    lg.traverse((o) => {
      if (o instanceof THREE.Mesh) o.castShadow = true;
    });
    sc.add(lg);
  }
  return { inStand, phone };
}

const bounds = (T: Track) => {
  const xs = T.S.map((p) => p.x);
  const zs = T.S.map((p) => p.z);
  return { cx: (Math.min(...xs) + Math.max(...xs)) / 2, cz: (Math.min(...zs) + Math.max(...zs)) / 2 };
};

/** Layered rock: vertex colours in horizontal bands (red, orange, cream). */
function layered(g: THREE.BufferGeometry, bands: number[], h: number): THREE.BufferGeometry {
  const p = g.getAttribute("position") as THREE.BufferAttribute;
  const a = new Float32Array(p.count * 3);
  const cols = bands.map((c) => new THREE.Color(c));
  let minY = 1e9;
  for (let i = 0; i < p.count; i++) minY = Math.min(minY, p.getY(i));
  for (let i = 0; i < p.count; i++) {
    const y = (p.getY(i) - minY) / h;
    const c = cols[Math.min(cols.length - 1, Math.floor(y * cols.length * 1.4) % cols.length)];
    const sh = 0.62 + (y % 0.17) * 0.9 + y * 0.25;
    a[i * 3] = c.r * sh;
    a[i * 3 + 1] = c.g * sh;
    a[i * 3 + 2] = c.b * sh;
  }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3));
  return g;
}

export function buildDune(sc: THREE.Scene, T: Track, q: Quality = 2) {
  const rand = rng(41);
  const { cx, cz } = bounds(T);
  const { inStand, phone } = base(sc, T, q, {
    sky: [0x4f78c2, 0xffc78e, 0xe6a56e],
    sunPos: [-820, 190, -620],
    sunCol: ["rgba(255,244,214,1)", "rgba(255,190,110,.35)"],
    ground: { base: "#d9ad74", speck: [[190, 140, 84], [235, 200, 140], [160, 100, 60]], scale: 140, ripple: true },
    asphalt: "#5c5a5d",
    asphaltTint: 0x6b6a6e,
    verge: "#c99c63",
    kerb: ["#e8e2d4", "#d8561e"],
    wall: { body: "#e3cfa6", stripe: "#d8561e", cap: 0xd7c49b },
    fence: 0x9c8f7d,
    board: { words: ["GAMELAKE", "DUNE CANYON", "SAND RUN"], cols: [["#d8561e", "#ffffff"], ["#fff1d0", "#7a3418"], ["#2a4f8f", "#ffd25a"]] },
    stand: [0xd8561e, 0xe3cfa6],
    name: "DUNE CANYON",
    gantryCol: "#d8561e",
  });
  const clear = (x: number, z: number, r: number) => nearTrack(T, x, z) > T.wall + r && !inStand(x, z, r);
  const n = T.S.length;
  const bands = [0x8f3a24, 0xa8502f, 0xc4713f, 0xd9a068, 0x7d301f];

  // distant mesas and buttes, hazy
  {
    const far: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + rand() * 0.3;
      const r = 900 + rand() * 260;
      const h = 70 + rand() * 120;
      const w = 90 + rand() * 120;
      const g = new THREE.CylinderGeometry(w * 0.7, w, h, 9, 5);
      jitter(g, 14, rand, true);
      g.translate(cx + Math.cos(a) * r, h / 2 - 2, cz + Math.sin(a) * r);
      far.push(clean(layered(g, bands, h)));
    }
    sc.add(new THREE.Mesh(mergeGeometries(far), new THREE.MeshBasicMaterial({ vertexColors: true, fog: true })));
  }

  const sc0 = sc.children.length;
  // canyon walls: layered rock blocks behind the fences, thick on the outside of bends
  {
    const blocks: THREE.BufferGeometry[] = [];
    const every = q === 0 ? 20 : 11;
    for (let i = 0; i < n; i += every) {
      for (const s of [-1, 1]) {
        if (rand() < 0.4) continue;
        const p = T.S[(i + Math.floor(rand() * 4)) % n];
        const d = T.wall + 24 + rand() * 34;
        const x = p.x + p.nx * s * d;
        const z = p.z + p.nz * s * d;
        const room = nearTrack(T, x, z) - T.wall - 4;
        if (room < 10 || inStand(x, z, 20)) continue;
        const h = 14 + rand() * 34;
        // the block's corners stay clear of the barrier (half its diagonal fits in the room)
        const w = Math.min(20 + rand() * 24, room * 1.3);
        const dd = Math.min(16 + rand() * 20, room * 1.3);
        const g = new THREE.BoxGeometry(w, h, dd, 4, 9, 4);
        jitter(g, 2.6, rand);
        g.rotateY(rand() * 3);
        g.translate(x, h / 2 - 1, z);
        blocks.push(clean(layered(g, bands, h)));
      }
    }
    if (blocks.length) {
      const m = new THREE.Mesh(mergeGeometries(blocks), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true }));
      m.castShadow = q > 0;
      m.receiveShadow = true;
      sc.add(m);
    }
  }
  markScenery(sc, sc0, "rocks");

  // sand dunes, smooth and low, near the track
  {
    const du: THREE.BufferGeometry[] = [];
    for (let k = 0; k < (q === 0 ? 40 : 90); k++) {
      const i = Math.floor(rand() * n);
      const p = T.S[i];
      const s = rand() < 0.5 ? -1 : 1;
      const d = T.wall + 12 + rand() * 40;
      const x = p.x + p.nx * s * d;
      const z = p.z + p.nz * s * d;
      const room = nearTrack(T, x, z) - T.wall - 3;
      if (room < 8 || inStand(x, z, 12)) continue;
      const g = new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2);
      g.scale(Math.min(18 + rand() * 30, room), 2 + rand() * 4.5, Math.min(12 + rand() * 20, room));
      g.rotateY(rand() * 3);
      g.translate(x, -0.1, z);
      du.push(clean(paint(g, rand() < 0.5 ? 0xe2b97e : 0xd8a96d)));
    }
    if (du.length) {
      const m = new THREE.Mesh(mergeGeometries(du), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
      m.receiveShadow = true;
      sc.add(m);
    }
  }

  const sc1 = sc.children.length;
  // cacti, shrubs and rocks
  {
    const green: THREE.BufferGeometry[] = [];
    const brush: THREE.BufferGeometry[] = [];
    const rocks: THREE.BufferGeometry[] = [];
    const count = q === 0 ? 70 : phone ? 150 : 260;
    for (let k = 0; k < count; k++) {
      const i = Math.floor(rand() * n);
      const p = T.S[i];
      const s = rand() < 0.5 ? -1 : 1;
      const d = T.wall + 3 + rand() * 36;
      const x = p.x + p.nx * s * d;
      const z = p.z + p.nz * s * d;
      if (!clear(x, z, 2)) continue;
      const t = rand();
      if (t < 0.38) {
        const h = 2.2 + rand() * 3.4;
        const tr = new THREE.CylinderGeometry(0.28, 0.34, h, 8);
        tr.translate(x, h / 2, z);
        green.push(clean(tr));
        for (const a of [-1, 1]) {
          if (rand() < 0.35) continue;
          const y = h * (0.35 + rand() * 0.3);
          const arm = new THREE.CylinderGeometry(0.17, 0.2, 1.1, 7);
          arm.rotateZ(Math.PI / 2);
          arm.translate(x + a * 0.7, y, z);
          const up = new THREE.CylinderGeometry(0.17, 0.17, 0.9 + rand(), 7);
          up.translate(x + a * 1.25, y + 0.5, z);
          green.push(clean(arm), clean(up));
        }
      } else if (t < 0.7) {
        const g = new THREE.IcosahedronGeometry(0.5 + rand() * 0.5, 1);
        g.scale(1.4, 0.7, 1.2);
        g.translate(x, 0.3, z);
        brush.push(clean(g));
      } else {
        const g = new THREE.IcosahedronGeometry(0.5 + rand() * 1.5, 0);
        jitter(g, 0.5, rand);
        g.scale(1.2, 0.8, 1);
        g.translate(x, 0.3, z);
        rocks.push(clean(paint(g, rand() < 0.5 ? 0xa8643c : 0x8c5236)));
      }
    }
    if (green.length) sc.add(new THREE.Mesh(mergeGeometries(green), new THREE.MeshStandardMaterial({ color: 0x4f7e3e, roughness: 0.8 })));
    if (brush.length) sc.add(new THREE.Mesh(mergeGeometries(brush), new THREE.MeshStandardMaterial({ color: 0x8b8a46, roughness: 1 })));
    if (rocks.length) {
      const m = new THREE.Mesh(mergeGeometries(rocks), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true }));
      m.castShadow = q > 0;
      sc.add(m);
    }
  }
  markScenery(sc, sc1, "plants");

  // a natural rock arch over the run after the start
  {
    let best = Math.round(n * 0.1);
    let bk = 1;
    for (let i = Math.round(n * 0.06); i < Math.round(n * 0.3); i++) {
      let k = 0;
      for (let d = -20; d <= 20; d += 4) k += Math.abs(T.S[(i + d + n) % n].k);
      if (k < bk) {
        bk = k;
        best = i;
      }
    }
    const p = T.S[best];
    const R = T.wall + 5;
    const rock = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true });
    const parts: THREE.BufferGeometry[] = [];
    const arch = new THREE.TorusGeometry(R, 3.2, 8, 22, Math.PI);
    jitter(arch, 1.4, rand);
    parts.push(clean(layered(arch, bands, R * 2)));
    for (const s of [-1, 1]) {
      const col = new THREE.CylinderGeometry(3.6, 4.6, 7, 9, 3);
      jitter(col, 1.4, rand, true);
      col.translate(s * R, 3.4, 0);
      parts.push(clean(layered(col, bands, 7)));
      const bag = new THREE.IcosahedronGeometry(5, 1);
      jitter(bag, 2, rand);
      bag.scale(1.1, 0.8, 1.1);
      bag.translate(s * (R + 3), 1.5, 3);
      parts.push(clean(layered(bag, bands, 8)));
    }
    const m = new THREE.Mesh(mergeGeometries(parts), rock);
    m.position.set(p.x, 0.5, p.z);
    m.rotation.y = Math.atan2(-p.nz, p.nx);
    m.castShadow = true;
    sc.add(m);
  }

  // a wooden windmill pump and a signpost near the start straight: small human touches
  {
    const p = T.S[Math.round(n * 0.05)];
    const x = p.x + p.nx * (T.wall + 14);
    const z = p.z + p.nz * (T.wall + 14);
    const wood = new THREE.MeshStandardMaterial({ color: 0x7a5636, roughness: 0.9 });
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.9, 11, 4), wood);
    tower.position.set(x, 5.5, z);
    tower.rotation.y = Math.PI / 4;
    sc.add(tower);
    const hub = new THREE.Group();
    hub.position.set(x, 11, z);
    for (let k = 0; k < 8; k++) {
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.25, 3.2, 0.06), new THREE.MeshStandardMaterial({ color: 0xcfd4d6, metalness: 0.5, roughness: 0.5 }));
      bl.position.set(0, 1.6, 0);
      const pivot = new THREE.Group();
      pivot.rotation.z = (k / 8) * Math.PI * 2;
      pivot.add(bl);
      hub.add(pivot);
    }
    hub.rotation.y = Math.atan2(p.nx, p.nz);
    sc.add(hub);
  }
}

// ------------------------------------------------------------------ Frost Pass

export class Flakes {
  points: THREE.Points;
  private v: Float32Array;
  constructor(sc: THREE.Scene, n = 300) {
    const pos = new Float32Array(n * 3);
    this.v = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 70;
      pos[i * 3 + 1] = Math.random() * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 70;
      this.v[i * 3] = 0.2 + Math.random() * 0.5;
      this.v[i * 3 + 1] = -(0.9 + Math.random() * 1.0);
      this.v[i * 3 + 2] = (Math.random() - 0.5) * 0.4;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const tex = canvasTex(32, 32, (c) => {
      c.clearRect(0, 0, 32, 32);
      const gr = c.createRadialGradient(16, 16, 0, 16, 16, 15);
      gr.addColorStop(0, "rgba(255,255,255,1)");
      gr.addColorStop(0.5, "rgba(255,255,255,.7)");
      gr.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = gr;
      c.fillRect(0, 0, 32, 32);
    });
    this.points = new THREE.Points(g, new THREE.PointsMaterial({ map: tex, size: 0.22, transparent: true, depthWrite: false, color: 0xffffff }));
    this.points.frustumCulled = false;
    sc.add(this.points);
  }
  update(dt: number, cx: number, cz: number, t: number) {
    const pos = this.points.geometry.getAttribute("position") as THREE.BufferAttribute;
    const a = pos.array as Float32Array;
    for (let i = 0; i < pos.count; i++) {
      a[i * 3] += (this.v[i * 3] + Math.sin(t * 0.9 + i) * 0.35) * dt;
      a[i * 3 + 1] += this.v[i * 3 + 1] * dt;
      a[i * 3 + 2] += (this.v[i * 3 + 2] + Math.cos(t * 0.8 + i * 0.7) * 0.35) * dt;
      const dx = a[i * 3] - cx;
      const dz = a[i * 3 + 2] - cz;
      if (a[i * 3 + 1] < 0.05 || Math.abs(dx) > 35 || Math.abs(dz) > 35) {
        a[i * 3] = cx + (Math.random() - 0.5) * 70;
        a[i * 3 + 1] = 10 + Math.random() * 8;
        a[i * 3 + 2] = cz + (Math.random() - 0.5) * 70;
      }
    }
    pos.needsUpdate = true;
  }
}

export function buildFrost(sc: THREE.Scene, T: Track, q: Quality = 2) {
  const rand = rng(53);
  const { cx, cz } = bounds(T);
  const hw = T.hw;
  const { inStand, phone } = base(sc, T, q, {
    sky: [0x6fa4dc, 0xe3eef8, 0xcfdbe6],
    sunPos: [700, 150, -820],
    sunCol: ["rgba(255,252,240,1)", "rgba(255,236,210,.3)"],
    ground: { base: "#e9f1f8", speck: [[200, 220, 238], [255, 255, 255], [170, 195, 220]], scale: 150 },
    asphalt: "#3e4650",
    asphaltTint: 0x59626d,
    verge: "#dfe9f2",
    kerb: ["#f4f7fb", "#2a7bd6"],
    wall: { body: "#3c5a78", stripe: "#f4f7fb", cap: 0xe8eff6 },
    fence: 0x7e93a8,
    board: { words: ["GAMELAKE", "FROST PASS", "ICE ZONE"], cols: [["#2a7bd6", "#ffffff"], ["#ffffff", "#1e4f8a"], ["#d8341f", "#ffffff"]] },
    stand: [0x2a7bd6, 0xdfe9f2],
    name: "FROST PASS",
    gantryCol: "#2a7bd6",
  });
  const clear = (x: number, z: number, r: number) => nearTrack(T, x, z) > T.wall + r && !inStand(x, z, r);
  const n = T.S.length;

  // ice patches: glossy blue sheets on the road
  {
    const ice = new THREE.MeshStandardMaterial({ color: 0xa9ddf7, roughness: 0.06, metalness: 0.15, transparent: true, opacity: 0.88 });
    for (const p of T.def.patches) {
      const m = new THREE.Mesh(stripRange(T, p.o0 - 0.6, p.o1 + 0.6, 0.03, p.s0, p.s1), ice);
      m.receiveShadow = true;
      sc.add(m);
    }
  }

  // mountains all round, snow-capped, hazy
  {
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + rand() * 0.3;
      const r = 950 + rand() * 200;
      const h = 220 + rand() * 220;
      const w = 280 + rand() * 180;
      const g = new THREE.ConeGeometry(w, h, 11, 7, true);
      jitter(g, 26, rand);
      const pos = g.getAttribute("position") as THREE.BufferAttribute;
      const col: number[] = [];
      const rock = new THREE.Color(0x3f5a78);
      const snow = new THREE.Color(0xf6f9fd);
      for (let k = 0; k < pos.count; k++) {
        const y = pos.getY(k) / h + 0.5;
        const line = 0.5 + Math.sin(Math.atan2(pos.getZ(k), pos.getX(k)) * 6) * 0.06;
        const c = y > line ? snow : rock.clone().lerp(new THREE.Color(0x7b93b0), 1 - y);
        col.push(c.r, c.g, c.b);
      }
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
      m.position.set(cx + Math.cos(a) * r, h / 2 - 8, cz + Math.sin(a) * r);
      sc.add(m);
    }
  }

  // snowbanks behind the barriers
  {
    const banks: THREE.BufferGeometry[] = [];
    const step = Math.max(2, Math.round((q === 0 ? 9 : 5) / (T.len / n)));
    for (let i = 0; i < n; i += step) {
      for (const s of [-1, 1]) {
        const p = T.S[i];
        const d = T.wall + 1.3 + rand() * 1.8;
        const g = new THREE.IcosahedronGeometry(1, 1);
        g.scale(2.6 + rand() * 1.8, 0.8 + rand() * 0.9, 2 + rand() * 1.2);
        g.rotateY(Math.atan2(p.tx, p.tz));
        g.translate(p.x + p.nx * s * d, 0.15, p.z + p.nz * s * d);
        banks.push(clean(g));
      }
    }
    const m = new THREE.Mesh(mergeGeometries(banks), new THREE.MeshStandardMaterial({ color: 0xf5f9fd, roughness: 0.95 }));
    m.receiveShadow = true;
    sc.add(m);
  }

  const sc2 = sc.children.length;
  // pine forest: dark tiers with a snow cap on each
  {
    const trunk: THREE.BufferGeometry[] = [];
    const green: THREE.BufferGeometry[] = [];
    const snow: THREE.BufferGeometry[] = [];
    const count = q === 0 ? 400 : phone ? 900 : 1900;
    const tree = (x: number, z: number, s: number) => {
      const t = new THREE.CylinderGeometry(0.16 * s, 0.24 * s, 1.6 * s, 6);
      t.translate(x, 0.8 * s, z);
      trunk.push(clean(t));
      const tiers = 3 + (rand() < 0.4 ? 1 : 0);
      for (let k = 0; k < tiers; k++) {
        const r = (2.1 - k * 0.42) * s;
        const h = (2.5 - k * 0.2) * s;
        const y = (1.3 + k * 1.35) * s;
        const c = new THREE.ConeGeometry(r, h, 7);
        c.translate(x, y + h / 2, z);
        green.push(clean(paint(c, k % 2 ? 0x2d5a47 : 0x244d3d)));
        const cap = new THREE.ConeGeometry(r * 0.82, h * 0.55, 7);
        cap.translate(x, y + h * 0.78, z);
        snow.push(clean(cap));
      }
    };
    for (let k = 0; k < count; k++) {
      const i = Math.floor(rand() * n);
      const p = T.S[i];
      const s = rand() < 0.5 ? -1 : 1;
      const d = T.wall + 4 + Math.pow(rand(), 1.4) * 80;
      const x = p.x + p.nx * s * d;
      const z = p.z + p.nz * s * d;
      if (!clear(x, z, 4)) continue;
      tree(x, z, 0.8 + rand() * 0.9);
    }
    sc.add(new THREE.Mesh(mergeGeometries(trunk), new THREE.MeshStandardMaterial({ color: 0x4a3a2c, roughness: 0.9 })));
    const gm = new THREE.Mesh(mergeGeometries(green), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }));
    gm.castShadow = q > 0;
    sc.add(gm);
    sc.add(new THREE.Mesh(mergeGeometries(snow), new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.95 })));
  }
  markScenery(sc, sc2, "trees");

  // chalets by the start, a ski-lift line along the first straight
  {
    const wood = new THREE.MeshStandardMaterial({ color: 0x8a5e3b, roughness: 0.85 });
    const roofM = new THREE.MeshStandardMaterial({ color: 0x3a2c2a, roughness: 0.8 });
    const snowM = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.95 });
    const win = new THREE.MeshBasicMaterial({ color: 0xffd98a });
    for (let k = 0; k < 5; k++) {
      const i = Math.round(n * (0.0 + k * 0.012)) % n;
      const p = T.S[i];
      const s = k % 2 ? 1 : -1;
      const d = T.wall + 22 + (k % 3) * 8;
      const x = p.x + p.nx * s * d;
      const z = p.z + p.nz * s * d;
      if (!clear(x, z, 8)) continue;
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = Math.atan2(p.tx, p.tz);
      const w = 7 + (k % 2) * 3;
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, 4, 6), wood);
      body.position.y = 2;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(w * 0.78, 3, 4), roofM);
      roof.rotation.y = Math.PI / 4;
      roof.scale.set(1, 1, 6 / w + 0.3);
      roof.position.y = 5.4;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(w * 0.8, 1.2, 4), snowM);
      cap.rotation.y = Math.PI / 4;
      cap.scale.set(1, 1, 6 / w + 0.3);
      cap.position.y = 6.45;
      g.add(body, roof, cap);
      for (const sx of [-1, 1]) {
        const wd = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), win);
        wd.position.set(sx * w * 0.25, 2.4, 3.02);
        g.add(wd);
      }
      g.traverse((o) => {
        if (o instanceof THREE.Mesh) o.castShadow = true;
      });
      sc.add(g);
    }
    // lift pylons
    const steel = new THREE.MeshStandardMaterial({ color: 0x5b6672, metalness: 0.6, roughness: 0.5 });
    const pts: THREE.Vector3[] = [];
    for (let k = 0; k < 9; k++) {
      const p = T.S[(Math.round(n * 0.02) + Math.round(k * 22 / (T.len / n))) % n];
      const x = p.x - p.nx * (T.wall + 40);
      const z = p.z - p.nz * (T.wall + 40);
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = Math.atan2(p.tx, p.tz);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.4, 13, 8), steel);
      mast.position.y = 6.5;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.35, 0.35), steel);
      arm.position.y = 12.8;
      g.add(mast, arm);
      sc.add(g);
      pts.push(new THREE.Vector3(x, 12.6, z));
    }
    const cable = new THREE.BufferGeometry().setFromPoints(pts.slice(0, -1).flatMap((a, i) => [a, pts[i + 1]]));
    sc.add(new THREE.LineSegments(cable, new THREE.LineBasicMaterial({ color: 0x2b2f35 })));
    // a few gondola cabins hanging on the cable
    for (let i = 0; i < pts.length - 1; i += 2) {
      const a = pts[i];
      const b = pts[i + 1];
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 1.4), new THREE.MeshStandardMaterial({ color: 0xd8341f, roughness: 0.5 }));
      cab.position.set((a.x + b.x) / 2, 11, (a.z + b.z) / 2);
      sc.add(cab);
    }
  }
  void hw;
}
