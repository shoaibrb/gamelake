/**
 * The two "lived-in" stages: Back Alley (golden hour behind the gang's hangout) and Tea House (a morning garden).
 * Built in layers for depth: far skyline/mountains, mid buildings, a backline of props in the fight plane
 * (crates, the porch, where friends sit and watch), detailed ground, and a foreground that frames the view.
 */
import { ARENA, FLOOR, WALL_L, WALL_R } from "./engine";

const LW = 2600;
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
const mk = () => {
  const cv = document.createElement("canvas");
  cv.width = LW;
  cv.height = 720;
  return cv;
};
/** Mix a hex colour toward another (for atmospheric haze). */
function mixHex(a: string, b: string, t: number) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (sh: number) => Math.round(((pa >> sh) & 255) * (1 - t) + ((pb >> sh) & 255) * t);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
}

// ================================================================ BACK ALLEY
export function alleyLayers() {
  const far = mk(), mid = mk();
  const f = far.getContext("2d")!;
  const r = rng(41);
  const haze = "#f2a27a";
  // distant skyline in two hazy bands
  for (const [band, base, hmin, hmax, t] of [[0, 470, 140, 300, 0.62], [1, 520, 100, 230, 0.45]] as const) {
    for (let x = -20; x < LW; ) {
      const w = 60 + r() * 110, h = hmin + r() * (hmax - hmin);
      f.fillStyle = mixHex("#4a2a45", haze, t);
      f.fillRect(x, base - h, w, h + 200);
      // rooftop bits: water towers, antennas, a crane
      if (r() < 0.25) {
        const tx = x + w * 0.3;
        f.fillRect(tx, base - h - 34, 26, 22);
        f.beginPath();
        f.moveTo(tx - 3, base - h - 34);
        f.lineTo(tx + 13, base - h - 46);
        f.lineTo(tx + 29, base - h - 34);
        f.fill();
        f.fillRect(tx + 3, base - h - 12, 3, 12);
        f.fillRect(tx + 20, base - h - 12, 3, 12);
      } else if (r() < 0.3) f.fillRect(x + w / 2, base - h - 40, 2, 40);
      // a few warm windows in the near band
      if (band === 1) {
        for (let wy = base - h + 14; wy < base - 8; wy += 18) {
          for (let wx = x + 8; wx < x + w - 8; wx += 13) {
            if (r() < 0.18) {
              f.fillStyle = "rgba(255,214,150,0.55)";
              f.fillRect(wx, wy, 5, 7);
            }
          }
        }
      }
      x += w + 2 + r() * 8;
    }
    if (band === 0) {
      // a construction crane against the sun
      f.strokeStyle = mixHex("#4a2a45", haze, 0.55);
      f.lineWidth = 4;
      f.beginPath();
      f.moveTo(1900, 470);
      f.lineTo(1900, 150);
      f.moveTo(1760, 160);
      f.lineTo(2140, 160);
      f.moveTo(2120, 160);
      f.lineTo(2120, 230);
      f.stroke();
      f.lineWidth = 1.5;
      for (let k = 0; k < 10; k++) {
        f.beginPath();
        f.moveTo(1896, 470 - k * 32);
        f.lineTo(1904, 470 - k * 32 - 32);
        f.stroke();
      }
    }
  }
  // a rooftop billboard: Kuro's magic show
  {
    const bx = 760, by = 300;
    f.fillStyle = "#2c2033";
    f.fillRect(bx + 20, by + 110, 8, 70);
    f.fillRect(bx + 232, by + 110, 8, 70);
    f.fillStyle = "#1d2c55";
    f.fillRect(bx, by, 260, 112);
    f.strokeStyle = "#f1e6d2";
    f.lineWidth = 4;
    f.strokeRect(bx + 4, by + 4, 252, 104);
    f.fillStyle = "#0d1430";
    f.fillRect(bx + 22, by + 30, 36, 8);
    f.fillRect(bx + 28, by + 6, 24, 26);
    f.beginPath();
    f.arc(bx + 40, by + 56, 16, 0, Math.PI * 2);
    f.fill();
    f.fillStyle = "#4f9dff";
    f.fillRect(bx + 28, by + 27, 24, 4);
    f.fillStyle = "#f6e9d0";
    f.font = "800 30px 'Arial Black', system-ui, sans-serif";
    f.fillText("THE GREAT", bx + 72, by + 46);
    f.fillStyle = "#4f9dff";
    f.font = "800 40px 'Arial Black', system-ui, sans-serif";
    f.fillText("KURO", bx + 74, by + 90);
    f.fillStyle = "#ffd28a";
    f.font = "700 14px system-ui, sans-serif";
    f.fillText("LIVE TONIGHT · FREE BUNNY", bx + 74, by + 104);
  }
  const g0 = f.createLinearGradient(0, 300, 0, 612);
  g0.addColorStop(0, "rgba(255,190,140,0)");
  g0.addColorStop(1, "rgba(255,190,140,0.38)");
  f.fillStyle = g0;
  f.fillRect(0, 300, LW, 312);

  // ---- mid: the backs of brick apartments with fire escapes, shop signs, graffiti and posters
  const m = mid.getContext("2d")!;
  const rr = rng(77);
  const bricks = ["#7a3f33", "#6a3a35", "#83493a", "#5c3433"];
  const buildings: { x: number; w: number; h: number }[] = [];
  for (let x = -40; x < LW; ) {
    const w = 260 + rr() * 140, h = 360 + rr() * 150;
    buildings.push({ x, w, h });
    x += w + 6 + rr() * 26;
  }
  buildings.forEach((b, i) => {
    const top = 612 - b.h;
    const col = bricks[i % bricks.length];
    const bg = m.createLinearGradient(b.x, 0, b.x + b.w, 0);
    bg.addColorStop(0, col);
    bg.addColorStop(1, mixHex(col.length === 7 ? col : "#6a3a35", "#2a1620", 0.35));
    m.fillStyle = bg;
    m.fillRect(b.x, top, b.w, b.h);
    // brick courses
    m.fillStyle = "rgba(0,0,0,0.12)";
    for (let y = top + 8; y < 612; y += 9) {
      m.fillRect(b.x, y, b.w, 1.5);
      for (let x = b.x + ((y / 9) % 2) * 11; x < b.x + b.w; x += 22) m.fillRect(x, y - 8, 1.5, 8);
    }
    // roof edge and sunlight on the left face
    m.fillStyle = "#3b2228";
    m.fillRect(b.x - 6, top - 10, b.w + 12, 12);
    m.fillStyle = "rgba(255,200,140,0.18)";
    m.fillRect(b.x, top, 10, b.h);
    // windows: frames, lit or dark, curtains, a plant or an AC unit
    for (let wy = top + 40; wy < 520; wy += 86) {
      for (let wx = b.x + 28; wx < b.x + b.w - 60; wx += 78) {
        const lit = rr() < 0.42;
        m.fillStyle = "#2a1a1f";
        m.fillRect(wx - 4, wy - 4, 48, 60);
        m.fillStyle = lit ? "#ffcf86" : "#3d3140";
        m.fillRect(wx, wy, 40, 52);
        if (lit) {
          m.fillStyle = ["#d4556a", "#4f9dff", "#7bd94a", "#ff8a1f", "#f2e6cc"][Math.floor(rr() * 5)];
          m.fillRect(wx, wy, 11, 52);
          m.fillRect(wx + 29, wy, 11, 52);
          if (rr() < 0.3) {
            // someone's silhouette in the window
            m.fillStyle = "rgba(40,20,30,0.7)";
            m.beginPath();
            m.arc(wx + 20, wy + 22, 7, 0, Math.PI * 2);
            m.fill();
            m.fillRect(wx + 12, wy + 30, 16, 22);
          }
        }
        m.fillStyle = "#2a1a1f";
        m.fillRect(wx + 19, wy, 2, 52);
        m.fillRect(wx, wy + 25, 40, 2);
        m.fillStyle = "#4a3a3a";
        m.fillRect(wx - 6, wy + 56, 52, 5);
        if (rr() < 0.22) {
          m.fillStyle = "#b9bcc2";
          m.fillRect(wx + 4, wy + 61, 32, 18);
          m.fillStyle = "#8d9097";
          for (let k = 0; k < 4; k++) m.fillRect(wx + 7, wy + 64 + k * 4, 26, 1.5);
        } else if (rr() < 0.3) {
          m.fillStyle = "#3f7a3a";
          for (let k = 0; k < 5; k++) {
            m.beginPath();
            m.arc(wx + 8 + k * 6, wy + 52, 6, 0, Math.PI * 2);
            m.fill();
          }
        }
      }
    }
    // fire escape: platforms with railings and zig-zag stairs
    if (i % 2 === 0) {
      const fx = b.x + b.w * 0.5;
      m.strokeStyle = "#1e1418";
      m.fillStyle = "#1e1418";
      m.lineWidth = 3;
      for (let py = top + 100; py < 470; py += 86) {
        m.fillRect(fx - 70, py, 140, 5);
        m.beginPath();
        for (let k = 0; k <= 14; k++) {
          m.moveTo(fx - 70 + k * 10, py);
          m.lineTo(fx - 70 + k * 10, py - 26);
        }
        m.moveTo(fx - 70, py - 26);
        m.lineTo(fx + 70, py - 26);
        m.stroke();
        m.beginPath();
        m.moveTo(fx - 60, py + 5);
        m.lineTo(fx + 40, py + 86);
        m.stroke();
      }
    }
  });
  // shop signs, graffiti and posters on the wall at street level
  const wall = (x: number) => x;
  // Samon's favourite burger place
  {
    const sx = wall(380), sy = 420;
    m.fillStyle = "#1f3b1c";
    m.fillRect(sx, sy, 230, 56);
    m.strokeStyle = "#7bd94a";
    m.lineWidth = 4;
    m.strokeRect(sx + 4, sy + 4, 222, 48);
    m.fillStyle = "#e0a54f";
    m.beginPath();
    m.arc(sx + 32, sy + 30, 14, Math.PI, 0);
    m.fill();
    m.fillStyle = "#5a2e16";
    m.fillRect(sx + 18, sy + 30, 28, 6);
    m.fillStyle = "#e0a54f";
    m.fillRect(sx + 18, sy + 36, 28, 5);
    m.fillStyle = "#f6f0d8";
    m.font = "800 24px 'Arial Black', system-ui, sans-serif";
    m.fillText("BIG BITE", sx + 58, sy + 38);
    m.fillStyle = "#7bd94a";
    m.font = "700 11px system-ui, sans-serif";
    m.fillText("BURGERS · OPEN LATE", sx + 60, sy + 50);
  }
  // Syla's tea shop: a hanging sign
  {
    const sx = 1420, sy = 400;
    m.strokeStyle = "#1e1418";
    m.lineWidth = 3;
    m.beginPath();
    m.moveTo(sx - 10, sy - 30);
    m.lineTo(sx + 120, sy - 30);
    m.moveTo(sx + 10, sy - 30);
    m.lineTo(sx + 10, sy);
    m.moveTo(sx + 100, sy - 30);
    m.lineTo(sx + 100, sy);
    m.stroke();
    m.fillStyle = "#f6dbe6";
    m.fillRect(sx - 6, sy, 122, 50);
    m.strokeStyle = "#ff6fb5";
    m.strokeRect(sx - 2, sy + 4, 114, 42);
    m.fillStyle = "#b8336f";
    m.font = "800 18px Georgia, serif";
    m.fillText("Calm Leaf", sx + 10, sy + 26);
    m.font = "600 11px Georgia, serif";
    m.fillText("TEA · BREATHE", sx + 18, sy + 41);
  }
  // Trickster's graffiti
  {
    const gx = 1050, gy = 470;
    m.save();
    m.translate(gx, gy);
    m.rotate(-0.06);
    m.font = "800 44px 'Arial Black', system-ui, sans-serif";
    m.lineJoin = "round";
    m.strokeStyle = "#1e1418";
    m.lineWidth = 9;
    m.strokeText("TRICK", 0, 0);
    m.fillStyle = "#ff8a1f";
    m.fillText("TRICK", 0, 0);
    m.font = "800 22px 'Arial Black', system-ui, sans-serif";
    m.strokeText("WAS HERE", 26, 26);
    m.fillStyle = "#ffd28a";
    m.fillText("WAS HERE", 26, 26);
    // a top hat doodle with a crown
    m.fillStyle = "#ff8a1f";
    m.fillRect(-46, -36, 30, 30);
    m.fillRect(-54, -8, 46, 6);
    m.restore();
  }
  // Script's lost-Wi-Fi poster and Kuro's show poster
  {
    const px = 1820, py = 430;
    m.fillStyle = "#f2efe6";
    m.save();
    m.translate(px, py);
    m.rotate(0.04);
    m.fillRect(0, 0, 86, 104);
    m.fillStyle = "#222";
    m.font = "800 15px 'Arial Black', system-ui, sans-serif";
    m.fillText("LOST:", 8, 22);
    m.font = "800 13px 'Arial Black', system-ui, sans-serif";
    m.fillText("MY WI-FI", 8, 40);
    m.strokeStyle = "#222";
    m.lineWidth = 3;
    for (let k = 0; k < 3; k++) {
      m.beginPath();
      m.arc(43, 80, 6 + k * 8, -Math.PI * 0.8, -Math.PI * 0.2);
      m.stroke();
    }
    m.font = "600 10px system-ui, sans-serif";
    m.fillText("— Script", 30, 98);
    m.restore();
    m.fillStyle = "#1d2c55";
    m.fillRect(px + 110, py - 6, 74, 104);
    m.fillStyle = "#4f9dff";
    m.font = "800 13px 'Arial Black', system-ui, sans-serif";
    m.fillText("MAGIC!", px + 120, py + 18);
    m.fillStyle = "#f6e9d0";
    m.beginPath();
    m.ellipse(px + 147, py + 64, 9, 13, 0, 0, Math.PI * 2);
    m.ellipse(px + 141, py + 44, 3, 9, -0.2, 0, Math.PI * 2);
    m.ellipse(px + 153, py + 44, 3, 9, 0.2, 0, Math.PI * 2);
    m.fill();
  }
  // warm haze where the alley meets the ground
  const g1 = m.createLinearGradient(0, 480, 0, 612);
  g1.addColorStop(0, "rgba(255,170,110,0)");
  g1.addColorStop(1, "rgba(255,170,110,0.22)");
  m.fillStyle = g1;
  m.fillRect(0, 480, LW, 132);
  return { far, mid };
}

