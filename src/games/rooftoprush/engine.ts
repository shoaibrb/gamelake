/**
 * Rooftop Rush: the run itself, with no drawing. A course of rooftop sections (straights that end in a
 * corner you must turn at, gaps, forks), runners on three lanes, obstacles, traps, bumps, power-ups and
 * the chaser that catches whoever falls behind. Seeded, so every runner sees the same course.
 */

export const LANE_W = 2.2;
/** Seconds a pushed runner has to counter. */
export const PUSH_WINDOW = 0.5;
export const ROOF_W = 7.4;
export const LANES = [-1, 0, 1] as const;

export type Heading = 0 | 1 | 2 | 3; // 0 = -Z, 1 = +X, 2 = +Z, 3 = -X
export type ObKind = "block" | "low" | "high" | "net" | "gap" | "coin" | "box" | "boost" | "hatch" | "vent" | "swing" | "drum" | "turbine" | "pallet" | "billboard" | "skylight";
/** Steam vents: a burst every VENT_PERIOD seconds for VENT_ON seconds (each vent on its own beat). */
export const VENT_PERIOD = 2.4, VENT_ON = 0.9;
export const ventActive = (ob: { d: number }, t: number) => (t + ob.d * 0.37) % VENT_PERIOD < VENT_ON;
/** Swinging wrecking ball: sideways position (m from the middle) across all three lanes. */
export const swingX = (ob: { d: number }, t: number) => Math.sin(t * 1.9 + ob.d * 0.7) * LANE_W * 1.25;
/** Rolling drums: a tipped-over rack in a lane keeps sending a drum rolling back down that lane toward the runners
 *  (ROLL_LEN metres every ROLL_P seconds). Where that drum is now (distance into the section): */
export const ROLL_P = 3.4, ROLL_LEN = 15;
export const rollPhase = (ob: { d: number }, t: number) => (((t + ob.d * 0.53) % ROLL_P) + ROLL_P) % ROLL_P / ROLL_P;
export const drumD = (ob: { d: number }, t: number) => ob.d - 0.9 - rollPhase(ob, t) * ROLL_LEN;
/** Turbine vent in the middle of the roof: its housing blocks the middle lane and a two-bladed arm at shin height
 *  sweeps both outer lanes. The arm points along (cos a) across the roof and (sin a) along it. */
export const TURB_W = 2.2;
export const turbAngle = (ob: { d: number }, t: number) => t * TURB_W + ob.d * 0.61;
/** Is the arm across the lane (so it trips you unless you jump)? */
export const turbAcross = (ob: { d: number; lane: number }, t: number) => Math.abs(Math.cos(turbAngle(ob, t))) > 0.62;
/** Cargo pallet dragged across the roof by a crane: sideways position (m from the middle). */
/** Pallet: half its width, and how far it can swing so its edge stops short of the low walls. */
export const PALLET_HALF = 1.25, PALLET_REACH = ROOF_W / 2 - 0.32 - PALLET_HALF - 0.12;
export const palletX = (ob: { d: number }, t: number) => Math.sin(t * 1.15 + ob.d * 0.9) * PALLET_REACH;
/** Spinning billboard: on a pole rising from the street just outside the building, the board turns all the way
 *  round on an arm at the top, sweeping over the outer lane high enough to slide under. boardAngle: the board's
 *  direction (cos = toward the middle of the roof, sin = along it). */
export const boardAngle = (ob: { d: number }, t: number) => t * 1.25 + ob.d * 0.8;
export const boardBlocks = (ob: { d: number }, t: number) => Math.cos(boardAngle(ob, t)) > 0.68;
export type Ob = { kind: ObKind; d: number; lane: number; len?: number; plank?: boolean; /** gap: how much higher (+) or lower (−) the roof after it is */ rise?: number; /** gap: a wide one crossed on ziplines in the outer lanes */ zip?: boolean; /** gap: no gap at all but a ramp up or down across every lane (Harbour Docks) */ ramp?: boolean; /** high: part of a crane's container hung across all three lanes (slide under) */ crane?: boolean; taken?: boolean[]; skin?: number; item?: Power; /** rolling drums: which roll last hit each runner */ hitRoll?: Record<number, number> };
/** A floor tile on a shortcut: some crumble a moment after someone steps on them (which ones changes every run). */
export type Tile = { d: number; crumble: boolean; state: 0 | 1 | 2; at: number };
/** Seconds before a fallen tile slides back into place. */
export const TILE_BACK = 2.6;
export type Section = {
  i: number;
  x: number;
  z: number;
  h: Heading;
  len: number;
  /** Turn at the end of the section (the corner square follows it). */
  turn: "L" | "R";
  /** Course distance where the section starts. */
  start: number;
  obs: Ob[];
  /** Speed strip: a boost pad in one lane (−1, 0, 1) from stripA to stripB, floored with tiles (`tiles`), some of
   *  which crumble a moment after someone steps on them: run through the hole and you drop into the building. */
  stripLane?: number;
  stripA?: number;
  stripB?: number;
  /** Roof height at the start of the section (m); it changes only across gaps (each gap's `rise`). */
  y0?: number;
  tiles?: Tile[];
};

export type Power = "speed" | "shield" | "sticky" | "ice" | "double" | "bread" | "balloon";
export const POWERS: Power[] = ["speed", "shield", "sticky", "ice", "double", "bread", "balloon"];
/** Thrown forward at someone ahead (never at your duo partner). */
export const THROWS: Power[] = ["bread", "balloon"];
/** Seconds a thrown bread bag / water balloon is in the air (the target's warning). */
export const FLIGHT = { bread: 1.1, balloon: 0.65 } as const;
/** Something in the air: lands at (sec, d, lane) at time t1. */
export type Throw = { kind: "bread" | "balloon"; by: number; sec: number; d: number; lane: number; t0: number; t1: number; fromD: number; fromX: number; target: number };
/** Power-ups you drop behind you to trip others (the rest you use on yourself or give). */
export const DROPS: Power[] = ["sticky", "ice"];
export type Hazard = { kind: "goo" | "ice" | "crumbs" | "puddle"; sec: number; d: number; len: number; lane: number | null; until: number; by: number; born: number; hit?: number[] };
/** Harbour Docks: one shipping container's height (m); every roof there is a whole number of them high. */
export const STACK_H = 2.6;
/** Roof height at distance d into a section (the corner square keeps the end height). Inside a gap this is the
 *  roof before it. */
export function roofY(s: { y0?: number; obs: Ob[] }, d: number) {
  let y = s.y0 ?? 0;
  for (const o of s.obs) if (o.kind === "gap" && o.rise && d >= o.d + (o.len ?? 4)) y += o.rise;
  return y;
}
/** What a runner stands on at d in lane `lane`: the roof, a plank sloping across a gap, or (over a gap) the lower
 *  of the two roofs, which is what you fall toward. */
export function groundY(s: { y0?: number; obs: Ob[] }, d: number, lane: number) {
  for (const o of s.obs) {
    if (o.kind !== "gap" || d < o.d || d >= o.d + (o.len ?? 4)) continue;
    const a = roofY(s, o.d), b = a + (o.rise ?? 0);
    if ((o.plank && lane === o.skin) || (o.zip && lane !== 0) || o.ramp) return a + (b - a) * ((d - o.d) / (o.len ?? 4));
    return Math.min(a, b);
  }
  return roofY(s, d);
}
/** Is there a gap at d (so no skylight goes right after it)? */
const s0Gap = (s: { obs: Ob[] }, d: number) => s.obs.some((o) => o.kind === "gap" && o.d >= d - 1 && o.d <= d + 1);
/** The zip gap a runner at d is over, if any. */
export const zipAt = (s: { obs: Ob[] }, d: number) => s.obs.find((o) => o.kind === "gap" && o.zip && d >= o.d && d < o.d + (o.len ?? 4));

export type Runner = {
  id: number;
  name: string;
  color: string;
  bot: boolean;
  skill: number;
  sec: number;
  d: number;
  lane: number;
  x: number;
  y: number;
  vy: number;
  slide: number;
  stun: number;
  /** Climbing a drainpipe up a step: seconds left, and the height being climbed. */
  climb?: number;
  climbH?: number;
  /** Seconds left before a runner who fell climbs back on. */
  fall: number;
  trapped: number;
  wriggle: number;
  turned: boolean;
  out: boolean;
  outAt: number;
  speed: number;
  coins: number;
  sport: number;
  power: Power | null;
  shield: number;
  /** Seconds of double jump left, and jumps used since last on the ground. */
  double: number;
  jumps: number;
  /** Speed boost, stuck in goo, slipping on ice (seconds left). */
  boost: number;
  stuck: number;
  slip: number;
  /** Duos: team number (-1 in solo). Launched by a teammate: seconds of the big boost left. */
  team: number;
  launch: number;
  /** Push: who this runner is pushing / is being pushed by, and the split second the target has to counter. */
  pushing: number;
  pushedBy: number;
  counterT: number;
  /** Floating on a double jump (lighter gravity while it lasts). */
  floatT: number;
  /** What a trapped runner is caught in: the laundry or an open roof hatch. */
  trapKind: "net" | "hatch";
  /** Mobbed by pigeons after running into bread crumbs (seconds left). */
  mob: number;
  tow: number;
  towWith: number;
  noBump: number;
  place: number;
  bumped: number;
  /** Stopped after running into something (seconds). */
  hold: number;
  /** Lane to step into once a crash is over. */
  pending: number | null;
  /** A jump pressed just before landing (or while finishing a stumble): done the moment you can, if within this time. */
  jumpBuf?: number;
  /** What the body is doing, for the animation: 'crash' | 'trip' | 'bumped' | 'fall' and when it started. */
  anim: { k: string; t: number; dur?: number; side?: number } | null;
  /** Sideways push from a bump (-1/1) for the stagger. */
  push: number;
  /** Missed the turn: running straight on across the corner square towards the wall. */
  straight: boolean;
  /** Where a runner fell from (for the fall picture), while falling. */
  fallFrom: { sec: number; d: number; x: number } | null;
  /** Grab: who this runner is holding (-1 none), who holds them, time left, break-free taps. */
  grabbing: number;
  grabbedBy: number;
  grabT: number;
  breakTaps: number;
  /** Last thing that happened to this runner (for the feed). */
  ev: { t: number; text: string } | null;
  /** Online: how far the runner is drawn ahead (+) or behind its real spot while a correction eases out. */
  visD?: number;
  /** Online: the same for sideways position and height (your own runner's corrections). */
  visX?: number;
  visY?: number;
};

