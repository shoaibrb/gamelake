/**
 * Shadow stick fighter: 1v1, best of 3 rounds, health knockouts. Chains (punch, punch, straight),
 * launchers and air juggles, wall and ground bounces, block and parry, throws, and a chi meter for each
 * fighter's special. Poses are keyframed (hands and feet placed, knees and elbows solved by two-bone IK)
 * and lightly smoothed; a knockout turns the fighter into a real ragdoll (Verlet joints).
 * World units: the floor is y = FLOOR, the arena runs WALL_L..WALL_R.
 */

export const FLOOR = 600;
export const ARENA = 1700;
export const WALL_L = 70;
export const WALL_R = ARENA - 70;
const G = 2700;
export const STEP = 1 / 120;

export type Hair = "none" | "pony" | "long" | "buns" | "bob" | "mohawk" | "short" | "topknot";
export type Body = {
  h: number; chest: number; waist: number; hip: number; limb: number;
  female?: boolean; hood?: boolean; hair: Hair; headband?: boolean; beard?: boolean; tophat?: boolean;
};
export type SpecialKind = "rush" | "whirl" | "slam" | "teleport" | "palm" | "orb" | "cyclone" | "rising" | "vanish" | "sword" | "hat" | "snack" | "zen" | "volt";
export type Char = {
  name: string; tag: string; color: string; body: Body;
  speed: number; power: number; weight: number; special: SpecialKind; specialName: string;
  /** Chi a special costs (100 = one bar). */
  cost?: number;
};

export const CHARS: Char[] = [
  { name: "Kuro", tag: "Now you see him. Now you're hit.", color: "#8b7bff", body: { h: 1.04, chest: 15, waist: 11, hip: 13, limb: 0.95, hair: "short" }, speed: 1.04, power: 1, weight: 0.98, special: "vanish", specialName: "Vanishing Act" },
  { name: "Script", tag: "One draw. One cut. You kneel.", color: "#e9eef5", body: { h: 1.02, chest: 16, waist: 12, hip: 13, limb: 1, hair: "topknot" }, speed: 1.02, power: 1.05, weight: 1, special: "sword", specialName: "Iai Dash" },
  { name: "Trickster", tag: "His hat shrinks you. Run.", color: "#ffb703", body: { h: 0.98, chest: 14, waist: 11, hip: 13, limb: 0.92, hair: "short", tophat: true }, speed: 1.08, power: 0.95, weight: 0.92, special: "hat", specialName: "Hat Trick" },
  { name: "Samon", tag: "Hoodie up. Snacks heal everything.", color: "#ff8c42", body: { h: 1.05, chest: 21, waist: 20, hip: 17, limb: 1.2, hood: true, hair: "none" }, speed: 0.92, power: 1.12, weight: 1.2, special: "snack", specialName: "Snack Break", cost: 200 },
  { name: "Syla", tag: "Sits. Breathes. You wait.", color: "#53e0b5", body: { h: 0.97, chest: 14, waist: 10, hip: 14, limb: 0.9, female: true, hair: "long" }, speed: 1.04, power: 0.96, weight: 0.94, special: "zen", specialName: "Inner Peace" },
  { name: "Volt", tag: "Calls lightning. Keep moving.", color: "#38bdf8", body: { h: 1, chest: 16, waist: 12, hip: 13, limb: 1, hair: "mohawk" }, speed: 1.06, power: 1, weight: 1, special: "volt", specialName: "Thunder Call" },
  { name: "Kai", tag: "Hoodie up, hands fast", color: "#9be22e", body: { h: 1, chest: 15, waist: 12, hip: 13, limb: 1, hood: true, hair: "none" }, speed: 1.08, power: 1, weight: 1, special: "rush", specialName: "Dragon Rush" },
  { name: "Vex", tag: "Spinning kicks, long ponytail", color: "#c77dff", body: { h: 1, chest: 14, waist: 9, hip: 13, limb: 0.9, female: true, hair: "pony" }, speed: 1.1, power: 0.95, weight: 0.9, special: "whirl", specialName: "Whirlwind" },
  { name: "Nyx", tag: "Hooded, vanishes behind you", color: "#1fd1c1", body: { h: 0.97, chest: 14, waist: 10, hip: 13, limb: 0.92, female: true, hood: true, hair: "none" }, speed: 1.06, power: 0.95, weight: 0.92, special: "teleport", specialName: "Shadow Step" },
  { name: "Ronin", tag: "Headband, one perfect palm", color: "#ff3b4e", body: { h: 1.04, chest: 17, waist: 13, hip: 14, limb: 1.05, hair: "short", headband: true }, speed: 1, power: 1.08, weight: 1.05, special: "palm", specialName: "Thunder Palm" },
  { name: "Zara", tag: "Twin buns, throws chi", color: "#ffc93c", body: { h: 0.98, chest: 14, waist: 10, hip: 14, limb: 0.92, female: true, hair: "buns" }, speed: 1.02, power: 1, weight: 0.95, special: "orb", specialName: "Chi Orb" },
  { name: "Mako", tag: "Tall, mohawk, spins", color: "#4f8bff", body: { h: 1.1, chest: 17, waist: 13, hip: 14, limb: 1.05, hair: "mohawk" }, speed: 0.98, power: 1.05, weight: 1.08, special: "cyclone", specialName: "Cyclone" },
  { name: "Juno", tag: "Small, quick, rising fang", color: "#ff7ab6", body: { h: 0.9, chest: 13, waist: 10, hip: 13, limb: 0.88, female: true, hair: "bob" }, speed: 1.14, power: 0.92, weight: 0.85, special: "rising", specialName: "Rising Fang" },
];

/** up = jump. Every attack has its own button: punch, kick, launch, throw, special (block is held); run = hold to run. */
export type Input = { left: boolean; right: boolean; up: boolean; down: boolean; punch: boolean; kick: boolean; launch: boolean; throw: boolean; block: boolean; special: boolean; run: boolean };
export const NO_INPUT: Input = { left: false, right: false, up: false, down: false, punch: false, kick: false, launch: false, throw: false, block: false, special: false, run: false };

export type V = { x: number; y: number };
type Pt = { x: number; y: number; px: number; py: number };

export const HEAD = 0, NECK = 1, HIP = 2, BE = 3, BH = 4, FE = 5, FH = 6, BK = 7, BF = 8, FK = 9, FF = 10;
const BONES: [number, number, number][] = [
  [HEAD, NECK, 24], [NECK, HIP, 58], [NECK, BE, 29], [BE, BH, 29], [NECK, FE, 29], [FE, FH, 29],
  [HIP, BK, 35], [BK, BF, 35], [HIP, FK, 35], [FK, FF, 35],
];

// ---------------------------------------------------------------- poses
type Pose = { lean: number; dy: number; fh: [number, number]; bh: [number, number]; ff: [number, number]; bf: [number, number]; tilt: number; rot: number };
const STANCE: Pose = { lean: 0.14, dy: 7, fh: [26, -18], bh: [16, -8], ff: [21, 68], bf: [-19, 68], tilt: 0, rot: 0 };
const JUMP: Partial<Pose> = { lean: 0.05, dy: 0, ff: [16, 46], bf: [-14, 52], fh: [24, -22], bh: [-10, -4] };
const BLOCK: Partial<Pose> = { lean: -0.06, dy: 12, fh: [18, -30], bh: [22, -16] };
const CROUCH: Partial<Pose> = { lean: 0.34, dy: 32, fh: [26, -8], bh: [14, 2], ff: [27, 68], bf: [-25, 68] };
const CBLOCK: Partial<Pose> = { lean: 0.22, dy: 34, fh: [18, -24], bh: [22, -10], ff: [27, 68], bf: [-25, 68] };
const STUN: Partial<Pose> = { lean: -0.38, dy: 9, fh: [-6, -34], bh: [-24, -8], tilt: -0.4 };
const TUMBLE: Partial<Pose> = { lean: -0.2, dy: 0, fh: [-18, -40], bh: [-34, -6], ff: [30, 52], bf: [-18, 60], tilt: -0.5 };
const DOWN: Partial<Pose> = { lean: 0, dy: 0, fh: [-30, 6], bh: [-24, 18], ff: [10, 62], bf: [-6, 66], rot: -1.5 };
const WIN: Partial<Pose> = { lean: 0.02, dy: 2, fh: [18, -66], bh: [-14, 14], ff: [18, 68], bf: [-18, 68] };
const THROWING: Partial<Pose> = { lean: 0.2, dy: 10, fh: [44, -14], bh: [40, -2] };

type Key = [number, Partial<Pose>];
function mix(a: Pose, b: Partial<Pose>): Pose {
  return { ...a, ...b } as Pose;
}
function lerpPose(a: Pose, b: Pose, u: number): Pose {
  const l = (x: number, y: number) => x + (y - x) * u;
  const l2 = (x: [number, number], y: [number, number]): [number, number] => [l(x[0], y[0]), l(x[1], y[1])];
  return { lean: l(a.lean, b.lean), dy: l(a.dy, b.dy), fh: l2(a.fh, b.fh), bh: l2(a.bh, b.bh), ff: l2(a.ff, b.ff), bf: l2(a.bf, b.bf), tilt: l(a.tilt, b.tilt), rot: l(a.rot, b.rot) };
}
const ease = (u: number) => 1 - Math.pow(1 - u, 3);
function sample(base: Pose, keys: Key[], u: number): Pose {
  let prev = mix(base, keys[0][1]);
  let pt = keys[0][0];
  for (let i = 1; i < keys.length; i++) {
    const next = mix(base, keys[i][1]);
    if (u <= keys[i][0]) {
      const k = (u - pt) / Math.max(0.0001, keys[i][0] - pt);
      return lerpPose(prev, next, ease(Math.max(0, Math.min(1, k))));
    }
    prev = next;
    pt = keys[i][0];
  }
  return prev;
}