type Ctx = CanvasRenderingContext2D;

/** Laundry lines, string lights and steam: animated, hung in the mid distance (parallax `px`). */
export function alleyAnimated(c: Ctx, t: number, toX: (layerX: number) => number, sc: number, top: number) {
  const Y = (y: number) => top + y * sc;
  // laundry lines between the buildings (hoodies and sweatpants drying: Script's, obviously)
  for (const [x0, x1, y] of [[180, 620, 250], [1240, 1700, 230], [2050, 2450, 270]] as const) {
    const a = toX(x0), b = toX(x1);
    c.strokeStyle = "#2a1a1f";
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(a, Y(y));
    c.quadraticCurveTo((a + b) / 2, Y(y + 40), b, Y(y));
    c.stroke();
    const n = 5;
    for (let k = 1; k <= n; k++) {
      const u = k / (n + 1);
      const x = a + (b - a) * u;
      const yy = Y(y) + (1 - (2 * u - 1) ** 2) * 40 * sc;
      const sway = Math.sin(t * 1.6 + k * 1.3 + x0) * 0.12;
      c.save();
      c.translate(x, yy);
      c.rotate(sway);
      c.fillStyle = ["#e9eef5", "#7bd94a", "#ff6fb5", "#4f9dff", "#ffd28a", "#9aa3b5"][(k + x0) % 6];
      if (k % 2) {
        // hoodie
        c.beginPath();
        c.roundRect(-14 * sc, 0, 28 * sc, 30 * sc, 4 * sc);
        c.fill();
        c.fillRect(-22 * sc, 2 * sc, 8 * sc, 22 * sc);
        c.fillRect(14 * sc, 2 * sc, 8 * sc, 22 * sc);
      } else {
        // sweatpants
        c.fillRect(-12 * sc, 0, 24 * sc, 8 * sc);
        c.fillRect(-12 * sc, 6 * sc, 10 * sc, 30 * sc);
        c.fillRect(2 * sc, 6 * sc, 10 * sc, 30 * sc);
      }
      c.fillStyle = "#2a1a1f";
      c.fillRect(-2 * sc, -3 * sc, 4 * sc, 5 * sc);
      c.restore();
    }
  }
  // string lights over the alley
  for (const [x0, x1, y] of [[0, 900, 150], [900, 1800, 165], [1800, 2600, 150]] as const) {
    const a = toX(x0), b = toX(x1);
    c.strokeStyle = "#1e1418";
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(a, Y(y));
    c.quadraticCurveTo((a + b) / 2, Y(y + 70), b, Y(y));
    c.stroke();
    for (let k = 1; k < 18; k++) {
      const u = k / 18;
      const x = a + (b - a) * u;
      const yy = Y(y) + (1 - (2 * u - 1) ** 2) * 70 * sc + 4 * sc;
      const on = 0.55 + 0.45 * Math.sin(t * 2 + k * 2.1 + x0);
      const gl = c.createRadialGradient(x, yy, 0, x, yy, 14 * sc);
      gl.addColorStop(0, `rgba(255,214,140,${0.55 * on})`);
      gl.addColorStop(1, "rgba(255,214,140,0)");
      c.fillStyle = gl;
      c.fillRect(x - 14 * sc, yy - 14 * sc, 28 * sc, 28 * sc);
      c.fillStyle = `rgba(255,236,190,${0.6 + 0.4 * on})`;
      c.beginPath();
      c.arc(x, yy, 3 * sc, 0, Math.PI * 2);
      c.fill();
    }
  }
}

