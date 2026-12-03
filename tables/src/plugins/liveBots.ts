/**
 * Hops at the table for the real-time duels whose browsers normally play both ends themselves (Air Hockey,
 * Ping Pong, Table Tennis 3D). A seat in `ctx.bots` (a filler, or a person who left) is played here, through
 * the same messages a browser sends, so the referee judges Hops exactly like a person. Medium strength:
 * he misses now and then, more as a rally goes on.
 */
import { GOAL_W, H, MALLET_R, PUCK_R, W as AW } from "../../../src/games/airhockey/engine";
import { LIVE_CAP, glide, liveInput as ahInput, type LiveMatch as AhMatch } from "../../../src/games/airhockey/live";
import { W as PW, type Side as PSide } from "../../../src/games/pingpong/engine";
import { liveInput as ppInput, type LiveMatch as PpMatch } from "../../../src/games/pingpong/live";
import { HIT_BACK, TL, TW, aimAt, type Ball, type Side as TSide } from "../../../src/games/tabletennis/engine";
import { flight, flyFor, liveInput as ttInput, type LiveMatch as TtMatch } from "../../../src/games/tabletennis/live";
import type { Rand } from "./types";

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

/** A seat's band (0 Easy … 4 Hard; fillers by their badge, botLevel.ts seatBand), Medium when not given. */
const bandAt = (band: number[] | undefined, seat: number) => {
  const b = band?.[seat];
  return typeof b === "number" && b >= 0 && b <= 4 ? b : 2;
};
/** Medium (band 2) is how Hops always played here; the other bands react slower or quicker and miss more or less. */
const AH_SLOW = [0.45, 0.33, 0.22, 0.15, 0.09];
const AH_PACE = [0.8, 0.9, 1, 1.06, 1.12];
const PP_MISS: [number, number][] = [[0.16, 0.45], [0.1, 0.38], [0.06, 0.32], [0.04, 0.26], [0.025, 0.2]];
const TT_MISS: [number, number][] = [[0.17, 0.45], [0.11, 0.37], [0.07, 0.3], [0.045, 0.24], [0.03, 0.18]];

/* ================================ Air Hockey ================================ */

type AhBot = { t: number; x: number; y: number; px: number; py: number; cool: number; jx: number; jt: number; mine: boolean; go: number };
type AhWithBot = AhMatch & { hb?: (AhBot | null)[] };

/** Hops' mallet speed (px/s) and the shot speed range. */
const AH_SPEED = 1400;
const AH_SHOT: [number, number] = [820, 1350];

