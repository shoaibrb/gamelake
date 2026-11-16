/**
 * Hops at the pool table. Every level does the same thing a player does: looks at each ball it may hit and each
 * pocket, works out the ghost-ball aim, checks the paths are clear, then plays the shot out in the real engine
 * at a few speeds and spins and keeps the one that leaves it best (or, with nothing on, the safest). The levels
 * differ in how many shots they try and how steady their arm is.
 */
import { type Ball, type Strike, clone, simulate, strike, R, TABLE, HALF_L, HALF_W, rng } from "./engine";
import { type Match, apply, judge, onEight, placeOk, targets } from "./rules";

export type Level = "easy" | "medium" | "hard";
const SKILL: Record<Level, { aim: number; pow: number; speeds: number[]; spins: number[]; safety: number }> = {
  easy: { aim: 0.03, pow: 0.18, speeds: [2.2, 3.6], spins: [0], safety: 6 },
  medium: { aim: 0.011, pow: 0.09, speeds: [1.6, 2.6, 4], spins: [-0.3, 0, 0.3], safety: 14 },
  hard: { aim: 0.0035, pow: 0.04, speeds: [1.3, 2, 3, 4.4], spins: [-0.4, 0, 0.25, 0.45], safety: 24 },
};

/** The point to send an object ball at: a little inside the pocket's mouth. */
export function pocketAim(i: number) {
  const p = TABLE.pockets[i];
  return { x: p.mx + p.dx * (p.side ? 0.012 : 0.02), y: p.my + p.dy * (p.side ? 0.012 : 0.02) };
}

/** Is the straight path from a to b clear of balls (other than those in `skip`), for a ball of radius R? */
function clear(balls: Ball[], ax: number, ay: number, bx: number, by: number, skip: number[]): boolean {
  const dx = bx - ax;
  const dy = by - ay;
  const l2 = dx * dx + dy * dy;
  for (const b of balls) {
    if (b.pocket >= 0 || skip.includes(b.id)) continue;
    let t = ((b.x - ax) * dx + (b.y - ay) * dy) / l2;
    if (t < 0 || t > 1) continue;
    t = Math.max(0, Math.min(1, t));
    const px = ax + dx * t - b.x;
    const py = ay + dy * t - b.y;
    if (px * px + py * py < 4 * R * R * 0.98) return false;
  }
  return true;
}

export type Plan = { ball: number; pocket: number; dx: number; dy: number; ease: number };

/** Every pottable shot for the player to move, easiest first (no simulation: geometry only). */
export function plans(m: Match, cue: { x: number; y: number }): Plan[] {
  const out: Plan[] = [];
  const legal = targets(m);
  for (const id of legal) {
    const ob = m.balls.find((b) => b.id === id)!;
    for (let i = 0; i < TABLE.pockets.length; i++) {
      const a = pocketAim(i);
      let ux = a.x - ob.x;
      let uy = a.y - ob.y;
      const ul = Math.sqrt(ux * ux + uy * uy);
      ux /= ul;
      uy /= ul;
      // into a side pocket the angle must be steep enough to get past the jaws
      const p = TABLE.pockets[i];
      const into = ux * p.dx + uy * p.dy;
      if (into < (p.side ? 0.45 : 0.3)) continue;
      const gx = ob.x - ux * 2 * R;
      const gy = ob.y - uy * 2 * R;
      let dx = gx - cue.x;
      let dy = gy - cue.y;
      const dl = Math.sqrt(dx * dx + dy * dy);
      if (dl < 1e-4) continue;
      dx /= dl;
      dy /= dl;
      const cut = dx * ux + dy * uy;
      if (cut < 0.2) continue;
      if (!clear(m.balls, cue.x, cue.y, gx, gy, [0, id])) continue;
      if (!clear(m.balls, ob.x, ob.y, a.x, a.y, [0, id])) continue;
      const ease = (cut * cut * into) / (0.3 + dl + ul * 0.8);
      out.push({ ball: id, pocket: i, dx, dy, ease });
    }
  }
  return out.sort((a, b) => b.ease - a.ease);
}

/** How good the table is for the player `who` to shoot next. */
function leaveScore(m: Match): number {
  const cue = m.balls.find((b) => b.id === 0)!;
  const ps = plans(m, cue);
  if (!ps.length) return 0;
  return ps[0].ease + (ps[1]?.ease ?? 0) * 0.3;
}

function scoreAfter(m: Match, after: Ball[], events: ReturnType<typeof simulate>["events"], call: number): number {
  const o = judge(m, after, events, call);
  const n = apply(m, after, o);
  if (n.over) return n.over.winner === m.turn ? 10000 : -10000;
  if (o.foul) return -400 - leaveScore({ ...n, inHand: "anywhere" }) * 60;
  if (n.turn === m.turn) return 300 + o.potted.length * 20 + leaveScore(n) * 120;
  // missed: what does the other player get?
  return -leaveScore(n) * 120;
}