/** The fight-plane backline: dumpster, crates (friends sit up there), bins, a steaming vent, a hoop. World coordinates. */
export function alleyBackline(c: Ctx, t: number) {
  const base = FLOOR - 24;
  c.save();
  // the alley's back wall at street level (doors, pipes) so the props have something to sit against
  c.fillStyle = "#3a2228";
  c.fillRect(WALL_L - 300, base - 210, WALL_R - WALL_L + 600, 210);
  c.fillStyle = "rgba(0,0,0,0.18)";
  for (let y = base - 200; y < base; y += 12) c.fillRect(WALL_L - 300, y, WALL_R - WALL_L + 600, 1.5);
  // back doors and a drain pipe
  for (const dx of [260, 1180]) {
    c.fillStyle = "#24161b";
    c.fillRect(dx, base - 150, 70, 150);
    c.fillStyle = "#ffcf86";
    c.globalAlpha = 0.5;
    c.fillRect(dx + 8, base - 140, 54, 30);
    c.globalAlpha = 1;
    c.fillStyle = "#4a3a3a";
    c.fillRect(dx - 6, base - 158, 82, 8);
  }
  c.fillStyle = "#2b2a30";
  c.fillRect(760, base - 210, 10, 210);
  c.fillRect(740, base - 20, 40, 10);
  // a basketball hoop on the wall
  c.strokeStyle = "#e9eef5";
  c.lineWidth = 3;
  c.strokeRect(1460, base - 200, 70, 48);
  c.strokeStyle = "#ff7a1a";
  c.beginPath();
  c.ellipse(1495, base - 146, 18, 5, 0, 0, Math.PI * 2);
  c.stroke();
  c.strokeStyle = "rgba(255,255,255,0.6)";
  c.lineWidth = 1;
  for (let k = -2; k <= 2; k++) {
    c.beginPath();
    c.moveTo(1495 + k * 8, base - 144);
    c.lineTo(1495 + k * 5, base - 120);
    c.stroke();
  }
  // dumpster
  c.fillStyle = "#2f5a3b";
  c.fillRect(520, base - 70, 150, 70);
  c.fillStyle = "#24472e";
  c.fillRect(514, base - 80, 162, 14);
  c.fillStyle = "rgba(255,255,255,0.08)";
  c.fillRect(530, base - 60, 130, 6);
  // crate stacks (seats for whoever's watching)
  const crate = (x: number, y: number, w = 60, h = 46) => {
    c.fillStyle = "#8a5a33";
    c.fillRect(x, y, w, h);
    c.strokeStyle = "#5b3a20";
    c.lineWidth = 3;
    c.strokeRect(x + 2, y + 2, w - 4, h - 4);
    c.beginPath();
    c.moveTo(x + 4, y + 4);
    c.lineTo(x + w - 4, y + h - 4);
    c.stroke();
  };
  crate(320, base - 46);
  crate(384, base - 46);
  crate(350, base - 92);
  crate(1250, base - 46);
  crate(1314, base - 46);
  // bins
  for (const bx of [880, 930]) {
    c.fillStyle = "#5d6673";
    c.fillRect(bx, base - 56, 40, 56);
    c.fillStyle = "#47505c";
    c.fillRect(bx - 4, base - 62, 48, 8);
    c.fillStyle = "rgba(255,255,255,0.12)";
    for (let k = 0; k < 4; k++) c.fillRect(bx + 4 + k * 9, base - 50, 2, 44);
  }
  // steam vent with puffs
  c.fillStyle = "#2b2a30";
  c.fillRect(1100, base - 8, 50, 8);
  for (let k = 0; k < 6; k++) {
    const u = (t * 0.35 + k / 6) % 1;
    c.fillStyle = `rgba(240,230,225,${0.22 * (1 - u)})`;
    c.beginPath();
    c.arc(1125 + Math.sin(u * 6 + k) * 14, base - 10 - u * 160, 14 + u * 30, 0, Math.PI * 2);
    c.fill();
  }
  // warm haze over the backline so it sits behind the fighters
  c.fillStyle = "rgba(255,180,120,0.16)";
  c.fillRect(WALL_L - 300, base - 210, WALL_R - WALL_L + 600, 210);
  c.restore();
  return [
    { x: 380, y: base - 92, sit: true },
    { x: 1282, y: base - 46, sit: true },
  ];
}