// ---------------------------------------------------------------- moves
type MoveId = "jab" | "jab2" | "straight" | "front" | "round" | "launch" | "upper" | "sweep" | "dash" | "airP" | "airK" | "spike" | "grab";
type ChainKey = "P" | "K" | "L" | "dK";
type Move = {
  id: MoveId; dur: number; a0: number; a1: number; dmg: number; stun: number; kb: [number, number];
  limb: number; r: number; keys: Key[]; air?: boolean; launch?: boolean; knock?: boolean; heavy?: boolean;
  wall?: boolean; spike?: boolean; travel?: number; chain?: Partial<Record<ChainKey, MoveId>>;
  flip?: boolean; low?: boolean; high?: boolean; grab?: boolean; word?: string;
};
const M: Record<MoveId, Move> = {
  jab: { id: "jab", dur: 0.25, a0: 0.07, a1: 0.13, dmg: 4, stun: 0.36, kb: [40, 0], limb: FH, r: 28, travel: 14, high: true,
    keys: [[0, {}], [0.2, { fh: [14, -20], lean: 0.1 }], [0.3, { fh: [62, -22], lean: 0.32 }], [0.52, { fh: [60, -22], lean: 0.32 }], [1, {}]],
    chain: { P: "jab2", K: "round", L: "launch", dK: "sweep" } },
  jab2: { id: "jab2", dur: 0.27, a0: 0.07, a1: 0.14, dmg: 5, stun: 0.38, kb: [50, 0], limb: BH, r: 28, travel: 18, high: true,
    keys: [[0, {}], [0.18, { bh: [2, -12] }], [0.3, { bh: [64, -20], lean: 0.38, ff: [28, 68] }], [0.52, { bh: [62, -20], lean: 0.38, ff: [28, 68] }], [1, {}]],
    chain: { P: "straight", K: "round", L: "launch", dK: "sweep" } },
  straight: { id: "straight", dur: 0.4, a0: 0.12, a1: 0.2, dmg: 8, stun: 0.55, kb: [120, 0], limb: FH, r: 30, heavy: true, travel: 30, high: true,
    keys: [[0, {}], [0.24, { fh: [-2, -14], lean: 0.02, dy: 12 }], [0.34, { fh: [74, -18], lean: 0.48, ff: [38, 68], bf: [-28, 68] }], [0.56, { fh: [72, -18], lean: 0.48, ff: [38, 68], bf: [-28, 68] }], [1, {}]],
    chain: { P: "upper", K: "round", L: "launch" }, word: "SMASH" },
  front: { id: "front", dur: 0.34, a0: 0.1, a1: 0.18, dmg: 7, stun: 0.42, kb: [120, 0], limb: FF, r: 30, travel: 16,
    keys: [[0, {}], [0.25, { ff: [22, 38], lean: -0.04 }], [0.36, { ff: [78, 6], lean: -0.22 }], [0.56, { ff: [76, 8], lean: -0.22 }], [1, {}]],
    chain: { K: "round", P: "jab", L: "launch", dK: "sweep" } },
  round: { id: "round", dur: 0.52, a0: 0.17, a1: 0.27, dmg: 11, stun: 0.6, kb: [560, -220], limb: FF, r: 36, travel: 24, high: true, heavy: true, wall: true, flip: true,
    keys: [[0, {}], [0.3, { ff: [10, 30], lean: -0.1 }], [0.38, { ff: [82, -34], lean: -0.5 }], [0.56, { ff: [78, -30], lean: -0.5 }], [1, {}]], word: "CRACK" },
  launch: { id: "launch", dur: 0.5, a0: 0.12, a1: 0.24, dmg: 8, stun: 0.9, kb: [60, -1050], limb: FF, r: 34, launch: true, travel: 34,
    keys: [[0, {}], [0.22, { ff: [20, 40], dy: 14 }], [0.34, { ff: [70, -40], lean: -0.5 }], [0.56, { ff: [62, -50], lean: -0.52 }], [1, {}]], word: "LAUNCH" },
  upper: { id: "upper", dur: 0.44, a0: 0.1, a1: 0.22, dmg: 9, stun: 0.9, kb: [50, -980], limb: FH, r: 32, launch: true, travel: 30,
    keys: [[0, {}], [0.2, { fh: [26, 12], dy: 22, lean: 0.32 }], [0.34, { fh: [54, -58], lean: -0.1, dy: -6 }], [0.58, { fh: [46, -70], lean: -0.16 }], [1, {}]], word: "UPPERCUT" },
  sweep: { id: "sweep", dur: 0.5, a0: 0.14, a1: 0.24, dmg: 7, stun: 0.6, kb: [140, -260], limb: FF, r: 30, knock: true, low: true,
    keys: [[0, {}], [0.25, { dy: 30, ff: [8, 68], bf: [-30, 66], lean: 0.42 }], [0.38, { dy: 34, ff: [86, 66], lean: 0.52, bh: [-12, 22] }], [0.62, { dy: 34, ff: [84, 66], lean: 0.52 }], [1, {}]] },
  dash: { id: "dash", dur: 0.44, a0: 0.15, a1: 0.25, dmg: 8, stun: 0.5, kb: [400, -120], limb: FH, r: 26, heavy: true, travel: 210,
    keys: [[0, {}], [0.2, { fh: [0, -12], lean: 0.6, dy: 14 }], [0.36, { fh: [76, -16], lean: 0.6, ff: [42, 68], bf: [-40, 66] }], [0.6, { fh: [74, -16], lean: 0.55 }], [1, {}]], chain: { K: "round", L: "launch" } },
  grab: { id: "grab", dur: 0.42, a0: 0.07, a1: 0.18, dmg: 0, stun: 0, kb: [0, 0], limb: FH, r: 36, grab: true,
    keys: [[0, {}], [0.3, { fh: [58, -14], bh: [52, -4], lean: 0.32, ff: [30, 68] }], [0.6, { fh: [58, -14], bh: [52, -4], lean: 0.32, ff: [30, 68] }], [1, {}]] },
  airP: { id: "airP", dur: 0.28, a0: 0.06, a1: 0.16, dmg: 5, stun: 0.5, kb: [90, -480], limb: FH, r: 32, air: true,
    keys: [[0, JUMP], [0.24, { ...JUMP, fh: [62, -8] }], [0.52, { ...JUMP, fh: [60, -6] }], [1, JUMP]], chain: { P: "airK", K: "airK", dK: "spike" } },
  airK: { id: "airK", dur: 0.36, a0: 0.08, a1: 0.22, dmg: 7, stun: 0.55, kb: [140, -420], limb: FF, r: 34, air: true,
    keys: [[0, JUMP], [0.24, { ...JUMP, ff: [70, 26], bf: [-12, 40], lean: -0.22 }], [0.56, { ...JUMP, ff: [68, 26], bf: [-12, 40], lean: -0.22 }], [1, JUMP]], chain: { K: "spike", dK: "spike", P: "spike" } },
  spike: { id: "spike", dur: 0.42, a0: 0.1, a1: 0.26, dmg: 9, stun: 0.8, kb: [160, 1050], limb: FF, r: 36, air: true, spike: true, heavy: true,
    keys: [[0, JUMP], [0.25, { ...JUMP, ff: [44, 72], lean: 0.25, fh: [10, -40] }], [0.6, { ...JUMP, ff: [44, 72], lean: 0.25, fh: [10, -40] }], [1, JUMP]], word: "SPIKE" },
};

export type State = "idle" | "walk" | "crouch" | "jump" | "atk" | "stun" | "air" | "down" | "getup" | "block" | "cblock" | "bstun" | "throw" | "thrown" | "hold" | "held" | "roll" | "run" | "wall" | "kneel" | "sit" | "ko" | "win" | "lose";

export class Fighter {
  x: number;
  y: number;
  vx = 0;
  vy = 0;
  face: 1 | -1;
  ground = true;
  hp = 100;
  chi = 0;
  state: State = "idle";
  st = 0;
  move: Move | null = null;
  mt = 0;
  hitCount = 0;
  hitT = 0;
  hitDone = false;
  buffered: { k: string; t: number } | null = null;
  juggles = 0;
  wallB = false;
  groundB = false;
  otg = false;
  /** 1 = visible; Kuro fades out. */
  alpha = 1;
  /** Drawn only above the floor (rising out of the ground). */
  clipFloor = false;
  sword = false;
  burger = false;
  hatOn = true;
  shrinkT = 0;
  shrinkK = 1;
  dizzy = 0;
  ragT = 0;
  homeX = 0;
  running = 0;
  tap = { dir: 0, t: -9 };
  airSpin = 0;
  wallDir = 1;
  healFrom = 0;
  throwDir = -1;
  holdHits = 0;
  kneeT = 0;
  rollDir = 1;
  invul = 0;
  flash = 0;
  combo = 0;
  comboDmg = 0;
  comboT = 0;
  blockPress = -9;
  lowGuard = false;
  walkPh = 0;
  idlePh = 0;
  spin = 0;
  flipT = -1;
  pts: Pt[] = [];
  hair: Pt[][] = [];
  trail: V[] = [];
  ghosts: { pts: V[]; t: number }[] = [];
  special: { kind: SpecialKind; t: number; phase: number } | null = null;
  prev: Input = NO_INPUT;
  pressedAt = { punch: -9, kick: -9 };
  wins = 0;
  constructor(public idx: number, public ch: Char, x: number) {
    this.x = x;
    this.face = idx === 0 ? 1 : -1;
    this.y = this.standY();
    const tg = this.targets(0);
    this.pts = tg.map((p) => ({ x: p.x, y: p.y, px: p.x, py: p.y }));
    this.hair = this.makeHair();
  }
  get s() {
    return this.ch.body.h * this.shrinkK;
  }
  get cost() {
    return this.ch.cost ?? 100;
  }
  standY() {
    return FLOOR - 68 * this.s;
  }
  reset(x: number, face: 1 | -1) {
    this.x = x;
    this.y = this.standY();
    this.vx = this.vy = 0;
    this.face = face;
    this.ground = true;
    this.hp = 100;
    this.state = "idle";
    this.st = 0;
    this.move = null;
    this.special = null;
    this.juggles = 0;
    this.combo = 0;
    this.invul = 0;
    this.flash = 0;
    this.spin = 0;
    this.flipT = -1;
    this.alpha = 1;
    this.clipFloor = false;
    this.sword = false;
    this.burger = false;
    this.hatOn = true;
    this.shrinkT = 0;
    this.shrinkK = 1;
    this.dizzy = 0;
    this.ragT = 0;
    this.running = 0;
    this.airSpin = 0;
    this.otg = false;
    this.trail = [];
    this.ghosts = [];
    this.prev = NO_INPUT;
    const tg = this.targets(0);
    this.pts = tg.map((p) => ({ x: p.x, y: p.y, px: p.x, py: p.y }));
    this.hair = this.makeHair();
  }
  makeHair(): Pt[][] {
    const b = this.ch.body;
    const h = this.pts[HEAD] ?? { x: this.x, y: this.y - 100 };
    const chain = (n: number) => Array.from({ length: n }, (_, i) => ({ x: h.x - this.face * i * 8, y: h.y + i * 4, px: h.x - this.face * i * 8, py: h.y + i * 4 }));
    const out: Pt[][] = [];
    if (b.hair === "pony") out.push(chain(7));
    if (b.hair === "long") out.push(chain(6));
    if (b.headband) out.push(chain(6), chain(5));
    return out;
  }

  /** Where every joint should be this frame, from the state, the move's keyframes and IK. */
  targets(time: number): V[] {
    const s = this.s;
    let p: Pose = STANCE;
    const st = this.state;
    const b = Math.sin(this.idlePh * 5);
    if (st === "idle") p = mix(STANCE, { dy: STANCE.dy + b * 2.5, fh: [26, -18 + b * 2], bh: [16, -8 + Math.sin(this.idlePh * 5 + 1) * 2] });
    else if (st === "walk") {
      const a = Math.sin(this.walkPh);
      const lift1 = Math.max(0, Math.cos(this.walkPh)) * 9;
      const lift2 = Math.max(0, -Math.cos(this.walkPh)) * 9;
      p = mix(STANCE, { ff: [21 + a * 14, 68 - lift1], bf: [-19 - a * 14, 68 - lift2], dy: 8 + Math.abs(a) * 2 });
    } else if (st === "jump") p = mix(STANCE, { ...JUMP, rot: this.airSpin > 0 ? -this.airSpin : 0 });
    else if (st === "crouch") p = mix(STANCE, CROUCH);
    else if (st === "cblock" || (st === "bstun" && this.lowGuard)) p = mix(STANCE, CBLOCK);
    else if (st === "block" || st === "bstun") p = mix(STANCE, BLOCK);
    else if (st === "stun") p = mix(STANCE, STUN);
    else if (st === "air" || st === "thrown") p = mix(STANCE, { ...TUMBLE, rot: this.spin });
    else if (st === "down") p = mix(STANCE, DOWN);
    else if (st === "getup") p = lerpPose(mix(STANCE, DOWN), STANCE, ease(Math.min(1, this.st / 0.32)));
    else if (st === "throw") p = mix(STANCE, THROWING);
    else if (st === "hold") p = mix(STANCE, { lean: 0.38, dy: 12, fh: [34, 26], bh: [28, 34], ff: this.kneeT > 0 ? [36, 28] : [26, 68], bf: [-26, 68] });
    else if (st === "held") p = mix(STANCE, { lean: 1.15, dy: 22, fh: [-6 + Math.sin(time * 30) * 8, 44], bh: [-22, 34 + Math.cos(time * 28) * 8], ff: [14, 68], bf: [-30, 68], tilt: 0.4 });
    else if (st === "run") {
      const a = Math.sin(this.walkPh);
      p = mix(STANCE, { lean: 0.42, dy: 10, ff: [26 + a * 26, 68 - Math.max(0, Math.cos(this.walkPh)) * 16], bf: [-24 - a * 26, 68 - Math.max(0, -Math.cos(this.walkPh)) * 16], fh: [10 - a * 24, 4], bh: [-6 + a * 24, 6] });
    } else if (st === "wall") p = mix(STANCE, { lean: -0.2, dy: 0, ff: [40, 20 + Math.sin(this.st * 40) * 10], bf: [30, 50 - Math.sin(this.st * 40) * 10], fh: [-20, -20], bh: [-30, 0] });
    else if (st === "kneel") p = lerpPose(mix(STANCE, STUN), mix(STANCE, { lean: 0.75, dy: 40, ff: [26, 68], bf: [-28, 66], fh: [8, 46], bh: [-4, 50], tilt: 0.5 }), ease(Math.min(1, this.st / 0.9)));
    else if (st === "sit") p = mix(STANCE, { lean: 0.05, dy: 52, ff: [-6, 66], bf: [14, 66], fh: [26, 44 + Math.sin(time * 9) * 4], bh: [18, 48], tilt: 0.25 + Math.sin(time * 2) * 0.1 });
    else if (st === "roll") p = mix(STANCE, { lean: 0.9, dy: 22, fh: [24, 26], bh: [12, 30], ff: [26, 38], bf: [12, 44], rot: (this.st / 0.42) * Math.PI * 2 * this.rollDir * this.face });
    else if (st === "win") p = mix(STANCE, { ...WIN, fh: [18, -66 + Math.sin(time * 8) * 6] });
    else if (st === "lose") p = mix(STANCE, { lean: 0.5, dy: 20, fh: [20, 30], bh: [10, 34] });
    else if (st === "atk" && this.move) p = sample(this.move.air ? mix(STANCE, JUMP) : STANCE, this.move.keys, Math.min(1, this.mt / this.move.dur));
    if (this.special) p = this.specialPose(p);

    // local → world (local faces right; hip at (0, dy); feet relative to the controller)
    const face = this.face;
    const cos = Math.cos(p.rot), sin = Math.sin(p.rot);
    const pivotY = p.dy;
    const W = (lx: number, ly: number): V => {
      const rx = lx * cos - (ly - pivotY) * sin;
      const ry = lx * sin + (ly - pivotY) * cos + pivotY;
      return { x: this.x + rx * face * s, y: this.y + ry * s };
    };
    const hipL = { x: 0, y: p.dy };
    const neckL = { x: Math.sin(p.lean) * 58, y: hipL.y - Math.cos(p.lean) * 58 };
    const headL = { x: neckL.x + Math.sin(p.lean + p.tilt) * 24, y: neckL.y - Math.cos(p.lean + p.tilt) * 24 };
    const fhL = { x: neckL.x + p.fh[0], y: neckL.y + 10 + p.fh[1] };
    const bhL = { x: neckL.x + p.bh[0], y: neckL.y + 10 + p.bh[1] };
    const shoulder = { x: neckL.x, y: neckL.y + 8 };
    const fe = ik(shoulder, fhL, 29, 29, 1);
    const be = ik(shoulder, bhL, 29, 29, 1);
    const fk = ik(hipL, { x: p.ff[0], y: p.ff[1] }, 35, 35, -1);
    const bk = ik(hipL, { x: p.bf[0], y: p.bf[1] }, 35, 35, -1);
    return [
      W(headL.x, headL.y), W(neckL.x, neckL.y), W(hipL.x, hipL.y),
      W(be.x, be.y), W(be.e.x, be.e.y), W(fe.x, fe.y), W(fe.e.x, fe.e.y),
      W(bk.x, bk.y), W(bk.e.x, bk.e.y), W(fk.x, fk.y), W(fk.e.x, fk.e.y),
    ];
  }