export const CORNER = ROOF_W;
export const BASE_SPEED = 11;

function mulberry(seed: number) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const DIR: Record<Heading, [number, number]> = { 0: [0, -1], 1: [1, 0], 2: [0, 1], 3: [-1, 0] };
/** The runner's right-hand side for a heading. */
export const RIGHT: Record<Heading, [number, number]> = { 0: [1, 0], 1: [0, 1], 2: [-1, 0], 3: [0, -1] };

export class Course {
  sections: Section[] = [];
  private rnd: () => number;
  /** Harbour Docks has its own course: container stacks 1–3 high, ramps up, ziplines and drops down, crane
   *  containers to slide under. Every other map runs over the rooftops. */
  readonly harbour: boolean;
  constructor(public seed: number, map?: string) {
    this.harbour = map === "harbour";
    this.rnd = mulberry(seed);
    for (let i = 0; i < 6; i++) this.add();
  }
  /** Make sure the course reaches at least this far. */
  ensure(dist: number) {
    while (this.sections.length < 3 || this.endOf(this.sections.length - 1) < dist + 260) this.add();
  }
  endOf(i: number) {
    const s = this.sections[i];
    return s.start + s.len + CORNER;
  }
  private add() {
    const r = this.rnd;
    const prev = this.sections[this.sections.length - 1];
    let x = 0, z = 0, h: Heading = 0, start = 0;
    if (prev) {
      const [dx, dz] = DIR[prev.h];
      const cx = prev.x + dx * (prev.len + CORNER / 2), cz = prev.z + dz * (prev.len + CORNER / 2);
      h = ((prev.h + (prev.turn === "R" ? 1 : 3)) % 4) as Heading;
      const [nx, nz] = DIR[h];
      x = cx + nx * (CORNER / 2);
      z = cz + nz * (CORNER / 2);
      start = prev.start + prev.len + CORNER;
    }
    const i = this.sections.length;
    const len = i === 0 ? 70 : 64 + Math.floor(r() * 4) * 12;
    // never turn the same way three times running (the course would loop back on itself)
    const last2 = this.sections.slice(-2).map((s) => s.turn).join("");
    let turn: "L" | "R" = r() < 0.5 ? "L" : "R";
    if (last2 === "LL") turn = "R";
    if (last2 === "RR") turn = "L";
    const sec: Section = { i, x, z, h, len, turn, start, obs: [], y0: prev ? roofY(prev, prev.len + CORNER) : 0 };
    // every other section: a speed strip of 8–12 loose tiles in one lane, picked at random (the strip itself and
    // which tiles crumble come from the course seed, so everyone has the same ones)
    const strip = i > 0 && i % 2 === 1;
    if (strip) {
      const n = 8 + Math.floor(r() * 5);
      sec.stripLane = Math.floor(r() * 3) - 1;
      sec.stripA = 24 + Math.floor(r() * Math.max(1, len - 50 - n * 2.4));
      sec.stripB = sec.stripA + n * 2.4;
      sec.tiles = [];
      for (let k = 0; k < n; k++) {
        const prev = sec.tiles[k - 1];
        // never two loose tiles in a row (one jump always clears a hole), and the first one is always solid
        sec.tiles.push({ d: sec.stripA + k * 2.4, crumble: k > 0 && !prev?.crumble && r() < 0.4, state: 0, at: 0 });
      }
    }
    // the strip's run-up and the strip: nothing in its lane (coins over the tiles instead), and no gap across it
    const nearStrip = (d0: number, d1: number) => strip && d1 > sec.stripA! - 10 && d0 < sec.stripB! + 4;
    let d = i === 0 ? 26 : 12;
    while (d < len - 12) {
      // now and then a wide gap (16–22 m) down to a lower roof, crossed on ziplines in the outer lanes
      const hz = Math.abs(Math.sin(sec.i * 31.7 + d * 11.3) * 9631.17) % 1;
      const zl = 16 + Math.floor(hz * 1000) % 7;
      const cur = roofY(sec, d);
      if (this.harbour && sec.i > 0 && d + 22 < len - 14 && !nearStrip(d - 12, d + 30)) {
        // Harbour Docks: the track's roof is anywhere from two containers below the start to two above it (the quay is
        // four more below the lowest, 17 Nov 2026: Shoaib wanted real height). Ramps across all lanes take you up or down
        // one container, now and then two in one longer ramp; a zipline in the outer lanes takes you down one or two
        const HI = STACK_H * 2 - 0.1, LO = -STACK_H * 2 + 0.1;
        if (hz < 0.4 && (cur < HI || cur > LO)) {
          const up = cur < HI && (cur <= LO || hz < 0.2 || (cur < -0.1 && hz < 0.3));
          const two = (hz * 53.7) % 1 < 0.35 && (up ? cur < HI - STACK_H : cur > LO + STACK_H);
          const rl = two ? 14 : 8;
          sec.obs.push({ kind: "gap", d, lane: 0, len: rl, ramp: true, rise: (up ? 1 : -1) * STACK_H * (two ? 2 : 1) });
          const cl = Math.floor(hz * 300) % 3 - 1;
          for (let o = 2; o < rl - 1; o += 2.5) sec.obs.push({ kind: "coin", d: d + o, lane: cl });
          d += rl + 10;
          continue;
        }
        if (hz < 0.52 && cur > LO) {
          const down = cur > LO + STACK_H && hz < 0.46 ? 2 : 1;
          sec.obs.push({ kind: "gap", d, lane: 0, len: zl, zip: true, rise: -STACK_H * down });
          d += zl + 12;
          continue;
        }
      } else if (!this.harbour && sec.i > 0 && hz < 0.16 && cur > -2 && d + zl < len - 24 && !nearStrip(d - 12, d + zl + 12)) {
        const rise = -Math.min(4.5 + cur, 2 + (hz * 37 % 1) * 1.5);
        sec.obs.push({ kind: "gap", d, lane: 0, len: zl, zip: true, rise });
        d += zl + 12;
        continue;
      }
      const onStrip = nearStrip(d - 3, d + 3);
      // (a pattern's own gap is up to 8 m long: none that would reach the strip)
      this.pattern(sec, d, onStrip ? sec.stripLane! : null, nearStrip(d - 3, d + 10) || d > len - 20);
      // a glass skylight in a lane between obstacles: slide over it for speed, run on it and you slip
      const hs = Math.abs(Math.sin(sec.i * 7.31 + d * 3.77) * 4517.3) % 1, hl = Math.floor(hs * 100) % 3 - 1;
      if (!this.harbour && hs < 0.14 && d + 12 < len - 14 && !s0Gap(sec, d) && !(nearStrip(d + 6, d + 11) && hl === sec.stripLane)) sec.obs.push({ kind: "skylight", d: d + 6, lane: hl, len: 5 });
      // now and then one more block half way to the next pattern, in a lane of its own (17 Nov 2026: Shoaib wanted
      // more obstacles on both maps); never on a gap, the strip's lane or the skylight's
      const hb = Math.abs(Math.sin(sec.i * 3.91 + d * 9.17) * 7919.31) % 1, bl = Math.floor(hb * 1000) % 3 - 1, bd = d + 5;
      const clear = !sec.obs.some((o) => o.kind === "gap" && o.d < bd + 3 && o.d + (o.len ?? 4) > bd - 3);
      if (sec.i > 0 && hb < 0.3 && bd < len - 16 && clear && !(nearStrip(bd - 3, bd + 3) && bl === sec.stripLane) && !(hs < 0.14 && hl === bl))
        sec.obs.push({ kind: "block", d: bd, lane: bl, skin: Math.floor(hb * 37) % 2 });
      d += 10 + Math.floor(r() * 4);
    }
    if (strip) {
      sec.obs.push({ kind: "boost", d: sec.stripA!, lane: sec.stripLane!, len: sec.stripB! - sec.stripA! });
      // coins over every other tile
      for (let cd = sec.stripA! + 1.2; cd < sec.stripB!; cd += 4.8) sec.obs.push({ kind: "coin", d: cd, lane: sec.stripLane! });
      // anything else that ended up in the strip's lane on the strip or its run-up goes (it was placed by the other
      // lanes' patterns: a wide barrier or a box row)
      sec.obs = sec.obs.filter((o) => o.kind === "boost" || o.kind === "coin" || o.kind === "gap" || o.lane !== sec.stripLane || o.d + (o.len ?? 1) < sec.stripA! - 8 || o.d > sec.stripB! + 2);
    }
    this.sections.push(sec);
  }
  private pattern(sec: Section, d: number, avoid: number | null, noGap = false) {
    const r = this.rnd;
    const forkRoof = avoid !== null;
    const lanes = forkRoof ? [-1, 0, 1].filter((l) => l !== avoid) : [-1, 0, 1];
    const pick = () => lanes[Math.floor(r() * lanes.length)];
    const k = r();
    const free = (used: number[]) => lanes.filter((l) => !used.includes(l));
    const coins = (ls: number[]) => ls.forEach((l, j) => j < 1 && [0, 1.6, 3.2].forEach((o) => sec.obs.push({ kind: "coin", d: d - 6 + o, lane: l })));
    if (!forkRoof && !noGap && k < 0.11 && sec.i > 0) {
      const plank = pick();
      // the next building is higher or lower: roofs alternate up and down, 1–4 m (small steps and big drops mixed),
      // never drifting more than 4.5 m from the start. Taken from a hash of the spot, not the random stream.
      const cur = roofY(sec, d), hsh = Math.abs(Math.sin(sec.i * 12.9898 + d * 78.233) * 43758.5453) % 1;
      const mag = hsh < 0.5 ? 1 + hsh * 2 : 2.5 + (hsh - 0.5) * 3;
      const up = cur > 0.3 ? false : cur < -0.3 ? true : (sec.i + Math.floor(d)) % 2 === 0;
      // Harbour Docks: a gap between two stacks, level or one container down (never up: that's what ramps are for)
      const rise = this.harbour ? (cur > -STACK_H * 2 + 0.1 && hsh < 0.45 ? -STACK_H : 0) : Math.max(-4.5 - cur, Math.min(4.5 - cur, up ? mag : -mag));
      sec.obs.push({ kind: "gap", d, lane: 0, len: this.harbour ? 3.4 + Math.abs(rise) * 0.4 : 4.2 + Math.abs(rise) * 0.6, plank: true, skin: plank, rise });
      coins([plank]);
      return;
    }
    if (k < 0.24) {
      const used = forkRoof ? [pick()] : [pick(), ...(r() < 0.5 ? [] : [])];
      if (!forkRoof && r() < 0.45) { const b = free(used)[Math.floor(r() * 2)]; if (b !== undefined) used.push(b); }
      // skins: 0 AC unit, 1 chimney, 2 stair hut, 3 a wide stair hut over this lane and the next one (+1), 4 the
      // second lane of that wide hut (blocks, draws nothing). Two blocks side by side are never two huts or two
      // chimneys: neighbouring huts become one wide hut, and the second block of a pair is otherwise an AC unit
      used.sort((a, b) => a - b);
      const s0 = Math.floor(r() * 3);
      if (used.length === 2 && used[1] - used[0] === 1 && (s0 === 2 || r() < 0.3)) {
        sec.obs.push({ kind: "block", d, lane: used[0], skin: 3 }, { kind: "block", d, lane: used[1], skin: 4 });
      } else used.forEach((l, j) => {
        const sk = j === 0 ? s0 : s0 === 0 ? 1 + Math.floor(r() * 2) : 0;
        sec.obs.push({ kind: "block", d, lane: l, skin: sk });
      });
      coins(free(used));
    } else if (k < 0.34) {
      const open = pick();
      lanes.filter((l) => l !== open).forEach((l) => sec.obs.push({ kind: "high", d, lane: l }));
      coins([open]);
    } else if (k < 0.44) {
      const used = lanes.filter(() => r() < 0.7);
      if (!used.length) used.push(pick());
      // skin 1: a pile of garbage bags instead of the pipe barrier (about half of them, picked from the spot)
      used.forEach((l) => sec.obs.push({ kind: "low", d, lane: l, skin: (Math.floor(d * 3) + l + sec.i) % 2 }));
      coins(free(used));
    } else if (k < 0.51) {
      const l = pick();
      sec.obs.push({ kind: "net", d, lane: l });
      coins(free([l]));
    } else if (k < 0.57) {
      // an open roof hatch: run onto it and you drop in to the waist (jump it, or go round)
      const l = pick();
      // (Harbour Docks: no roof hatches in a container; a lashing bar across the lane to jump instead)
      sec.obs.push({ kind: this.harbour ? "low" : "hatch", d, lane: l });
      coins(free([l]));
    } else if (k < 0.64) {
      // steam vents puffing on a beat: jump them or time your run
      const l = pick();
      // (Harbour Docks: no steam vents on a container; a bundle of lashing rods lying across the lane to jump)
      sec.obs.push({ kind: this.harbour ? "low" : "vent", d, lane: l, ...(this.harbour ? { skin: 2 } : {}) });
      if (r() < 0.5) { const l2 = free([l])[Math.floor(r() * 2)]; if (l2 !== undefined) sec.obs.push({ kind: this.harbour ? "low" : "vent", d: d + 0.01, lane: l2, ...(this.harbour ? { skin: 2 } : {}) }); }
      coins(free([l]));
    } else if (k < (this.harbour ? 0.73 : 0.69) && !forkRoof) {
      // a wrecking ball swinging across the roof on a chain: slide under it, or time it. Harbour Docks: a crane
      // carrying a container across the whole track instead, low enough that the only way is to slide under it
      if (this.harbour) for (const l of [-1, 0, 1]) sec.obs.push({ kind: "high", d, lane: l, crane: true });
      else sec.obs.push({ kind: "swing", d, lane: 0 });
    } else if (k < 0.74 && !forkRoof) {
      // a rack of drums tipped over in one lane, rolling drums back down it: leave the lane or jump the drums
      const l = pick();
      sec.obs.push({ kind: "drum", d: d + 6, lane: l });
      coins(free([l]));
    } else if (k < 0.79 && !forkRoof) {
      // a turbine vent in the middle of the roof, its two-bladed arm sweeping both outer lanes at shin height:
      // go round the housing and jump the arm (or time it)
      // (Harbour Docks: no roof turbines; a crane swinging a loaded pallet across instead)
      sec.obs.push({ kind: this.harbour ? "pallet" : "turbine", d, lane: 0 });
    } else if (k < 0.84 && !forkRoof) {
      // a crane drags a loaded pallet back and forth across the roof: jump it
      sec.obs.push({ kind: "pallet", d, lane: 0 });
    } else if (k < 0.88 && !forkRoof) {
      // a spinning billboard on a pole outside the wall sweeps over the outer lane: slide under it or time it
      const l = r() < 0.5 ? -1 : 1;
      // (Harbour Docks: no billboards; another crane container across the track)
      if (this.harbour) for (const c of [-1, 0, 1]) sec.obs.push({ kind: "high", d, lane: c, crane: true });
      else { sec.obs.push({ kind: "billboard", d, lane: l }); coins(free([l])); }
    } else {
      const l = pick();
      sec.obs.push({ kind: "box", d, lane: l, taken: [], item: POWERS[Math.floor(r() * POWERS.length)] });
    }
  }
  /** World position of a point on the course: section, distance into it (corner included) and lane offset.
   *  Through the corner square the path is a quarter circle, so turns are smooth. */
  pos(secI: number, d: number, x: number, straight = false): { x: number; z: number; yaw: number; y: number } {
    const s = this.sections[secI];
    return { ...this.pos2(secI, d, x, straight), y: groundY(s, Math.min(d, s.len + CORNER), Math.max(-1, Math.min(1, Math.round(x / LANE_W)))) };
  }
  private pos2(secI: number, d: number, x: number, straight = false): { x: number; z: number; yaw: number } {
    const s = this.sections[secI];
    const [dx, dz] = DIR[s.h], [rx, rz] = RIGHT[s.h];
    const yaw0 = headingYaw(s.h);
    if (d <= s.len || straight) {
      return { x: s.x + dx * d + rx * x, z: s.z + dz * d + rz * x, yaw: yaw0 };
    }
    const R = CORNER / 2;
    const th = (Math.min(d - s.len, CORNER) / CORNER) * (Math.PI / 2);
    const ex = s.x + dx * s.len, ez = s.z + dz * s.len;
    const sg = s.turn === "R" ? 1 : -1;
    // centre of the turn, then the point on the arc and the lane offset along the turning "right"
    const cx = ex + rx * R * sg, cz = ez + rz * R * sg;
    const px = cx - rx * R * sg * Math.cos(th) + dx * R * Math.sin(th);
    const pz = cz - rz * R * sg * Math.cos(th) + dz * R * Math.sin(th);
    const lx = rx * Math.cos(th) - dx * Math.sin(th) * sg, lz = rz * Math.cos(th) - dz * Math.sin(th) * sg;
    return { x: px + lx * x, z: pz + lz * x, yaw: yaw0 - th * sg };
  }
}
export const headingYaw = (h: Heading) => [0, -Math.PI / 2, Math.PI, Math.PI / 2][h];