/** Asphalt: grit, cracks, a faded line, a manhole and a chalk hopscotch. Screen space. */
export function alleyFloor(c: Ctx, cw: number, ch: number, fy: number, sc: number, toX: (wx: number) => number) {
  const depth = (wx: number, u: number) => toX(ARENA / 2 + (wx - ARENA / 2) * (1 + 0.9 * u));
  const Y = (u: number) => fy + (ch - fy) * u;
  // a faded yellow line across
  c.strokeStyle = "rgba(255,210,90,0.25)";
  c.lineWidth = 6 * sc;
  // dashes fixed to the street (not the screen): the pattern starts at world x 0 at this depth
  c.setLineDash([60 * sc * 1.495, 40 * sc * 1.495]);
  c.lineDashOffset = -depth(0, 0.55);
  c.beginPath();
  c.moveTo(0, Y(0.55));
  c.lineTo(cw, Y(0.55));
  c.stroke();
  c.setLineDash([]);
  c.lineDashOffset = 0;
  // grit
  const r = rng(5);
  for (let i = 0; i < 260; i++) {
    const wx = -300 + r() * (ARENA + 600), u = r();
    c.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.18)";
    c.fillRect(depth(wx, u), Y(u), (2 + r() * 3) * sc, (1.5 + r() * 2) * sc);
  }
  // cracks
  c.strokeStyle = "rgba(0,0,0,0.35)";
  c.lineWidth = 1.5;
  for (const [wx, u0] of [[300, 0.1], [980, 0.3], [1500, 0.15]] as const) {
    c.beginPath();
    let x = depth(wx, u0), y = Y(u0);
    c.moveTo(x, y);
    for (let k = 0; k < 6; k++) {
      x += (r() - 0.3) * 40 * sc;
      y += (ch - fy) * 0.08;
      c.lineTo(x, y);
    }
    c.stroke();
  }
  // manhole cover
  const mx = depth(1240, 0.35), my = Y(0.35);
  c.fillStyle = "#2a2628";
  c.beginPath();
  c.ellipse(mx, my, 56 * sc, 16 * sc, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = "rgba(255,255,255,0.12)";
  c.lineWidth = 2;
  c.beginPath();
  c.ellipse(mx, my, 44 * sc, 12 * sc, 0, 0, Math.PI * 2);
  c.stroke();
  // chalk hopscotch
  c.strokeStyle = "rgba(255,240,230,0.35)";
  c.lineWidth = 2.5 * sc;
  for (let k = 0; k < 5; k++) {
    const u = 0.15 + k * 0.12;
    const x = depth(560, u);
    c.strokeRect(x - 26 * sc * (1 + u), Y(u), 52 * sc * (1 + u), (ch - fy) * 0.1);
  }
}

/** Foreground: a fire-escape railing across the top, hydrants and parked bikes standing in front of the fight.
 * `fx` places a world x in the foreground plane (fixed in the world, sliding a little faster than the floor). */
export function alleyForeground(c: Ctx, cw: number, ch: number, fx: (wx: number) => number, t: number) {
  void t;
  c.fillStyle = "rgba(8,4,8,0.94)";
  c.strokeStyle = "rgba(8,4,8,0.94)";
  // railing across the very top
  c.fillRect(0, 0, cw, ch * 0.025);
  c.lineWidth = Math.max(3, ch * 0.008);
  const step = Math.max(26, cw * 0.03);
  for (let x = (((fx(0) % step) + step) % step) - step; x < cw; x += step) {
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, ch * 0.06);
    c.stroke();
  }
  c.fillRect(0, ch * 0.06, cw, ch * 0.012);
  const seen = (x: number) => x > -ch * 0.3 && x < cw + ch * 0.3;
  // hydrants
  for (const wx of [250, 1180]) {
    const hx = fx(wx), hy = ch;
    if (!seen(hx)) continue;
    c.beginPath();
    c.roundRect(hx - ch * 0.05, hy - ch * 0.17, ch * 0.1, ch * 0.2, ch * 0.03);
    c.fill();
    c.beginPath();
    c.arc(hx, hy - ch * 0.17, ch * 0.05, Math.PI, 0);
    c.fill();
    c.fillRect(hx - ch * 0.08, hy - ch * 0.12, ch * 0.16, ch * 0.03);
  }
  // bike wheels
  for (const wx of [720, 1560]) {
    const bx = fx(wx);
    if (!seen(bx)) continue;
    c.lineWidth = ch * 0.014;
    c.beginPath();
    c.arc(bx, ch * 1.02, ch * 0.13, 0, Math.PI * 2);
    c.stroke();
    c.lineWidth = 1.5;
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      c.beginPath();
      c.moveTo(bx, ch * 1.02);
      c.lineTo(bx + Math.cos(a) * ch * 0.13, ch * 1.02 + Math.sin(a) * ch * 0.13);
      c.stroke();
    }
  }
}

