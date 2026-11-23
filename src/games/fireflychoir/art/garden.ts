/**
 * Moon Garden ground (look D of the canvas "Firefly Choir: looks and screens", Shoaib 23 Nov 2026): a walled night garden seen
 * from above. One seamless tile, painted once per detail level: dark lawn with moss, grass tufts, clover, stepping stones lit
 * on their moon side, and moonflowers that glow faintly silver. Everything near an edge is painted again on the other side, so
 * the tile repeats without a seam.
 */

/** mulberry32 */
function rng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Draw `fn` at (x, y) and at every copy needed so it wraps across the tile's edges. */
function wrapDraw(w: number, h: number, x: number, y: number, r: number, fn: (x: number, y: number) => void) {
  for (const dx of x - r < 0 ? [0, w] : x + r > w ? [0, -w] : [0])
    for (const dy of y - r < 0 ? [0, h] : y + r > h ? [0, -h] : [0]) fn(x + dx, y + dy);
}

/** Paint the tile (`w` × `h` px) for a world tile of `world` units: `s` = px per unit. */
export function paintGardenTile(c: CanvasRenderingContext2D, w: number, h: number, seed: number, s: number) {
  const R = rng(seed);
  c.fillStyle = "#0b1026";
  c.fillRect(0, 0, w, h);
  // mottled ground: navy and violet hollows, teal moss
  const blob = (n: number, rMin: number, rMax: number, cols: string[], a: number) => {
    for (let i = 0; i < n; i++) {
      const x = R() * w;
      const y = R() * h;
      const r = (rMin + R() * (rMax - rMin)) * s;
      const col = cols[Math.floor(R() * cols.length)];
      wrapDraw(w, h, x, y, r, (X, Y) => {
        const g = c.createRadialGradient(X, Y, 0, X, Y, r);
        g.addColorStop(0, col.replace("A", String(a)));
        g.addColorStop(1, col.replace("A", "0"));
        c.fillStyle = g;
        c.fillRect(X - r, Y - r, r * 2, r * 2);
      });
    }
  };
  blob(26, 90, 220, ["rgba(20,28,70,A)", "rgba(30,24,72,A)", "rgba(6,8,22,A)"], 0.55);
  blob(18, 60, 160, ["rgba(18,48,58,A)", "rgba(22,40,66,A)"], 0.38);
  // grass: little tufts seen from above
  const tufts = Math.round((w * h) / (s * s) / 300);
  const greens = ["#141c42", "#18224a", "#14283a", "#1b2a52"];
  c.lineCap = "round";
  for (let i = 0; i < tufts; i++) {
    const x = R() * w;
    const y = R() * h;
    const n = 4 + Math.floor(R() * 5);
    const len = (5 + R() * 7) * s;
    c.strokeStyle = greens[Math.floor(R() * greens.length)];
    c.globalAlpha = 0.45 + R() * 0.35;
    c.lineWidth = Math.max(0.8, 1.3 * s);
    const a0 = R() * Math.PI * 2;
    // the blades' angles are drawn once, so every copy across an edge is the same tuft
    const angs = Array.from({ length: n }, (_, k) => a0 + (k / n) * Math.PI * 2 + (R() - 0.5) * 0.5);
    wrapDraw(w, h, x, y, len, (X, Y) => {
      c.beginPath();
      for (const a of angs) {
        c.moveTo(X, Y);
        c.quadraticCurveTo(X + Math.cos(a + 0.3) * len * 0.5, Y + Math.sin(a + 0.3) * len * 0.5, X + Math.cos(a) * len, Y + Math.sin(a) * len);
      }
      c.stroke();
    });
  }
  c.globalAlpha = 1;
  // clover: three little leaves
  for (let i = 0; i < tufts / 5; i++) {
    const x = R() * w;
    const y = R() * h;
    const r = (2 + R() * 1.6) * s;
    const a0 = R() * 6;
    c.fillStyle = R() < 0.5 ? "rgba(28,52,76,0.45)" : "rgba(26,44,74,0.45)";
    wrapDraw(w, h, x, y, r * 2, (X, Y) => {
      for (let k = 0; k < 3; k++) {
        c.beginPath();
        c.arc(X + Math.cos(a0 + k * 2.09) * r, Y + Math.sin(a0 + k * 2.09) * r, r, 0, Math.PI * 2);
        c.fill();
      }
    });
  }
  // stepping stones, lit on their moon side (the moon is up and to the right)
  for (let i = 0; i < 7; i++) {
    const x = R() * w;
    const y = R() * h;
    const rx = (22 + R() * 18) * s;
    const ry = rx * (0.62 + R() * 0.25);
    const rot = R() * Math.PI;
    const pts: [number, number][] = [];
    // a soft, rounded outline: many points with a gentle wobble
    const w1 = R() * 6;
    const w2 = R() * 6;
    for (let k = 0; k < 28; k++) {
      const a = (k / 28) * Math.PI * 2;
      const j = 1 + 0.07 * Math.sin(a * 2 + w1) + 0.04 * Math.sin(a * 3 + w2);
      pts.push([Math.cos(a) * rx * j, Math.sin(a) * ry * j]);
    }
    wrapDraw(w, h, x, y, rx * 1.3, (X, Y) => {
      const path = () => {
        c.beginPath();
        pts.forEach(([px, py], k) => {
          const qx = X + px * Math.cos(rot) - py * Math.sin(rot);
          const qy = Y + px * Math.sin(rot) + py * Math.cos(rot);
          if (k) c.lineTo(qx, qy);
          else c.moveTo(qx, qy);
        });
        c.closePath();
      };
      c.save();
      c.translate(-3 * s, 4 * s);
      path();
      c.fillStyle = "rgba(2,3,10,0.55)";
      c.fill();
      c.restore();
      path();
      const g = c.createLinearGradient(X + rx, Y - ry, X - rx, Y + ry);
      g.addColorStop(0, "#222a52");
      g.addColorStop(1, "#11152f");
      c.fillStyle = g;
      c.fill();
      c.strokeStyle = "rgba(190,205,255,0.09)";
      c.lineWidth = Math.max(1, 1.6 * s);
      c.stroke();
    });
  }
  // moonflowers: five pale petals with a warm heart and a faint halo
  for (let i = 0; i < 26; i++) {
    const x = R() * w;
    const y = R() * h;
    const r = (4.5 + R() * 4) * s;
    const a0 = R() * 1.3;
    const a = 0.16 + R() * 0.24;
    wrapDraw(w, h, x, y, r * 3, (X, Y) => {
      const halo = c.createRadialGradient(X, Y, 0, X, Y, r * 3);
      halo.addColorStop(0, `rgba(200,210,255,${a * 0.35})`);
      halo.addColorStop(1, "rgba(200,210,255,0)");
      c.fillStyle = halo;
      c.fillRect(X - r * 3, Y - r * 3, r * 6, r * 6);
      c.fillStyle = `rgba(233,236,255,${a})`;
      for (let k = 0; k < 5; k++) {
        const ang = a0 + (k * Math.PI * 2) / 5;
        c.beginPath();
        c.ellipse(X + Math.cos(ang) * r * 0.7, Y + Math.sin(ang) * r * 0.7, r * 0.62, r * 0.36, ang, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = `rgba(255,241,196,${Math.min(1, a * 2)})`;
      c.beginPath();
      c.arc(X, Y, r * 0.22, 0, Math.PI * 2);
      c.fill();
    });
  }
  // dew
  for (let i = 0; i < tufts / 3; i++) {
    c.fillStyle = `rgba(223,230,255,${0.08 + R() * 0.3})`;
    c.fillRect(R() * w, R() * h, Math.max(1, s), Math.max(1, s));
  }
}