export type RaceOpts = { /** the map: "harbour" has its own course */ map?: string; seed: number; runners: number; names: string[]; colors: string[]; youIndex: number; skills?: number[]; duos?: boolean; youFemale?: boolean };
export type Feed = { t: number; text: string; color: string };

export class Race {
  course: Course;
  runners: Runner[] = [];
  t = 0;
  chase = -40;
  over = false;
  feed: Feed[] = [];
  hazards: Hazard[] = [];
  throws: Throw[] = [];
  private rnd: () => number;
  constructor(public o: RaceOpts) {
    this.course = new Course(o.seed, o.map);
    this.rnd = mulberry(o.seed ^ 0x9e37);
    for (let i = 0; i < o.runners; i++) {
      const row = Math.floor(i / 3);
      this.runners.push({
        id: i, name: o.names[i], color: o.colors[i], bot: i !== o.youIndex, skill: o.skills?.[i] ?? 0.6 + this.rnd() * 0.35,
        sec: 0, d: 8 - row * 3.2, lane: (i % 3) - 1, x: ((i % 3) - 1) * LANE_W, y: 0, vy: 0, slide: 0, stun: 0, fall: 0, trapped: 0,
        wriggle: 0, turned: false, out: false, outAt: 0, speed: BASE_SPEED, coins: 0, sport: 0, power: null, shield: 0, double: 0, jumps: 0, boost: 0, stuck: 0, slip: 0, team: o.duos ? Math.floor(i / 2) : -1, launch: 0, pushing: -1, pushedBy: -1, counterT: 0, floatT: 0, mob: 0, trapKind: "net",
        tow: 0, towWith: -1, noBump: 0, place: i + 1, bumped: 0, ev: null, hold: 0, pending: null, anim: null, push: 0, straight: false, fallFrom: null, grabbing: -1, grabbedBy: -1, grabT: 0, breakTaps: 0,
      });
    }
  }
  S(r: Runner) {
    return this.course.sections[r.sec].start + r.d;
  }
  private log(text: string, color: string) {
    this.feed.push({ t: this.t, text, color });
    if (this.feed.length > 6) this.feed.shift();
  }
  /** Speed the course runs at now (slowly rising). */
  runSpeed() {
    return BASE_SPEED + Math.min(4, this.t * 0.02);
  }
  /** The chaser: a little slower than the runners at first, faster later, so rounds end in a few minutes. */
  chaseSpeed() {
    const base = this.t < 15 ? BASE_SPEED * 0.6 : BASE_SPEED * (0.86 + Math.min(0.75, (this.t - 15) / 230));
    // far behind everyone: fly faster to catch up (smoothly, never a jump)
    const live = this.runners.filter((r) => !r.out);
    const last = live.length ? Math.min(...live.map((r) => this.S(r))) : this.chase;
    return base + Math.max(0, last - 45 - this.chase) * 0.6;
  }