// ================================================================ TEA HOUSE
export function teaLayers() {
  const far = mk(), mid = mk();
  const f = far.getContext("2d")!;
  const r = rng(23);
  // three misty ridges, each paler with distance
  const ridge = (col: string, base: number, amp: number, seed: number) => {
    const rr = rng(seed);
    f.fillStyle = col;
    f.beginPath();
    f.moveTo(0, 720);
    let y = base;
    for (let x = 0; x <= LW; x += 40) {
      y = base - Math.abs(Math.sin(x / 260 + seed) * amp) - rr() * 14;
      f.lineTo(x, y);
    }
    f.lineTo(LW, 720);
    f.fill();
  };
  ridge("#b9cbd6", 360, 120, 3);
  ridge("#9fb6c3", 420, 90, 7);
  // a pagoda on the middle ridge
  f.fillStyle = "#8aa2ae";
  const px = 640, py = 330;
  for (let k = 0; k < 5; k++) {
    const w = 64 - k * 10, y = py - k * 20;
    f.beginPath();
    f.moveTo(px - w / 2 - 12, y);
    f.quadraticCurveTo(px, y - 10, px + w / 2 + 12, y);
    f.lineTo(px + w / 2, y - 5);
    f.lineTo(px - w / 2, y - 5);
    f.fill();
    f.fillRect(px - w / 2 + 6, y - 18, w - 12, 14);
  }
  f.fillRect(px - 1, py - 120, 2, 22);
  ridge("#86a3ae", 480, 70, 13);
  // mist bands
  for (const y of [380, 450, 520]) {
    const g = f.createLinearGradient(0, y - 40, 0, y + 40);
    g.addColorStop(0, "rgba(245,248,250,0)");
    g.addColorStop(0.5, "rgba(245,248,250,0.5)");
    g.addColorStop(1, "rgba(245,248,250,0)");
    f.fillStyle = g;
    f.fillRect(0, y - 40, LW, 80);
  }
  // far forest edge
  for (let x = 0; x < LW; x += 18) {
    f.fillStyle = r() < 0.5 ? "#6f8e86" : "#7c9a8f";
    f.beginPath();
    f.arc(x, 560 - r() * 30, 20 + r() * 14, 0, Math.PI * 2);
    f.fill();
  }
  f.fillStyle = "#6f8e86";
  f.fillRect(0, 556, LW, 60);

  // ---- mid: bamboo fence, maple trees, and the tea house itself
  const m = mid.getContext("2d")!;
  const rr = rng(91);
  // maple trees behind the fence
  const maple = (x: number, h: number, sc: number) => {
    m.fillStyle = "#3b2a22";
    m.beginPath();
    m.moveTo(x - 10 * sc, 612);
    m.quadraticCurveTo(x - 4 * sc, 612 - h * 0.5, x - 18 * sc, 612 - h);
    m.lineTo(x + 6 * sc, 612 - h);
    m.quadraticCurveTo(x + 8 * sc, 612 - h * 0.5, x + 12 * sc, 612);
    m.fill();
    m.lineWidth = 6 * sc;
    m.strokeStyle = "#3b2a22";
    m.beginPath();
    m.moveTo(x, 612 - h * 0.7);
    m.lineTo(x + 70 * sc, 612 - h * 0.95);
    m.moveTo(x - 4, 612 - h * 0.8);
    m.lineTo(x - 66 * sc, 612 - h * 1.02);
    m.stroke();
    const cols = ["#d9472b", "#e8692f", "#f29a3a", "#c23a2a", "#f2b84a"];
    for (let i = 0; i < 46; i++) {
      const a = rr() * Math.PI * 2, d = rr();
      m.fillStyle = cols[Math.floor(rr() * cols.length)];
      m.globalAlpha = 0.85;
      m.beginPath();
      m.arc(x + Math.cos(a) * 110 * sc * d, 612 - h - 30 * sc + Math.sin(a) * 60 * sc * d, (18 + rr() * 22) * sc, 0, Math.PI * 2);
      m.fill();
    }
    m.globalAlpha = 1;
  };
  maple(320, 300, 1.1);
  maple(2280, 330, 1.2);
  maple(1820, 250, 0.85);
  // bamboo grove patch
  for (let x = 560; x < 820; x += 22) {
    m.fillStyle = rr() < 0.5 ? "#5f8c4a" : "#6e9a52";
    m.fillRect(x, 220 + rr() * 60, 9, 400);
    m.fillStyle = "rgba(0,0,0,0.15)";
    for (let y = 250; y < 600; y += 46) m.fillRect(x, y, 9, 3);
  }
  m.fillStyle = "#4f7a3c";
  for (let i = 0; i < 40; i++) {
    m.beginPath();
    m.ellipse(560 + rr() * 280, 200 + rr() * 110, 26, 8, (rr() - 0.5) * 1.2, 0, Math.PI * 2);
    m.fill();
  }
  // the tea house
  {
    const hx = 1060, hw = 560, base = 600, wallTop = 400;
    // stone base
    m.fillStyle = "#8d8577";
    m.fillRect(hx - 10, base - 22, hw + 20, 34);
    m.fillStyle = "rgba(0,0,0,0.15)";
    for (let k = 0; k < hw + 20; k += 40) m.fillRect(hx - 10 + k, base - 22, 2, 34);
    // walls: posts and paper panels glowing warm
    m.fillStyle = "#3a2a22";
    m.fillRect(hx, wallTop, hw, base - 22 - wallTop);
    for (let k = 0; k < 6; k++) {
      const x = hx + 14 + k * 90;
      const open = k === 2 || k === 3;
      const g = m.createLinearGradient(0, wallTop, 0, base - 22);
      g.addColorStop(0, open ? "#ffd9a0" : "#f6e7c8");
      g.addColorStop(1, open ? "#e9b878" : "#e6d2a8");
      m.fillStyle = g;
      m.fillRect(x, wallTop + 14, 76, base - 50 - wallTop);
      m.fillStyle = "rgba(58,42,34,0.75)";
      if (!open) {
        for (let gx = x + 19; gx < x + 76; gx += 19) m.fillRect(gx, wallTop + 14, 2, base - 50 - wallTop);
        for (let gy = wallTop + 40; gy < base - 36; gy += 30) m.fillRect(x, gy, 76, 2);
      }
    }
    // inside the open doors: Syla's tea table and a kettle
    m.fillStyle = "#3a2a22";
    m.fillRect(hx + 222, base - 70, 130, 10);
    m.fillRect(hx + 236, base - 60, 8, 24);
    m.fillRect(hx + 330, base - 60, 8, 24);
    m.beginPath();
    m.arc(hx + 270, base - 78, 10, Math.PI, 0);
    m.fill();
    m.fillRect(hx + 296, base - 84, 12, 14);
    m.fillRect(hx + 316, base - 80, 10, 10);
    // a pink noren curtain with a flower
    m.fillStyle = "#ff6fb5";
    for (let k = 0; k < 3; k++) m.fillRect(hx + 196 + k * 56, wallTop + 2, 52, 56);
    m.fillStyle = "#fff1f6";
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      m.beginPath();
      m.arc(hx + 280 + Math.cos(a) * 9, wallTop + 30 + Math.sin(a) * 9, 7, 0, Math.PI * 2);
      m.fill();
    }
    // roof: a big curved tile roof
    m.fillStyle = "#2f3a44";
    m.beginPath();
    m.moveTo(hx - 80, wallTop + 10);
    m.quadraticCurveTo(hx + hw / 2, wallTop - 30, hx + hw + 80, wallTop + 10);
    m.lineTo(hx + hw + 30, wallTop - 40);
    m.quadraticCurveTo(hx + hw / 2, wallTop - 150, hx - 30, wallTop - 40);
    m.closePath();
    m.fill();
    m.strokeStyle = "rgba(255,255,255,0.08)";
    m.lineWidth = 3;
    for (let k = 0; k < 9; k++) {
      m.beginPath();
      m.moveTo(hx - 40 + k * 4, wallTop - 32 + k * 4);
      m.quadraticCurveTo(hx + hw / 2, wallTop - 138 + k * 12, hx + hw + 40 - k * 4, wallTop - 32 + k * 4);
      m.stroke();
    }
    m.fillStyle = "#24303a";
    m.fillRect(hx + 120, wallTop - 106, hw - 240, 12);
    for (const ex of [hx + 112, hx + hw - 112]) {
      m.beginPath();
      m.arc(ex, wallTop - 104, 10, 0, Math.PI * 2);
      m.fill();
    }
    // sign board
    m.fillStyle = "#5b3a20";
    m.fillRect(hx + hw / 2 - 70, wallTop - 70, 140, 34);
    m.fillStyle = "#f6e7c8";
    m.font = "700 20px Georgia, serif";
    m.fillText("CALM LEAF", hx + hw / 2 - 58, wallTop - 46);
  }
  // bamboo fence in front of the trees, either side of the house
  for (const [x0, x1] of [[0, 1040], [1640, LW]] as const) {
    for (let x = x0; x < x1; x += 14) {
      m.fillStyle = rr() < 0.5 ? "#b99a5c" : "#a88a50";
      m.fillRect(x, 470, 12, 142);
    }
    m.fillStyle = "#7a5c32";
    m.fillRect(x0, 500, x1 - x0, 8);
    m.fillRect(x0, 560, x1 - x0, 8);
  }
  // morning light haze at the ground
  const g1 = m.createLinearGradient(0, 470, 0, 612);
  g1.addColorStop(0, "rgba(255,246,220,0)");
  g1.addColorStop(1, "rgba(255,246,220,0.3)");
  m.fillStyle = g1;
  m.fillRect(0, 470, LW, 142);
  return { far, mid };
}

