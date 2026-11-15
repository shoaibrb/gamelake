/**
 * Fireworks Countdown's picture ("Midnight Skyline"): a deep violet-navy sky with stars and a crescent moon,
 * a city skyline with lit windows along the bottom, rockets with trails, bursts of sparks, the glowing rings
 * you chain on, score pops, and the finale's big countdown numbers. Paints engine.ts' state.
 */
import {
  FINALE_SECS,
  FLIGHT,
  HUES,
  RING,
  WORLD_W,
  inFinale,
  ringAlive,
  ringRadius,
  ringRadiusIn,
  rocketPos,
  roofY,
  type Ring,
  type State,
} from "./engine";

export type Spark = { x: number; y: number; vx: number; vy: number; life: number; age: number; hue: string; glitter: boolean };
export type Pop = { x: number; y: number; text: string; age: number; big: boolean; hue: string };

/** A burst of sparks: a ring of rays plus a few random ones; the Big one throws gold glitter everywhere. */
export function burstSparks(out: Spark[], x: number, y: number, hue: string, big: boolean, reduced: boolean) {
  const n = big ? (reduced ? 60 : 150) : reduced ? 18 : 44;
  const speed = big ? 210 : 120;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.12;
    const v = speed * (0.55 + Math.random() * 0.5);
    out.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      life: (big ? 1.9 : 1.25) * (0.7 + Math.random() * 0.5),
      age: 0,
      hue: big && Math.random() < 0.3 ? HUES[Math.floor(Math.random() * HUES.length)] : hue,
      glitter: big || Math.random() < 0.25,
    });
  }
}

export function stepSparks(sparks: Spark[], dt: number): Spark[] {
  const drag = Math.pow(0.18, dt);
  for (const s of sparks) {
    s.age += dt;
    s.vx *= drag;
    s.vy = s.vy * drag + 70 * dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
  }
  return sparks.filter((s) => s.age < s.life);
}

type Sky = { stars: [number, number, number][]; towers: { x: number; w: number; h: number; win: [number, number][] }[]; h: number };
let skyCache: Sky | null = null;
function sky(h: number): Sky {
  if (skyCache && Math.abs(skyCache.h - h) < 1) return skyCache;
  let seed = 20262027;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const stars: [number, number, number][] = [];
  for (let i = 0; i < 70; i++) stars.push([rnd() * WORLD_W, rnd() * (h - 140), 0.4 + rnd() * 1.1]);
  const towers: Sky["towers"] = [];
  let x = -6;
  while (x < WORLD_W + 6) {
    const w = 18 + rnd() * 30;
    const th = 22 + rnd() * 70 + (rnd() < 0.15 ? 40 : 0);
    const win: [number, number][] = [];
    for (let wy = 8; wy < th - 6; wy += 9) for (let wx = 5; wx < w - 5; wx += 8) if (rnd() < 0.32) win.push([wx, wy]);
    towers.push({ x, w, h: th, win });
    x += w + 2 + rnd() * 4;
  }
  skyCache = { stars, towers, h };
  return skyCache;
}

export type DrawExtras = {
  sparks: Spark[];
  pops: Pop[];
  flash: number;
  /** Teach me's ring (aim at its edge), or null. */
  coach: Ring | null;
  /** Seconds since the page started (twinkles, pulses). */
  clock: number;
  /** The finale's numbers and the end message, already in the page's language. */
  endText: string | null;
  reduced: boolean;
};

