/**
 * Sakura City's world: a sunny afternoon street circuit with Tokyo vibes. Dry asphalt, white concrete
 * barriers with catch fences, paved verges, cherry trees in bloom, a red gate over the riverside run, an
 * elevated expressway, utility poles with wires, lantern strings by the start, shop signs on the low
 * buildings near the track, glass towers further out, a pagoda and a snow-capped mountain on the horizon.
 * Everything that touches the race is laid along the track samples; the rest is kept clear of the walls.
 */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { boards, canvasTex, catchFence, grandstand, straightAt, rng, rubberLine, skyDome, strip, wallBand, markScenery } from "./kit";
import { KERB, type Track } from "./track";
import type { Quality } from "./quality";

const SIGN_WORDS = ["ラーメン", "カラオケ", "寿司", "喫茶", "本屋", "居酒屋", "ホテル", "うどん", "薬局", "花屋", "焼肉", "書店", "そば", "ゲーム"];
const SIGN_COLS: [string, string][] = [
  ["#e8283c", "#ffffff"],
  ["#ffd21f", "#1b1b1b"],
  ["#1f6fe0", "#ffffff"],
  ["#ffffff", "#d81b2c"],
  ["#13a36b", "#ffffff"],
  ["#ff7a1a", "#ffffff"],
  ["#1b1b1b", "#ffd21f"],
];

/** Distance from (x, z) to the nearest track sample (coarse). */
function nearTrack(T: Track, x: number, z: number): number {
  let d = 1e9;
  for (let i = 0; i < T.S.length; i += 3) d = Math.min(d, Math.hypot(T.S[i].x - x, T.S[i].z - z));
  return d;
}

/** Strip a merged geometry down to position + normal (+ uv when all have it) so different shapes merge. */
function clean(g: THREE.BufferGeometry, keepUv = false): THREE.BufferGeometry {
  const n = g.index ? g.toNonIndexed() : g;
  for (const k of Object.keys(n.attributes)) if (k !== "position" && k !== "normal" && !(keepUv && k === "uv")) n.deleteAttribute(k);
  return n;
}