export function airhockeyBots(m: AhWithBot, now: number, bots: boolean[], rand: Rand, band?: number[]) {
  if (!bots[0] && !bots[1]) return;
  m.hb ??= [null, null];
  for (const seat of [0, 1] as const) {
    if (!bots[seat]) {
      m.hb[seat] = null;
      continue;
    }
    const mal = m.mal[seat];
    const b: AhBot = (m.hb[seat] ??= { t: now, x: mal.x, y: mal.y, px: m.pk.x, py: m.pk.y, cool: 0, jx: 0, jt: 0, mine: false, go: 0 });
    const dt = clamp((now - b.t) / 1000, 0, 0.2);
    const s = seat === 1 ? -1 : 1; // +1: own goal is at y = H
    const homeY = seat === 1 ? 110 : H - 110;
    const y0 = seat === 0 ? H / 2 + MALLET_R : MALLET_R;
    const y1 = seat === 0 ? H - MALLET_R : H / 2 - MALLET_R;
    const playing = m.ph === "play";
    const p = playing ? glide(m.pk, now - m.pk.t) : { x: m.pk.x, y: m.pk.y, vx: 0, vy: 0 };
    const onMine = seat === 1 ? p.y < H / 2 : p.y > H / 2;
    // over his own end line: it's in (no saves from inside the goal)
    const gone = seat === 1 ? p.y < PUCK_R * 0.6 : p.y > H - PUCK_R * 0.6;
    if (onMine && !b.mine) {
      // the puck just came over: he needs a moment to react, sometimes a long one (that's when he lets one in)
      b.go = now + (rand() < AH_SLOW[bandAt(band, seat)] ? 420 + rand() * 300 : 150 + rand() * 170);
    }
    b.mine = onMine;
    if (now > b.jt) {
      // a little wobble in where he aims, so he isn't a wall
      b.jx = (rand() - 0.5) * 60;
      b.jt = now + 400 + rand() * 500;
    }
    let tx: number;
    let ty: number;
    if (playing && onMine && now >= b.go) {
      const behind = (b.y - p.y) * s > MALLET_R * 0.3;
      if (behind && Math.abs(b.x - p.x) < MALLET_R + PUCK_R + 30) {
        tx = p.x;
        ty = p.y; // strike through it
      } else {
        tx = p.x + (b.x < p.x ? -1 : 1) * (MALLET_R + PUCK_R) * 0.7;
        ty = p.y + s * (MALLET_R + PUCK_R + 6);
      }
    } else if (playing && onMine) {
      // still reacting: stays where he is
      tx = b.x;
      ty = b.y;
    } else {
      tx = AW / 2 + (p.x - AW / 2) * 0.6 + b.jx;
      ty = homeY;
    }
    tx = clamp(tx, MALLET_R, AW - MALLET_R);
    ty = clamp(ty, y0, y1);
    const dx = tx - b.x;
    const dy = ty - b.y;
    const d = Math.hypot(dx, dy);
    const step = AH_SPEED * AH_PACE[bandAt(band, seat)] * dt;
    const ox = b.x;
    const oy = b.y;
    if (d > 0) {
      const k = Math.min(1, step / d);
      b.x += dx * k;
      b.y += dy * k;
    }
    // did the mallet meet the puck on the way (a few points along this tick)?
    if (playing && onMine && !gone && now > b.cool) {
      for (let i = 1; i <= 4; i++) {
        const f = i / 4;
        const mx = ox + (b.x - ox) * f;
        const my = oy + (b.y - oy) * f;
        const qx = b.px + (p.x - b.px) * f;
        const qy = b.py + (p.y - b.py) * f;
        const nx = qx - mx;
        const ny = qy - my;
        const nd = Math.hypot(nx, ny);
        if (nd > MALLET_R + PUCK_R + 2 || nd < 1e-3) continue;
        // aim at the far goal, a little off the middle, mixed with where the mallet pushed it
        const gx = AW / 2 + (rand() - 0.5) * (GOAL_W - 40);
        const gy = seat === 1 ? H + 40 : -40;
        let ax = gx - qx;
        let ay = gy - qy;
        const ad = Math.hypot(ax, ay) || 1;
        ax /= ad;
        ay /= ad;
        let vx = 0.45 * (nx / nd) + 0.55 * ax;
        let vy = 0.45 * (ny / nd) + 0.55 * ay;
        if (vy * s > -0.25) vy = -s * 0.6; // always away from his own goal
        const vd = Math.hypot(vx, vy) || 1;
        const sp = Math.min(LIVE_CAP, (AH_SHOT[0] + rand() * (AH_SHOT[1] - AH_SHOT[0])) * (0.92 + 0.08 * AH_PACE[bandAt(band, seat)]));
        vx = (vx / vd) * sp;
        vy = (vy / vd) * sp;
        const t = b.t + (now - b.t) * f;
        ahInput(m, seat, { k: "m", x: mx, y: my, t }, now);
        const px = clamp(mx + (nx / nd) * (MALLET_R + PUCK_R + 1), PUCK_R, AW - PUCK_R);
        const py = my + (ny / nd) * (MALLET_R + PUCK_R + 1);
        ahInput(m, seat, { k: "pk", x: px, y: py, vx, vy, spin: (rand() - 0.5) * 0.6, t, hit: 1 }, now);
        b.cool = now + 260;
        break;
      }
    }
    b.px = p.x;
    b.py = p.y;
    b.t = now;
    ahInput(m, seat, { k: "m", x: b.x, y: b.y, t: now }, now);
    // over his own line inside the mouth: he says so at once, as a person's page does (the table's own wait
    // for a last-moment save left the puck sitting in his goal for a second, 4 Dec 2026)
    if (playing && m.ph === "play") {
      const g = glide(m.pk, now - m.pk.t);
      if (g.goal === (seat === 1 ? 0 : 1)) ahInput(m, seat, { k: "goal" }, now);
    }
  }
}

/* ================================ Ping Pong ================================ */

type PpBot = { seq: number; x: number; aim: number; t: number };
type PpWithBot = PpMatch & { hb?: (PpBot | null)[] };

