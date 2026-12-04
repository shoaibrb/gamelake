/**
 * Hops at the table for the real-time duels whose browsers normally play both ends themselves (Air Hockey,
 * Ping Pong, Table Tennis 3D). A seat in `ctx.bots` (a filler, or a person who left) is played here, through
 * the same messages a browser sends, so the referee judges Hops exactly like a person. Medium strength:
 * he misses now and then, more as a rally goes on.
 */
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
const PP_MISS: [number, number][] = [[0.16, 0.45], [0.1, 0.38], [0.06, 0.32], [0.04, 0.26], [0.025, 0.2]];
const TT_MISS: [number, number][] = [[0.17, 0.45], [0.11, 0.37], [0.07, 0.3], [0.045, 0.24], [0.03, 0.18]];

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
