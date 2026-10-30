import * as THREE from "three";

/**
 * Procedural textures drawn once on a 2D canvas. No image downloads, and every
 * game can reuse them (lily pad, sand, caustics, digits).
 */

function canvas(size: number) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  return { c, g: c.getContext("2d")! };
}

function tex(c: HTMLCanvasElement, repeat = false) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** The top of a lily pad: radial gradient, veins, a soft highlight. */
export function lilyPadTexture(size = 256) {
  const { c, g } = canvas(size);
  const r = size / 2;
  const grad = g.createRadialGradient(r * 0.78, r * 0.7, r * 0.05, r, r, r);
  grad.addColorStop(0, "#c9f76a");
  grad.addColorStop(0.35, "#86d33a");
  grad.addColorStop(0.8, "#4a9a22");
  grad.addColorStop(1, "#2e6e15");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  // veins
  g.strokeStyle = "rgba(30, 90, 20, 0.45)";
  g.lineWidth = size * 0.012;
  g.lineCap = "round";
  for (let k = 0; k < 11; k++) {
    const a = (k / 11) * Math.PI * 2 + 0.3;
    g.beginPath();
    g.moveTo(r, r);
    g.quadraticCurveTo(r + Math.cos(a + 0.25) * r * 0.5, r + Math.sin(a + 0.25) * r * 0.5, r + Math.cos(a) * r * 0.97, r + Math.sin(a) * r * 0.97);
    g.stroke();
  }
  // fine secondary veins
  g.strokeStyle = "rgba(30, 90, 20, 0.2)";
  g.lineWidth = size * 0.006;
  for (let k = 0; k < 22; k++) {
    const a = (k / 22) * Math.PI * 2;
    g.beginPath();
    g.moveTo(r + Math.cos(a) * r * 0.3, r + Math.sin(a) * r * 0.3);
    g.lineTo(r + Math.cos(a + 0.12) * r * 0.95, r + Math.sin(a + 0.12) * r * 0.95);
    g.stroke();
  }
  // dew highlight
  const hl = g.createRadialGradient(r * 0.7, r * 0.62, 0, r * 0.7, r * 0.62, r * 0.4);
  hl.addColorStop(0, "rgba(255,255,230,0.45)");
  hl.addColorStop(1, "rgba(255,255,230,0)");
  g.fillStyle = hl;
  g.fillRect(0, 0, size, size);
  return tex(c);
}

/** Shallow sandy lake bed, seen through water once a pad is gone. */
export function sandTexture(size = 256) {
  const { c, g } = canvas(size);
  g.fillStyle = "#e6dcc0";
  g.fillRect(0, 0, size, size);
  for (let k = 0; k < 900; k++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const rr = 0.8 + Math.random() * 2.2;
    g.fillStyle = Math.random() < 0.5 ? "rgba(190, 170, 120, 0.35)" : "rgba(255,255,255,0.35)";
    g.beginPath();
    g.arc(x, y, rr, 0, Math.PI * 2);
    g.fill();
  }
  // a few pebbles
  for (let k = 0; k < 14; k++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    g.fillStyle = `rgba(120, 130, 125, ${0.25 + Math.random() * 0.25})`;
    g.beginPath();
    g.ellipse(x, y, 4 + Math.random() * 6, 3 + Math.random() * 4, Math.random() * 3, 0, Math.PI * 2);
    g.fill();
  }
  return tex(c, true);
}

/** Soft light blobs that drift over the water. Tiles seamlessly. */
export function causticsTexture(size = 512) {
  const { c, g } = canvas(size);
  g.fillStyle = "#0f6680";
  g.fillRect(0, 0, size, size);
  const wrap: [number, number][] = [
    [0, 0],
    [size, 0],
    [-size, 0],
    [0, size],
    [0, -size],
    [size, size],
    [-size, -size],
    [size, -size],
    [-size, size],
  ];
  // soft light cells
  for (let k = 0; k < 90; k++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const rr = size * (0.06 + Math.random() * 0.1);
    for (const [dx, dy] of wrap) {
      const grad = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rr);
      grad.addColorStop(0, "rgba(150, 240, 240, 0.28)");
      grad.addColorStop(0.55, "rgba(90, 205, 215, 0.1)");
      grad.addColorStop(1, "rgba(90, 205, 215, 0)");
      g.fillStyle = grad;
      g.fillRect(x + dx - rr, y + dy - rr, rr * 2, rr * 2);
    }
  }
  // darker depth pools
  for (let k = 0; k < 30; k++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const rr = size * (0.08 + Math.random() * 0.12);
    for (const [dx, dy] of wrap) {
      const grad = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rr);
      grad.addColorStop(0, "rgba(6, 50, 70, 0.22)");
      grad.addColorStop(1, "rgba(6, 50, 70, 0)");
      g.fillStyle = grad;
      g.fillRect(x + dx - rr, y + dy - rr, rr * 2, rr * 2);
    }
  }
  return tex(c, true);
}

const digitColors: Record<number, string> = {
  1: "#0b6e8a",
  2: "#2f7d14",
  3: "#c2410c",
  4: "#5b3fb8",
  5: "#a3162e",
  6: "#0e7a6f",
  7: "#222222",
  8: "#555555",
};

/** A bold number on a transparent background, for sprites. */
export function digitTexture(n: number, size = 128) {
  const { c, g } = canvas(size);
  g.clearRect(0, 0, size, size);
  g.font = `800 ${size * 0.74}px "Bricolage Grotesque", "Arial Black", sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineJoin = "round";
  g.strokeStyle = "rgba(255,255,255,0.9)";
  g.lineWidth = size * 0.1;
  g.strokeText(String(n), size / 2, size * 0.56);
  g.fillStyle = digitColors[n] ?? "#222";
  g.fillText(String(n), size / 2, size * 0.56);
  const t = tex(c);
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

/** Soft round glow used for water drops and sparks. */
export function glowTexture(size = 64) {
  const { c, g } = canvas(size);
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.4, "rgba(255,255,255,0.6)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return tex(c);
}