  // ---- input ----
  left(r: Runner) { this.side(r, -1); }
  right(r: Runner) { this.side(r, 1); }
  private side(r: Runner, dir: -1 | 1) {
    // knocked down (lying there or getting up): no changing lanes until you're back on your feet
    if (r.out || r.fall > 0 || r.hold > 0) return;
    if (r.trapped > 0) { this.struggle(r); return; }
    const s = this.course.sections[r.sec];
    const want: "L" | "R" = dir < 0 ? "L" : "R";
    if (r.grabbedBy >= 0) { this.breakFree(r); return; }
    if (r.slip > 0) return; // sliding on ice: no steering
    if (this.zipping(r) || (r.climb ?? 0) > 0) return; // hanging on a zipline or climbing
    // the turn window: about 1.7 s of running before the corner (at least 16 m); in the lane on the turning side a
    // swipe that way can't be a lane change, so there it counts from 40 m out
    const edge = (dir < 0 && r.lane === -1) || (dir > 0 && r.lane === 1);
    if (!r.turned && r.d > s.len - (edge ? 40 : this.turnWindow(r)) && s.turn === want && r.hold <= 0) {
      r.turned = true;
      // at the corner (within about 0.3 s of your swing point) or past it: turn right now, like Temple Run, and cut
      // the corner on the diagonal into your own lane of the new road. Earlier swipes are held until the swing point.
      if (r.d >= this.turnAt(r, s) - Math.max(3, r.speed * 0.3)) { this.cutCorner(r, true); return; }
      // still on the run-up with room that way: the swipe ALSO moves you a lane (the corner only goes that way, so
      // counting it as the turn is never wrong); in the lane on the turning side it's just the turn
      if (edge || r.d > s.len) return;
    }
    const nl = r.lane + dir;
    if (nl < -1 || nl > 1) return;
    // bump: someone already in that lane, level with you
    for (const o of this.runners) {
      if (o === r || o.out || o.fall > 0 || o.sec !== r.sec || o.lane !== nl || Math.abs(o.d - r.d) > 1.1) continue;
      if (o.noBump > 0 && o.towWith === r.id) continue;
      if (r.team >= 0 && o.team === r.team) continue; // teammates pass by each other
      this.bump(r, o, dir);
    }
    r.lane = nl;
  }
  private bump(by: Runner, o: Runner, dir: -1 | 1) {
    by.speed *= 0.93;
    if (o.shield > 0) { o.shield = 0; by.stun = Math.max(by.stun, 0.5); this.log(`${o.name}'s shield bounced ${by.name}`, o.color); return; }
    const push = o.lane + dir;
    if (push >= -1 && push <= 1) o.lane = push;
    o.stun = Math.max(o.stun, 0.55);
    o.bumped = this.t;
    o.push = dir;
    o.anim = { k: "bumped", t: this.t };
    o.ev = { t: this.t, text: `Bumped by ${by.name}` };
    this.log(`${by.name} bumped ${o.name}`, by.color);
  }
  /** Down on the ground for `dur` seconds (falls, lies there, gets back up). */
  private knockDown(r: Runner, dur: number) {
    r.hold = dur;
    r.stun = dur + 0.2;
    r.speed = 0;
    r.anim = { k: "down", t: this.t, dur };
    this.releaseGrab(r);
    if (r.pushing >= 0) { const o = this.runners[r.pushing]; o.pushedBy = -1; o.counterT = 0; r.pushing = -1; }
  }
  /** Turned while crossing the corner square straight on: carry on from here in the next section. */
  private cutCorner(r: Runner, now = false) {
    const s = this.course.sections[r.sec];
    // turning the moment you swipe, even a step before the square: swing where you stand (no jump forward)
    const p = this.course.pos(r.sec, now ? r.d : Math.max(r.d, s.len), r.x, true);
    this.course.ensure(this.S(r) + 50);
    const n = this.course.sections[r.sec + 1];
    const [ndx, ndz] = DIR[n.h], [nrx, nrz] = RIGHT[n.h];
    const vx = p.x - n.x, vz = p.z - n.z;
    r.sec++;
    r.d = vx * ndx + vz * ndz;
    r.x = vx * nrx + vz * nrz;
    // you keep your lane through the turn (left stays left, middle stays middle): you come out on your own side of
    // the new road and settle into your lane
    r.straight = false;
    r.turned = false;
  }
  private dropOff(r: Runner, why: string, respawnD?: number) {
    this.releaseGrab(r);
    r.fallFrom = { sec: r.sec, d: r.d, x: r.x };
    if (respawnD !== undefined) r.d = respawnD;
    r.fall = 2.0;
    r.anim = { k: "fall", t: this.t };
    r.y = 0;
    r.ev = { t: this.t, text: why };
    this.log(`${r.name} ${why}`, r.color);
  }
  jump(r: Runner) {
    if (r.out || r.fall > 0 || this.zipping(r) || (r.climb ?? 0) > 0) return;
    if (r.trapped > 0) { this.struggle(r); return; }
    if (r.grabbedBy >= 0) { this.breakFree(r); return; }
    if (r.slip > 0 || r.hold > 0) return;
    if (r.y <= 0.001 && r.stun <= 0) { r.vy = 7.4; r.slide = 0; r.jumps = 1; r.jumpBuf = 0; }
    else if (r.y > 0.05 && r.double > 0 && r.jumps < 2) {
      // second jump: straight up high, then a slow float down, carrying extra speed (clears what others can't)
      r.vy = 9.6; r.jumps = 2; r.floatT = 1.0; r.boost = Math.max(r.boost, 1.4);
      r.anim = { k: "float", t: this.t };
    }
    // pressed a moment too early (still coming down, or just finishing a stumble): jump as soon as you can
    else if (r.y > 0.001 || r.stun < 0.25) r.jumpBuf = 0.18;
  }
  slide(r: Runner) {
    if (r.out || r.fall > 0 || this.zipping(r) || (r.climb ?? 0) > 0) return;
    if (r.trapped > 0) { this.struggle(r); return; }
    if (r.grabbedBy >= 0) { this.breakFree(r); return; }
    if (r.y > 0) r.vy = Math.min(r.vy, -10);
    if (r.slip > 0 || r.hold > 0) return;
    r.slide = 0.5;
  }
  // ---- duos: boost your teammate ----
  /** Your teammate near you (same or next lane, both on the ground): up to ~7 m behind you (you're ahead and throw
   *  them forward) or ~4.5 m ahead. Measured along the whole course, so a corner between you doesn't block it. */
  boostReach(r: Runner): Runner | null {
    if (r.team < 0 || r.out || r.fall > 0 || r.trapped > 0 || r.hold > 0 || r.y > 0.3 || r.grabbedBy >= 0 || r.grabbing >= 0) return null;
    for (const o of this.runners) {
      if (o === r || o.team !== r.team || o.out || o.fall > 0 || o.trapped > 0 || Math.abs(o.sec - r.sec) > 1 || o.y > 0.3 || o.launch > 0) continue;
      const dd = this.S(o) - this.S(r);
      // (online the table sees everyone a moment later than your screen does, so a tight window often said no to a
      // boost the button had offered; and the one ahead couldn't boost at all, 17 Nov 2026)
      if (dd > -7 && dd < 4.5 && Math.abs(o.lane - r.lane) <= 1) return o;
    }
    return null;
  }
  /** A two-handed shove that throws your teammate into a long, fast leap. */
  boostMate(r: Runner) {
    const o = this.boostReach(r);
    if (!o) return;
    o.vy = 9.2;
    o.y = Math.max(o.y, 0.01);
    o.jumps = 2;
    o.launch = 1.6;
    o.speed = Math.max(o.speed, this.runSpeed() * 1.5);
    o.anim = { k: "launch", t: this.t };
    r.anim = { k: "shove", t: this.t };
    r.speed *= 0.85;
    r.sport += 25;
    o.ev = { t: this.t, text: `${r.name} launched you!` };
    this.log(`${r.name} launched ${o.name}`, r.color);
  }

  // ---- push (and counter) ----
  /** An opponent beside you (next lane) or just ahead of you that you can push. */
  pushReach(r: Runner): Runner | null {
    if (r.out || r.fall > 0 || r.trapped > 0 || r.hold > 0 || r.pushing >= 0 || r.pushedBy >= 0 || r.y > 0.3) return null;
    let best: Runner | null = null, bd = 9;
    for (const o of this.runners) {
      if (o === r || o.out || o.fall > 0 || o.trapped > 0 || o.hold > 0 || o.pushedBy >= 0 || o.pushing >= 0 || o.sec !== r.sec || o.y > 0.6) continue;
      if (r.team >= 0 && o.team === r.team) continue;
      const dd = o.d - r.d, dl = Math.abs(o.lane - r.lane);
      if (dl > 1 || dd < -0.7 || dd > 1.7 || (dl === 0 && dd < 0)) continue;
      const dist = Math.abs(dd) + dl * 0.5;
      if (dist < bd) { bd = dist; best = o; }
    }
    return best;
  }
  /** Start a push: the target gets a split second to counter. */
  push(r: Runner) {
    const o = this.pushReach(r);
    if (!o) return;
    if (o.shield > 0) { o.shield = 0; r.stun = 0.4; this.log(`${o.name}'s shield blocked ${r.name}'s push`, o.color); return; }
    r.pushing = o.id;
    o.pushedBy = r.id;
    o.counterT = PUSH_WINDOW;
    // side: which way the hands go (−1 left lane, +1 right lane, 0 the runner straight ahead)
    r.anim = { k: "push", t: this.t, side: Math.sign(o.lane - r.lane) };
    o.ev = { t: this.t, text: `${r.name} is pushing you, counter!` };
  }
  /** The pushed runner reacts in time: elbows the pusher, who goes down. */
  counter(o: Runner) {
    if (o.pushedBy < 0 || o.counterT <= 0) return;
    const r = this.runners[o.pushedBy];
    o.pushedBy = -1; o.counterT = 0; r.pushing = -1;
    o.anim = { k: "elbow", t: this.t };
    this.knockDown(r, 1.8);
    r.ev = { t: this.t, text: `${o.name} countered, you fell!` };
    this.log(`${o.name} countered ${r.name}`, o.color);
  }
  /** Too slow to counter: shoved off balance, into an obstacle if one is right there. */
  private pushLands(o: Runner) {
    const r = this.runners[o.pushedBy];
    o.pushedBy = -1; o.counterT = 0;
    if (r) r.pushing = -1;
    const s = this.course.sections[o.sec];
    const zg = zipAt(s, o.d);
    if (zg && o.lane !== 0) { this.dropOff(o, `knocked off the zipline${r ? " by " + r.name : ""}`, zg.d + (zg.len ?? 4) + 0.5); return; }
    const fromSide = !!r && r.lane !== o.lane;
    let dir: -1 | 1 = r && r.lane !== o.lane ? (o.lane > r.lane ? 1 : -1) : this.rnd() < 0.5 ? -1 : 1;
    const ok = (l: number) => l >= -1 && l <= 1;
    if (!ok(o.lane + dir)) dir = (-dir) as -1 | 1;
    if (ok(o.lane + dir)) o.lane += dir;
    o.push = dir;
    const hitAhead = s.obs.find((b) => (b.kind === "block" || b.kind === "high" || b.kind === "low") && b.lane === o.lane && b.d - o.d > 0 && b.d - o.d < 4 && !b.taken?.[o.id]);
    if (hitAhead) {
      (hitAhead.taken ??= [])[o.id] = true;
      o.d = Math.min(o.d, hitAhead.d - 1.0);
      this.knockDown(o, 1.4);
      o.ev = { t: this.t, text: `Pushed into the ${hitAhead.kind === "low" ? "barrier" : "wall"}!` };
    } else {
      o.stun = 0.7; o.speed *= 0.6;
      // a ragdoll stagger: thrown toward the side you were pushed to (or pitched forward from behind)
      o.anim = { k: "shoved", t: this.t, side: fromSide ? dir : 0 };
      o.ev = { t: this.t, text: `${r?.name ?? "Someone"} pushed you!` };
    }
    if (r) this.log(`${r.name} pushed ${o.name}`, r.color);
  }