/** Lanterns swaying under the eaves and a wind chime. Mid-distance parallax. */
export function teaAnimated(c: Ctx, t: number, toX: (layerX: number) => number, sc: number, top: number) {
  const Y = (y: number) => top + y * sc;
  for (const [lx, k] of [[1100, 0], [1300, 1], [1460, 2], [1640, 3]] as const) {
    const x = toX(lx), y = Y(372);
    const a = Math.sin(t * 1.4 + k) * 0.12;
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.strokeStyle = "#2f3a44";
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(0, 16 * sc);
    c.stroke();
    const gl = c.createRadialGradient(0, 34 * sc, 0, 0, 34 * sc, 40 * sc);
    gl.addColorStop(0, "rgba(255,120,80,0.35)");
    gl.addColorStop(1, "rgba(255,120,80,0)");
    c.fillStyle = gl;
    c.fillRect(-40 * sc, -6 * sc, 80 * sc, 80 * sc);
    c.fillStyle = "#e5484d";
    c.beginPath();
    c.ellipse(0, 34 * sc, 14 * sc, 18 * sc, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#2f3a44";
    c.fillRect(-8 * sc, 14 * sc, 16 * sc, 4 * sc);
    c.fillRect(-8 * sc, 50 * sc, 16 * sc, 4 * sc);
    c.restore();
  }
  // wind chime
  const cx = toX(1050), cy = Y(380);
  c.strokeStyle = "#c9b98f";
  c.lineWidth = 1.2;
  for (let k = 0; k < 5; k++) {
    const sw = Math.sin(t * 2.2 + k * 0.8) * 4 * sc;
    c.beginPath();
    c.moveTo(cx + (k - 2) * 5 * sc, cy);
    c.lineTo(cx + (k - 2) * 5 * sc + sw, cy + (24 + k * 5) * sc);
    c.stroke();
  }
}

/** The fight-plane backline: the porch (engawa), a gong, a bonsai, Samon's picnic, raked gravel stones. World coordinates. */
export function teaBackline(c: Ctx, t: number) {
  const base = FLOOR - 22;
  c.save();
  // porch running along the back
  c.fillStyle = "#6b4a32";
  c.fillRect(WALL_L - 300, base - 44, WALL_R - WALL_L + 600, 18);
  c.fillStyle = "#56391f";
  c.fillRect(WALL_L - 300, base - 26, WALL_R - WALL_L + 600, 26);
  c.fillStyle = "rgba(0,0,0,0.25)";
  for (let x = WALL_L - 300; x < WALL_R + 300; x += 110) c.fillRect(x, base - 26, 8, 26);
  c.fillStyle = "rgba(255,240,210,0.15)";
  c.fillRect(WALL_L - 300, base - 44, WALL_R - WALL_L + 600, 3);
  // a gong on its stand
  {
    const gx = 1440, gy = base - 44;
    c.fillStyle = "#3a2a22";
    c.fillRect(gx - 60, gy - 150, 10, 150);
    c.fillRect(gx + 50, gy - 150, 10, 150);
    c.fillRect(gx - 66, gy - 160, 132, 12);
    c.strokeStyle = "#3a2a22";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(gx - 20, gy - 148);
    c.lineTo(gx - 20, gy - 124);
    c.moveTo(gx + 20, gy - 148);
    c.lineTo(gx + 20, gy - 124);
    c.stroke();
    const gg = c.createRadialGradient(gx - 10, gy - 90, 4, gx, gy - 84, 44);
    gg.addColorStop(0, "#f6d27a");
    gg.addColorStop(1, "#a8742a");
    c.fillStyle = gg;
    c.beginPath();
    c.arc(gx, gy - 84, 42, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "rgba(90,50,10,0.5)";
    c.beginPath();
    c.arc(gx, gy - 84, 30, 0, Math.PI * 2);
    c.stroke();
  }
  // bonsai on a little stand
  {
    const bx = 540, by = base - 44;
    c.fillStyle = "#3a2a22";
    c.fillRect(bx - 26, by - 30, 52, 8);
    c.fillRect(bx - 22, by - 22, 6, 22);
    c.fillRect(bx + 16, by - 22, 6, 22);
    c.fillStyle = "#6b4a6a";
    c.fillRect(bx - 22, by - 46, 44, 16);
    c.strokeStyle = "#3b2a22";
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(bx, by - 46);
    c.quadraticCurveTo(bx + 18, by - 70, bx - 10, by - 90);
    c.stroke();
    c.fillStyle = "#4f7a45";
    for (const [dx, dy, r0] of [[-14, -96, 18], [12, -84, 14], [-28, -80, 12]]) {
      c.beginPath();
      c.arc(bx + dx, by + dy, r0, 0, Math.PI * 2);
      c.fill();
    }
  }
  // Samon's picnic: blanket, basket, a burger, a bottle
  {
    const px = 860, py = base - 44;
    c.fillStyle = "#e9eef5";
    c.fillRect(px - 60, py - 6, 120, 8);
    c.fillStyle = "#e5484d";
    for (let k = 0; k < 6; k++) c.fillRect(px - 60 + k * 20, py - 6, 10, 8);
    c.fillStyle = "#b07a3a";
    c.fillRect(px + 10, py - 30, 36, 24);
    c.strokeStyle = "#7a5222";
    c.lineWidth = 3;
    c.beginPath();
    c.arc(px + 28, py - 30, 14, Math.PI, 0);
    c.stroke();
    c.fillStyle = "#e0a54f";
    c.beginPath();
    c.arc(px - 26, py - 12, 10, Math.PI, 0);
    c.fill();
    c.fillStyle = "#5a2e16";
    c.fillRect(px - 36, py - 12, 20, 4);
    c.fillStyle = "#7bd94a";
    c.fillRect(px - 6, py - 26, 7, 20);
  }
  // Kuro's spare top hat left on the porch, and a teapot
  c.fillStyle = "#1d2c55";
  c.fillRect(1150, base - 70, 26, 26);
  c.fillRect(1142, base - 48, 42, 5);
  c.fillStyle = "#4f9dff";
  c.fillRect(1150, base - 54, 26, 4);
  c.fillStyle = "#5a7a6a";
  c.beginPath();
  c.arc(1240, base - 54, 12, Math.PI, 0);
  c.fill();
  c.fillRect(1250, base - 62, 12, 4);
  // morning haze so it sits behind the fighters
  c.fillStyle = "rgba(255,246,225,0.18)";
  c.fillRect(WALL_L - 300, base - 170, WALL_R - WALL_L + 600, 170);
  void t;
  c.restore();
  return [
    { x: 700, y: base - 44, sit: true },
    { x: 1040, y: base - 44, sit: true },
  ];
}

/** Raked gravel in long curved lines, two set stones with rings raked around them, stepping stones. Screen space. */
export function teaFloor(c: Ctx, cw: number, ch: number, fy: number, sc: number, toX: (wx: number) => number) {
  const Y = (u: number) => fy + (ch - fy) * u;
  const depth = (wx: number, u: number) => toX(ARENA / 2 + (wx - ARENA / 2) * (1 + 0.9 * u));
  c.strokeStyle = "rgba(255,250,235,0.28)";
  c.lineWidth = 2;
  for (let k = 0; k < 14; k++) {
    const u = k / 14;
    c.beginPath();
    for (let x = 0; x <= cw; x += 20) {
      const y = Y(u) + Math.sin(x / (90 * sc) + k * 0.6) * 3 * sc;
      if (x === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.stroke();
  }
  c.strokeStyle = "rgba(90,70,40,0.18)";
  c.lineWidth = 1.5;
  for (let k = 0; k < 14; k++) {
    const u = k / 14 + 0.02;
    c.beginPath();
    c.moveTo(0, Y(u));
    c.lineTo(cw, Y(u));
    c.stroke();
  }
  // set stones with raked rings
  for (const [wx, u, rw] of [[420, 0.45, 70], [1320, 0.6, 90]] as const) {
    const x = depth(wx, u), y = Y(u);
    for (let k = 3; k >= 1; k--) {
      c.strokeStyle = "rgba(255,250,235,0.35)";
      c.lineWidth = 2;
      c.beginPath();
      c.ellipse(x, y, (rw + k * 22) * sc, (rw + k * 22) * sc * 0.22, 0, 0, Math.PI * 2);
      c.stroke();
    }
    c.fillStyle = "#cdbf9f";
    c.beginPath();
    c.ellipse(x, y, rw * sc, rw * sc * 0.22, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#6e6a62";
    c.beginPath();
    c.ellipse(x, y - rw * sc * 0.2, rw * 0.7 * sc, rw * 0.5 * sc, 0, Math.PI, 0);
    c.fill();
    c.fillStyle = "rgba(255,255,255,0.12)";
    c.beginPath();
    c.ellipse(x - rw * 0.2 * sc, y - rw * 0.45 * sc, rw * 0.25 * sc, rw * 0.1 * sc, -0.3, 0, Math.PI * 2);
    c.fill();
  }
  // stepping stones along the back edge
  for (let wx = WALL_L + 40; wx < WALL_R; wx += 150) {
    const x = depth(wx, 0.08), y = Y(0.08);
    c.fillStyle = "#9a9284";
    c.beginPath();
    c.ellipse(x, y, 34 * sc, 8 * sc, 0, 0, Math.PI * 2);
    c.fill();
  }
}

/** Foreground: sun rays, maple branches reaching in from above and dark shrubs standing in front of the fight.
 * `fx` places a world x in the foreground plane (fixed in the world, sliding a little faster than the floor). */
export function teaForeground(c: Ctx, cw: number, ch: number, fx: (wx: number) => number, t: number) {
  // sun rays from the top left (light, not objects: they stay put on screen)
  c.save();
  c.globalCompositeOperation = "lighter";
  for (let k = 0; k < 5; k++) {
    const x = cw * (0.05 + k * 0.12);
    const g = c.createLinearGradient(x, 0, x + cw * 0.35, ch);
    g.addColorStop(0, "rgba(255,240,200,0.08)");
    g.addColorStop(1, "rgba(255,240,200,0)");
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x + cw * 0.05, 0);
    c.lineTo(x + cw * 0.42, ch);
    c.lineTo(x + cw * 0.3, ch);
    c.closePath();
    c.fill();
  }
  c.restore();
  const reach = ch * 0.45;
  // maple branches from above, reaching left
  for (const [wx, seed] of [[640, 9], [1560, 4]]) {
    const bx = fx(wx);
    if (bx < -ch * 0.1 || bx - reach > cw + ch * 0.1) continue;
    c.strokeStyle = "rgba(40,24,18,0.95)";
    c.lineWidth = ch * 0.022;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(bx, ch * 0.02);
    c.quadraticCurveTo(bx - reach * 0.5, ch * 0.06, bx - reach, ch * 0.03);
    c.stroke();
    c.lineWidth = ch * 0.01;
    c.beginPath();
    c.moveTo(bx - reach * 0.42, ch * 0.05);
    c.lineTo(bx - reach * 0.62, ch * 0.12);
    c.stroke();
    const cols = ["rgba(200,52,32,0.95)", "rgba(226,96,40,0.95)", "rgba(242,150,58,0.95)"];
    const r = rng(seed);
    for (let i = 0; i < 40; i++) {
      const u = r();
      const x = bx - reach * 1.08 * u + (r() - 0.5) * reach * 0.2;
      const y = ch * (0.03 + r() * 0.12) + Math.sin(t * 1.5 + i) * 2;
      c.fillStyle = cols[i % 3];
      c.beginPath();
      for (let k = 0; k < 5; k++) {
        const a = -Math.PI / 2 + (k * Math.PI * 2) / 5;
        c.lineTo(x + Math.cos(a) * ch * 0.022, y + Math.sin(a) * ch * 0.022);
        const a2 = a + Math.PI / 5;
        c.lineTo(x + Math.cos(a2) * ch * 0.009, y + Math.sin(a2) * ch * 0.009);
      }
      c.fill();
    }
  }
  // shrubs on the ground in front
  c.fillStyle = "rgba(20,34,22,0.95)";
  for (const wx of [140, 1020, 1640]) {
    const sx = fx(wx);
    if (sx < -ch * 0.5 || sx > cw + ch * 0.2) continue;
    for (const [dx, dy, rr] of [[0, 1.0, 0.14], [0.13, 1.04, 0.12], [0.23, 1.08, 0.1]]) {
      c.beginPath();
      c.arc(sx + ch * dx, ch * dy, ch * rr, 0, Math.PI * 2);
      c.fill();
    }
  }
}

/** The arena ends: a chain-link gate and a brick wall with a lamp (alley); a stone lantern and a wooden gate (tea house). */
export function stageEnd(c: Ctx, stage: "street" | "garden", wx: number, left: boolean, t: number) {
  if (stage === "street") {
    if (left) {
      // chain-link fence with a bin
      c.strokeStyle = "rgba(30,24,30,0.9)";
      c.lineWidth = 4;
      c.strokeRect(wx - 60, FLOOR - 260, 90, 260);
      c.lineWidth = 1.2;
      for (let k = -260; k < 90; k += 14) {
        c.beginPath();
        c.moveTo(wx - 60 + Math.max(0, k), FLOOR - 260 + Math.max(0, -k));
        c.lineTo(wx - 60 + Math.min(90, k + 260), FLOOR - Math.max(0, k + 260 - 90));
        c.stroke();
      }
    } else {
      c.fillStyle = "#4a2a2c";
      c.fillRect(wx - 20, FLOOR - 320, 80, 320);
      // wall lamp with a warm cone of light
      const ly = FLOOR - 250;
      const flick = 0.9 + Math.sin(t * 9) * 0.05;
      c.fillStyle = "#1e1418";
      c.fillRect(wx - 36, ly - 6, 30, 8);
      c.beginPath();
      c.moveTo(wx - 46, ly);
      c.lineTo(wx - 20, ly);
      c.lineTo(wx - 26, ly + 14);
      c.lineTo(wx - 40, ly + 14);
      c.fill();
      c.globalAlpha = 0.18 * flick;
      c.fillStyle = "#ffd28a";
      c.beginPath();
      c.moveTo(wx - 40, ly + 14);
      c.lineTo(wx - 26, ly + 14);
      c.lineTo(wx + 40, FLOOR);
      c.lineTo(wx - 140, FLOOR);
      c.closePath();
      c.fill();
      c.globalAlpha = 1;
    }
    return;
  }
  // tea house ends
  if (left) {
    c.fillStyle = "#6e6a62";
    c.fillRect(wx - 10, FLOOR - 90, 20, 90);
    c.fillRect(wx - 28, FLOOR - 104, 56, 14);
    c.fillStyle = "#ffd28a";
    c.fillRect(wx - 16, FLOOR - 140, 32, 36);
    c.fillStyle = "#6e6a62";
    c.fillRect(wx - 16, FLOOR - 140, 6, 36);
    c.fillRect(wx + 10, FLOOR - 140, 6, 36);
    c.beginPath();
    c.moveTo(wx - 42, FLOOR - 140);
    c.lineTo(wx, FLOOR - 174);
    c.lineTo(wx + 42, FLOOR - 140);
    c.closePath();
    c.fill();
  } else {
    // a little wooden gate
    c.fillStyle = "#5b3a20";
    c.fillRect(wx - 30, FLOOR - 220, 14, 220);
    c.fillRect(wx + 40, FLOOR - 220, 14, 220);
    c.fillStyle = "#3a2a22";
    c.beginPath();
    c.moveTo(wx - 50, FLOOR - 226);
    c.quadraticCurveTo(wx + 12, FLOOR - 246, wx + 74, FLOOR - 226);
    c.lineTo(wx + 70, FLOOR - 214);
    c.lineTo(wx - 46, FLOOR - 214);
    c.fill();
    c.fillRect(wx - 34, FLOOR - 190, 92, 8);
  }
}