  private specialPose(p: Pose): Pose {
    const sp = this.special!;
    const t = sp.t;
    switch (sp.kind) {
      case "rush": return mix(p, t < 0.18 ? { lean: 0.1, dy: 16, fh: [0, -10] } : { lean: 0.65, dy: 12, fh: [70 + Math.sin(t * 60) * 10, -16], bh: [60 + Math.cos(t * 60) * 12, -10], ff: [44, 68], bf: [-44, 66] });
      case "whirl": return mix(p, { ...JUMP, ff: [70, 10], bf: [-20, 44], lean: -0.3, rot: t * 22 });
      case "slam": return mix(p, sp.phase === 0 ? { ...JUMP, fh: [10, -70], bh: [-10, -70] } : { dy: 30, lean: 0.4, fh: [30, 40], bh: [20, 40] });
      case "teleport": return mix(p, t < 0.3 ? { lean: 0.3, dy: 18 } : { ff: [82, -32], lean: -0.5 });
      case "palm": return mix(p, t < 0.35 ? { fh: [-14, 0], bh: [-20, 8], lean: -0.1, dy: 18 } : { fh: [80, -14], bh: [70, -6], lean: 0.55, ff: [44, 68], bf: [-34, 68] });
      case "orb": return mix(p, t < 0.25 ? { fh: [-10, 4], bh: [-16, 10], dy: 16 } : { fh: [70, -14], bh: [66, -6], lean: 0.4 });
      case "cyclone": return mix(p, { fh: [60, -18], bh: [-60, -18], lean: 0, dy: 6 });
      case "rising": return mix(p, t < 0.12 ? { dy: 26, fh: [20, 14], lean: 0.3 } : { fh: [30, -80], lean: -0.2 });
      case "vanish":
        if (sp.phase === 2) return mix(p, { ff: [82, -24], lean: -0.45 });
        if (sp.phase === 3) return mix(p, { ...JUMP, ff: [44, 72], lean: 0.25, fh: [10, -40] });
        if (sp.phase === 4) return mix(p, { fh: [36, -78], lean: -0.15, dy: -4 });
        return p;
      case "sword":
        if (sp.phase === 0) return mix(p, { lean: 0.3, dy: 22, fh: [6, 26], bh: [2, 24], ff: [34, 68], bf: [-34, 68] });
        return mix(p, { lean: 0.55, dy: 26, fh: [74, -6], bh: [-40, 10], ff: [46, 68], bf: [-48, 66] });
      case "hat": return mix(p, t < 0.2 ? { fh: [-20, -40], lean: -0.1 } : { fh: [70, -20], lean: 0.35 });
      case "snack": return mix(p, { fh: [14, -34 + Math.sin(t * 22) * 3], bh: [10, -26], lean: 0.02, dy: 6 });
      case "zen": return mix(p, { lean: 0, dy: 52, ff: [-6, 66], bf: [14, 66], fh: [26, 44], bh: [20, 46], tilt: 0 });
      case "volt": return mix(p, t < 0.3 ? { fh: [10, -50], lean: -0.05 } : { fh: [6, -86], bh: [-30, -20], lean: -0.1 });
    }
  }
}

function ik(a: V, b: V, l1: number, l2: number, bend: number) {
  const dx = b.x - a.x, dy = b.y - a.y;
  let d = Math.hypot(dx, dy) || 0.001;
  const ux = dx / d, uy = dy / d;
  d = Math.min(d, l1 + l2 - 0.01);
  const e = { x: a.x + ux * d, y: a.y + uy * d };
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - k * k));
  return { x: a.x + ux * k - uy * h * bend, y: a.y + uy * k + ux * h * bend, e };
}

function segDist(p: V, a: V, b: V) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const l = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l));
  return Math.hypot(p.x - (a.x + dx * t), p.y - (a.y + dy * t));
}

export type Fx = {
  kind: "spark" | "ink" | "dust" | "word" | "ring" | "flash" | "speed" | "shock" | "ember" | "slash" | "bolt" | "burger";
  x: number; y: number; vx: number; vy: number; t: number; life: number; size?: number; color?: string; text?: string; rot?: number;
};
export type Ev = "light" | "heavy" | "kick" | "whoosh" | "block" | "parry" | "grab" | "tech" | "roll" | "zap" | "launch" | "bounce" | "land" | "throw" | "ko" | "round" | "fight" | "special" | "slam" | "orb" | "jump" | "win" | "perfect";
export type Phase = "intro" | "fight" | "ko" | "roundEnd" | "over";
type HitSpec = { dmg: number; stun: number; kb: [number, number]; launch?: boolean; knock?: boolean; heavy?: boolean; spike?: boolean; wall?: boolean; at: V; word?: string; unblockable?: boolean; kick?: boolean; low?: boolean; overhead?: boolean };

export class Game {
  f: [Fighter, Fighter];
  fx: Fx[] = [];
  events: Ev[] = [];
  phase: Phase = "intro";
  phaseT = 0;
  round = 1;
  timer = 60;
  time = 0;
  slow = 1;
  slowT = 0;
  freeze = 0;
  shake = 0;
  zoomPunch = 0;
  banner: { text: string; sub?: string; t: number; color: string } | null = null;
  winner = -1;
  roundWinner = -1;
  orbs: { x: number; y: number; vx: number; owner: number; t: number }[] = [];
  hats: { x: number; y: number; vx: number; vy: number; owner: number; t: number; back: boolean; spin: number }[] = [];
  /** Lightning: a marker on the floor (t < 0), then the bolt (t ≥ 0). */
  bolts: { x: number; t: number; owner: number; last: boolean; hit: boolean }[] = [];
  /** Playtest helper (?fullchi): both start every round with a full chi meter. */
  fullChi = false;
  constructor(a: Char, b: Char, public roundTime = 60, fullChi = false) {
    this.fullChi = fullChi;
    this.f = [new Fighter(0, a, ARENA / 2 - 170), new Fighter(1, b, ARENA / 2 + 170)];
    this.startRound();
  }

  startRound() {
    this.f[0].reset(ARENA / 2 - 170, 1);
    this.f[1].reset(ARENA / 2 + 170, -1);
    if (this.fullChi) this.f[0].chi = this.f[1].chi = 300;
    this.orbs = [];
    this.hats = [];
    this.bolts = [];
    this.phase = "intro";
    this.phaseT = 0;
    this.timer = this.roundTime;
    this.banner = { text: `ROUND ${this.round}`, t: 0, color: "#ffd38a" };
    this.emit("round");
  }

  emit(e: Ev) {
    this.events.push(e);
  }
  word(x: number, y: number, text: string, color = "#fff3e2", size = 1) {
    this.fx.push({ kind: "word", x, y, vx: 0, vy: -50, t: 0, life: 0.8, text, color, size, rot: (Math.random() - 0.5) * 0.2 });
  }

  /** One fixed step of real time; the world runs slower during hit-freeze and slow motion. */
  step(dt: number, inputs: [Input, Input]) {
    this.time += dt;
    if (this.slowT > 0) this.slowT -= dt;
    else this.slow = 1;
    this.shake = Math.max(0, this.shake - dt * 45);
    this.zoomPunch = Math.max(0, this.zoomPunch - dt * 2.5);
    if (this.banner) this.banner.t += dt;
    if (this.freeze > 0) {
      this.freeze -= dt;
      return;
    }
    const sdt = dt * this.slow;
    this.phaseT += sdt;
    if (this.phase === "intro") {
      if (this.phaseT > 1.0 && this.banner?.text.startsWith("ROUND")) {
        this.banner = { text: "FIGHT!", t: 0, color: "#ff3b3b" };
        this.emit("fight");
      }
      if (this.phaseT > 1.6) {
        this.phase = "fight";
        this.phaseT = 0;
      }
    } else if (this.phase === "fight") {
      this.timer -= sdt;
      if (this.banner && this.banner.t > 0.8) this.banner = null;
      if (this.timer <= 0) {
        this.timer = 0;
        const w = Math.abs(this.f[0].hp - this.f[1].hp) < 0.5 ? -1 : this.f[0].hp > this.f[1].hp ? 0 : 1;
        this.endRound(w, "TIME");
      }
    } else if (this.phase === "ko") {
      if (this.phaseT > 2.4) this.afterRound();
    } else if (this.phase === "roundEnd") {
      if (this.phaseT > 1.8) this.afterRound();
    }
    const live = this.phase === "fight";
    for (const f of this.f) this.stepFighter(f, live ? inputs[f.idx] : NO_INPUT, sdt);
    this.faceEachOther();
    this.separate();
    if (live) this.hits();
    this.stepOrbs(sdt);
    this.stepHats(sdt);
    this.stepBolts(sdt);
    this.stepFx(sdt);
  }

  private endRound(w: number, why: "KO" | "TIME") {
    this.roundWinner = w;
    if (why === "KO") {
      this.phase = "ko";
      this.banner = { text: "K.O.", t: 0, color: "#ff2a2a" };
      this.slow = 0.25;
      this.slowT = 1.1;
      this.emit("ko");
    } else {
      this.phase = "roundEnd";
      this.banner = { text: "TIME", sub: w < 0 ? "DRAW" : `${this.f[w].ch.name.toUpperCase()} WINS`, t: 0, color: "#ffd38a" };
    }
    this.phaseT = 0;
    if (w >= 0) this.f[w].wins++;
  }