  // ---- grab ----
  /** Who is close enough to grab: level with you (just ahead, or beside you in the next lane). */
  grabReach(r: Runner): Runner | null {
    if (r.out || r.fall > 0 || r.trapped > 0 || r.hold > 0 || r.grabbing >= 0 || r.grabbedBy >= 0 || r.y > 0.3) return null;
    let best: Runner | null = null, bd = 9;
    for (const o of this.runners) {
      if (o === r || o.out || o.fall > 0 || o.trapped > 0 || o.grabbedBy >= 0 || o.grabbing >= 0 || o.sec !== r.sec || o.y > 0.6) continue;
      const dd = o.d - r.d, dl = Math.abs(o.lane - r.lane);
      if (dl > 1 || dd < -0.4 || dd > 1.6) continue;
      if (r.team >= 0 && o.team === r.team) continue;
      const dist = Math.abs(dd) + dl;
      if (dist < bd) { bd = dist; best = o; }
    }
    return best;
  }
  grab(r: Runner) {
    if (r.grabbing >= 0) { this.releaseGrab(r); return; }
    const o = this.grabReach(r);
    if (!o) return;
    if (o.shield > 0) { o.shield = 0; this.log(`${o.name}'s shield shook off ${r.name}`, o.color); return; }
    r.grabbing = o.id;
    o.grabbedBy = r.id;
    r.grabT = 2.6;
    o.breakTaps = 0;
    r.lane = o.lane;
    r.anim = { k: "grab", t: this.t };
    o.anim = { k: "grabbed", t: this.t };
    o.ev = { t: this.t, text: `${r.name} grabbed you!` };
    this.log(`${r.name} grabbed ${o.name}`, r.color);
  }
  /** The grabber lets go (time up, or on purpose): no harm done. */
  releaseGrab(r: Runner) {
    if (r.grabbing >= 0) { const o = this.runners[r.grabbing]; o.grabbedBy = -1; o.breakTaps = 0; r.grabbing = -1; }
    if (r.grabbedBy >= 0) { const g = this.runners[r.grabbedBy]; g.grabbing = -1; r.grabbedBy = -1; r.breakTaps = 0; }
  }
  private breakFree(r: Runner) {
    if (++r.breakTaps < 5) return;
    const g = this.runners[r.grabbedBy];
    this.releaseGrab(r);
    // broke free before being let go: the grabber goes down
    this.knockDown(g, 2.2);
    g.ev = { t: this.t, text: `${r.name} broke free, you fell!` };
    r.speed = Math.max(r.speed, this.runSpeed());
    this.log(`${r.name} broke free from ${g.name}`, r.color);
  }
  private struggle(r: Runner) {
    r.wriggle++;
    if (r.wriggle >= 6) this.free(r, null);
  }
  free(r: Runner, by: Runner | null) {
    r.trapped = 0;
    r.wriggle = 0;
    r.stun = 0.2;
    r.noBump = 5;
    if (by) {
      by.sport += 25;
      by.speed *= 0.96;
      by.tow = 1.2; r.tow = 1.2;
      r.towWith = by.id;
      this.log(`${by.name} freed ${r.name}`, by.color);
    } else this.log(`${r.name} wriggled free`, r.color);
  }
  /** Use the power-up on yourself (target null) or give it to someone. */
  usePower(r: Runner, target: Runner | null) {
    const p = r.power;
    if (!p || r.out) return;
    r.power = null;
    if (DROPS.includes(p)) { this.drop(r, p); return; }
    if (THROWS.includes(p)) { this.throwIt(r, p as "bread" | "balloon"); return; }
    if (target && target.trapped > 0) { this.free(target, r); return; }
    const to = target ?? r;
    if (p === "shield") to.shield = 12;
    if (p === "speed") { to.boost = 4; to.speed = Math.max(to.speed, this.runSpeed() * 1.2); to.anim = { k: "boost", t: this.t }; }
    if (p === "double") to.double = 9;
    if (target && target !== r) {
      r.sport += 25;
      this.log(`${r.name} gave ${target.name} ${p === "shield" ? "a shield" : p === "speed" ? "a speed boost" : "double jump"}`, r.color);
    }
  }
  /** Sticky goo (your lane) or an ice patch (all lanes) dropped just behind you. */
  private drop(r: Runner, p: Power) {
    const goo = p === "sticky";
    const s = this.course.sections[r.sec];
    const d = Math.max(0, Math.min(s.len - (goo ? 1.8 : 4.5), r.d - (goo ? 2.2 : 3.5)));
    const h = { kind: (goo ? "goo" : "ice") as Hazard["kind"], sec: r.sec, d, len: goo ? 1.8 : 4.5, lane: goo ? r.lane : null, until: this.t + 25, by: r.id, born: this.t };
    this.hazards.push(h);
    r.anim = { k: "throw", t: this.t };
    this.log(`${r.name} dropped ${goo ? "sticky goo" : "an ice patch"}`, r.color);
  }
  /** Which item a box gives this runner: the front of the race gets shields and traps to drop, the back (and
   *  anyone the flock is closing in on) gets the throwables. Each box is fixed per place band, the same for everyone. */
  itemFor(ob: Ob, r: Runner): Power {
    const live = this.runners.filter((o) => !o.out);
    const frac = live.length > 1 ? (r.place - 1) / (live.length - 1) : 0;
    const near = this.S(r) - this.chase < 22;
    const table: Power[] = near || frac >= 0.6 ? ["bread", "balloon", "speed", "double", "bread", "balloon", "shield"]
      : frac <= 0.25 ? ["shield", "sticky", "ice", "speed", "double"]
      : POWERS;
    const h = Math.abs(Math.floor(ob.d * 7 + ob.lane * 13 + POWERS.indexOf(ob.item ?? "shield") * 31));
    return table[h % table.length];
  }
  /** Who a throw would land on right now (null: it lands on the empty roof ahead of you). */
  throwTarget(r: Runner, p: Power): Runner | null {
    let best: Runner | null = null, bd = p === "bread" ? 26 : 24;
    for (const o of this.runners) {
      if (o === r || o.out || o.fall > 0 || o.sec !== r.sec || (r.team >= 0 && o.team === r.team)) continue;
      const dd = o.d - r.d;
      if (dd < (p === "bread" ? 5 : 2) || dd > bd) continue;
      if (p === "balloon" && o.lane !== r.lane) continue;
      best = o; bd = dd;
    }
    return best;
  }
  /** Lob a bread bag (lands where the target will be, in their lane) or throw a water balloon (straight down
   *  your lane). Both take a moment in the air, so the target can see it coming and dodge, and both leave
   *  something on the roof ahead of you (crumbs that bring the pigeons, a puddle you slip in). */
  private throwIt(r: Runner, p: "bread" | "balloon") {
    const s = this.course.sections[r.sec];
    const tgt = this.throwTarget(r, p);
    const fl = FLIGHT[p];
    const d = Math.min(s.len - 0.5, tgt ? tgt.d + tgt.speed * fl : r.d + (p === "bread" ? 12 : 14));
    const lane = p === "bread" && tgt ? tgt.lane : r.lane;
    this.throws.push({ kind: p, by: r.id, sec: r.sec, d, lane, t0: this.t, t1: this.t + fl, fromD: r.d, fromX: r.x, target: tgt?.id ?? -1 });
    // the wind-up costs you speed (a water balloon more: you stop to aim)
    r.speed *= p === "balloon" ? 0.55 : 0.8;
    r.anim = { k: "lob", t: this.t };
    this.log(`${r.name} threw ${p === "bread" ? "a bread bag" : "a water balloon"}${tgt ? ` at ${tgt.name}` : ""}`, r.color);
  }
  private landThrow(th: Throw) {
    const by = this.runners[th.by];
    const crumbs = th.kind === "bread";
    this.hazards.push({ kind: crumbs ? "crumbs" : "puddle", sec: th.sec, d: Math.max(0, th.d - 1.2), len: crumbs ? 2.4 : 2.2, lane: th.lane, until: this.t + (crumbs ? 5 : 6), by: th.by, born: this.t });
    for (const o of this.runners) {
      if (o.out || o.fall > 0 || o.id === th.by || o.sec !== th.sec || o.lane !== th.lane) continue;
      if (by.team >= 0 && o.team === by.team) continue;
      if (Math.abs(o.d - th.d) > (crumbs ? 1.7 : 1.5) || o.y > (crumbs ? 1.2 : 1.5)) continue;
      if (o.shield > 0) { o.shield = 0; this.log(`${o.name}'s shield blocked it`, o.color); continue; }
      if (crumbs) { this.mobbed(o); by.sport += 20; this.log(`${by.name}'s bread bag got ${o.name}`, by.color); continue; }
      by.sport += 20;
      this.log(`${by.name}'s water balloon hit ${o.name}`, by.color);
      const s = this.course.sections[o.sec];
      const hitAhead = s.obs.find((b) => (b.kind === "block" || b.kind === "high" || b.kind === "low") && b.lane === o.lane && b.d - o.d > 0 && b.d - o.d < 4 && !b.taken?.[o.id]);
      if (hitAhead) {
        (hitAhead.taken ??= [])[o.id] = true;
        o.d = Math.min(o.d, hitAhead.d - 1.0);
        this.knockDown(o, 1.3);
        o.ev = { t: this.t, text: "Water balloon! Into the wall!" };
      } else {
        o.stun = 0.75; o.speed *= 0.55; o.push = this.rnd() < 0.5 ? -1 : 1;
        o.anim = { k: "bumped", t: this.t };
        o.ev = { t: this.t, text: "Splash! Water balloon!" };
      }
    }
  }
  /** Pigeons mob you for a moment (bread crumbs): slowed right down, arms over your head. */
  private mobbed(o: Runner) {
    o.mob = 1.4; o.speed = Math.min(o.speed, 6); o.slide = 0;
    o.anim = { k: "mob", t: this.t };
    o.ev = { t: this.t, text: "Pigeons! Bread crumbs!" };
  }
  /** Who a Give goes to: someone trapped nearby first, else the nearest runner ahead, else behind. */
  giveTarget(r: Runner): Runner | null {
    const me = this.S(r);
    const live = this.runners.filter((o) => o !== r && !o.out);
    // Duos: your teammate gets it while they're within reach
    const mate = r.team >= 0 ? live.find((o) => o.team === r.team && Math.abs(this.S(o) - me) < 40) : undefined;
    if (mate) return mate;
    const trapped = live.filter((o) => o.trapped > 0 && Math.abs(this.S(o) - me) < 40).sort((a, b) => Math.abs(this.S(a) - me) - Math.abs(this.S(b) - me));
    if (trapped[0]) return trapped[0];
    const near = live.filter((o) => Math.abs(this.S(o) - me) < 35).sort((a, b) => Math.abs(this.S(a) - me) - Math.abs(this.S(b) - me));
    return near[0] ?? null;
  }