export function drawFrame(g: CanvasRenderingContext2D, st: State, cw: number, ch: number, dpr: number, x: DrawExtras) {
  const s = cw / WORLD_W;
  const h = ch / s;
  g.setTransform(dpr * s, 0, 0, dpr * s, 0, 0);
  // the sky
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, "#1D1E52");
  grad.addColorStop(0.55, "#141A3E");
  grad.addColorStop(1, "#0D1420");
  g.fillStyle = grad;
  g.fillRect(0, 0, WORLD_W, h);
  const k = sky(h);
  for (const [sx, sy, r] of k.stars) {
    g.globalAlpha = x.reduced ? 0.55 : 0.35 + 0.35 * Math.sin(x.clock * 1.7 + sx * 0.37);
    g.fillStyle = "#FFFFFF";
    g.fillRect(sx, sy, r, r);
  }
  g.globalAlpha = 1;
  // a crescent moon, top right
  g.fillStyle = "#FFF3D6";
  g.beginPath();
  g.arc(WORLD_W - 52, 54, 16, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#1D1E52";
  g.beginPath();
  g.arc(WORLD_W - 45, 49, 15, 0, Math.PI * 2);
  g.fill();

  // rings: the bright ones still catch a rocket on their edge; used ones fade out
  for (const r of st.rings) {
    const rad = ringRadius(r);
    const alive = ringAlive(r);
    const fade = alive ? 1 - (r.age / r.life) * 0.55 : Math.max(0, 1 - (r.age - r.life) / 0.6) * 0.35;
    const a = r.used && !r.big ? fade * 0.3 : fade;
    if (a <= 0.01) continue;
    g.globalAlpha = a * 0.22;
    g.strokeStyle = r.hue;
    g.lineWidth = RING[st.level].band * 2;
    g.beginPath();
    g.arc(r.x, r.y, rad, 0, Math.PI * 2);
    g.stroke();
    g.globalAlpha = a;
    g.lineWidth = r.big ? 4 : 2.2;
    g.beginPath();
    g.arc(r.x, r.y, rad, 0, Math.PI * 2);
    g.stroke();
  }
  g.globalAlpha = 1;

  // Teach me: where the ring's edge will be when a rocket gets there
  if (x.coach) {
    const c = x.coach;
    const rad = ringRadiusIn(c, FLIGHT);
    g.setLineDash([6, 6]);
    g.lineDashOffset = -x.clock * 30;
    g.strokeStyle = "#C8F53B";
    g.lineWidth = 3;
    g.beginPath();
    g.arc(c.x, c.y, rad, 0, Math.PI * 2);
    g.stroke();
    g.setLineDash([]);
  }

  // rockets: a bright head and a fading trail
  for (const rk of st.rockets) {
    const p = rocketPos(st, { ...rk });
    const back = rocketPos(st, { ...rk, t: Math.max(0, rk.t - 0.18) });
    const col = rk.gold ? "#FFD36B" : "#FFF3D6";
    const tg = g.createLinearGradient(back.x, back.y, p.x, p.y);
    tg.addColorStop(0, "rgba(255,243,214,0)");
    tg.addColorStop(1, col);
    g.strokeStyle = tg;
    g.lineWidth = rk.big ? 5 : 3;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(back.x, back.y);
    g.lineTo(p.x, p.y);
    g.stroke();
    g.fillStyle = "#FFFFFF";
    g.beginPath();
    g.arc(p.x, p.y, rk.big ? 5 : 3, 0, Math.PI * 2);
    g.fill();
  }

  // sparks
  for (const sp of x.sparks) {
    const t = sp.age / sp.life;
    const a = (1 - t) * (sp.glitter ? 0.6 + 0.4 * Math.sin(sp.age * 40 + sp.x) : 1);
    if (a <= 0.02) continue;
    g.globalAlpha = a;
    g.strokeStyle = sp.hue;
    g.lineWidth = sp.glitter ? 1.6 : 2.2;
    g.beginPath();
    g.moveTo(sp.x, sp.y);
    g.lineTo(sp.x - sp.vx * 0.045, sp.y - sp.vy * 0.045);
    g.stroke();
  }
  g.globalAlpha = 1;

  // the skyline, in front of everything that falls
  const base = roofY(h) + 20;
  g.fillStyle = "#0A0F22";
  for (const t of k.towers) {
    g.fillRect(t.x, base - t.h, t.w, h - base + t.h);
    for (const [wx, wy] of t.win) {
      const on = x.reduced || Math.sin(x.clock * 0.6 + t.x * 1.3 + wy) > -0.85;
      if (!on) continue;
      g.fillStyle = "rgba(255, 211, 107, 0.55)";
      g.fillRect(t.x + wx, base - t.h + wy, 3, 4);
      g.fillStyle = "#0A0F22";
    }
  }
  g.fillRect(0, base, WORLD_W, h - base);

  // score pops
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (const p of x.pops) {
    const t = p.age / 1.1;
    g.globalAlpha = Math.max(0, 1 - t);
    g.fillStyle = p.hue;
    g.font = `800 ${p.big ? 22 : 15}px "Bricolage Grotesque", "Arial Black", sans-serif`;
    g.fillText(p.text, p.x, p.y - t * 30);
  }
  g.globalAlpha = 1;

  // the finale's countdown, then the end message
  if (inFinale(st)) {
    const n = Math.max(1, Math.ceil(st.left));
    const frac = st.left - Math.floor(st.left);
    const cy = h * 0.42;
    g.globalAlpha = 0.18;
    g.strokeStyle = "#FFD36B";
    g.lineWidth = 6;
    g.beginPath();
    g.arc(WORLD_W / 2, cy, 92, 0, Math.PI * 2);
    g.stroke();
    g.globalAlpha = 0.9;
    g.lineWidth = 8;
    g.lineCap = "round";
    g.beginPath();
    g.arc(WORLD_W / 2, cy, 92, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (st.left / FINALE_SECS));
    g.stroke();
    g.globalAlpha = x.reduced ? 0.85 : 0.55 + 0.4 * frac;
    g.fillStyle = "#FFF8E1";
    g.font = `800 ${x.reduced ? 120 : 110 + 30 * frac}px "Bricolage Grotesque", "Arial Black", sans-serif`;
    g.fillText(String(n), WORLD_W / 2, cy + 6);
    g.globalAlpha = 1;
  } else if (x.endText) {
    g.fillStyle = "#FFD36B";
    g.font = `800 34px "Bricolage Grotesque", "Arial Black", sans-serif`;
    g.fillText(x.endText, WORLD_W / 2, h * 0.4, WORLD_W - 30);
  }

  if (x.flash > 0) {
    g.globalAlpha = Math.min(0.55, x.flash);
    g.fillStyle = "#FFF3D6";
    g.fillRect(0, 0, WORLD_W, h);
    g.globalAlpha = 1;
  }
}

/** Canvas pixels → world units. */
export function toWorld(cw: number, px: number, py: number) {
  const s = cw / WORLD_W;
  return { x: px / s, y: py / s };
}
