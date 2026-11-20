/**
 * Midnight Circuit's world: wet night asphalt, neon-topped barriers, street lights, a lit city skyline and the
 * start gantry. Everything that touches the race is laid along the track samples.
 */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { boards, canvasTex, catchFence, CYAN, grandstand, markScenery, straightAt, PINK, rng, rubberLine, skyDome, strip, stripPart, wallBand } from "./kit";
import { KERB, type Track } from "./track";
import type { Quality } from "./quality";

export function buildNight(sc: THREE.Scene, T: Track, q: Quality = 2) {
  const phone = q < 2;
  const hw = T.hw;
  const rand = rng(11);
  // ground: dark wet concrete everywhere
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), new THREE.MeshStandardMaterial({ color: 0x08080f, roughness: 0.9 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.04;
  ground.receiveShadow = true;
  ground.userData.surf = "ground";
  ground.userData.span = [2400, 2400];
  sc.add(ground);
  // asphalt: fine grain colour + roughness, a touch of clearcoat for the wet sheen
  const grain = canvasTex(512, 512, (g) => {
    g.fillStyle = "#6e6e74";
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 60000; i++) {
      const v = 70 + Math.random() * 90;
      g.fillStyle = `rgb(${v},${v},${v + 4})`;
      g.fillRect(Math.random() * 512, Math.random() * 512, 1.4, 1.4);
    }
    // patched tar lines
    g.strokeStyle = "rgba(20,20,26,.35)";
    g.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.moveTo(Math.random() * 512, 0);
      g.bezierCurveTo(Math.random() * 512, 170, Math.random() * 512, 340, Math.random() * 512, 512);
      g.stroke();
    }
  });
  grain.repeat.set(2, 1);
    // the wet sheen (clearcoat) costs a lot of pixel work: full quality only
  const roadBase = { color: 0x4a4a56, map: grain, roughnessMap: grain, roughness: 0.66, metalness: 0, envMapIntensity: 0.55 };
  const roadMat = q === 2 ? new THREE.MeshPhysicalMaterial({ ...roadBase, clearcoat: 0.22, clearcoatRoughness: 0.55 }) : new THREE.MeshStandardMaterial({ ...roadBase, roughness: 0.55 });
  const road = new THREE.Mesh(strip(T, -hw, hw, 0, 14), roadMat);
  road.receiveShadow = true;
  road.userData.surf = "road";
  road.userData.span = [hw * 2, 14];
  sc.add(road);
  // run-off: darker, wetter
    const runBase = { color: 0x15151c, map: grain, roughness: 0.75, envMapIntensity: 0.35 };
  const runMat = q === 2 ? new THREE.MeshPhysicalMaterial({ ...runBase, clearcoat: 0.12, clearcoatRoughness: 0.7 }) : new THREE.MeshStandardMaterial(runBase);
  for (const s of [-1, 1]) {
    const m = new THREE.Mesh(strip(T, s * (hw + KERB), s * (T.wall + 0.6), -0.01, 14), runMat);
    m.userData.surf = "verge";
    m.userData.span = [T.wall + 0.6 - hw - KERB, 14];
    m.receiveShadow = true;
    sc.add(m);
  }
  // kerbs: red / white blocks
  const kerbT = canvasTex(16, 128, (g) => {
    for (let i = 0; i < 4; i++) {
      g.fillStyle = i % 2 ? "#f2f2f2" : "#e0254f";
      g.fillRect(0, i * 32, 16, 32);
    }
  });
  kerbT.repeat.set(1, 1);
  const kerbMat = new THREE.MeshStandardMaterial({ map: kerbT, roughness: 0.45 });
  for (const s of [-1, 1]) {
    const m = new THREE.Mesh(strip(T, s * hw, s * (hw + KERB), 0.025, 4), kerbMat);
    m.receiveShadow = true;
    sc.add(m);
  }
  // white edge lines and a dashed centre line
  const lineMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f8, roughness: 0.5, emissive: 0xffffff, emissiveIntensity: 0.06 });
  for (const s of [-1, 1]) sc.add(new THREE.Mesh(strip(T, s * (hw - 0.45), s * (hw - 0.25), 0.012, 8), lineMat));
  {
    const n = T.S.length;
    const dash = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.18, 3).rotateX(-Math.PI / 2), lineMat, Math.ceil(n / 9));
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    let k = 0;
    for (let i = 0; i < n; i += 9) {
      const p = T.S[i];
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(p.tx, p.tz));
      m4.compose(new THREE.Vector3(p.x, 0.012, p.z), q, new THREE.Vector3(1, 1, 1));
      dash.setMatrixAt(k++, m4);
    }
    dash.count = k;
    sc.add(dash);
  }
  // puddles (the slick patches): mirror-like water, exactly where the grip drops
  const water = new THREE.MeshPhysicalMaterial({ color: 0x0a0c16, roughness: 0.04, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.92 });
  for (const pa of T.def.patches) {
    const sub: Track = { ...T, S: T.S.filter((p) => p.s >= pa.s0 && p.s <= pa.s1) };
    const g = stripPart(sub, pa.o0, pa.o1, 0.018);
    sc.add(new THREE.Mesh(g, water));
  }
  // walls: concrete barriers with a neon strip on top (pink on the left, cyan on the right)
  const concrete = new THREE.MeshStandardMaterial({ color: 0x1c1d26, roughness: 0.85 });
  for (const s of [-1, 1]) {
    const o = s * (T.wall + 0.3);
    const face = new THREE.Mesh(wallBand(T, o, 0, 1.0), concrete);
    face.userData.surf = "wall";
    face.userData.span = [8 * (T.len / T.S.length), 1];
    face.material.side = THREE.DoubleSide;
    sc.add(face);
    const top = new THREE.Mesh(strip(T, o - 0.3, o + 0.3, 1.0, 8, 2), concrete);
    sc.add(top);
    const neon = new THREE.Mesh(strip(T, o - 0.08, o + 0.08, 1.02, 8, 2), new THREE.MeshStandardMaterial({ color: s > 0 ? PINK : CYAN, emissive: s > 0 ? PINK : CYAN, emissiveIntensity: 2.2 }));
    sc.add(neon);
    // glow spilling onto the run-off next to the wall
    const spill = new THREE.Mesh(strip(T, o - s * 2, o, 0.005, 8, 2), new THREE.MeshBasicMaterial({ color: s > 0 ? PINK : CYAN, transparent: true, opacity: 0.035, depthWrite: false, blending: THREE.AdditiveBlending }));
    sc.add(spill);
  }
  // catch fences above the barriers, worn rubber on the line, boards on the straights
  if (q > 0) for (const s of [-1, 1]) catchFence(sc, T, s * (T.wall + 0.45), 1.05, 3.6, 0x6a6f7c);
  rubberLine(sc, T, 0.32);
  const neonBoard = (bg: string, fg: string, word: string) => (g: CanvasRenderingContext2D) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, 256, 64);
    g.fillStyle = fg;
    g.font = "bold 34px system-ui, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(word, 128, 34);
    g.fillRect(0, 58, 256, 6);
  };
  for (const s of [-1, 1])
    boards(sc, T, s * (T.wall + 0.29), 34, [neonBoard("#12131c", "#ff2d6f", "GAMELAKE"), neonBoard("#0c1a22", "#3ef0ff", "DRIFT"), neonBoard("#1a0f22", "#c8a6ff", "MIDNIGHT")]);
  // a grandstand along the start straight
  // on the straightest stretch near the line
  const inStand = grandstand(sc, T, straightAt(T, 70, -0.12, 0.08).i, 1, 0x2a3a8c, 0x2a2c36, 70);
  // the night sky: deep blue fading to the city's glow at the horizon, stars and a moon
  sc.add(skyDome(0x02030a, 0x1a1636, 0x05050c));
  {
    const n = phone ? 500 : 1100;
    const pos = new Float32Array(n * 3);
    const r = rng(4);
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2;
      const e = 0.12 + r() * 1.3;
      const R = 1300;
      pos[i * 3] = Math.cos(a) * Math.cos(e) * R;
      pos[i * 3 + 1] = Math.sin(e) * R;
      pos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * R;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xcfd8ff, size: 1.6, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.8 }));
    stars.frustumCulled = false;
    sc.add(stars);
    const moonTex = canvasTex(128, 128, (c) => {
      const gr = c.createRadialGradient(64, 64, 20, 64, 64, 64);
      gr.addColorStop(0, "rgba(240,240,255,1)");
      gr.addColorStop(0.42, "rgba(220,225,255,1)");
      gr.addColorStop(0.5, "rgba(160,170,230,.25)");
      gr.addColorStop(1, "rgba(120,120,200,0)");
      c.fillStyle = gr;
      c.fillRect(0, 0, 128, 128);
    });
    const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonTex, fog: false, depthWrite: false }));
    moon.position.set(-700, 520, -900);
    moon.scale.setScalar(150);
    sc.add(moon);
  }
  // street lights every 40 m, alternating sides, with a soft pool of light on the road
  {
    const n = T.S.length;
    const step = Math.round(40 / (T.len / n));
    const count = Math.ceil(n / step);
    const pole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.14, 9, 8), new THREE.MeshStandardMaterial({ color: 0x2a2b36, metalness: 0.6, roughness: 0.4 }), count);
    const arm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 0.12, 2.4), pole.material, count);
    const lamp = new THREE.InstancedMesh(new THREE.BoxGeometry(0.35, 0.12, 1.1), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xd8ecff, emissiveIntensity: 1.9 }), count);
    const pool = new THREE.InstancedMesh(
      new THREE.CircleGeometry(6, 24).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: canvasTex(64, 64, (g) => {
        const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        gr.addColorStop(0, "rgba(190,215,255,.16)");
        gr.addColorStop(1, "rgba(190,215,255,0)");
        g.fillStyle = gr;
        g.fillRect(0, 0, 64, 64);
      }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
      count,
    );
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const one = new THREE.Vector3(1, 1, 1);
    let k = 0;
    for (let i = 0; i < n; i += step) {
      const p = T.S[i];
      const s = k % 2 ? 1 : -1;
      const bx = p.x + p.nx * s * (T.wall + 1.2);
      const bz = p.z + p.nz * s * (T.wall + 1.2);
      const yaw = Math.atan2(p.nx * -s, p.nz * -s);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
      m4.compose(new THREE.Vector3(bx, 4.5, bz), q, one);
      pole.setMatrixAt(k, m4);
      const ax = bx - p.nx * s * 1.2;
      const az = bz - p.nz * s * 1.2;
      m4.compose(new THREE.Vector3(ax, 8.9, az), q, one);
      arm.setMatrixAt(k, m4);
      const lx = bx - p.nx * s * 2.3;
      const lz = bz - p.nz * s * 2.3;
      m4.compose(new THREE.Vector3(lx, 8.8, lz), q, one);
      lamp.setMatrixAt(k, m4);
      m4.compose(new THREE.Vector3(p.x + p.nx * s * (T.hw - 2), 0.02, p.z + p.nz * s * (T.hw - 2)), new THREE.Quaternion(), one);
      pool.setMatrixAt(k, m4);
      k++;
    }
    for (const im of [pole, arm, lamp, pool]) {
      im.count = k;
      sc.add(im);
    }
  }
  // the city: towers with lit windows, kept clear of the track (the env playtest's real city replaces them)
  const sc0 = sc.children.length;
  {
    const win = (seed: number) =>
      canvasTex(128, 256, (g) => {
        const r2 = rng(seed);
        g.fillStyle = "#06070f";
        g.fillRect(0, 0, 128, 256);
        const cols = ["#ffd89a", "#9fe6ff", "#ffb0dc", "#fff4dc"];
        for (let y = 6; y < 256; y += 10)
          for (let x = 6; x < 128; x += 9)
            if (r2() < 0.42) {
              g.fillStyle = cols[Math.floor(r2() * cols.length)];
              g.globalAlpha = 0.35 + r2() * 0.65;
              g.fillRect(x, y, 5, 6);
            }
        g.globalAlpha = 1;
      });
    const xs = T.S.map((p) => p.x);
    const zs = T.S.map((p) => p.z);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cz = (Math.min(...zs) + Math.max(...zs)) / 2;
    const kinds = [0, 1, 2, 3].map((i) => {
      const t = win(i + 3);
      return new THREE.MeshStandardMaterial({ color: 0x0b0c18, roughness: 0.6, metalness: 0.3, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.75 });
    });
    const clearOf = (x: number, z: number, r: number) => {
      for (let i = 0; i < T.S.length; i += 4) if (Math.hypot(T.S[i].x - x, T.S[i].z - z) < T.wall + r + 26) return false;
      if (inStand(x, z, r)) return false;
      return true;
    };
    let made = 0;
    const towers: THREE.BufferGeometry[][] = kinds.map(() => []);
    const beacons: THREE.BufferGeometry[] = [];
    for (let tries = 0; tries < 900 && made < (q === 0 ? 70 : q === 1 ? 110 : 150); tries++) {
      const ang = rand() * Math.PI * 2;
      const rad = 60 + rand() * 420;
      const x = cx + Math.cos(ang) * rad;
      const z = cz + Math.sin(ang) * rad * 1.2;
      const w = 12 + rand() * 22;
      const d = 12 + rand() * 22;
      if (!clearOf(x, z, Math.max(w, d) * 0.75)) continue;
      const h = 18 + rand() * rand() * 150;
      const g = new THREE.BoxGeometry(w, h, d);
      // uv in metres so windows keep their size on every tower
      const uv = g.getAttribute("uv") as THREE.BufferAttribute;
      const pos = g.getAttribute("position") as THREE.BufferAttribute;
      const nor = g.getAttribute("normal") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) {
        const ax = Math.abs(nor.getX(i)) > 0.5 ? pos.getZ(i) : pos.getX(i);
        uv.setXY(i, ax / 24, (pos.getY(i) + h / 2) / 44);
        if (Math.abs(nor.getY(i)) > 0.5) uv.setXY(i, 0, 0);
      }
      g.translate(x, h / 2, z);
      towers[made % kinds.length].push(g.toNonIndexed());
      // a red aircraft light on the tall ones
      if (h > 90) beacons.push(new THREE.SphereGeometry(0.6, 8, 6).translate(x, h + 1, z).toNonIndexed());
      made++;
    }
    // one mesh per window style, one for the beacons: a whole skyline in five draw calls
    towers.forEach((list, i) => {
      if (list.length) sc.add(new THREE.Mesh(mergeGeometries(list), kinds[i]));
    });
    if (beacons.length) {
      for (const b of beacons) for (const k of Object.keys(b.attributes)) if (k !== "position" && k !== "normal") b.deleteAttribute(k);
      sc.add(new THREE.Mesh(mergeGeometries(beacons), new THREE.MeshBasicMaterial({ color: 0xff2030 })));
    }
  }
  markScenery(sc, sc0, "towers");
  // start / finish: a lit gantry and a chequered line
  {
    const p = T.S[0];
    const yaw = Math.atan2(p.tx, p.tz);
    const chk = canvasTex(256, 32, (g) => {
      for (let x = 0; x < 16; x++)
        for (let y = 0; y < 2; y++) {
          g.fillStyle = (x + y) % 2 ? "#111" : "#eee";
          g.fillRect(x * 16, y * 16, 16, 16);
        }
    });
    const line = new THREE.Mesh(new THREE.PlaneGeometry(T.hw * 2, 1.2).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: chk, roughness: 0.6 }));
    line.position.set(p.x, 0.02, p.z);
    line.rotation.y = yaw + Math.PI / 2;
    line.rotation.set(0, yaw, 0);
    const lg = new THREE.Group();
    lg.position.set(p.x, 0, p.z);
    lg.rotation.y = yaw;
    line.position.set(0, 0.02, 0);
    line.rotation.set(0, 0, 0);
    line.geometry = new THREE.PlaneGeometry(T.hw * 2, 1.2).rotateX(-Math.PI / 2);
    lg.add(line);
    const steel = new THREE.MeshStandardMaterial({ color: 0x24252e, metalness: 0.7, roughness: 0.35 });
    for (const s of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7, 0.5), steel);
      leg.position.set(s * (T.wall + 0.3), 3.5, 0);
      lg.add(leg);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry((T.wall + 0.3) * 2 + 0.5, 1.1, 0.6), steel);
    beam.position.set(0, 7, 0);
    lg.add(beam);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(T.hw * 2, 0.18, 0.62), new THREE.MeshStandardMaterial({ color: CYAN, emissive: CYAN, emissiveIntensity: 2.4 }));
    bar.position.set(0, 6.5, 0);
    lg.add(bar);
    sc.add(lg);
  }
}