  private afterRound() {
    const [a, b] = this.f;
    if (a.wins >= 2 || b.wins >= 2) {
      this.phase = "over";
      this.phaseT = 0;
      this.winner = a.wins >= 2 ? 0 : 1;
      const wf = this.f[this.winner];
      const perfect = wf.hp >= 99.5;
      this.banner = { text: `${wf.ch.name.toUpperCase()} WINS`, sub: perfect ? "PERFECT" : undefined, t: 0, color: wf.ch.color };
      if (wf.state !== "ko") wf.state = "win";
      const lf = this.f[1 - this.winner];
      if (lf.state !== "ko") lf.state = "lose";
      this.emit(perfect ? "perfect" : "win");
      return;
    }
    this.round++;
    this.startRound();
  }

  private faceEachOther() {
    const [a, b] = this.f;
    for (const f of this.f) {
      const o = f === a ? b : a;
      if ((f.state === "idle" || f.state === "walk" || f.state === "block" || f.state === "crouch" || f.state === "cblock") && f.ground) f.face = o.x >= f.x ? 1 : -1;
    }
  }

  /** Bodies push each other apart (no walking through), unless one is down, flying or teleporting. */
  private separate() {
    const [a, b] = this.f;
    const skip = (f: Fighter) => f.state === "down" || f.state === "ko" || f.state === "thrown" || f.state === "hold" || f.state === "held" || f.state === "roll" || f.state === "sit" || f.special?.kind === "teleport" || f.special?.kind === "vanish" || f.special?.kind === "sword";
    if (skip(a) || skip(b)) return;
    if (Math.abs(a.y - b.y) > 90 * Math.max(a.s, b.s)) return;
    const min = 34 * ((a.s + b.s) / 2) * (0.6 + Math.max(a.ch.body.chest, b.ch.body.chest) / 40);
    const dx = b.x - a.x;
    if (Math.abs(dx) >= min) return;
    const push = (min - Math.abs(dx)) / 2;
    const sg = dx === 0 ? -a.face : Math.sign(dx);
    a.x -= sg * push;
    b.x += sg * push;
    for (const f of this.f) f.x = Math.max(WALL_L, Math.min(WALL_R, f.x));
  }

  private start(f: Fighter, m: Move) {
    f.state = "atk";
    f.move = m;
    f.mt = 0;
    f.hitDone = false;
    f.trail = [];
    if (m.flip) f.flipT = 0;
    this.emit("whoosh");
  }

  private stepFighter(f: Fighter, inp: Input, dt: number) {
    const o = this.f[1 - f.idx];
    const pressed = (k: keyof Input) => inp[k] && !f.prev[k];
    if (pressed("punch")) f.pressedAt.punch = this.time;
    if (pressed("kick")) f.pressedAt.kick = this.time;
    const prevBack = f.face === 1 ? f.prev.left : f.prev.right;
    const backNow = f.face === 1 ? inp.left : inp.right;
    if (pressed("block") || (backNow && !prevBack)) f.blockPress = this.time;
    const fwd = f.face === 1 ? inp.right : inp.left;
    const back = f.face === 1 ? inp.left : inp.right;
    const pP = pressed("punch"), pK = pressed("kick"), pS = pressed("special"), pU = pressed("up"), pL = pressed("launch"), pT = pressed("throw");
    for (const d of [-1, 1]) {
      if (pressed(d < 0 ? "left" : "right")) {
        if (f.tap.dir === d && this.time - f.tap.t < 0.28) f.running = d;
        f.tap = { dir: d, t: this.time };
      }
    }
    if (f.running && !(f.running < 0 ? inp.left : inp.right)) f.running = 0;
    if (inp.run && (inp.left || inp.right)) f.running = inp.right ? 1 : -1;
    f.prev = inp;
    f.st += dt;
    f.invul = Math.max(0, f.invul - dt);
    f.flash = Math.max(0, f.flash - dt);
    f.comboT -= dt;
    if (f.comboT <= 0) {
      f.combo = 0;
      f.comboDmg = 0;
    }
    if (f.flipT >= 0) {
      f.flipT += dt;
      if (f.flipT > 0.2) f.flipT = -1;
    }
    f.idlePh += dt;

    // a key pressed during a move is remembered briefly, then used if the move can chain into it
    // (generous: mash and the string comes out)
    if (pP || pK || pL) f.buffered = { k: pL ? "L" : (inp.down ? "d" : "") + (pP ? "P" : "K"), t: 0.32 };
    if (f.buffered) {
      f.buffered.t -= dt;
      if (f.buffered.t <= 0) f.buffered = null;
    }

    if (f.state === "ko") {
      this.ragdoll(f, dt);
      return;
    }
    if (f.state === "thrown" && f.ragT > 0) {
      this.ragdoll(f, dt);
      f.ragT -= dt;
      const settled = f.pts.every((q) => Math.abs(q.y - q.py) < 2) && f.pts[HIP].y > FLOOR - 50;
      if ((f.ragT <= 0 && f.pts[HIP].y > FLOOR - 60) || (settled && f.ragT < 0.6)) {
        f.ragT = 0;
        f.state = "down";
        f.st = 0;
        f.ground = true;
        f.vx = f.vy = 0;
        f.spin = 0;
        f.x = Math.max(WALL_L, Math.min(WALL_R, f.pts[HIP].x));
        f.y = f.standY() + 52 * f.s;
        f.dizzy = 1.4;
      }
      return;
    }

    const free = f.state === "idle" || f.state === "walk" || f.state === "run" || f.state === "block" || f.state === "crouch" || f.state === "cblock";
    const throwTry = pT || (Math.abs(f.pressedAt.punch - f.pressedAt.kick) < 0.09 && (pP || pK));
    // something is coming at us: holding back (or Block) guards instead of walking away
    const threat = ((o.state === "atk" || !!o.special) && Math.abs(o.x - f.x) < 280) || this.orbs.some((ob) => ob.owner === o.idx && Math.abs(ob.x - f.x) < 320);
    const guard = inp.block || (back && threat);
    if (free && f.ground) {
      if (throwTry) {
        f.buffered = null;
        this.start(f, M.grab);
      } else if (pS && f.chi >= f.cost) {
        this.startSpecial(f, o);
      } else if (pU && !inp.down) {
        f.state = "jump";
        f.ground = false;
        f.vy = -980;
        f.vx = (fwd ? 260 : back ? -260 : 0) * f.face * f.ch.speed;
        f.st = 0;
        this.emit("jump");
      } else if (f.buffered) {
        const k = f.buffered.k;
        f.buffered = null;
        // crouching: punch = rising uppercut, kick = sweep
        const m = k === "L" ? M.launch : k === "dK" ? M.sweep : k === "dP" ? M.upper : k.endsWith("P") ? M.jab : M.front;
        this.start(f, m);
      } else if (inp.down) {
        f.state = guard ? "cblock" : "crouch";
        f.vx = 0;
      } else if (guard) {
        if (f.state !== "block") f.st = 0;
        f.state = "block";
        f.vx = 0;
      } else if (f.running) {
        // running: into a wall it becomes a wall run and a backflip
        const d = f.running;
        f.face = d === 1 ? 1 : -1;
        f.vx = d * 560 * f.ch.speed * (f.shrinkT > 0 ? 1.15 : 1);
        f.state = "run";
        f.walkPh += dt * 17;
        if ((d < 0 && f.x <= WALL_L + 2) || (d > 0 && f.x >= WALL_R - 2)) {
          f.state = "wall";
          f.st = 0;
          f.wallDir = d;
          f.ground = false;
          f.vy = -900;
          f.vx = 0;
          f.running = 0;
        }
      } else {
        const dir = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
        f.vx = dir * (dir * f.face > 0 ? 230 : 180) * f.ch.speed * (f.shrinkT > 0 ? 1.15 : 1);
        f.state = dir ? "walk" : "idle";
        if (dir) f.walkPh += dt * 11 * f.ch.speed;
      }
    } else if (f.state === "jump" && !f.special) {
      if (f.buffered) {
        const k = f.buffered.k;
        f.buffered = null;
        this.start(f, k === "dK" || k === "L" ? M.spike : k.endsWith("P") ? M.airP : M.airK);
      } else if (pS && f.chi >= f.cost) this.startSpecial(f, o);
    }

    if (f.state === "atk" && f.move) {
      const m = f.move;
      f.mt += dt;
      if (m.travel && f.mt < m.a1) f.vx = f.face * (m.travel / m.a1);
      else if (f.ground) f.vx *= 0.8;
      // chains: once the strike is out (hit or miss), the next key cancels the rest of the move
      if (f.mt > m.a1 && f.buffered && m.chain && !(m.launch && f.hitDone)) {
        const nk = f.buffered.k as ChainKey | string;
        const next = m.chain[nk as ChainKey] ?? (nk === "L" ? undefined : m.chain[(nk.endsWith("P") ? "P" : "K") as ChainKey]);
        if (next) {
          f.buffered = null;
          this.start(f, M[next]);
        }
      }
      // after a launcher lands, any attack (or jump) chases them into the air; the buffered attack fires up there
      if (f.state === "atk" && f.move === m && m.launch && f.hitDone && f.mt > m.a1 && (inp.up || f.buffered)) {
        f.state = "jump";
        f.move = null;
        f.ground = false;
        f.vy = -1100;
        f.vx = Math.max(-420, Math.min(420, (o.x - f.face * 50 - f.x) * 3));
        this.emit("jump");
      }
      if (f.state === "atk" && f.move === m && f.mt >= m.dur) {
        f.move = null;
        f.state = f.ground ? "idle" : "jump";
      }
      if (f.move) {
        const tp = f.pts[m.limb];
        f.trail.push({ x: tp.x, y: tp.y });
        if (f.trail.length > 9) f.trail.shift();
      }
    } else if (f.trail.length) f.trail.shift();

    if (f.special) this.stepSpecial(f, o, dt);

    if (f.state === "wall") {
      f.vx = 0;
      f.x = f.wallDir < 0 ? WALL_L : WALL_R;
      if (f.st > 0.24) {
        f.state = "jump";
        f.face = f.wallDir < 0 ? 1 : -1;
        f.vy = -1200;
        f.vx = -f.wallDir * 430;
        f.airSpin = 0.001;
        f.st = 0;
        this.word(f.x - f.wallDir * 40, f.y - 120, "FLIP!", f.ch.color, 0.7);
        this.emit("jump");
      }
    }
    if (f.airSpin > 0) {
      f.airSpin += dt * 10;
      if (f.airSpin >= Math.PI * 2 || f.state !== "jump") f.airSpin = 0;
    }
    if (f.shrinkT > 0) {
      f.shrinkT -= dt;
      if (f.shrinkT <= 0) this.word(f.x, f.y - 120, "BACK TO SIZE", f.ch.color, 0.7);
    }
    f.shrinkK += ((f.shrinkT > 0 ? 0.55 : 1) - f.shrinkK) * Math.min(1, dt * 6);
    f.dizzy = Math.max(0, f.dizzy - dt);
    if (f.state === "kneel" && f.st > 1.1) {
      f.state = "down";
      f.st = 0;
    }

    // headlock: the grabber can knee (punch) up to 3 times; after 0.6 s they throw toward the direction held
    if (f.state === "hold") {
      f.vx = 0;
      f.kneeT = Math.max(0, f.kneeT - dt);
      if (o.state !== "held") f.state = "idle";
      else {
        if (pP && f.holdHits < 3 && f.st > 0.08) {
          f.holdHits++;
          f.kneeT = 0.16;
          const d = 3 * f.ch.power;
          o.hp = Math.max(1, o.hp - d);
          o.flash = 0.08;
          f.combo++;
          f.comboDmg += d;
          f.comboT = 1.1;
          this.freeze = 0.04;
          this.shake = 5;
          this.word(o.pts[HEAD].x, o.pts[HEAD].y - 30, "KNEE", "#fff3e2", 0.7);
          this.emit("light");
        }
        if (f.st >= 0.6) this.release(f, o, back ? -1 : 1);
      }
    }
    // held: press Grab within 0.6 s to break free
    if (f.state === "held") {
      f.vx = 0;
      f.vy = 0;
      f.ground = true;
      f.face = (o.face === 1 ? -1 : 1);
      f.x = o.x + o.face * 46 * o.s;
      f.y = f.standY();
      if (o.state !== "hold") f.state = "idle";
      else if ((pT || ((pP || pK) && Math.abs(f.pressedAt.punch - f.pressedAt.kick) < 0.09)) && f.st < 0.6) this.tech(o, f);
    }
    // knocked down: hold left or right to roll that way (invincible), or lie there and get up
    if (f.state === "down" && f.st > 0.15 && (inp.left || inp.right)) {
      f.state = "roll";
      f.st = 0;
      f.rollDir = inp.right ? 1 : -1;
      f.invul = 0.5;
      f.otg = false;
      this.emit("roll");
    }
    if (f.state === "roll") {
      f.vx = f.rollDir * 340;
      f.ground = true;
      if (f.st > 0.42) {
        f.state = "idle";
        f.vx = 0;
        f.juggles = 0;
        f.wallB = false;
        f.groundB = false;
        f.invul = 0.12;
      }
    }

    if (f.state === "stun" || f.state === "bstun") {
      if (f.ground) f.vx *= 0.86;
      if (f.st >= (f.state === "bstun" ? 0.22 : f.hitT)) f.state = f.ground ? "idle" : "air";
    }
    if (f.state === "down" && f.st > 0.65) {
      f.state = "getup";
      f.st = 0;
      f.invul = 0.45;
    }
    if (f.state === "getup" && f.st > 0.34) {
      f.state = "idle";
      f.otg = false;
      f.juggles = 0;
      f.wallB = false;
      f.groundB = false;
    }
    if (f.state === "throw" && f.st > 0.5) f.state = "idle";
    if (f.state === "air" || (f.state === "thrown" && f.st >= 0.3)) f.spin += dt * (f.vx * f.face < 0 ? -1 : 1) * 5.5;

    // ---- physics
    if (f.state === "thrown" && f.st >= 0.3 && f.ragT <= 0) {
      // let go: from here the thrown fighter flops as a ragdoll
      f.ragT = 1.3;
      for (const q of f.pts) {
        q.px = q.x - f.vx / 120 * (0.8 + Math.random() * 0.4);
        q.py = q.y - f.vy / 120 * (0.8 + Math.random() * 0.4);
      }
      f.pts[HEAD].px -= f.vx / 120 * 0.5;
      this.word(f.x, f.y - 120, "WHEEE", "#fff3e2", 0.7);
      return;
    }
    const held = f.state === "thrown" && f.st < 0.3;
    if (held) {
      // held by the thrower and swung over their head
      const u = f.st / 0.3;
      const a = Math.PI * u;
      if (f.throwDir < 0) {
        // over the shoulder, behind the thrower
        f.x = o.x + o.face * Math.cos(a) * 60;
        f.y = o.y - 30 - Math.sin(a) * 70;
        f.vx = -o.face * 560;
        f.vy = -260;
        f.spin = -o.face * a;
      } else {
        // heaved forward
        f.x = o.x + o.face * (46 + 60 * u);
        f.y = o.y - 30 - Math.sin(a) * 50;
        f.vx = o.face * 640;
        f.vy = -380;
        f.spin = o.face * a * 0.8;
      }
      f.ground = false;
    } else {
      const g = f.state === "air" || f.state === "thrown" ? G * (1 + f.juggles * 0.1) : G;
      if (!f.ground) f.vy += g * dt;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
    }
    if (f.x < WALL_L || f.x > WALL_R) {
      const wall = f.x < WALL_L ? WALL_L : WALL_R;
      f.x = wall;
      if ((f.state === "air" || f.state === "stun" || (f.state === "thrown" && !held)) && Math.abs(f.vx) > 380 && !f.wallB) {
        f.wallB = true;
        f.vx = -f.vx * 0.42;
        f.vy = Math.min(f.vy, -520);
        f.ground = false;
        f.state = "air";
        f.st = 0;
        this.shake = 12;
        this.word(wall + (wall === WALL_L ? 90 : -90), f.y - 80, "WALL BOUNCE", "#ffd38a", 0.75);
        for (let i = 0; i < 12; i++) this.fx.push({ kind: "dust", x: wall, y: f.y - 40 + Math.random() * 80, vx: (wall === WALL_L ? 1 : -1) * Math.random() * 200, vy: (Math.random() - 0.5) * 200, t: 0, life: 0.6, size: 6 + Math.random() * 8 });
        this.emit("bounce");
      } else if (!held) f.vx = 0;
    }
    const sy = f.standY();
    if (!held && !f.ground && f.y >= sy && f.vy >= 0) {
      f.y = sy;
      if (f.state === "air" || f.state === "thrown") {
        if (f.vy > 760 && !f.groundB) {
          f.groundB = true;
          f.vy = -620;
          f.vx *= 0.5;
          this.shake = 10;
          this.dust(f.x, 14);
          this.word(f.x, FLOOR - 60, "BOUNCE", "#ffd38a", 0.7);
          this.emit("bounce");
        } else {
          f.ground = true;
          f.vy = 0;
          f.vx = 0;
          f.state = "down";
          f.st = 0;
          f.spin = 0;
          this.dust(f.x, 10);
          this.emit("land");
        }
      } else {
        f.ground = true;
        f.vy = 0;
        if (f.state === "jump") {
          f.state = "idle";
          f.vx = 0;
          this.dust(f.x, 5);
        }
        if (f.state === "atk" && f.move?.air) {
          f.state = "idle";
          f.move = null;
        }
      }
    }
    if (f.ground && !f.clipFloor && f.state !== "down" && f.state !== "getup" && f.state !== "roll" && f.state !== "thrown") {
      f.y = sy;
      if (f.vy > 0) f.vy = 0;
    }
    if (f.state === "down") f.y = sy + 52 * f.s;
    if (f.state === "roll") f.y = sy + 26 * f.s;
    if (f.state === "getup") f.y = sy + 52 * f.s * (1 - ease(Math.min(1, f.st / 0.32)));

    // ---- joints follow the pose (a little lag reads as weight)
    const tg = f.targets(this.time);
    const k = f.state === "atk" || f.special ? 0.78 : 0.5;
    for (let i = 0; i < f.pts.length; i++) {
      const q = f.pts[i];
      const kk = i === HEAD ? k * 0.8 : k;
      q.px = q.x;
      q.py = q.y;
      q.x += (tg[i].x - q.x) * kk;
      q.y += (tg[i].y - q.y) * kk;
    }
    this.stepHair(f, dt);
    for (const gh of f.ghosts) gh.t += dt;
    f.ghosts = f.ghosts.filter((gh) => gh.t < 0.25);
  }