  // ---- step ----
  step(dt: number) {
    if (this.over) return;
    this.t += dt;
    const live = this.runners.filter((r) => !r.out);
    const lead = Math.max(...live.map((r) => this.S(r)));
    this.course.ensure(lead);
    this.chase += this.chaseSpeed() * dt;
    for (const s of this.course.sections) if (s.tiles) for (const t of s.tiles) {
      if (t.state === 1 && this.t - t.at > 0.22) { t.state = 2; t.at = this.t; }
      else if (t.state === 2 && this.t - t.at > TILE_BACK) { t.state = 0; t.at = this.t; }
    }
    if (this.hazards.length) this.hazards = this.hazards.filter((h) => h.until > this.t);
    if (this.throws.length) {
      for (const th of this.throws) {
        // it homes in on the target's distance (they can't outrun it), but not their lane: step aside to dodge
        const tg = th.target >= 0 ? this.runners[th.target] : null;
        if (tg && !tg.out && tg.sec === th.sec) th.d = Math.min(this.course.sections[th.sec].len - 0.5, tg.d + tg.speed * Math.max(0, th.t1 - this.t));
        if (th.t1 <= this.t) this.landThrow(th);
      }
      this.throws = this.throws.filter((th) => th.t1 > this.t);
    }
    for (const r of this.runners) {
      if (r.pushedBy < 0) continue;
      r.counterT -= dt;
      const p = this.runners[r.pushedBy];
      if (r.out || r.fall > 0 || p.out || p.fall > 0 || p.hold > 0) { r.pushedBy = -1; p.pushing = -1; r.counterT = 0; continue; }
      if (r.counterT <= 0) this.pushLands(r);
    }
    // never further than 45 m behind the last runner, so the chase is always on
    const last = Math.min(...live.map((r) => this.S(r)));
    this.chase = Math.max(this.chase, last - 110);
    for (const r of this.runners) {
      if (r.out) continue;
      if (r.bot) this.botThink(r, dt);
      this.move(r, dt);
      if (this.S(r) < this.chase) {
        r.out = true;
        r.outAt = this.t;
        r.trapped = 0;
        this.log(`${r.name} was caught by the flock`, r.color);
      }
    }
    // free a trapped runner by running through them
    for (const r of this.runners) {
      if (r.out || r.trapped <= 0) continue;
      for (const o of this.runners) {
        if (o === r || o.out || o.trapped > 0 || o.fall > 0 || o.sec !== r.sec || o.lane !== r.lane) continue;
        if (Math.abs(o.d - r.d) < 1.0 && !(o.bot && this.rnd() < 0.5 - o.skill * 0.3)) { this.free(r, o); break; }
      }
    }
    const order = this.runners.filter((r) => !r.out).sort((a, b) => this.S(b) - this.S(a));
    order.forEach((r, i) => (r.place = i + 1));
    const outs = this.runners.filter((r) => r.out).sort((a, b) => b.outAt - a.outAt);
    outs.forEach((r, i) => (r.place = order.length + i + 1));
    const teams = new Set(order.map((x) => (x.team >= 0 ? x.team : 100 + x.id)));
    if (order.length <= 1 || teams.size <= 1) this.over = true;
  }