export function pingpongBots(m: PpWithBot, now: number, bots: boolean[], rand: Rand, band?: number[]) {
  if (!bots[0] && !bots[1]) return;
  m.hb ??= [null, null];
  for (const seat of [0, 1] as const) {
    if (!bots[seat]) {
      m.hb[seat] = null;
      continue;
    }
    const b: PpBot = (m.hb[seat] ??= { seq: -1, x: PW / 2, aim: PW / 2, t: now });
    const w = m.tune.padW[seat];
    const c = m.contact;
    if (m.phase === "serve" && m.server === seat) {
      if (b.seq !== m.seq) {
        b.seq = m.seq;
        b.aim = PW / 2 + (rand() - 0.5) * PW * 0.4;
        m.touch[seat] = { t: m.end, x: b.aim, v: (rand() - 0.5) * 700, c: m.seq };
      }
    } else if (m.phase === "rally" && c && c.side === seat && b.seq !== m.seq) {
      // a new ball coming his way: he decides where his paddle will be when it gets here
      b.seq = m.seq;
      const [m0, cap] = PP_MISS[bandAt(band, seat)];
      const miss = rand() < Math.min(cap, m0 + m.rally * 0.012);
      const off = miss ? (w / 2 + 14 + rand() * 50) * (rand() < 0.5 ? -1 : 1) : (rand() - 0.5) * w * 0.7;
      b.aim = clamp(c.at.x + off, 0, PW);
      m.touch[seat] = { t: c.T, x: b.aim, v: (rand() - 0.5) * 900, c: m.seq };
    } else if (!(m.phase === "rally" && c && c.side === seat)) b.aim = PW / 2;
    // the paddle the other player sees glides towards where he's going
    const dt = clamp((now - b.t) / 1000, 0, 0.2);
    const k = Math.min(1, (1400 * dt) / Math.max(1, Math.abs(b.aim - b.x)));
    const v = ((b.aim - b.x) * k) / Math.max(dt, 1e-3);
    b.x += (b.aim - b.x) * k;
    b.t = now;
    ppInput(m, seat as PSide, { k: "p", x: b.x, v: clamp(v, -1600, 1600), t: now }, now);
  }
}

/* ================================ Table Tennis 3D ================================ */

type TtBot = { key: number; at: number; secs: number; miss: boolean; x: number };
type TtWithBot = TtMatch & { hb?: (TtBot | null)[] };

/** Hops plays a shot from `b` (moved in place) to land deep on the other side. */
function ttAim(b: Ball, seat: TSide, rand: Rand) {
  const tx = (rand() - 0.5) * TW * 0.7;
  const deep = 0.68 + rand() * 0.14;
  const tz = seat === 0 ? TL * deep : TL * (1 - deep);
  aimAt(b, tx, tz, 0.85 + rand() * 0.2, 0, (rand() - 0.3) * 0.5);
}

export function tabletennisBots(m: TtWithBot, now: number, bots: boolean[], rand: Rand, band?: number[]) {
  if (!bots[0] && !bots[1]) return;
  m.hb ??= [null, null];
  for (const seat of [0, 1] as const) {
    if (!bots[seat]) {
      m.hb[seat] = null;
      continue;
    }
    const b: TtBot = (m.hb[seat] ??= { key: -1, at: 0, secs: 0, miss: false, x: 0 });
    const homeZ = seat === 0 ? -HIT_BACK : TL + HIT_BACK;
    if (m.ph === "serve" && m.sv === seat) {
      const key = -1000 - m.pts;
      if (b.key !== key) {
        b.key = key;
        b.at = now + 900 + rand() * 700;
      } else if (now >= b.at) {
        const ball: Ball = { x: (rand() - 0.5) * 30, y: 26, z: seat === 0 ? -6 : TL + HIT_BACK - 4, vx: 0, vy: 0, vz: 0, top: 0, curve: 0 };
        ttAim(ball, seat, rand);
        ttInput(m, seat, { k: "hit", b: ball, t: now }, now);
        b.key = -2;
      }
    } else if (m.ph === "rally" && m.shot && m.shot.by !== seat) {
      const s = m.shot;
      if (b.key !== s.n) {
        b.key = s.n;
        const f = flight(s.b, s.by);
        b.miss = !f.ok || f.from < 0 || rand() < Math.min(TT_MISS[bandAt(band, seat)][1], TT_MISS[bandAt(band, seat)][0] + m.rally * 0.01);
        b.secs = f.from < 0 ? 0 : Math.min(f.from + 0.1 + rand() * 0.12, f.at - 0.03);
        b.at = s.t + b.secs * 1000;
      } else if (!b.miss && now >= b.at && b.at > 0) {
        const ball = flyFor(s.b, b.secs);
        ttAim(ball, seat, rand);
        ttInput(m, seat, { k: "hit", b: ball, t: b.at }, now);
        b.at = 0;
      }
      if (s.by !== seat) b.x += (clamp(flyFor(s.b, Math.max(0, (now - s.t) / 1000)).x, -TW, TW) - b.x) * 0.35;
    } else b.x *= 0.8;
    ttInput(m, seat, { k: "p", x: b.x, z: homeZ, t: now }, now);
  }
}