  stepHair(f: Fighter, dt: number) {
    const h = f.pts[HEAD], n = f.pts[NECK];
    const ux = (h.x - n.x) / 24, uy = (h.y - n.y) / 24;
    const s = f.s;
    const back = -f.face;
    f.hair.forEach((chain, ci) => {
      const anchor = f.ch.body.headband
        ? { x: h.x + back * 15 * s, y: h.y - 4 * s + ci * 5 }
        : { x: h.x + back * 12 * s + ux * 12, y: h.y + uy * 12 };
      const seg = (f.ch.body.headband ? 9 : 10.5) * s;
      for (let i = 1; i < chain.length; i++) {
        const q = chain[i];
        const vx = (q.x - q.px) * 0.9, vy = (q.y - q.py) * 0.9;
        q.px = q.x;
        q.py = q.y;
        q.x += vx + back * 2400 * dt * dt;
        q.y += vy + 900 * dt * dt;
      }
      chain[0].x = chain[0].px = anchor.x;
      chain[0].y = chain[0].py = anchor.y;
      for (let it = 0; it < 3; it++) {
        for (let i = 1; i < chain.length; i++) {
          const a = chain[i - 1], b = chain[i];
          const dx = b.x - a.x, dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.001;
          const diff = (d - seg) / d;
          if (i === 1) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else {
            a.x += dx * diff * 0.5;
            a.y += dy * diff * 0.5;
            b.x -= dx * diff * 0.5;
            b.y -= dy * diff * 0.5;
          }
        }
        chain[0].x = anchor.x;
        chain[0].y = anchor.y;
      }
    });
  }

  private ragdoll(f: Fighter, dt: number) {
    const p = f.pts;
    for (const q of p) {
      const vx = (q.x - q.px) * 0.995, vy = (q.y - q.py) * 0.995;
      q.px = q.x;
      q.py = q.y;
      q.x += vx;
      q.y += vy + G * dt * dt;
      if (q.y > FLOOR - 3) {
        q.y = FLOOR - 3;
        q.px = q.x - (q.x - q.px) * 0.55;
        q.py = q.y + Math.abs(q.y - q.py) * 0.25;
      }
      const lo = WALL_L - 30, hi = WALL_R + 30;
      if (q.x < lo) {
        q.x = lo;
        q.px = q.x + Math.abs(q.x - q.px) * -0.4;
      }
      if (q.x > hi) {
        q.x = hi;
        q.px = q.x + Math.abs(q.x - q.px) * 0.4;
      }
    }
    for (let it = 0; it < 5; it++) {
      for (const [a, b, len] of BONES) {
        const A = p[a], B = p[b];
        const dx = B.x - A.x, dy = B.y - A.y;
        const d = Math.hypot(dx, dy) || 0.001;
        const diff = (d - len * f.s) / d / 2;
        A.x += dx * diff;
        A.y += dy * diff;
        B.x -= dx * diff;
        B.y -= dy * diff;
      }
    }
    f.x = p[HIP].x;
    f.y = p[HIP].y;
    this.stepHair(f, dt);
  }

  // ---------------------------------------------------------------- hits
  private touches(pt: V, r: number, o: Fighter) {
    const p = o.pts;
    const segs: [V, V][] = [[p[HEAD], p[NECK]], [p[NECK], p[HIP]], [p[HIP], p[FK]], [p[FK], p[FF]], [p[HIP], p[BK]], [p[BK], p[BF]]];
    const pad = 8 * o.s * (0.6 + o.ch.body.chest / 30);
    return segs.some(([a, b], i) => segDist(pt, a, b) < r + (i === 0 ? 14 * o.s : pad));
  }
  private hittable(o: Fighter, low?: boolean) {
    if (o.invul > 0 || o.state === "ko" || o.state === "thrown" || o.state === "held" || o.state === "roll" || o.state === "getup") return false;
    // a knocked-down fighter can be swept once (no infinite ground loops)
    if (o.state === "down") return !!low && !o.otg && o.st > 0.1;
    return true;
  }

  private hits() {
    for (const f of this.f) {
      const o = this.f[1 - f.idx];
      const m = f.move;
      if (f.state !== "atk" || !m || f.hitDone || f.mt < m.a0 || f.mt > m.a1) continue;
      if (!this.hittable(o, m.low)) continue;
      const ducking = o.state === "crouch" || o.state === "cblock" || (o.state === "bstun" && o.lowGuard);
      if (m.high && ducking) continue;
      const pt = f.pts[m.limb];
      if (m.grab) {
        if (o.ground && o.state !== "getup" && Math.abs(o.x - f.x) < 125 * f.s) {
          f.hitDone = true;
          this.doThrow(f, o);
        }
        continue;
      }
      if (!this.touches(pt, m.r, o)) continue;
      f.hitDone = true;
      this.land(f, o, { dmg: m.dmg, stun: m.stun, kb: m.kb, launch: m.launch, knock: m.knock, heavy: m.heavy, spike: m.spike, wall: m.wall, at: { x: pt.x, y: pt.y }, word: m.word, kick: m.limb === FF, low: m.low, overhead: m.air });
    }
  }