  private move(r: Runner, dt: number) {
    for (const k of ["stun", "slide", "shield", "double", "boost", "stuck", "slip", "tow", "noBump", "hold", "launch", "floatT", "mob"] as const) r[k] = Math.max(0, r[k] - dt);
    if (r.tow <= 0) r.towWith = -1;
    r.x += (r.lane * LANE_W - r.x) * Math.min(1, dt * 15);
    if ((r.jumpBuf ?? 0) > 0) {
      r.jumpBuf = Math.max(0, (r.jumpBuf ?? 0) - dt);
      if (r.y <= 0.001 && r.stun <= 0 && r.hold <= 0 && r.slip <= 0 && r.fall <= 0 && r.trapped <= 0) this.jump(r);
    }
    if (r.fall > 0) {
      r.fall -= dt;
      if (r.fall <= 0) { r.stun = 0.4; r.y = 0; r.vy = 0; r.fallFrom = null; }
      return;
    }
    if (r.trapped > 0) { r.trapped += dt; return; }
    const target = r.stuck > 0 ? 3.2 : this.runSpeed() * (r.tow > 0 ? 1.2 : 1) * (this.onBoost(r) ? 1.18 : 1) * (r.boost > 0 ? 1.35 : 1) * (r.launch > 0 ? 1.6 : 1) * (r.mob > 0 ? 0.6 : 1);
    if (r.hold > 0) r.speed = 0;
    else {
      if (r.pending !== null) { r.lane = r.pending; r.pending = null; }
      if (r.stun > 0) r.speed = Math.max(r.speed - 30 * dt, 3);
      else r.speed += (target * (r.grabbedBy >= 0 ? 0.55 : 1) - r.speed) * Math.min(1, dt * 2.2);
    }
    // holding someone: you're pulled along just behind them, both slowed
    if (r.grabbing >= 0) {
      const o = this.runners[r.grabbing];
      r.grabT -= dt;
      if (r.grabT <= 0 || o.out || o.fall > 0 || o.trapped > 0 || o.sec !== r.sec || r.hold > 0) this.releaseGrab(r);
      else {
        r.lane = o.lane;
        r.speed = o.speed;
        r.d = Math.max(r.d, o.d - 0.75);
        if (r.d > o.d - 0.7) r.d = o.d - 0.75;
      }
    }
    // jump arc
    if (r.y > 0 || r.vy > 0) {
      r.vy -= (r.floatT > 0 && r.vy < 0 ? 11 : 24) * dt;
      r.y = Math.max(0, r.y + r.vy * dt);
      if (r.y === 0) { r.vy = 0; r.jumps = 0; }
    }
    const before = r.d;
    const gb = groundY(this.course.sections[r.sec], r.d, r.lane);
    if ((r.climb ?? 0) > 0) {
      // climbing the drainpipe: stays at the wall until up
      r.climb = (r.climb ?? 0) - dt;
      if (r.climb <= 0) { r.climb = 0; r.speed = Math.max(r.speed, 6.5); }
      return;
    }
    if (this.zipping(r)) r.speed = Math.max(r.speed, 16);
    r.d += r.speed * dt;
    const s = this.course.sections[r.sec];
    // the roof under you changed height: step up a plank, drop off a higher roof (you're in the air and fall),
    // or run into the face of a higher building (you fall down the gap)
    {
      const ga = groundY(s, r.d, r.lane), ny = r.y + (gb - ga);
      if (ny < 0) {
        if (ny < -0.6) {
          const g = s.obs.find((o) => o.kind === "gap" && before < o.d + (o.len ?? 4) + 0.5 && r.d >= o.d + (o.len ?? 4) - 0.5);
          if (-ny <= 2.3 && g) {
            // a wall up to about 2 m: grab the drainpipe and climb up
            r.d = g.d + (g.len ?? 4) + 0.15; r.y = 0; r.vy = 0; r.climbH = -ny; r.climb = 0.35 + 0.18 * -ny; r.speed = 4;
            r.anim = { k: "climb", t: this.t };
            r.ev = { t: this.t, text: "Climb!" };
            return;
          }
          if (r.shield > 0) { r.shield = 0; r.y = 0; r.vy = 6; }
          else { r.speed *= 0.5; this.dropOff(r, "hit the wall", g ? g.d + (g.len ?? 4) + 0.5 : r.d); return; }
        } else r.y = 0;
      } else if (ny > 0 && ny < 0.3 && r.vy <= 0 && s.obs.some((o) => o.ramp && r.d >= o.d - 0.3 && r.d < o.d + (o.len ?? 4) + 0.3)) {
        // running down a ramp: your feet stay on it (without this every step down would be a tiny fall)
        r.y = 0;
      } else r.y = ny;
    }
    this.course.ensure(this.S(r));
    // goo and ice patches dropped by other runners
    for (const h of this.hazards) {
      if (h.sec !== r.sec || (h.lane !== null && h.lane !== r.lane) || r.y > 0.3) continue;
      if (h.by === r.id && this.t - h.born < 1.5) continue;
      // crumbs and puddles were thrown forward: they never get your duo partner
      if ((h.kind === "crumbs" || h.kind === "puddle") && h.by !== r.id && r.team >= 0 && this.runners[h.by].team === r.team) continue;
      // only while actually crossing it, and each patch gets a runner once
      if (!(r.d > h.d && before < h.d + h.len)) continue;
      if (h.hit?.includes(r.id)) continue;
      if (h.kind === "crumbs") {
        if (h.by === r.id && r.mob <= 0) { (h.hit ??= []).push(r.id); if (r.shield > 0) { r.shield = 0; continue; } this.mobbed(r); }
        continue;
      }
      if (h.kind === "puddle") {
        if (r.slip > 0) continue;
        (h.hit ??= []).push(r.id);
        if (r.shield > 0) { r.shield = 0; continue; }
        r.slip = 0.7; r.slide = 0; r.anim = { k: "slip", t: this.t }; r.ev = { t: this.t, text: "Splash! Slipping!" };
        continue;
      }
      if (h.kind === "goo" && r.stuck <= 0) {
        if (r.shield > 0) { r.shield = 0; continue; }
        r.stuck = 1.4; r.speed = Math.min(r.speed, 3); r.anim = { k: "stuck", t: this.t }; r.ev = { t: this.t, text: "Stuck in goo!" };
      }
      if (h.kind === "ice" && r.slip <= 0) {
        if (r.shield > 0) { r.shield = 0; continue; }
        r.slip = 1.1; r.slide = 0; r.anim = { k: "slip", t: this.t }; r.ev = { t: this.t, text: "Slipping!" };
      }
    }
    // the speed strip's floor: crumbling tiles
    if (s.tiles && r.lane === s.stripLane && this.onStrip(r) && r.y < 0.2) {
      const tile = s.tiles.find((t) => r.d >= t.d && r.d < t.d + 2.4);
      if (tile) {
        // through the hole into the building: you climb back out beside the strip at the same distance (never further
        // on: falling must cost), in the middle lane or, off a middle strip, the lane on the side you're nearer
        if (tile.state === 2) {
          this.dropOff(r, "fell through the floor", r.d);
          r.lane = r.lane !== 0 ? 0 : r.x < 0 ? -1 : 1; r.x = r.lane * LANE_W; r.pending = null;
          return;
        }
        if (tile.crumble && tile.state === 0) { tile.state = 1; tile.at = this.t; }
      }
    }
    // obstacles crossed this step
    for (const ob of s.obs) {
      if (ob.kind === "gap") {
        if (!ob.ramp && r.d > ob.d && r.d < ob.d + (ob.len ?? 4) && r.y < 0.25 && !(ob.plank && r.lane === ob.skin) && !(ob.zip && r.lane !== 0)) {
          if (r.shield > 0) { r.shield = 0; r.vy = 8; continue; }
          this.dropOff(r, "fell down the gap", ob.d + (ob.len ?? 4) + 0.5);
          return;
        }
        continue;
      }
      if (ob.kind === "swing") {
        if (!(before < ob.d && r.d >= ob.d) || ob.taken?.[r.id]) continue;
        if (Math.abs(swingX(ob, this.t) - r.x) > 0.8 || r.slide > 0 || r.y > 1.7) continue;
        (ob.taken ??= [])[r.id] = true;
        if (r.shield > 0) { r.shield = 0; continue; }
        r.d = ob.d - 0.6;
        this.knockDown(r, 1.1);
        r.ev = { t: this.t, text: "Hit by the wrecking ball!" };
        continue;
      }
      if (ob.kind === "skylight") {
        if (ob.lane !== r.lane || !(before < ob.d && r.d >= ob.d) || r.y > 0.3 || ob.taken?.[r.id]) continue;
        (ob.taken ??= [])[r.id] = true;
        if (r.slide > 0) { r.boost = Math.max(r.boost, 1.3); r.ev = { t: this.t, text: "Glass slide!" }; r.anim = { k: "glass", t: this.t }; }
        else if (r.shield <= 0) { r.slip = 0.6; r.slide = 0; r.anim = { k: "slip", t: this.t }; r.ev = { t: this.t, text: "Slipped on the glass!" }; }
        continue;
      }
      if (ob.kind === "pallet") {
        if (!(before < ob.d && r.d >= ob.d) || ob.taken?.[r.id]) continue;
        if (Math.abs(palletX(ob, this.t) - r.x) > PALLET_HALF + 0.15 || r.y > 0.85) continue;
        (ob.taken ??= [])[r.id] = true;
        if (r.shield > 0) { r.shield = 0; continue; }
        r.d = ob.d - 0.7; this.knockDown(r, 1.1);
        r.ev = { t: this.t, text: "Flattened by the pallet!" };
        continue;
      }
      if (ob.kind === "drum" && ob.lane === r.lane) {
        // the rolling drum (once per drum), then the tipped rack itself
        const cyc = Math.floor((this.t + ob.d * 0.53) / ROLL_P), dd = drumD(ob, this.t);
        if (r.y < 0.8 && Math.abs(dd - r.d) < 0.65 && rollPhase(ob, this.t) > 0.04 && ob.hitRoll?.[r.id] !== cyc) {
          (ob.hitRoll ??= {})[r.id] = cyc;
          if (r.shield > 0) { r.shield = 0; continue; }
          this.knockDown(r, 1.1);
          r.ev = { t: this.t, text: "Bowled over by a drum!" };
          continue;
        }
      }
      if (ob.kind === "turbine" && r.lane !== 0) {
        if (!(before < ob.d && r.d >= ob.d) || !turbAcross(ob, this.t) || r.y > 0.65 || ob.taken?.[r.id]) continue;
        (ob.taken ??= [])[r.id] = true;
        if (r.shield > 0) { r.shield = 0; continue; }
        this.knockDown(r, 1.0);
        r.ev = { t: this.t, text: "Tripped by the turbine!" };
        continue;
      }
      // you hit it only if your body is really over its lane: a lane change mid-air takes ~0.2 s to carry you across,
      // so switching into a lane right at an obstacle doesn't count until you're actually there
      if (ob.lane !== r.lane || Math.abs(r.x - ob.lane * LANE_W) > LANE_W * 0.6 || !(before < ob.d && r.d >= ob.d)) continue;
      if (ob.kind === "turbine") {
        // the housing itself
        if (r.y > 1.3 || ob.taken?.[r.id]) continue;
        (ob.taken ??= [])[r.id] = true;
        if (r.shield > 0) { r.shield = 0; continue; }
        r.d = ob.d - 0.7; this.knockDown(r, 1.2);
        r.ev = { t: this.t, text: "Crashed into the turbine!" };
        continue;
      }
      if (ob.kind === "drum") {
        if (r.y > 1.9 || ob.taken?.[r.id]) continue;
        (ob.taken ??= [])[r.id] = true;
        if (r.shield > 0) { r.shield = 0; continue; }
        r.d = ob.d - 0.8; this.knockDown(r, 1.2);
        r.ev = { t: this.t, text: "Crashed into the drums!" };
        continue;
      }
      if (ob.kind === "billboard") {
        if (!boardBlocks(ob, this.t) || r.slide > 0 || ob.taken?.[r.id]) continue;
        (ob.taken ??= [])[r.id] = true;
        if (r.shield > 0) { r.shield = 0; continue; }
        r.d = ob.d - 0.6; this.knockDown(r, 1.2);
        r.ev = { t: this.t, text: "Smacked by the billboard!" };
        continue;
      }
      if (ob.kind === "vent") {
        if (!ventActive(ob, this.t) || r.y > 0.5 || ob.taken?.[r.id]) continue;
        (ob.taken ??= [])[r.id] = true;
        if (r.shield > 0) { r.shield = 0; continue; }
        r.vy = 6.5; r.y = Math.max(r.y, 0.05); r.stun = 0.55; r.speed *= 0.6; r.push = this.rnd() < 0.5 ? -1 : 1;
        r.anim = { k: "bumped", t: this.t };
        r.ev = { t: this.t, text: "Steam blast!" };
        continue;
      }
      if (ob.kind === "hatch" || ob.kind === "net") {
        // someone is already stuck in it: you pull them out on your way through instead of getting caught
        const stuck = this.runners.find((o) => o !== r && o.trapped > 0 && o.sec === r.sec && o.lane === r.lane && Math.abs(o.d - ob.d) < 0.6);
        if (stuck) { (ob.taken ??= [])[r.id] = true; if (!(r.bot && this.rnd() < 0.5 - r.skill * 0.3)) this.free(stuck, r); continue; }
      }
      if (ob.kind === "hatch") {
        if (r.y > 0.3 || ob.taken?.[r.id]) continue;
        (ob.taken ??= [])[r.id] = true;
        if (r.shield > 0) { r.shield = 0; r.vy = 7; continue; }
        r.trapped = 0.001; r.trapKind = "hatch"; r.wriggle = 0; r.d = ob.d; r.speed = 0; r.slide = 0;
        r.ev = { t: this.t, text: "Fell into a roof hatch!" };
        this.log(`${r.name} fell into a hatch`, r.color);
        return;
      }
      if (ob.kind === "coin") { if (!ob.taken) ob.taken = []; if (!ob.taken[r.id] && r.y < 1.6) { ob.taken[r.id] = true; r.coins++; } continue; }
      if (ob.kind === "box") { if (!ob.taken) ob.taken = []; if (!ob.taken[r.id] && !r.power) { ob.taken[r.id] = true; r.power = this.itemFor(ob, r); } continue; }
      const hit =
        ob.kind === "block" ? r.y < 1.25 :
        ob.kind === "low" ? r.y < 0.55 :
        ob.kind === "high" ? r.slide <= 0 :
        ob.kind === "net" ? r.slide <= 0 : false;
      if (!hit) continue;
      if (!ob.taken) ob.taken = [];
      if (ob.taken[r.id]) continue;
      ob.taken[r.id] = true;
      if (r.shield > 0) { r.shield = 0; this.log(`${r.name}'s shield took a hit`, r.color); continue; }
      if (ob.kind === "net") {
        r.trapped = 0.001; r.trapKind = "net"; r.wriggle = 0; r.d = ob.d; r.speed = 0;
        r.ev = { t: this.t, text: "Trapped in the laundry!" };
        this.log(`${r.name} is trapped`, r.color);
        return;
      }
      if (ob.kind === "block" || ob.kind === "high") {
        // ran into it: knocked flat on your back just short of it, then up and round it
        r.d = ob.d - 1.0;
        this.knockDown(r, ob.kind === "block" ? 1.3 : 1.1);
        if (ob.kind === "block") {
          const freeL = [r.lane - 1, r.lane + 1].filter((l) => l >= -1 && l <= 1 && !s.obs.some((o) => o.kind === "block" && o.lane === l && Math.abs(o.d - ob.d) < 1));
          r.pending = freeL.length ? freeL[Math.floor(this.rnd() * freeL.length)] : null;
        }
      } else {
        r.stun = 0.5;
        r.speed *= 0.6;
        r.anim = { k: "trip", t: this.t };
      }
      r.ev = { t: this.t, text: ob.kind === "low" ? "Tripped!" : "Crashed!" };
      return;
    }
    // corner: like Temple Run, a snap, not a curve. Everyone runs straight into the corner square; a runner who has
    // turned swings 90° on the spot where their own lane of the new road crosses, so they come out in the same lane
    if (r.d > s.len) r.straight = true;
    if (r.straight) {
      if (r.turned && r.hold <= 0 && r.d >= this.turnAt(r, s)) { this.cutCorner(r); return; }
      // still haven't turned: running straight across the corner square into the wall
      if (r.hold <= 0 && r.d >= s.len + CORNER - 1.1) {
        r.d = s.len + CORNER - 1.1;
        this.knockDown(r, 1.3);
        r.ev = { t: this.t, text: `Missed the turn, go ${s.turn === "L" ? "left" : "right"}!` };
        // bots and players both get up facing the right way
        r.turned = true;
        r.pending = null;
      }
      return;
    }
    if (r.d >= s.len + CORNER) {
      r.d -= s.len + CORNER;
      r.sec++;
      r.turned = false;
    }
  }
  /** How far before a corner a swipe that way counts as the turn (about 1.7 s of running, at least 16 m). */
  turnWindow(r: Runner) {
    return Math.max(16, r.speed * 1.7);
  }
  /**
   * How far along the section a turning runner swings round: about the middle of the corner square for every lane
   * (only slightly staggered by lane), so the far lane doesn't run deep into the square before turning. You keep your
   * lane (cutCorner), coming out on your own side of the new road and settling into it.
   */
  turnAt(r: Runner, s: Section) {
    const c = s.len + CORNER / 2;
    return s.turn === "R" ? c - r.x * 0.4 : c + r.x * 0.4;
  }
  /** On the speed strip of this section (its lane, between its ends)? */
  onStrip(r: Runner) {
    const s = this.course.sections[r.sec];
    return s.stripLane !== undefined && r.lane === s.stripLane && r.d >= s.stripA! && r.d < s.stripB!;
  }
  private onBoost(r: Runner) {
    return !r.out && this.onStrip(r);
  }
  /** Hanging on a zipline right now? */
  zipping(r: Runner) {
    return !r.out && r.fall <= 0 && r.lane !== 0 && !!zipAt(this.course.sections[r.sec], r.d);
  }
  /** Hops: looks a little ahead in its lane and dodges, with mistakes that depend on its skill. */
  private botThink(r: Runner, dt: number) {
    if (r.trapped > 0) { if (this.rnd() < dt * (2 + r.skill * 6)) this.struggle(r); return; }
    if (r.pushedBy >= 0) { if (this.rnd() < dt * (0.6 + r.skill * 2.6)) this.counter(r); return; }
    if (r.grabbedBy >= 0) { if (this.rnd() < dt * (3 + r.skill * 6)) this.breakFree(r); return; }
    if (r.grabbing >= 0) { if (this.rnd() < dt * 0.4) this.releaseGrab(r); return; }
    if (r.fall > 0 || r.hold > 0 || r.stun > 0.3) return;
    if (this.t > 8 && this.rnd() < dt * 0.6 * (1.1 - r.skill)) { const o = this.pushReach(r); if (o) this.push(r); }
    if (r.team >= 0 && this.rnd() < dt * 0.8) { const m = this.boostReach(r); if (m) this.boostMate(m === r ? r : r); }
    const s = this.course.sections[r.sec];
    if (!r.turned && r.d > s.len - 5 && this.rnd() < dt * (5 + r.skill * 12)) { if (this.rnd() < 0.02 + (1 - r.skill) * 0.08) r.turned = false; else r.turned = true; }
    if (r.power && this.rnd() < dt * 0.25) {
      if (DROPS.includes(r.power)) {
        // drop it when someone is close behind
        const behind = this.runners.some((o) => o !== r && !o.out && o.sec === r.sec && r.d - o.d > 2 && r.d - o.d < 14);
        if (behind || this.rnd() < dt * 0.3) this.usePower(r, null);
      } else if (THROWS.includes(r.power)) {
        if (this.throwTarget(r, r.power) && this.rnd() < 0.5 + r.skill * 0.5) this.usePower(r, null);
      } else {
        const t = this.giveTarget(r);
        this.usePower(r, t && (t.trapped > 0 || (r.power === "shield" && this.rnd() < 0.3 + r.skill * 0.2)) ? t : null);
      }
    }
    // something thrown is landing on me: step aside
    for (const th of this.throws) {
      if (th.sec !== r.sec || th.lane !== r.lane || th.by === r.id) continue;
      if (this.t - th.t0 > 0.35 && Math.abs(th.d - (r.d + r.speed * (th.t1 - this.t))) < 2.2 && this.rnd() < dt * (0.4 + r.skill * 1.1)) {
        if (r.lane < 1 && this.rnd() < 0.5) this.right(r); else if (r.lane > -1) this.left(r); else this.right(r);
        break;
      }
    }
    const look = 5 + r.skill * 8;
    // broken tiles on the speed strip and goo/ice just ahead: jump them
    if (r.y <= 0.01 && this.rnd() < 0.5 + r.skill * 0.5) {
      const holeAhead = s.tiles && r.lane === s.stripLane && s.tiles.some((t) => t.state > 0 && t.d - r.d > 0.3 && t.d - r.d < 2.2 + r.speed * 0.05);
      const hz = this.hazards.some((h) => h.sec === r.sec && h.by !== r.id && (h.lane === null || h.lane === r.lane) && h.d - r.d > 0.3 && h.d - r.d < 2.4);
      if (holeAhead || hz) this.jump(r);
    }
    const ahead = s.obs.filter((o) => o.d > r.d && o.d - r.d < look);
    const blocked = (lane: number) => ahead.some((o) => (o.lane === lane && (o.kind === "block" || o.kind === "net" || o.kind === "high" || o.kind === "low" || o.kind === "hatch" || o.kind === "drum" || o.kind === "turbine")));
    for (const o of ahead) {
      if (o.kind === "gap" && o.zip) {
        // zipline: be in an outer lane by the edge (never jump it)
        if (r.lane === 0 && o.d - r.d < 16) { if (!blocked(-1) && (r.id % 2 === 0 || blocked(1))) this.left(r); else this.right(r); }
        continue;
      }
      if (o.kind === "skylight") {
        if (o.lane === r.lane && o.d - r.d < 2.5 + r.speed * 0.05 && o.d > r.d && this.rnd() < dt * (3 + r.skill * 10)) this.slide(r);
        continue;
      }
      if (o.kind === "gap") {
        if (o.ramp || (o.plank && o.skin === r.lane)) continue;
        const dist = o.d - r.d;
        // a step up too high to jump: get onto the plank
        if ((o.rise ?? 0) > 0.9 && o.plank && o.skin !== undefined) {
          if (r.skill > 0.25 || this.rnd() < 0.5) { if (o.skin < r.lane) this.left(r); else this.right(r); continue; }
        }
        if (dist < 2.2 + r.speed * 0.06 && this.rnd() < 0.6 + r.skill * 0.4) this.jump(r);
        continue;
      }
      if (o.kind === "swing") {
        const dist = o.d - r.d;
        if (dist < 2.6 && Math.abs(swingX(o, this.t + dist / Math.max(1, r.speed)) - r.x) < 1.2 && this.rnd() < dt * (3 + r.skill * 12)) this.slide(r);
        continue;
      }
      if (o.kind === "pallet") {
        const dist = o.d - r.d;
        if (dist < 2.3 + r.speed * 0.05 && Math.abs(palletX(o, this.t + dist / Math.max(1, r.speed)) - r.x) < 1.8 && this.rnd() < dt * (3 + r.skill * 12)) this.jump(r);
        continue;
      }
      if (o.kind === "turbine" && r.lane !== 0) {
        const dist = o.d - r.d;
        if (dist < 2.3 + r.speed * 0.05 && this.rnd() < dt * (3 + r.skill * 12)) this.jump(r);
        continue;
      }
      if (o.lane !== r.lane) continue;
      const dist = o.d - r.d;
      if (o.kind === "billboard") {
        // shut (or shutting) when I get there: slide under it
        if (dist < 2.6 + r.speed * 0.05 && boardBlocks(o, this.t + dist / Math.max(1, r.speed)) && this.rnd() < dt * (3 + r.skill * 12)) this.slide(r);
        continue;
      }
      if (o.kind === "drum") {
        // a drum rolling at me: jump it; the rack: get out of the lane
        const dd = drumD(o, this.t) - r.d;
        if (dd > 0 && dd < 3.2 + r.speed * 0.09 && this.rnd() < dt * (5 + r.skill * 16)) this.jump(r);
      }
      if (o.kind === "vent") {
        if (dist < 2.4 + r.speed * 0.05 && ventActive(o, this.t + dist / Math.max(1, r.speed)) && this.rnd() < dt * (3 + r.skill * 12)) this.jump(r);
        continue;
      }
      if (o.kind === "hatch" && dist < 2.4 + r.speed * 0.05 && this.rnd() < dt * (3 + r.skill * 12)) { this.jump(r); continue; }
      const react = dist < 3 + r.skill * 4 && this.rnd() < dt * (4 + r.skill * 14);
      if (!react) continue;
      if (this.rnd() > 0.55 + r.skill * 0.45) continue; // a miss
      if (o.kind === "low" && dist < 3.2) { this.jump(r); continue; }
      if ((o.kind === "high" || o.kind === "net") && dist < 3.2) { this.slide(r); continue; }
      if (o.kind === "block" || o.kind === "net" || o.kind === "high" || o.kind === "low" || o.kind === "drum" || o.kind === "turbine") {
        const options = [r.lane - 1, r.lane + 1].filter((l) => l >= -1 && l <= 1 && !blocked(l));
        if (options.length) {
          const l = options[Math.floor(this.rnd() * options.length)];
          if (l < r.lane) this.left(r); else this.right(r);
        }
      }
    }
    // pick up coins / power boxes nearby, and sometimes bump a neighbour on purpose
    if (this.rnd() < dt * 0.6) {
      const want = ahead.find((o) => (o.kind === "box" && !r.power) || o.kind === "coin");
      if (want && want.lane !== r.lane && !blocked(want.lane)) {
        if (want.lane < r.lane) this.left(r); else this.right(r);
      }
    }
    if (this.t > 6 && this.rnd() < dt * 0.2 * (1.2 - r.skill)) {
      const n = this.runners.find((o) => o !== r && !o.out && o.sec === r.sec && Math.abs(o.d - r.d) < 0.9 && Math.abs(o.lane - r.lane) === 1);
      if (n) {
        if (n.lane < r.lane) this.left(r); else this.right(r);
      }
    }
    // before a speed strip: about half the bots go for it (one lane at a time, if that lane is clear)
    if (s.stripLane !== undefined && r.d > s.stripA! - 12 && r.d < s.stripA! - 2 && r.lane !== s.stripLane && r.id % 2 === 0 && this.rnd() < dt * 2) {
      const step = s.stripLane < r.lane ? -1 : 1;
      if (!blocked(r.lane + step)) { if (step < 0) this.left(r); else this.right(r); }
    }
  }
}