export type Decision = { strike: Strike; call: number; place?: { x: number; y: number } };

/** Choose the next shot for whoever is to move in `m`. `seed` keeps it repeatable. */
export function decide(m: Match, level: Level, seed: number, budgetMs = 350): Decision {
  const sk = SKILL[level];
  const rand = rng(seed);
  const t0 = Date.now();
  let place: { x: number; y: number } | undefined;
  if (m.inHand) place = placeCue(m);
  const cue0 = m.balls.find((b) => b.id === 0)!;
  const cue = place ?? { x: cue0.x, y: cue0.y };

  if (m.breakShot) {
    const s: Strike = { dx: 1, dy: (rand() - 0.5) * 0.02, v: 8.5 + rand() * 1.5, side: 0, top: -0.1 };
    const l = Math.hypot(s.dx, s.dy);
    s.dx /= l;
    s.dy /= l;
    return { strike: s, call: -1, place };
  }

  const base: Match = place ? { ...m, balls: m.balls.map((b) => (b.id === 0 ? { ...b, x: place!.x, y: place!.y, pocket: -1 } : b)) } : m;
  const eight = onEight(base);
  let best: { s: number; d: Decision } | null = null;
  const tryShot = (st: Strike, call: number) => {
    const balls = clone(base.balls);
    strike(balls.find((b) => b.id === 0)!, st);
    const r = simulate(balls, 30000);
    const sc = scoreAfter(base, balls, r.events, call);
    if (!best || sc > best.s) best = { s: sc, d: { strike: st, call, place } };
  };
  const ps = plans(base, cue).slice(0, level === "hard" ? 8 : level === "medium" ? 5 : 3);
  for (const p of ps) {
    for (const v of sk.speeds) {
      for (const top of sk.spins) {
        if (Date.now() - t0 > budgetMs) break;
        tryShot({ dx: p.dx, dy: p.dy, v, side: 0, top }, eight ? p.pocket : -1);
      }
    }
  }
  // nothing good: look for a safety (hit a legal ball softly, leave nothing)
  const needSafety = !best || (best as { s: number }).s < 200;
  if (needSafety) {
    const legal = targets(base);
    for (let i = 0; i < sk.safety && Date.now() - t0 < budgetMs * 1.6; i++) {
      const id = legal[Math.floor(rand() * legal.length)];
      const ob = base.balls.find((b) => b.id === id)!;
      const off = (rand() - 0.5) * 3.4 * R;
      let dx = ob.x - cue.x;
      let dy = ob.y - cue.y;
      const l = Math.hypot(dx, dy);
      dx /= l;
      dy /= l;
      const ax = ob.x - dy * off - cue.x;
      const ay = ob.y + dx * off - cue.y;
      const al = Math.hypot(ax, ay);
      tryShot({ dx: ax / al, dy: ay / al, v: 0.9 + rand() * 2.2, side: 0, top: rand() * 0.4 - 0.2 }, -1);
    }
  }
  const d: Decision = best ? (best as { s: number; d: Decision }).d : { strike: { dx: 1, dy: 0, v: 2, side: 0, top: 0 }, call: -1, place };
  // the arm: a little wobble in aim and power
  const wob = (rand() - 0.5) * 2 * sk.aim;
  const c = 1 - (wob * wob) / 2;
  const s = wob - (wob * wob * wob) / 6;
  const nx = d.strike.dx * c - d.strike.dy * s;
  const ny = d.strike.dx * s + d.strike.dy * c;
  const nl = Math.hypot(nx, ny);
  return {
    ...d,
    strike: { ...d.strike, dx: nx / nl, dy: ny / nl, v: d.strike.v * (1 + (rand() - 0.5) * 2 * sk.pow) },
  };
}

/** Ball in hand: put the cue ball where the easiest pot is. */
export function placeCue(m: Match): { x: number; y: number } {
  let best = { x: -HALF_L / 2 - 0.1, y: 0, s: -1 };
  const kitchen = m.inHand === "kitchen";
  const xs = kitchen ? [-1.18, -1.05, -0.92, -0.8, -0.7] : [-1.1, -0.85, -0.6, -0.35, -0.1, 0.15, 0.4, 0.65, 0.9, 1.1];
  const ys = [-0.5, -0.32, -0.16, 0, 0.16, 0.32, 0.5];
  for (const x of xs) {
    for (const y of ys) {
      if (!placeOk(m, x, y)) continue;
      const ps = plans(m, { x, y });
      const s = ps.length ? ps[0].ease + (ps[1]?.ease ?? 0) * 0.2 : 0;
      if (s > best.s) best = { x, y, s };
    }
  }
  if (best.s < 0) {
    // the default spot is taken: walk until free
    for (let x = -1.1; x < HALF_L - R; x += 0.03) for (let y = -HALF_W + 0.1; y < HALF_W - 0.1; y += 0.05) if (placeOk(m, x, y)) return { x, y };
  }
  return { x: best.x, y: best.y };
}