  private land(f: Fighter, o: Fighter, h: HitSpec) {
    const wasDown = o.state === "down";
    // block / parry: on the ground, facing the attacker, holding back (or Block); crouch-block for lows, stand for overheads
    const facing = o.face === (f.x > o.x ? 1 : -1);
    const holdBack = (o.face === 1 ? o.prev.left : o.prev.right) || o.prev.block;
    const able = o.state === "block" || o.state === "cblock" || o.state === "bstun" || ((o.state === "idle" || o.state === "walk" || o.state === "crouch") && holdBack);
    const low = o.prev.down;
    const covered = !(h.low && !low) && !(h.overhead && low);
    if (!h.unblockable && facing && o.ground && able && holdBack && covered) {
      if (this.time - o.blockPress < 0.15) {
        o.state = "idle";
        f.state = "stun";
        f.move = null;
        f.special = null;
        f.st = 0;
        f.hitT = 0.55;
        f.vx = -f.face * 160;
        this.slow = 0.3;
        this.slowT = 0.35;
        this.word(h.at.x, h.at.y - 30, "PARRY!", "#7fe7ff", 1.1);
        this.fx.push({ kind: "ring", x: h.at.x, y: h.at.y, vx: 0, vy: 0, t: 0, life: 0.4, size: 1.4, color: "#7fe7ff" });
        o.chi = Math.min(300, o.chi + 25);
        this.emit("parry");
        return;
      }
      o.hp = Math.max(1, o.hp - h.dmg * 0.12 * f.ch.power);
      o.state = "bstun";
      o.lowGuard = low;
      o.st = 0;
      o.vx = f.face * 220;
      o.chi = Math.min(300, o.chi + 5);
      f.chi = Math.min(300, f.chi + 3);
      for (let i = 0; i < 8; i++) this.fx.push({ kind: "spark", x: h.at.x, y: h.at.y, vx: (Math.random() - 0.5) * 500, vy: (Math.random() - 0.7) * 400, t: 0, life: 0.25, color: "#7fe7ff", size: 2 });
      this.freeze = 0.04;
      this.emit("block");
      return;
    }
    // damage, scaled down over a long combo
    f.combo = f.comboT > 0 ? f.combo + 1 : 1;
    const pr = Math.max(0.35, 1 - (f.combo - 1) * 0.08);
    if (o.special?.kind === "snack" && o.burger) {
      this.word(o.x, o.y - 140, "MY BURGER!", "#ff8c42", 0.9);
      this.fx.push({ kind: "burger", x: o.pts[FH].x, y: o.pts[FH].y, vx: f.face * 220, vy: -420, t: 0, life: 1.2, rot: 0 });
    }
    if (f.shrinkT > 0) h = { ...h, kb: [h.kb[0] * 0.5, h.kb[1] * 0.6], launch: false, heavy: false };
    if (o.shrinkT > 0) h = { ...h, kb: [h.kb[0] * 1.3, h.kb[1] * 1.15] };
    const dmg = h.dmg * f.ch.power * pr * (wasDown ? 0.6 : 1) * (f.shrinkT > 0 ? 0.35 : 1);
    f.comboDmg = (f.combo > 1 ? f.comboDmg : 0) + dmg;
    f.comboT = 1.1;
    o.hp = Math.max(0, o.hp - dmg);
    f.chi = Math.min(300, f.chi + 6 + dmg * 1.6);
    o.chi = Math.min(300, o.chi + 4 + dmg);
    o.flash = 0.09;
    o.move = null;
    this.clearSpecial(o);
    if (o.state === "sit" || o.state === "kneel") o.state = "stun";
    o.st = 0;
    o.hitT = h.stun;
    if (o.hp <= 0) {
      this.ko(f, o, h.at);
      return;
    }
    const wt = 1 / o.ch.weight;
    const airborne = !o.ground || h.launch || o.state === "air";
    if (wasDown) {
      // swept on the ground: popped up a little, lands down again
      o.otg = true;
      o.state = "air";
      o.ground = false;
      o.vy = -420;
      o.vx = f.face * 140;
      o.juggles++;
      this.word(h.at.x, h.at.y - 30, "GROUND HIT", "#ffd38a", 0.7);
    } else if (airborne || h.knock) {
      o.state = "air";
      o.ground = false;
      o.juggles++;
      o.vx = f.face * h.kb[0] * wt;
      o.vy = h.spike ? h.kb[1] : h.launch ? h.kb[1] * Math.sqrt(wt) : Math.min(h.kb[1], -420 + o.juggles * 40);
      if (o.juggles > 7) {
        o.vy = -300;
        o.vx = f.face * 650;
      }
      if (h.launch) {
        this.emit("launch");
        o.groundB = false;
      }
    } else {
      o.state = "stun";
      o.vx = f.face * h.kb[0] * wt;
      if (h.kb[1] < -100) {
        o.state = "air";
        o.ground = false;
        o.vy = h.kb[1] * 0.6;
      }
    }
    if (h.wall) o.wallB = false;
    // feel: freeze, shake, flash, sparks, ink
    const power = Math.hypot(h.kb[0], h.kb[1]);
    this.freeze = h.heavy || h.launch ? 0.09 : 0.05;
    this.shake = Math.min(16, 3 + power / 70);
    if (h.heavy || h.launch) this.zoomPunch = 1;
    const col = f.ch.color;
    this.fx.push({ kind: "flash", x: h.at.x, y: h.at.y, vx: 0, vy: 0, t: 0, life: 0.14, size: h.heavy ? 1.5 : 1, color: col });
    for (let i = 0; i < (h.heavy ? 14 : 8); i++) {
      const a = Math.random() * Math.PI * 2;
      const v = 200 + Math.random() * 600;
      this.fx.push({ kind: "spark", x: h.at.x, y: h.at.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: 0.18 + Math.random() * 0.12, color: Math.random() < 0.5 ? "#fff3d6" : col, size: 2 + Math.random() * 2 });
    }
    for (let i = 0; i < (h.heavy ? 10 : 5); i++) {
      const v = 120 + Math.random() * 360;
      const a = (f.face === 1 ? 0 : Math.PI) + (Math.random() - 0.5) * 1.4;
      this.fx.push({ kind: "ink", x: h.at.x, y: h.at.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 100, t: 0, life: 0.5 + Math.random() * 0.3, size: 3 + Math.random() * 6 });
    }
    if (h.heavy || h.launch) this.fx.push({ kind: "speed", x: h.at.x, y: h.at.y, vx: 0, vy: 0, t: 0, life: 0.2 });
    if (h.word) this.word(h.at.x, h.at.y - 40, h.word, "#fff3e2", 0.85);
    this.emit(h.heavy || h.launch ? "heavy" : h.kick ? "kick" : "light");
  }