export function buildSakura(sc: THREE.Scene, T: Track, q: Quality = 2) {
  const phone = q < 2;
  const hw = T.hw;
  const rand = rng(21);
  const xs = T.S.map((p) => p.x);
  const zs = T.S.map((p) => p.z);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cz = (Math.min(...zs) + Math.max(...zs)) / 2;

  // sky and far horizon
  sc.add(skyDome(0x3f7fd1, 0xd6e6f2, 0xb9c4c8));
  {
    const sun = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: canvasTex(128, 128, (g) => {
          const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
          gr.addColorStop(0, "rgba(255,255,240,1)");
          gr.addColorStop(0.18, "rgba(255,250,225,.95)");
          gr.addColorStop(0.4, "rgba(255,240,200,.25)");
          gr.addColorStop(1, "rgba(255,240,200,0)");
          g.fillStyle = gr;
          g.fillRect(0, 0, 128, 128);
        }),
        fog: false,
        depthWrite: false,
      }),
    );
    sun.position.set(-760, 600, 560);
    sun.scale.setScalar(260);
    sc.add(sun);
    // the mountain: a Fuji-shaped lathe (concave flanks, a flat crater top), snow running down its gullies in
    // fingers, blue-grey rock below fading into the haze toward the foot: far away, so lit by colour only
    const prof: THREE.Vector2[] = [];
    for (let i = 0; i <= 28; i++) {
      const t = i / 28;
      // radius from the foot (520) to the crater rim (46), the flanks curving in
      prof.push(new THREE.Vector2(46 + 474 * Math.pow(1 - t, 1.9), -150 + 300 * t));
    }
    prof.push(new THREE.Vector2(0, 148));
    const mg = new THREE.LatheGeometry(prof, 120);
    const pos = mg.getAttribute("position") as THREE.BufferAttribute;
    const col: number[] = [];
    const rock = new THREE.Color(0x6f8098);
    const haze = new THREE.Color(0xb7c7d8);
    const snow = new THREE.Color(0xf2f5fa);
    const shadeS = new THREE.Color(0xc9d3e2);
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) / 300 + 0.5;
      const a = Math.atan2(pos.getZ(i), pos.getX(i));
      // gullies: snow reaches further down in narrow fingers
      const g = Math.pow(Math.abs(Math.sin(a * 23)), 6) * 0.16 + Math.pow(Math.abs(Math.sin(a * 9 + 1.3)), 8) * 0.1;
      const line = 0.7 - g + Math.sin(a * 5) * 0.02;
      // the sun from the left: the right-hand flank a shade darker
      const lit = 0.82 + 0.18 * Math.cos(a + 0.6);
      const c = y > line ? snow.clone().lerp(shadeS, 1 - lit) : rock.clone().multiplyScalar(lit).lerp(haze, Math.pow(1 - y, 1.4));
      // a soft edge at the snow line
      if (y > line && y < line + 0.03) c.lerp(rock, 0.35);
      col.push(c.r, c.g, c.b);
    }
    mg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    const mountain = new THREE.Mesh(mg, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
    mountain.position.set(cx + 200, 120, cz - 1150);
    sc.add(mountain);
    // low hazy ridges all round, far out and wide: a soft line under the sky, never a blob over the roofs
    const hills: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2 + rand() * 0.15;
      const r = 1180 + rand() * 140;
      const h = 22 + rand() * 34;
      const g = new THREE.SphereGeometry(1, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2);
      g.scale(380 + rand() * 260, h, 160);
      g.rotateY(-a + Math.PI / 2);
      g.translate(cx + Math.cos(a) * r, -2, cz + Math.sin(a) * r);
      hills.push(clean(g));
    }
    sc.add(new THREE.Mesh(mergeGeometries(hills), new THREE.MeshBasicMaterial({ color: 0xa9bccb, fog: false })));
  }

  // ground: city pavement, a little green in the gaps
  const groundT = canvasTex(256, 256, (g) => {
    g.fillStyle = "#9a9b94";
    g.fillRect(0, 0, 256, 256);
    const r = rng(3);
    for (let i = 0; i < 9000; i++) {
      const v = 130 + r() * 50;
      g.fillStyle = `rgb(${v},${v},${v - 6})`;
      g.fillRect(r() * 256, r() * 256, 2, 2);
    }
  });
  groundT.repeat.set(160, 160);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(2600, 2600), new THREE.MeshStandardMaterial({ color: 0xa3a49c, map: groundT, roughness: 0.95 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.04;
  ground.receiveShadow = true;
  ground.userData.surf = "ground";
  ground.userData.span = [2600, 2600];
  sc.add(ground);

  // dry asphalt
  const grain = canvasTex(512, 512, (g) => {
    g.fillStyle = "#77787e";
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 60000; i++) {
      const v = 85 + Math.random() * 85;
      g.fillStyle = `rgb(${v},${v},${v + 3})`;
      g.fillRect(Math.random() * 512, Math.random() * 512, 1.4, 1.4);
    }
    g.strokeStyle = "rgba(30,30,36,.3)";
    g.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      g.beginPath();
      g.moveTo(Math.random() * 512, 0);
      g.bezierCurveTo(Math.random() * 512, 170, Math.random() * 512, 340, Math.random() * 512, 512);
      g.stroke();
    }
  });
  grain.repeat.set(2, 1);
  const road = new THREE.Mesh(strip(T, -hw, hw, 0, 14), new THREE.MeshStandardMaterial({ color: 0x4a4c53, map: grain, roughnessMap: grain, roughness: 0.85 }));
  road.receiveShadow = true;
  road.userData.surf = "road";
  road.userData.span = [hw * 2, 14];
  sc.add(road);
  rubberLine(sc, T, 0.28);
  // verges: light paving slabs between kerb and wall
  const paveT = canvasTex(128, 128, (g) => {
    g.fillStyle = "#b9b7ae";
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = "rgba(90,88,80,.55)";
    g.lineWidth = 2;
    for (let i = 0; i <= 128; i += 32) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, 128);
      g.moveTo(0, i);
      g.lineTo(128, i);
      g.stroke();
    }
    const r = rng(8);
    for (let i = 0; i < 1500; i++) {
      g.fillStyle = `rgba(0,0,0,${r() * 0.06})`;
      g.fillRect(r() * 128, r() * 128, 2, 2);
    }
  });
  const pave = new THREE.MeshStandardMaterial({ map: paveT, roughness: 0.9 });
  for (const s of [-1, 1]) {
    const g = strip(T, s * (hw + KERB), s * (T.wall + 0.6), -0.01, 3);
    // tiles about 1.5 m: the strip's u runs 0..1 across ~6 m
    const uv = g.getAttribute("uv") as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 4);
    const m = new THREE.Mesh(g, pave);
    m.userData.surf = "verge";
    m.userData.span = [(T.wall + 0.6 - hw - KERB) / 4, 3];
    m.receiveShadow = true;
    sc.add(m);
  }
  // kerbs and lines
  const kerbT = canvasTex(16, 128, (g) => {
    for (let i = 0; i < 4; i++) {
      g.fillStyle = i % 2 ? "#f4f4f4" : "#d8203a";
      g.fillRect(0, i * 32, 16, 32);
    }
  });
  const kerbMat = new THREE.MeshStandardMaterial({ map: kerbT, roughness: 0.55 });
  for (const s of [-1, 1]) {
    const m = new THREE.Mesh(strip(T, s * hw, s * (hw + KERB), 0.025, 4), kerbMat);
    m.receiveShadow = true;
    sc.add(m);
  }
  const lineMat = new THREE.MeshStandardMaterial({ color: 0xf7f7f2, roughness: 0.6 });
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

  // barriers: white concrete with a red band, catch fence above, boards on the straights
  const wallT = canvasTex(128, 64, (g) => {
    g.fillStyle = "#e9e8e2";
    g.fillRect(0, 0, 128, 64);
    g.fillStyle = "#d42a3c";
    g.fillRect(0, 6, 128, 8);
    const r = rng(6);
    for (let i = 0; i < 500; i++) {
      g.fillStyle = `rgba(80,70,60,${r() * 0.08})`;
      g.fillRect(r() * 128, 16 + r() * 48, 3, 2);
    }
    g.fillStyle = "rgba(0,0,0,.18)";
    g.fillRect(0, 0, 2, 64);
  });
  const concrete = new THREE.MeshStandardMaterial({ map: wallT, roughness: 0.85, side: THREE.DoubleSide });
  const capMat = new THREE.MeshStandardMaterial({ color: 0xdcdbd4, roughness: 0.85 });
  for (const s of [-1, 1]) {
    const o = s * (T.wall + 0.3);
    const face = new THREE.Mesh(wallBand(T, o, 0, 1.0), concrete);
    face.userData.surf = "wall";
    face.userData.span = [8 * (T.len / T.S.length), 1];
    face.castShadow = true;
    face.receiveShadow = true;
    sc.add(face);
    sc.add(new THREE.Mesh(strip(T, o - 0.3, o + 0.3, 1.0, 8, 2), capMat));
    // the painted red band stays on top of the scanned concrete (the scan replaces the drawn face)
    const band = new THREE.Mesh(wallBand(T, o - s * 0.015, 0.72, 0.86), new THREE.MeshStandardMaterial({ color: 0xc8283a, roughness: 0.6, side: THREE.DoubleSide }));
    band.receiveShadow = true;
    sc.add(band);
    if (q > 0) catchFence(sc, T, s * (T.wall + 0.45), 1.05, 3.4, 0xc4c8cd, true);
  }
  const dayBoard = (bg: string, fg: string, word: string) => (g: CanvasRenderingContext2D) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, 256, 64);
    g.fillStyle = fg;
    g.font = "bold 32px system-ui, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(word, 128, 34);
  };
  for (const s of [-1, 1])
    boards(sc, T, s * (T.wall + 0.29), 36, [dayBoard("#d42a3c", "#ffffff", "GAMELAKE"), dayBoard("#ffffff", "#1b1b1b", "SAKURA CITY"), dayBoard("#1f3f8f", "#ffd21f", "ドリフト")]);
  const inStand = grandstand(sc, T, straightAt(T, 80, -0.1, 0.06).i, -1, 0x3a6fd0, 0xd8d8d2, 80);

  // what's kept clear: everything outside the walls by `r` metres
  const clear = (x: number, z: number, r: number) => nearTrack(T, x, z) > T.wall + r && !inStand(x, z, r);

  const sc0 = sc.children.length;
  // cherry trees along the track, just behind the fences
  {
    const n = T.S.length;
    const trunks: THREE.BufferGeometry[] = [];
    const blossom: THREE.BufferGeometry[] = [];
    const blossom2: THREE.BufferGeometry[] = [];
    const every = q === 0 ? 34 : phone ? 24 : 18;
    const step = Math.round(every / (T.len / n));
    for (let i = 0; i < n; i += step) {
      for (const s of [-1, 1]) {
        if (rand() < 0.35) continue;
        const p = T.S[(i + Math.floor(rand() * step)) % n];
        const d = T.wall + 4 + rand() * 6;
        const x = p.x + p.nx * s * d;
        const z = p.z + p.nz * s * d;
        if (!clear(x, z, 3)) continue;
        const h = 3.4 + rand() * 1.6;
        const tg = new THREE.CylinderGeometry(0.14, 0.26, h, 7);
        tg.translate(x, h / 2, z);
        trunks.push(clean(tg));
        // the canopy: a cluster of soft blobs, two pinks
        const blobs = 7 + Math.floor(rand() * 4);
        for (let b = 0; b < blobs; b++) {
          const r = 1.1 + rand() * 0.9;
          const g = new THREE.IcosahedronGeometry(r, 2);
          g.scale(1, 0.75, 1);
          g.translate(x + (rand() - 0.5) * 3.2, h + 0.3 + rand() * 1.4, z + (rand() - 0.5) * 3.2);
          (b % 2 ? blossom : blossom2).push(clean(g));
        }
      }
    }
    if (trunks.length) {
      const t = new THREE.Mesh(mergeGeometries(trunks), new THREE.MeshStandardMaterial({ color: 0x4a3328, roughness: 0.9 }));
      t.castShadow = true;
      sc.add(t);
    }
    for (const [list, c] of [
      [blossom, 0xf6b7cc],
      [blossom2, 0xfbd3e0],
    ] as const) {
      if (!list.length) continue;
      const m = new THREE.Mesh(mergeGeometries(list), new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 }));
      m.castShadow = true;
      sc.add(m);
    }
    // fallen petals on the verges
    const pet = canvasTex(256, 256, (g) => {
      g.clearRect(0, 0, 256, 256);
      const r = rng(12);
      for (let i = 0; i < 700; i++) {
        g.fillStyle = r() < 0.5 ? "rgba(246,183,204,.9)" : "rgba(255,225,235,.9)";
        g.beginPath();
        g.ellipse(r() * 256, r() * 256, 2.2, 1.4, r() * 3, 0, Math.PI * 2);
        g.fill();
      }
    });
    for (const s of [-1, 1]) {
      const g = strip(T, s * (hw + KERB + 0.2), s * (T.wall - 0.2), 0.004, 4, 2);
      sc.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: pet, transparent: true, depthWrite: false, opacity: 0.85 })));
    }
  }
  markScenery(sc, sc0, "trees");

  // the red gate over the riverside run
  {
    const n = T.S.length;
    // the straightest stretch away from the start: look for the lowest curvature around a third of the lap
    let best = Math.round(n * 0.12);
    let bk = 1;
    for (let i = Math.round(n * 0.08); i < Math.round(n * 0.3); i++) {
      let k = 0;
      for (let d = -20; d <= 20; d += 4) k += Math.abs(T.S[(i + d + n) % n].k);
      if (k < bk) {
        bk = k;
        best = i;
      }
    }
    const p = T.S[best];
    const red = new THREE.MeshStandardMaterial({ color: 0xd8341f, roughness: 0.55 });
    const black = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.6 });
    const g = new THREE.Group();
    g.position.set(p.x, 0, p.z);
    g.rotation.y = Math.atan2(-p.nz, p.nx);
    const span = T.wall + 2;
    for (const s of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.85, 13, 20), red);
      post.position.set(s * span, 6.5, 0);
      g.add(post);
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.2, 20), black);
      foot.position.set(s * span, 0.6, 0);
      g.add(foot);
    }
    const tie = new THREE.Mesh(new THREE.BoxGeometry(span * 2 + 3, 0.9, 0.8), red);
    tie.position.set(0, 10.4, 0);
    g.add(tie);
    // the top beam: curved up at the ends, black cap
    const top = new THREE.Mesh(new THREE.BoxGeometry(span * 2 + 9, 1.1, 1.3), red);
    top.position.set(0, 13.4, 0);
    g.add(top);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(span * 2 + 10, 0.55, 1.6), black);
    cap.position.set(0, 14.2, 0);
    g.add(cap);
    for (const s of [-1, 1]) {
      const tip = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.55, 1.6), black);
      tip.position.set(s * (span + 5.5), 14.45, 0);
      tip.rotation.z = s * 0.18;
      g.add(tip);
    }
    const plaque = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.6, 0.3), black);
    plaque.position.set(0, 11.9, 0);
    g.add(plaque);
    g.traverse((o) => {
      if (o instanceof THREE.Mesh) o.castShadow = true;
    });
    sc.add(g);
  }

  // an elevated expressway crossing the circuit: deck on pillars, pillars only where they clear the walls
  {
    const z0 = cz - 40;
    const deckM = new THREE.MeshStandardMaterial({ color: 0xbcbab3, roughness: 0.85 });
    const sideM = new THREE.MeshStandardMaterial({ color: 0xa5a39b, roughness: 0.9 });
    const x0 = cx - 700;
    const x1 = cx + 700;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 1.2, 16), deckM);
    deck.position.set(cx, 9.6, z0);
    deck.castShadow = true;
    deck.receiveShadow = true;
    sc.add(deck);
    for (const s of [-1, 1]) {
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 1.2, 0.4), sideM);
      parapet.position.set(cx, 10.8, z0 + s * 7.8);
      sc.add(parapet);
    }
    const pillars: THREE.BufferGeometry[] = [];
    for (let x = x0; x <= x1; x += 32) {
      if (!clear(x, z0, 3)) continue;
      const g = new THREE.BoxGeometry(2.4, 9, 5);
      g.translate(x, 4.5, z0);
      pillars.push(clean(g));
      const h = new THREE.BoxGeometry(2.6, 1.2, 14);
      h.translate(x, 8.6, z0);
      pillars.push(clean(h));
    }
    if (pillars.length) {
      const m = new THREE.Mesh(mergeGeometries(pillars), sideM);
      m.castShadow = true;
      sc.add(m);
    }
    // noise walls and lamps along the deck
    const lamps: THREE.BufferGeometry[] = [];
    for (let x = x0; x <= x1; x += 40) {
      const g = new THREE.BoxGeometry(0.15, 4, 0.15);
      g.translate(x, 12.4, z0 + 7.4);
      lamps.push(clean(g));
    }
    sc.add(new THREE.Mesh(mergeGeometries(lamps), new THREE.MeshStandardMaterial({ color: 0x6f737b, metalness: 0.6, roughness: 0.4 })));
  }

  // utility poles with sagging wires along the outside of the track
  {
    const n = T.S.length;
    const step = Math.round(30 / (T.len / n));
    const poles: THREE.BufferGeometry[] = [];
    const wire: number[] = [];
    let last: THREE.Vector3[] | null = null;
    for (let i = 0; i < n; i += step) {
      const p = T.S[i];
      const s = -1;
      const x = p.x + p.nx * s * (T.wall + 2.2);
      const z = p.z + p.nz * s * (T.wall + 2.2);
      if (!clear(x, z, 1.5)) {
        last = null;
        continue;
      }
      const g = new THREE.CylinderGeometry(0.13, 0.17, 10, 7);
      g.translate(x, 5, z);
      poles.push(clean(g));
      const arm = new THREE.BoxGeometry(1.8, 0.12, 0.12);
      arm.rotateY(Math.atan2(-p.nz, p.nx));
      arm.translate(x, 9.2, z);
      poles.push(clean(arm));
      const tf = new THREE.CylinderGeometry(0.3, 0.3, 0.8, 8);
      tf.translate(x, 7.6, z);
      poles.push(clean(tf));
      const tips = [-0.75, 0, 0.75].map((d) => new THREE.Vector3(x + p.nx * d, 9.25, z + p.nz * d));
      if (last) {
        for (let k = 0; k < 3; k++) {
          const a = last[k];
          const b = tips[k];
          // a sagging wire in a few segments
          const segs = 6;
          for (let j = 0; j < segs; j++) {
            const u0 = j / segs;
            const u1 = (j + 1) / segs;
            const sag = (u: number) => -1.1 * 4 * u * (1 - u);
            wire.push(a.x + (b.x - a.x) * u0, a.y + sag(u0), a.z + (b.z - a.z) * u0, a.x + (b.x - a.x) * u1, a.y + sag(u1), a.z + (b.z - a.z) * u1);
          }
        }
      }
      last = tips;
    }
    if (poles.length) {
      const m = new THREE.Mesh(mergeGeometries(poles), new THREE.MeshStandardMaterial({ color: 0x8c8a84, roughness: 0.8 }));
      m.castShadow = true;
      sc.add(m);
    }
    const wg = new THREE.BufferGeometry();
    wg.setAttribute("position", new THREE.Float32BufferAttribute(wire, 3));
    sc.add(new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: 0x24262b })));
  }

  // paper lantern strings across the start straight
  {
    const n = T.S.length;
    const lanterns: THREE.BufferGeometry[] = [];
    const ropes: number[] = [];
    for (let k = 0; k < 4; k++) {
      const p = T.S[(n - 40 - k * 22 + n) % n];
      const a = new THREE.Vector3(p.x + p.nx * (T.wall + 0.5), 7.5, p.z + p.nz * (T.wall + 0.5));
      const b = new THREE.Vector3(p.x - p.nx * (T.wall + 0.5), 7.5, p.z - p.nz * (T.wall + 0.5));
      const segs = 12;
      for (let j = 0; j <= segs; j++) {
        const u = j / segs;
        const y = 7.5 - 1.4 * 4 * u * (1 - u);
        const x = a.x + (b.x - a.x) * u;
        const z = a.z + (b.z - a.z) * u;
        if (j < segs) {
          const u1 = (j + 1) / segs;
          ropes.push(x, y, z, a.x + (b.x - a.x) * u1, 7.5 - 1.4 * 4 * u1 * (1 - u1), a.z + (b.z - a.z) * u1);
        }
        if (j > 0 && j < segs) {
          const g = new THREE.SphereGeometry(0.42, 12, 8);
          g.scale(1, 1.3, 1);
          g.translate(x, y - 0.6, z);
          lanterns.push(clean(g));
        }
      }
    }
    sc.add(new THREE.Mesh(mergeGeometries(lanterns), new THREE.MeshStandardMaterial({ color: 0xe8352c, roughness: 0.6, emissive: 0xff5a2a, emissiveIntensity: 0.25 })));
    const rg = new THREE.BufferGeometry();
    rg.setAttribute("position", new THREE.Float32BufferAttribute(ropes, 3));
    sc.add(new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0x2b2b2b })));
  }

  // start gantry: steel with a red start-light bar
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
    const line = new THREE.Mesh(new THREE.PlaneGeometry(T.hw * 2, 1.2).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: chk, roughness: 0.6 }));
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
      new THREE.PlaneGeometry(T.hw * 2, 1.05),
      new THREE.MeshStandardMaterial({
        map: canvasTex(512, 64, (g) => {
          g.fillStyle = "#ffffff";
          g.fillRect(0, 0, 512, 64);
          g.fillStyle = "#d42a3c";
          g.font = "bold 40px system-ui, sans-serif";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText("SAKURA CITY  ·  さくら", 256, 34);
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

  // the city: low shop buildings with signs near the track, glass towers further out, a pagoda
  {
    // the drawn blocks (not the pagoda) are tagged so the env playtest's real city can stand in for them
    const cityFrom = sc.children.length;
    const facade = (seed: number, wall: string, glass: string) =>
      canvasTex(128, 256, (g) => {
        const r = rng(seed);
        g.fillStyle = wall;
        g.fillRect(0, 0, 128, 256);
        for (let y = 8; y < 256; y += 16)
          for (let x = 6; x < 128; x += 14) {
            g.fillStyle = r() < 0.15 ? "#e9eef2" : glass;
            g.fillRect(x, y, 9, 10);
            g.fillStyle = "rgba(255,255,255,.25)";
            g.fillRect(x, y, 9, 2);
          }
        // floor lines
        g.fillStyle = "rgba(0,0,0,.12)";
        for (let y = 4; y < 256; y += 16) g.fillRect(0, y, 128, 1);
      });
    const looks = [
      [11, "#e6e1d6", "#5d7891"],
      [12, "#d3d6d9", "#3f5f7d"],
      [13, "#c9b9a5", "#4d6a85"],
      [14, "#f0eee8", "#6d8aa3"],
      [15, "#a9b3bd", "#2f4b66"],
    ] as const;
    const mats = looks.map(([seed, w, gl]) => new THREE.MeshStandardMaterial({ map: facade(seed, w, gl), roughness: 0.55, metalness: 0.15 }));
    const geo: THREE.BufferGeometry[][] = mats.map(() => []);
    const roofs: THREE.BufferGeometry[] = [];
    const signGeo: THREE.BufferGeometry[][] = [];
    const signMats: THREE.MeshStandardMaterial[] = [];
    // a few vertical shop signs (one texture per word/colour)
    for (let i = 0; i < 10; i++) {
      const [bg, fg] = SIGN_COLS[i % SIGN_COLS.length];
      const word = SIGN_WORDS[(i * 3) % SIGN_WORDS.length];
      signMats.push(
        new THREE.MeshStandardMaterial({
          map: canvasTex(64, 256, (g) => {
            g.fillStyle = bg;
            g.fillRect(0, 0, 64, 256);
            g.strokeStyle = fg;
            g.lineWidth = 4;
            g.strokeRect(4, 4, 56, 248);
            g.fillStyle = fg;
            g.font = "bold 40px sans-serif";
            g.textAlign = "center";
            g.textBaseline = "middle";
            const chars = [...word];
            const step = 220 / Math.max(chars.length, 1);
            chars.forEach((ch, k) => g.fillText(ch, 32, 22 + step * (k + 0.5)));
          }),
          roughness: 0.5,
          emissive: 0xffffff,
          emissiveIntensity: 0.05,
        }),
      );
      signGeo.push([]);
    }
    let made = 0;
    const budget = q === 0 ? 90 : phone ? 150 : 230;
    for (let tries = 0; tries < 2500 && made < budget; tries++) {
      const ang = rand() * Math.PI * 2;
      const rad = 30 + rand() * 520;
      const x = cx + Math.cos(ang) * rad * 1.15;
      const z = cz + Math.sin(ang) * rad;
      const w = 10 + rand() * 16;
      const d = 10 + rand() * 16;
      const dTrack = nearTrack(T, x, z);
      if (dTrack < T.wall + Math.max(w, d) * 0.75 + 14) continue;
      if (inStand(x, z, Math.max(w, d) * 0.75)) continue;
      // low streets near the track, towers further out
      const near = dTrack < 90;
      const h = near ? 7 + rand() * 18 : 20 + rand() * rand() * 170;
      const g = new THREE.BoxGeometry(w, h, d);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute;
      const pos = g.getAttribute("position") as THREE.BufferAttribute;
      const nor = g.getAttribute("normal") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) {
        const ax = Math.abs(nor.getX(i)) > 0.5 ? pos.getZ(i) : pos.getX(i);
        uv.setXY(i, ax / 18, (pos.getY(i) + h / 2) / 36);
        if (Math.abs(nor.getY(i)) > 0.5) uv.setXY(i, 0, 0);
      }
      const yaw = rand() < 0.5 ? 0 : (rand() - 0.5) * 0.6;
      g.rotateY(yaw);
      g.translate(x, h / 2, z);
      geo[made % mats.length].push(g.toNonIndexed());
      // roof clutter: a water tank or plant box
      const rb = new THREE.BoxGeometry(w * 0.3, 1.6, d * 0.3);
      rb.translate(x + (rand() - 0.5) * w * 0.4, h + 0.8, z + (rand() - 0.5) * d * 0.4);
      roofs.push(clean(rb));
      // shop signs on the low buildings, on the face toward the track
      if (near && rand() < 0.85) {
        let best = 0;
        let bd = 1e9;
        for (let i = 0; i < T.S.length; i += 3) {
          const dd = Math.hypot(T.S[i].x - x, T.S[i].z - z);
          if (dd < bd) {
            bd = dd;
            best = i;
          }
        }
        const p = T.S[best];
        const dx = p.x - x;
        const dz = p.z - z;
        const L = Math.hypot(dx, dz) || 1;
        const ux = dx / L;
        const uz = dz / L;
        const sh = Math.min(h - 2, 5 + rand() * 4);
        const sg = new THREE.BoxGeometry(0.35, sh, 1.3);
        sg.rotateY(Math.atan2(ux, uz));
        const reach = Math.min(w, d) / 2 + 0.9;
        sg.translate(x + ux * reach, h - sh / 2 - 1 - rand() * 2, z + uz * reach);
        // put the uv on the side faces: BoxGeometry already maps 0..1 on each face
        const k = Math.floor(rand() * signMats.length);
        signGeo[k].push(sg.toNonIndexed());
      }
      made++;
    }
    geo.forEach((list, i) => {
      if (!list.length) return;
      const m = new THREE.Mesh(mergeGeometries(list), mats[i]);
      m.castShadow = true;
      m.receiveShadow = true;
      sc.add(m);
    });
    if (roofs.length) sc.add(new THREE.Mesh(mergeGeometries(roofs), new THREE.MeshStandardMaterial({ color: 0x9a9c9f, roughness: 0.8 })));
    signGeo.forEach((list, i) => {
      if (!list.length) return;
      const m = new THREE.Mesh(mergeGeometries(list), signMats[i]);
      m.castShadow = true;
      sc.add(m);
    });

    markScenery(sc, cityFrom, "towers");

    // a five-storey pagoda on a rise beyond the circuit
    const pg = new THREE.Group();
    const wood = new THREE.MeshStandardMaterial({ color: 0xb8402c, roughness: 0.7 });
    const roofM = new THREE.MeshStandardMaterial({ color: 0x3b4148, roughness: 0.6 });
    let y = 0;
    for (let k = 0; k < 5; k++) {
      const s = 1 - k * 0.13;
      const body = new THREE.Mesh(new THREE.BoxGeometry(9 * s, 4.2, 9 * s), wood);
      body.position.y = y + 2.1;
      pg.add(body);
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(4 * s, 9.4 * s, 1.5, 4, 1), roofM);
      roof.rotation.y = Math.PI / 4;
      roof.position.y = y + 4.9;
      pg.add(roof);
      y += 5.4;
    }
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.35, 7, 8), new THREE.MeshStandardMaterial({ color: 0xc9a24a, metalness: 0.8, roughness: 0.3 }));
    spire.position.y = y + 3;
    pg.add(spire);
    const base = new THREE.Mesh(new THREE.BoxGeometry(14, 1.4, 14), new THREE.MeshStandardMaterial({ color: 0x9c9890, roughness: 0.9 }));
    base.position.y = 0.7;
    pg.add(base);
    // somewhere clear, toward the mountain so they line up in some views
    for (let tries = 0; tries < 60; tries++) {
      const x = cx + (rand() - 0.5) * 200;
      const z = cz - 330 - rand() * 120;
      if (clear(x, z, 30)) {
        pg.position.set(x, 0, z);
        break;
      }
    }
    pg.traverse((o) => {
      if (o instanceof THREE.Mesh) o.castShadow = true;
    });
    sc.add(pg);
  }
}