  private ko(f: Fighter, o: Fighter, at: V) {
    o.state = "ko";
    this.clearSpecial(o);
    o.move = null;
    o.ragT = 0;
    const v = 760 + Math.random() * 200;
    const dt = 1 / 60;
    for (let i = 0; i < o.pts.length; i++) {
      const q = o.pts[i];
      const j = i === HEAD ? 1.3 : i === HIP ? 0.9 : 1 + (Math.random() - 0.5) * 0.5;
      q.px = q.x - f.face * v * j * dt;
      q.py = q.y + (820 + Math.random() * 200) * j * dt;
    }
    this.freeze = 0.18;
    this.shake = 22;
    this.zoomPunch = 1.4;
    this.fx.push({ kind: "flash", x: at.x, y: at.y, vx: 0, vy: 0, t: 0, life: 0.3, size: 2.4, color: f.ch.color });
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2;
      const vv = 200 + Math.random() * 800;
      this.fx.push({ kind: "ink", x: at.x, y: at.y, vx: Math.cos(a) * vv, vy: Math.sin(a) * vv, t: 0, life: 0.8, size: 4 + Math.random() * 8 });
    }
    f.move = null;
    this.clearSpecial(f);
    if (f.state === "atk") f.state = f.ground ? "idle" : "jump";
    this.endRound(f.idx, "KO");
  }

  /** Grab connects: headlock first (breakable for 0.6 s), the throw comes after. */
  private doThrow(f: Fighter, o: Fighter) {
    f.move = null;
    f.state = "hold";
    f.st = 0;
    f.vx = 0;
    f.buffered = null;
    f.holdHits = 0;
    f.kneeT = 0;
    o.state = "held";
    o.st = 0;
    o.move = null;
    o.special = null;
    o.vx = 0;
    o.juggles = 0;
    this.word(o.x, o.y - 130, "HEADLOCK", "#fff3e2", 0.85);
    this.emit("grab");
    this.shake = 4;
  }

  private release(f: Fighter, o: Fighter, dir: number) {
    f.state = "throw";
    f.st = 0;
    o.state = "thrown";
    o.st = 0;
    o.throwDir = dir;
    o.groundB = true;
    o.wallB = false;
    const dmg = 12 * f.ch.power;
    o.hp = Math.max(1, o.hp - dmg);
    f.chi = Math.min(300, f.chi + 20);
    f.combo = f.comboT > 0 ? f.combo + 1 : 1;
    f.comboDmg = (f.combo > 1 ? f.comboDmg : 0) + dmg;
    f.comboT = 1.1;
    this.word(o.x, o.y - 120, "THROW", "#fff3e2", 0.9);
    this.emit("throw");
    this.shake = 8;
  }

  /** Broke out of the headlock: both stagger apart. */
  private tech(grabber: Fighter, victim: Fighter) {
    grabber.state = "stun";
    grabber.st = 0;
    grabber.hitT = 0.32;
    grabber.vx = -grabber.face * 320;
    victim.state = "stun";
    victim.st = 0;
    victim.hitT = 0.22;
    victim.vx = grabber.face * 320;
    victim.ground = true;
    this.word((grabber.x + victim.x) / 2, victim.y - 130, "BREAK!", "#7fe7ff", 1);
    this.fx.push({ kind: "ring", x: (grabber.x + victim.x) / 2, y: victim.y - 40, vx: 0, vy: 0, t: 0, life: 0.35, size: 1.3, color: "#7fe7ff" });
    this.slow = 0.4;
    this.slowT = 0.2;
    this.emit("tech");
  }

  // ---------------------------------------------------------------- specials
  private startSpecial(f: Fighter, o: Fighter) {
    f.chi -= f.cost;
    f.special = { kind: f.ch.special, t: 0, phase: 0 };
    f.state = "atk";
    f.move = null;
    f.hitCount = 0;
    f.hitT = -1;
    f.invul = 0.15;
    f.buffered = null;
    f.running = 0;
    f.homeX = f.x;
    f.healFrom = f.hp;
    this.word(f.x, f.y - 150 * f.s, f.ch.specialName.toUpperCase(), f.ch.color, 1);
    this.emit("special");
    this.fx.push({ kind: "ring", x: f.x, y: f.y - 30, vx: 0, vy: 0, t: 0, life: 0.35, size: 1.6, color: f.ch.color });
    this.slow = 0.5;
    this.slowT = 0.12;
    if (f.ch.special === "zen" && o.ground && o.state !== "ko" && o.state !== "down" && o.state !== "thrown" && o.state !== "held") {
      // both sit: the other one has to wait it out
      o.state = "sit";
      o.st = 0;
      o.vx = 0;
      o.move = null;
      this.clearSpecial(o);
      this.word(o.x, o.y - 140, "SIT.", "#53e0b5", 0.9);
    }
  }

  private clearSpecial(f: Fighter) {
    f.special = null;
    f.alpha = 1;
    f.clipFloor = false;
    f.sword = false;
    f.burger = false;
    f.flipT = -1;
  }

  private specialHit(f: Fighter, o: Fighter, at: V, dmg: number, kb: [number, number], opts: { launch?: boolean; heavy?: boolean; wall?: boolean; unblockable?: boolean; stun?: number; word?: string } = {}) {
    if (!this.hittable(o)) return false;
    this.land(f, o, { dmg, stun: opts.stun ?? 0.6, kb, at: { x: at.x, y: at.y }, ...opts });
    return true;
  }

  private stepSpecial(f: Fighter, o: Fighter, dt: number) {
    const sp = f.special!;
    sp.t += dt;
    const near = (r: number) => this.touches(f.pts[FH], r, o) || this.touches(f.pts[FF], r, o) || this.touches(f.pts[NECK], r, o);
    const ghost = (every = 0.035) => {
      if (Math.floor(sp.t / every) !== Math.floor((sp.t - dt) / every)) f.ghosts.push({ pts: f.pts.map((p) => ({ x: p.x, y: p.y })), t: 0 });
    };
    const done = () => {
      this.clearSpecial(f);
      f.state = f.ground ? "idle" : "jump";
    };
    const fade = (a: number, b: number, out: boolean) => {
      const u = Math.max(0, Math.min(1, (sp.t - a) / (b - a)));
      f.alpha = out ? 1 - u : u;
    };
    switch (sp.kind) {
      case "rush": {
        ghost();
        if (sp.t > 0.18 && sp.t < 0.62) {
          f.vx = f.face * 760 * f.ch.speed;
          if (near(26) && sp.t - f.hitT > 0.07) {
            f.hitT = sp.t;
            f.hitCount++;
            const last = f.hitCount >= 5;
            this.specialHit(f, o, f.pts[FH], last ? 8 : 3, last ? [140, -980] : [60, -120], { launch: last, heavy: last });
            if (last) sp.t = 0.62;
          }
        } else if (f.ground) f.vx *= 0.8;
        if (sp.t > 0.8) done();
        break;
      }
      case "whirl": {
        ghost();
        if (sp.phase === 0) {
          f.vy = -760;
          f.vx = f.face * 260;
          f.ground = false;
          sp.phase = 1;
        }
        if (sp.t > 0.1 && near(30) && sp.t - f.hitT > 0.12 && f.hitCount < 3) {
          f.hitT = sp.t;
          f.hitCount++;
          const last = f.hitCount === 3;
          this.specialHit(f, o, f.pts[FF], last ? 9 : 5, last ? [540, -420] : [100, -520], { heavy: last, wall: true });
        }
        if ((sp.t > 0.2 && f.ground) || sp.t > 1.1) done();
        break;
      }
      case "slam": {
        if (sp.phase === 0) {
          if (sp.t <= dt * 1.5) {
            f.vy = -900;
            f.vx = f.face * Math.min(380, Math.abs(o.x - f.x) * 1.1);
            f.ground = false;
          }
          if (sp.t > 0.25) f.vy = Math.max(f.vy, 1600);
          if (f.ground && sp.t > 0.1) {
            sp.phase = 1;
            sp.t = 0;
            this.shake = 22;
            this.zoomPunch = 1.2;
            this.fx.push({ kind: "shock", x: f.x, y: FLOOR, vx: 0, vy: 0, t: 0, life: 0.5, color: f.ch.color });
            this.dust(f.x, 30);
            this.emit("slam");
            if (o.ground && Math.abs(o.x - f.x) < 270) this.specialHit(f, o, { x: o.x, y: FLOOR - 30 }, 14, [180, -900], { launch: true, heavy: true, unblockable: true });
          }
        } else if (sp.t > 0.35) done();
        break;
      }
      case "teleport": {
        if (sp.t < 0.3) {
          ghost(0.04);
          f.invul = 0.05;
        }
        if (sp.phase === 0 && sp.t >= 0.25) {
          sp.phase = 1;
          f.x = Math.max(WALL_L, Math.min(WALL_R, o.x - o.face * 90 * o.s));
          f.face = o.x >= f.x ? 1 : -1;
          this.fx.push({ kind: "ring", x: f.x, y: f.y - 40, vx: 0, vy: 0, t: 0, life: 0.3, size: 1.2, color: f.ch.color });
        }
        if (sp.phase === 1 && sp.t > 0.34 && sp.t < 0.5 && f.hitCount === 0 && near(34)) {
          f.hitCount = 1;
          this.specialHit(f, o, f.pts[FF], 13, [640, -260], { heavy: true, wall: true });
        }
        if (sp.t > 0.7) done();
        break;
      }
      case "palm": {
        if (sp.t < 0.35) {
          if (Math.random() < 0.6) this.fx.push({ kind: "ember", x: f.pts[FH].x + (Math.random() - 0.5) * 40, y: f.pts[FH].y + (Math.random() - 0.5) * 40, vx: 0, vy: -60, t: 0, life: 0.4, color: f.ch.color, size: 3 });
        } else if (sp.t < 0.5) {
          f.vx = f.face * 420;
          if (f.hitCount === 0 && near(34)) {
            f.hitCount = 1;
            this.specialHit(f, o, f.pts[FH], 17, [1000, -160], { heavy: true, wall: true });
          }
        } else f.vx *= 0.8;
        if (sp.t > 0.75) done();
        break;
      }
      case "orb": {
        if (sp.phase === 0 && sp.t > 0.25) {
          sp.phase = 1;
          this.orbs.push({ x: f.pts[FH].x + f.face * 20, y: f.pts[FH].y, vx: f.face * 760, owner: f.idx, t: 0 });
          this.emit("orb");
        }
        if (sp.t > 0.55) done();
        break;
      }
      case "cyclone": {
        ghost();
        if (sp.t < 0.75) {
          f.vx = f.face * 240;
          f.flipT = (sp.t * 5) % 0.2;
          if (near(40) && sp.t - f.hitT > 0.1) {
            f.hitT = sp.t;
            f.hitCount++;
            const last = f.hitCount >= 5;
            if (!last) o.x += (f.x + f.face * 50 - o.x) * 0.4;
            this.specialHit(f, o, f.pts[FH], last ? 8 : 3, last ? [520, -520] : [20, -180], { heavy: last });
            if (last) sp.t = 0.75;
          }
        } else if (f.ground) f.vx *= 0.8;
        if (sp.t > 0.95) done();
        break;
      }
      case "vanish": {
        // fade out → behind them, kick → fade → above them, axe kick → fade → out of the floor under them, launch → home
        f.invul = 0.05;
        const t = sp.t;
        const behind = () => Math.max(WALL_L, Math.min(WALL_R, o.x - o.face * 72 * o.s));
        if (sp.phase === 0) {
          fade(0, 0.14, true);
          if (t >= 0.14) {
            sp.phase = 2;
            f.x = behind();
            f.y = f.standY();
            f.ground = true;
            f.face = o.x >= f.x ? 1 : -1;
            f.alpha = 1;
            f.hitCount = 0;
            this.fx.push({ kind: "ring", x: f.x, y: f.y - 40, vx: 0, vy: 0, t: 0, life: 0.3, size: 1, color: f.ch.color });
          }
        } else if (sp.phase === 2) {
          f.vx = 0;
          if (t > 0.16 && t < 0.32 && f.hitCount === 0 && near(40)) {
            f.hitCount = 1;
            this.specialHit(f, o, f.pts[FF], 6, [30, 0], { unblockable: true, stun: 1 });
          }
          if (t > 0.32) fade(0.32, 0.44, true);
          if (t >= 0.44) {
            sp.phase = 3;
            f.x = Math.max(WALL_L, Math.min(WALL_R, o.x - o.face * 20));
            f.y = o.y - 230 * o.s;
            f.ground = false;
            f.vy = 150;
            f.vx = 0;
            f.face = o.x >= f.x ? 1 : -1;
            f.alpha = 1;
            this.fx.push({ kind: "ring", x: f.x, y: f.y - 40, vx: 0, vy: 0, t: 0, life: 0.3, size: 1, color: f.ch.color });
          }
        } else if (sp.phase === 3) {
          if (t > 0.46 && t < 0.66 && f.hitCount === 1 && near(44)) {
            f.hitCount = 2;
            this.specialHit(f, o, f.pts[FF], 6, [0, 0], { unblockable: true, stun: 1, word: "FROM ABOVE" });
          }
          if (t > 0.64) fade(0.64, 0.76, true);
          if (t >= 0.76) {
            sp.phase = 4;
            f.x = o.x;
            f.face = (o.face === 1 ? -1 : 1);
            f.ground = true;
            f.vy = 0;
            f.clipFloor = true;
            f.alpha = 1;
            this.dust(f.x, 16);
          }
        } else if (sp.phase === 4) {
          const u = Math.min(1, (t - 0.76) / 0.12);
          f.y = f.standY() + 120 * f.s * (1 - u);
          f.vx = 0;
          if (t > 0.82 && t < 0.98 && f.hitCount < 3 && near(46)) {
            f.hitCount = 3;
            this.specialHit(f, o, f.pts[FH], 8, [20, -1120], { unblockable: true, launch: true, heavy: true, word: "FROM BELOW" });
          }
          if (t > 0.92) f.clipFloor = false;
          if (t > 0.98) fade(0.98, 1.1, true);
          if (t >= 1.1) {
            sp.phase = 5;
            f.x = f.homeX;
            f.y = f.standY();
            f.ground = true;
            f.clipFloor = false;
          }
        } else if (sp.phase === 5) {
          fade(1.1, 1.24, false);
          if (t >= 1.26) done();
        }
        break;
      }
      case "sword": {
        // draw, dash through to the far side, the cut lands a beat later and they sink to their knees
        f.sword = true;
        const t = sp.t;
        if (sp.phase === 0 && t >= 0.4) {
          sp.phase = 1;
          f.homeX = f.x;
          const target = Math.max(WALL_L, Math.min(WALL_R, o.x + f.face * 250));
          f.hitT = target;
          f.hitCount = 0;
          this.emit("whoosh");
        }
        if (sp.phase === 1) {
          f.invul = 0.05;
          const u = Math.min(1, (t - 0.4) / 0.12);
          const from = f.homeX, to = f.hitT;
          f.x = from + (to - from) * u;
          f.vx = 0;
          ghost(0.02);
          const crossed = (o.x - from) * (o.x - f.x) <= 0;
          if (crossed && f.hitCount === 0 && this.hittable(o) && Math.abs(o.y - f.y) < 120) f.hitCount = 1;
          if (u >= 1) {
            sp.phase = 2;
            this.fx.push({ kind: "slash", x: from, y: f.pts[NECK].y + 20, vx: to, vy: 0, t: 0, life: 0.7, color: f.ch.color });
            if (f.hitCount === 1) {
              this.slow = 0.35;
              this.slowT = 0.8;
              o.state = "stun";
              o.st = 0;
              o.hitT = 2;
              o.vx = 0;
            }
          }
        }
        if (sp.phase === 2 && t >= 0.95) {
          sp.phase = 3;
          f.sword = false;
          this.emit("slam");
          if (f.hitCount === 1 && o.state !== "ko") {
            const dmg = 18 * f.ch.power * (f.shrinkT > 0 ? 0.35 : 1);
            o.hp = Math.max(0, o.hp - dmg);
            o.flash = 0.12;
            f.combo = 1;
            f.comboDmg = dmg;
            f.comboT = 1.2;
            f.chi = Math.min(300, f.chi + 20);
            this.word(o.x, o.y - 130, "...CUT", "#e9eef5", 1);
            for (let i = 0; i < 14; i++) {
              const a = Math.random() * Math.PI * 2;
              this.fx.push({ kind: "ink", x: o.pts[NECK].x, y: o.pts[NECK].y + 20, vx: Math.cos(a) * 300, vy: Math.sin(a) * 300 - 100, t: 0, life: 0.7, size: 3 + Math.random() * 5 });
            }
            if (o.hp <= 0) this.ko(f, o, { x: o.x, y: o.y - 40 });
            else {
              o.state = "kneel";
              o.st = 0;
              o.vx = 0;
            }
          }
        }
        if (sp.phase >= 1) f.sword = sp.phase < 3;
        if (t > 1.1) done();
        break;
      }
      case "hat": {
        if (sp.phase === 0 && sp.t >= 0.22) {
          sp.phase = 1;
          f.hatOn = false;
          const hd = f.pts[HEAD];
          this.hats.push({ x: hd.x + f.face * 30, y: hd.y - 10, vx: f.face * 720, vy: 0, owner: f.idx, t: 0, back: false, spin: 0 });
          this.emit("orb");
        }
        if (sp.t > 0.45) done();
        break;
      }
      case "snack": {
        if (sp.t > 0.2) f.burger = true;
        if (sp.t > 0.3 && sp.t < 1.7) {
          f.hp = Math.min(100, f.hp + ((100 - f.healFrom) * dt) / 1.4);
          if (Math.floor(sp.t / 0.35) !== Math.floor((sp.t - dt) / 0.35)) {
            this.word(f.pts[HEAD].x + f.face * 30, f.pts[HEAD].y - 30, "NOM", "#ffcf5a", 0.7);
            for (let i = 0; i < 4; i++) this.fx.push({ kind: "ember", x: f.pts[FH].x, y: f.pts[FH].y, vx: (Math.random() - 0.5) * 120, vy: Math.random() * 120, t: 0, life: 0.4, color: "#e0a54f", size: 2.5 });
            this.emit("land");
          }
        }
        if (sp.t >= 1.75) {
          this.word(f.x, f.y - 150, "FULL!", "#9be22e", 0.9);
          done();
        }
        break;
      }
      case "zen": {
        f.invul = 0.05;
        f.vx = 0;
        if (sp.t > 0.3 && sp.t < 2.3) f.hp = Math.min(100, f.hp + (15 * dt) / 2);
        if (Math.floor(sp.t / 0.5) !== Math.floor((sp.t - dt) / 0.5)) this.fx.push({ kind: "ring", x: f.x, y: f.y + 20, vx: 0, vy: 0, t: 0, life: 0.9, size: 1.6, color: f.ch.color });
        if (sp.t >= 2.4) {
          if (o.state === "sit") o.state = "idle";
          done();
        }
        break;
      }
      case "volt": {
        // three bolts, each aimed where they stand a moment before it falls: keep moving
        for (const [k, at] of [[0, 0.3], [1, 0.62], [2, 0.94]] as const) {
          if (sp.t >= at && sp.t - dt < at) this.bolts.push({ x: o.x, t: -0.28, owner: f.idx, last: k === 2, hit: false });
        }
        if (sp.t > 1.3) done();
        break;
      }
      case "rising": {
        ghost();
        if (sp.t > 0.12 && sp.phase === 0) {
          sp.phase = 1;
          f.vy = -1150;
          f.vx = f.face * 160;
          f.ground = false;
        }
        if (sp.t > 0.12 && near(32) && sp.t - f.hitT > 0.1 && f.hitCount < 3) {
          f.hitT = sp.t;
          f.hitCount++;
          const last = f.hitCount === 3;
          this.specialHit(f, o, f.pts[FH], last ? 9 : 4, last ? [200, -1000] : [40, -1100], { launch: true, heavy: last });
        }
        if ((sp.t > 0.3 && f.ground) || sp.t > 1.2) done();
        break;
      }
    }
  }

  private stepOrbs(dt: number) {
    for (const ob of this.orbs) {
      ob.t += dt;
      ob.x += ob.vx * dt;
      const f = this.f[ob.owner], o = this.f[1 - ob.owner];
      if (this.phase === "fight" && this.hittable(o) && this.touches({ x: ob.x, y: ob.y }, 26, o)) {
        this.land(f, o, { dmg: 12, stun: 0.6, kb: [420, -520], at: { x: ob.x, y: ob.y }, heavy: true });
        ob.t = 99;
      }
      if (Math.random() < 0.7) this.fx.push({ kind: "ember", x: ob.x - Math.sign(ob.vx) * 10, y: ob.y + (Math.random() - 0.5) * 16, vx: -ob.vx * 0.1, vy: (Math.random() - 0.5) * 60, t: 0, life: 0.35, color: f.ch.color, size: 3 });
    }
    this.orbs = this.orbs.filter((o) => o.t < 2.2 && o.x > WALL_L - 40 && o.x < WALL_R + 40);
  }

  private stepHats(dt: number) {
    for (const h of this.hats) {
      h.t += dt;
      h.spin += dt * 18;
      const f = this.f[h.owner], o = this.f[1 - h.owner];
      if (!h.back) {
        h.x += h.vx * dt;
        if (this.phase === "fight" && this.hittable(o) && this.touches({ x: h.x, y: h.y }, 30, o)) {
          this.land(f, o, { dmg: 4, stun: 0.45, kb: [60, 0], at: { x: h.x, y: h.y } });
          o.shrinkT = 5;
          this.word(o.x, o.y - 150, "TINY!", "#ffb703", 1.1);
          this.fx.push({ kind: "ring", x: o.x, y: o.y - 40, vx: 0, vy: 0, t: 0, life: 0.5, size: 1.6, color: "#ffb703" });
          h.back = true;
        }
        if (h.t > 0.85 || h.x < WALL_L - 20 || h.x > WALL_R + 20) h.back = true;
      } else {
        const hd = f.pts[HEAD];
        const dx = hd.x - h.x, dy = hd.y - 20 - h.y;
        const d = Math.hypot(dx, dy) || 1;
        h.x += (dx / d) * 820 * dt;
        h.y += (dy / d) * 820 * dt;
        if (d < 30 || h.t > 3) {
          h.t = 99;
          f.hatOn = true;
        }
      }
    }
    this.hats = this.hats.filter((h) => h.t < 99);
  }

  private stepBolts(dt: number) {
    for (const b of this.bolts) {
      b.t += dt;
      if (b.t >= 0 && !b.hit) {
        b.hit = true;
        const f = this.f[b.owner], o = this.f[1 - b.owner];
        this.shake = 12;
        this.emit("zap");
        this.fx.push({ kind: "bolt", x: b.x, y: FLOOR, vx: 0, vy: 0, t: 0, life: 0.28, color: f.ch.color });
        this.dust(b.x, 10);
        if (this.phase === "fight" && this.hittable(o) && Math.abs(o.x - b.x) < 58 * o.s) {
          this.land(f, o, { dmg: b.last ? 9 : 6, stun: b.last ? 1 : 0.7, kb: b.last ? [0, -700] : [0, 0], at: { x: o.x, y: o.pts[NECK].y }, heavy: true, unblockable: true, launch: b.last, word: "ZAP" });
        }
      }
    }
    this.bolts = this.bolts.filter((b) => b.t < 0.4);
  }

  dust(x: number, n: number) {
    for (let i = 0; i < n; i++) this.fx.push({ kind: "dust", x: x + (Math.random() - 0.5) * 40, y: FLOOR - 4, vx: (Math.random() - 0.5) * 300, vy: -Math.random() * 120, t: 0, life: 0.5 + Math.random() * 0.3, size: 6 + Math.random() * 10 });
  }

  private stepFx(dt: number) {
    for (const e of this.fx) {
      e.t += dt;
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      if (e.kind === "ink" || e.kind === "burger") e.vy += 1400 * dt;
      if (e.kind === "burger") {
        e.rot = (e.rot ?? 0) + dt * 8;
        if (e.y > FLOOR - 6) {
          e.y = FLOOR - 6;
          e.vy = 0;
          e.vx *= 0.8;
        }
      }
      if (e.kind === "dust") {
        e.vx *= 0.92;
        e.vy *= 0.92;
      }
      if (e.kind === "spark") {
        e.vx *= 0.9;
        e.vy = e.vy * 0.9 + 600 * dt;
      }
    }
    this.fx = this.fx.filter((e) => e.t < e.life);
  }
}

// ---------------------------------------------------------------- computer player
type Plan = { at: number; inp: Partial<Input> }[];
export class Bot {
  private t = 0;
  private plan: Plan = [];
  private planT = 0;
  private hold: Partial<Input> = {};
  constructor(public level: 0 | 1 | 2) {}
  private fwd(me: Fighter): Partial<Input> {
    return me.face === 1 ? { right: true } : { left: true };
  }
  private back(me: Fighter): Partial<Input> {
    return me.face === 1 ? { left: true } : { right: true };
  }
  think(g: Game, me: Fighter, op: Fighter, dt: number): Input {
    this.t -= dt;
    if (this.plan.length) {
      this.planT += dt;
      let out: Input | null = null;
      while (this.plan.length && this.plan[0].at <= this.planT) out = { ...NO_INPUT, ...this.plan.shift()!.inp };
      if (out) this.hold = out;
      return { ...NO_INPUT, ...this.hold };
    }
    if (this.t > 0) return { ...NO_INPUT, ...this.hold };
    const L = this.level;
    this.t = [0.32, 0.2, 0.1][L] * (0.7 + Math.random() * 0.6);
    this.hold = {};
    if (g.phase !== "fight" || me.state === "ko") return { ...NO_INPUT };
    if (me.state === "down") {
      if (Math.random() < [0.25, 0.5, 0.75][L]) {
        this.hold = Math.random() < 0.6 ? this.back(me) : this.fwd(me);
        this.t = 0.25;
        return { ...NO_INPUT, ...this.hold };
      }
      return { ...NO_INPUT };
    }
    if (me.state === "held") {
      if (Math.random() < [0.15, 0.4, 0.65][L]) return this.go([{ at: 0.1 + Math.random() * 0.3, inp: { throw: true } }, { at: 0.5, inp: {} }]);
      return { ...NO_INPUT };
    }
    if (me.state === "hold") return this.go([{ at: 0.1, inp: { punch: true } }, { at: 0.15, inp: {} }, { at: 0.3, inp: { punch: true } }, { at: 0.35, inp: {} }, { at: 0.45, inp: Math.random() < 0.5 ? this.back(me) : this.fwd(me) }, { at: 0.75, inp: {} }]);
    const dist = Math.abs(op.x - me.x);
    const r = Math.random();
    if (op.state === "down" && !op.otg && dist < 170 && me.ground && r < [0.2, 0.5, 0.8][L]) return this.go([{ at: 0, inp: { ...this.fwd(me) } }, { at: Math.max(0, (dist - 110) / 260), inp: { down: true } }, { at: Math.max(0, (dist - 110) / 260) + 0.03, inp: { down: true, kick: true } }, { at: Math.max(0, (dist - 110) / 260) + 0.08, inp: {} }]);
    if ((op.state === "atk" || op.special) && dist < 180 && me.ground && r < [0.12, 0.42, 0.68][L]) {
      this.hold = { ...this.back(me), down: !!op.move?.low || (op.move?.high && Math.random() < 0.3) };
      this.t = 0.3;
      return { ...NO_INPUT, ...this.hold };
    }
    if (op.state === "air" && dist < 150 && me.ground && r < 0.45 + L * 0.15) return this.go([{ at: 0, inp: { launch: true } }, { at: 0.05, inp: {} }]);
    const range: Partial<Record<SpecialKind, number>> = { orb: 800, teleport: 600, vanish: 700, sword: 520, hat: 800, volt: 900, zen: 2000, snack: 2000 };
    const wantSnack = me.ch.special !== "snack" || me.hp < 55;
    if (me.chi >= me.cost && wantSnack && r < [0.05, 0.14, 0.25][L] && dist < (range[me.ch.special] ?? 300)) return this.go([{ at: 0, inp: { special: true } }, { at: 0.05, inp: {} }]);
    if (dist > 500 && r < 0.08 + L * 0.05) return this.go([{ at: 0, inp: this.fwd(me) }, { at: 0.05, inp: {} }, { at: 0.1, inp: this.fwd(me) }, { at: 0.6, inp: {} }]);
    if (dist > 150) {
      if (r < 0.06 + L * 0.05 && dist < 360) return this.go([{ at: 0, inp: { up: true, ...this.fwd(me) } }, { at: 0.05, inp: this.fwd(me) }, { at: 0.28, inp: { kick: true } }, { at: 0.32, inp: {} }]);
      this.hold = this.fwd(me);
      return { ...NO_INPUT, ...this.hold };
    }
    if (op.state === "block" && r < 0.35) return this.go([{ at: 0, inp: { throw: true } }, { at: 0.05, inp: {} }]);
    if (r < [0.45, 0.72, 0.9][L]) {
      const combos: Plan[] = [
        [{ at: 0, inp: { punch: true } }, { at: 0.18, inp: { punch: true } }, { at: 0.38, inp: { punch: true } }, { at: 0.66, inp: { kick: true } }],
        [{ at: 0, inp: { punch: true } }, { at: 0.18, inp: { punch: true } }, { at: 0.38, inp: { launch: true } }, { at: 0.7, inp: { punch: true } }, { at: 0.95, inp: { punch: true } }, { at: 1.2, inp: { kick: true } }],
        [{ at: 0, inp: { kick: true } }, { at: 0.24, inp: { kick: true } }],
        [{ at: 0, inp: { down: true, kick: true } }],
        [{ at: 0, inp: { punch: true } }, { at: 0.18, inp: { punch: true } }, { at: 0.38, inp: { punch: true } }, { at: 0.62, inp: { punch: true } }, { at: 0.95, inp: { punch: true } }, { at: 1.2, inp: { punch: true } }],
      ];
      const pick = L === 0 ? combos[Math.random() < 0.5 ? 0 : 2] : L === 1 ? combos[Math.floor(Math.random() * combos.length)] : combos[Math.random() < 0.5 ? 1 : Math.floor(Math.random() * combos.length)];
      const plan: Plan = [];
      for (const s of pick) {
        plan.push({ at: s.at * (L === 0 ? 1.3 : 1), inp: { ...s.inp } });
        plan.push({ at: s.at * (L === 0 ? 1.3 : 1) + 0.04, inp: {} });
      }
      plan.sort((a, b) => a.at - b.at);
      return this.go(plan);
    }
    this.hold = r < 0.97 ? this.back(me) : {};
    return { ...NO_INPUT, ...this.hold };
  }
  private go(plan: Plan): Input {
    this.plan = plan.slice();
    this.planT = 0;
    let out: Input = { ...NO_INPUT };
    while (this.plan.length && this.plan[0].at <= 0) out = { ...NO_INPUT, ...this.plan.shift()!.inp };
    this.hold = out;
    return out;
  }
}