/** Falling petals around the camera (a light sprinkle, recycled as they land). */
export class Petals {
  points: THREE.Points;
  private v: Float32Array;
  constructor(sc: THREE.Scene, n = 160) {
    const pos = new Float32Array(n * 3);
    this.v = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = Math.random() * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 60;
      this.v[i * 3] = 0.6 + Math.random() * 0.6;
      this.v[i * 3 + 1] = -(0.6 + Math.random() * 0.7);
      this.v[i * 3 + 2] = (Math.random() - 0.5) * 0.6;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const tex = canvasTex(32, 32, (c) => {
      c.clearRect(0, 0, 32, 32);
      c.fillStyle = "rgba(255,200,218,1)";
      c.beginPath();
      c.ellipse(16, 16, 10, 6, 0.6, 0, Math.PI * 2);
      c.fill();
    });
    this.points = new THREE.Points(g, new THREE.PointsMaterial({ map: tex, size: 0.28, transparent: true, alphaTest: 0.3, depthWrite: false, color: 0xffffff }));
    this.points.frustumCulled = false;
    sc.add(this.points);
  }
  update(dt: number, cx: number, cz: number, t: number) {
    const pos = this.points.geometry.getAttribute("position") as THREE.BufferAttribute;
    const a = pos.array as Float32Array;
    for (let i = 0; i < pos.count; i++) {
      a[i * 3] += (this.v[i * 3] + Math.sin(t * 1.3 + i) * 0.5) * dt;
      a[i * 3 + 1] += this.v[i * 3 + 1] * dt;
      a[i * 3 + 2] += (this.v[i * 3 + 2] + Math.cos(t * 1.1 + i * 0.7) * 0.5) * dt;
      // keep them in a box around the camera; respawn on top when they land or drift away
      const dx = a[i * 3] - cx;
      const dz = a[i * 3 + 2] - cz;
      if (a[i * 3 + 1] < 0.05 || Math.abs(dx) > 30 || Math.abs(dz) > 30) {
        a[i * 3] = cx + (Math.random() - 0.5) * 60;
        a[i * 3 + 1] = 8 + Math.random() * 8;
        a[i * 3 + 2] = cz + (Math.random() - 0.5) * 60;
      }
    }
    pos.needsUpdate = true;
  }
}
