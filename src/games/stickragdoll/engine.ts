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
  /** Hoodie with the hood down, sweatpants with cuffs, a round belly (0–1), a short wrap skirt, a flower in the hair. */
  hoodie?: boolean; sweats?: boolean; belly?: number; skirt?: boolean; flower?: boolean;
};
export type TauntKind = "laugh" | "beckon" | "stop" | "burp" | "bunny" | "zap" | "crack" | "tiptoe";
export const TAUNT_DUR: Record<TauntKind, number> = { laugh: 2.2, beckon: 1.6, stop: 1.6, burp: 2.0, bunny: 2.3, zap: 1.9, crack: 2.0, tiptoe: 1.6 };
export type Lines = { intro: string[]; taunt: string[]; win: string[] };
export type SpecialKind = "rush" | "whirl" | "slam" | "teleport" | "palm" | "orb" | "cyclone" | "rising" | "vanish" | "sword" | "hat" | "snack" | "zen" | "volt";
export type Char = {
  name: string; tag: string; color: string; body: Body;
  speed: number; power: number; weight: number; special: SpecialKind; specialName: string;
  /** Chi a special costs (100 = one bar). */
  cost?: number;
  trait: string; taunt: TauntKind; lines: Lines;
};

export const CHARS: Char[] = [
  { name: "Kuro", trait: "Magician", tag: "Now you see him. Now you're hit.", color: "#4f9dff", body: { h: 1.04, chest: 15, waist: 11, hip: 13, limb: 0.95, hair: "short" }, speed: 1.04, power: 1, weight: 0.98, special: "vanish", specialName: "Vanishing Act", taunt: "bunny",
    lines: { intro: ["Pick a card. Any card.", "Watch closely. Closer.", "Nothing up my sleeves!"], taunt: ["Is this your bunny?", "For my next trick..."], win: ["And now... you vanish!", "Ta-da! Tip your magician."] } },
  { name: "Script", trait: "Serious", tag: "Freezes. Teleports. The cut lands late.", color: "#e9eef5", body: { h: 1.04, chest: 19, waist: 14, hip: 14, limb: 1.1, hair: "short", hoodie: true, sweats: true }, speed: 1.02, power: 1.06, weight: 1.04, special: "sword", specialName: "Lag Spike", taunt: "laugh",
    lines: { intro: ["…", "Focus.", "I do not joke.", "Connection stable. Let's go."], taunt: ["HAHAHA! I can't!", "I'm serious! HAHA!"], win: ["That was not funny. …ok a little.", "Discipline.", "Zero lag. Pure skill."] } },
  { name: "Trickster", trait: "Prankster", tag: "His hat shrinks you. Run.", color: "#ff8a1f", body: { h: 0.98, chest: 14, waist: 11, hip: 13, limb: 0.92, hair: "short", tophat: true }, speed: 1.08, power: 0.95, weight: 0.92, special: "hat", specialName: "Hat Trick", taunt: "beckon",
    lines: { intro: ["Try not to be amazed.", "Autographs after.", "You came to see ME, right?"], taunt: ["Come here. I'll wait.", "C'mon, I'm right here."], win: ["Obviously.", "Say it. I'm the best.", "Another win for the legend."] } },
  { name: "Samon", trait: "Hungry", tag: "Hit him while he eats. Go on.", color: "#7bd94a", body: { h: 1.03, chest: 24, waist: 34, hip: 21, limb: 1.32, hood: true, hair: "none", belly: 1 }, speed: 0.88, power: 1.12, weight: 1.3, special: "snack", specialName: "Snack Break", cost: 200, taunt: "burp",
    lines: { intro: ["Is this gonna take long? I'm hungry.", "Not fat. Fully loaded.", "Smells like snacks in here."], taunt: ["Excuse me. Not sorry.", "That one tasted like onions."], win: ["Winner winner, burger dinner!", "Now where's the buffet?"] } },
  { name: "Syla", trait: "Unbothered", tag: "Sits. Breathes. You wait.", color: "#2fd9c4", body: { h: 0.98, chest: 15, waist: 9, hip: 16, limb: 0.86, female: true, hair: "long", skirt: true }, speed: 1.04, power: 0.96, weight: 0.94, special: "zen", specialName: "Inner Peace", taunt: "stop",
    lines: { intro: ["Breathe in. Lose.", "I'm not in the mood.", "Let's keep this short."], taunt: ["Talk to the hand.", "Not today."], win: ["Namaste. Bye.", "Don't make it weird."] } },
  { name: "Volt", trait: "Hyper", tag: "Calls lightning. Keep moving.", color: "#ffe14a", body: { h: 1, chest: 16, waist: 12, hip: 13, limb: 1, hair: "mohawk" }, speed: 1.06, power: 1, weight: 1, special: "volt", specialName: "Thunder Call", taunt: "zap",
    lines: { intro: ["Hi! I'm Volt! Remember me? No? VOLT!", "Has anyone seen my energy drink?", "I'm new! Be my friend?", "VOLT! Like lightning! …anyone?"], taunt: ["Too much power! Ow.", "I'm fine. Totally fine."], win: ["I WON! Somebody film this!", "Write my name down! VOLT!", "Autographs! Form a line!", "Remember me NOW?!"] } },
  { name: "Ronin", trait: "Dramatic", tag: "Headband, one perfect palm", color: "#ff3b4e", body: { h: 1.04, chest: 17, waist: 13, hip: 14, limb: 1.05, hair: "short", headband: true }, speed: 1, power: 1.08, weight: 1.05, special: "palm", specialName: "Thunder Palm", taunt: "crack",
    lines: { intro: ["I am Ronin. Wanderer. Warrior. Hello.", "You do not know me. Few do.", "My name… is Ronin. Write it down.", "I come from the mountains. Well, the suburbs."], taunt: ["…my back.", "I'm okay. Don't look."], win: ["Bow before Ronin! …anyone?", "Tell the mountains I won.", "A legend is born. Today. Me.", "Spread the word. RONIN."] } },
  { name: "Juno", trait: "Feisty", tag: "Small, quick, rising fang", color: "#b98cff", body: { h: 0.9, chest: 13, waist: 10, hip: 13, limb: 0.88, female: true, hair: "bob" }, speed: 1.14, power: 0.92, weight: 0.85, special: "rising", specialName: "Rising Fang", taunt: "tiptoe",
    lines: { intro: ["Down here! Hi! I'm Juno!", "You don't know me? You will.", "I'm Juno. Don't call me tiny.", "I'm new. And I'm angry."], taunt: ["See? Tall!", "I'm basically a giant."], win: ["J-U-N-O! Remember it!", "Who's tiny NOW?!", "Put me on a poster!", "New girl wins! Deal with it!"] } },
];

/** Each fighter's second colour, worn by the right-hand fighter when both pick the same one. */
const ALT_COLORS: Record<string, string> = {
  Kuro: "#ff6fb5",
  Script: "#8a93a6",
  Trickster: "#5ac8ff",
  Samon: "#ff8a3d",
  Syla: "#ff9ec2",
  Volt: "#b98cff",
  Ronin: "#ffd0a0",
  Juno: "#7bd94a",
};
export function mirrorChar(c: Char): Char {
  return { ...c, color: ALT_COLORS[c.name] ?? "#ffffff" };
}

/** up = jump. Every attack has its own button: punch, kick, launch, throw, special (block is held); run = hold to run. */
export type Input = { left: boolean; right: boolean; up: boolean; down: boolean; punch: boolean; kick: boolean; launch: boolean; throw: boolean; block: boolean; special: boolean; run: boolean; taunt: boolean };
const PRESS_KEYS = ["punch", "kick", "launch", "throw", "special", "taunt", "up"] as const;
export const NO_INPUT: Input = { left: false, right: false, up: false, down: false, punch: false, kick: false, launch: false, throw: false, block: false, special: false, run: false, taunt: false };

import { draw as drawLine, drawPair, React, REL, REL_W, Rel, SIDE, SIDE_HIT, STRANGER, WKey, WLINES, WLINES_FOR } from "./lines";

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
  id: MoveId | "weapon"; wk?: WeaponKind; dizzy?: number; dur: number; a0: number; a1: number; dmg: number; stun: number; kb: [number, number];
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

export type State = "idle" | "walk" | "crouch" | "jump" | "atk" | "stun" | "air" | "down" | "getup" | "block" | "cblock" | "bstun" | "throw" | "thrown" | "hold" | "held" | "roll" | "run" | "wall" | "kneel" | "sit" | "taunt" | "ko" | "win" | "lose";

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
  /** Samon's belly bop (pose + belly pulse). */
  bopT = 0;
  /** Taunt lines/words already said this taunt (bit per cue). */
  cues = 0;
  /** When they last said something (so lines don't pile up). */
  sayAt = -9;
  /** The weapon in hand, and how many hits it has left. */
  weapon: { kind: WeaponKind; uses: number } | null = null;
  /** A traffic cone stuck on the head: can't see, left and right swap. */
  coneT = 0;
  /** Nunchucks: this swing hits yourself. */
  selfHit = false;
  /** Seconds holding something metal while Volt is around (lightning comes). */
  zapT = 0;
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
  /** When Special was last pressed with enough chi: a press during a move or a hit is kept for a moment and used as soon as the fighter is free. */
  specialAt = -9;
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
    this.specialAt = -9;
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
    this.bopT = 0;
    this.weapon = null;
    this.coneT = 0;
    this.selfHit = false;
    this.zapT = 0;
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
    else if (st === "taunt") p = this.tauntPose(time);
    if (this.special) p = this.specialPose(p);
    if (this.bopT > 0) p = mix(p, { lean: -0.42, dy: 10, fh: [-20, -6], bh: [-30, 0], ff: [30, 68], bf: [-28, 68] });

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

  private tauntPose(time: number): Pose {
    const t = this.st;
    const kind = this.ch.taunt;
    const dur = TAUNT_DUR[kind];
    const w = Math.min(1, ease(Math.min(1, t / 0.2)), ease(Math.min(1, Math.max(0, dur - t) / 0.25)));
    let q: Partial<Pose> = {};
    const sn = Math.sin;
    switch (kind) {
      case "laugh": // flat on his back, rolling around laughing, legs kicking
        q = { lean: 0, dy: 50, rot: -1.38 + sn(t * 11) * 0.22, ff: [34 + sn(t * 17) * 14, 40], bf: [16 - sn(t * 17) * 14, 50], fh: [18, 44 + sn(t * 22) * 4], bh: [6, 48], tilt: -0.3 + sn(t * 22) * 0.15 };
        break;
      case "beckon": // chin up, hand on hip, "come here" with the other hand
        q = { lean: -0.12, tilt: -0.28, fh: [42 - Math.max(0, sn(t * 11)) * 16, -20 - Math.max(0, sn(t * 11)) * 6], bh: [-8, 30], ff: [16, 68], bf: [-14, 68] };
        break;
      case "stop": // palm out, head turned away
        q = { lean: -0.08, tilt: -0.5, fh: [50, -34], bh: [-4, 28], dy: 6 };
        break;
      case "burp":
        q = t < 1.2
          ? { lean: -0.12, dy: 8, fh: [30 + Math.cos(t * 9) * 8, 34 + sn(t * 9) * 7], bh: [10, 30], tilt: -0.1 }
          : { lean: -0.34, dy: 10, fh: [30, 26], bh: [8, 32], tilt: -0.45 + sn(t * 40) * 0.05 };
        break;
      case "bunny": // reaches behind... pulls a hat out... then a bunny out of the hat
        if (t < 0.45) q = { lean: 0.32, dy: 14, bh: [-34, 52], fh: [24, -6], tilt: 0.3 };
        else if (t < 0.85) q = { lean: 0.05, dy: 8, bh: [22, 14], fh: [26, -6] };
        else if (t < 1.2) q = { lean: 0.12, dy: 10, bh: [22, 14], fh: [22, 6 + sn(t * 30) * 3] };
        else q = { lean: -0.08, dy: 6, bh: [22, 14], fh: [24, -58], tilt: -0.15 };
        break;
      case "zap":
        q = t < 1.0
          ? { lean: -0.05, dy: 14 + sn(t * 50) * 1.5, fh: [30, -40], bh: [-26, -38] }
          : { lean: 0, dy: 4, fh: [40, 8 + sn(t * 70) * 6], bh: [-38, 10 - sn(t * 70) * 6], ff: [26, 68], bf: [-24, 68], tilt: sn(t * 60) * 0.1 };
        break;
      case "crack":
        q = t < 1.15
          ? { lean: -0.1, dy: 10, fh: [10 + (t / 1.15) * 40, -10 - (t / 1.15) * 44], bh: [-40, -10], ff: [16, 36], bf: [-6, 68] }
          : { lean: 0.62, dy: 16, fh: [24, 30], bh: [-16, 46], ff: [20, 68], bf: [-20, 68], tilt: 0.2 };
        break;
      case "tiptoe":
        q = { dy: -6 + Math.abs(sn(t * 10)) * -4, lean: -0.04, fh: [10, -72], bh: [-6, -66], ff: [12, 64], bf: [-10, 64], tilt: -0.2 };
        break;
    }
    void time;
    return lerpPose(STANCE, mix(STANCE, q), w);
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
        // 1 tap on the shoulder · 2 boot · 3 bouncing on the head · 4 whack-a-mole · 5 bow
        if (sp.phase === 1) return mix(p, { fh: [46, -26 + Math.sin(t * 40) * 4], bh: [-10, 20], lean: 0.05 });
        if (sp.phase === 2) return mix(p, t < 0.6 ? { ff: [-34, 46], lean: 0.25, fh: [20, -24], bh: [-24, -6] } : { ff: [78, 6], lean: -0.42, fh: [-10, -20], bh: [-30, 0] });
        if (sp.phase === 3) return t < 1.3 ? mix(p, { ...JUMP, ff: [6, 72], bf: [-6, 72], fh: [24, -56 + Math.sin(t * 30) * 10], bh: [-24, -52 - Math.sin(t * 30) * 10], lean: 0 }) : mix(p, { ...JUMP, ff: t < 1.38 ? [40, -30] : [44, 66], lean: 0.25, fh: [10, -40] });
        if (sp.phase === 4) return t < 1.95 ? mix(p, { fh: [22, -34], bh: [-14, -34], lean: 0, dy: 4 }) : mix(p, { fh: [36, -78], lean: -0.15, dy: -4 });
        if (sp.phase === 5) return mix(p, { lean: 0.78, dy: 14, fh: [4, 30], bh: [-52, -8], tilt: 0.3 });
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

// ---------------------------------------------------------------- weapons
export type WeaponKind = "bat" | "pan" | "nunchucks" | "chicken" | "chair" | "banana" | "cone" | "umbrella" | "rake";
type Tpl = "swing" | "overhead" | "poke";
type WMove = { tpl: Tpl; dur: number; dmg: number; stun: number; kb: [number, number]; heavy?: boolean; launch?: boolean; wall?: boolean; word: string; dizzy?: number };
type WDef = { uses: number; len: number; metal?: boolean; P: WMove; K: WMove; thrown: { dmg: number; kb: [number, number]; word: string; heavy?: boolean; dizzy?: number } };
export const WEAPON: Record<WeaponKind, WDef> = {
  bat: { uses: 4, len: 74, P: { tpl: "swing", dur: 0.42, dmg: 8, stun: 0.5, kb: [520, -260], word: "WHACK" }, K: { tpl: "swing", dur: 0.66, dmg: 13, stun: 0.7, kb: [1150, -480], heavy: true, wall: true, word: "HOME RUN!" }, thrown: { dmg: 8, kb: [420, -300], word: "THUNK" } },
  pan: { uses: 5, len: 40, metal: true, P: { tpl: "overhead", dur: 0.36, dmg: 6, stun: 0.75, kb: [60, 0], word: "BONK!", dizzy: 1.2 }, K: { tpl: "swing", dur: 0.44, dmg: 8, stun: 0.6, kb: [420, -200], word: "BONK!" }, thrown: { dmg: 7, kb: [200, -200], word: "BONK!", dizzy: 1.2 } },
  nunchucks: { uses: 9, len: 44, metal: true, P: { tpl: "swing", dur: 0.2, dmg: 3.5, stun: 0.3, kb: [60, 0], word: "WHAP" }, K: { tpl: "overhead", dur: 0.28, dmg: 5, stun: 0.4, kb: [140, -60], word: "WHAP WHAP" }, thrown: { dmg: 5, kb: [240, -200], word: "WHAP" } },
  chicken: { uses: 6, len: 52, P: { tpl: "swing", dur: 0.3, dmg: 1, stun: 0.4, kb: [1050, -520], word: "SQUEAK!" }, K: { tpl: "overhead", dur: 0.36, dmg: 1, stun: 0.4, kb: [700, -900], launch: true, word: "SQUEAK!" }, thrown: { dmg: 1, kb: [900, -500], word: "SQUEAK!" } },
  chair: { uses: 1, len: 50, metal: true, P: { tpl: "overhead", dur: 0.56, dmg: 16, stun: 0.8, kb: [700, -700], heavy: true, launch: true, word: "CRASH!" }, K: { tpl: "swing", dur: 0.6, dmg: 16, stun: 0.8, kb: [1100, -500], heavy: true, wall: true, word: "CRASH!" }, thrown: { dmg: 12, kb: [600, -500], word: "CRASH!", heavy: true } },
  banana: { uses: 1, len: 26, P: { tpl: "poke", dur: 0.3, dmg: 0, stun: 0, kb: [0, 0], word: "" }, K: { tpl: "poke", dur: 0.3, dmg: 0, stun: 0, kb: [0, 0], word: "" }, thrown: { dmg: 3, kb: [120, -120], word: "SPLAT" } },
  cone: { uses: 1, len: 34, P: { tpl: "overhead", dur: 0.36, dmg: 3, stun: 0.5, kb: [40, 0], word: "BONK" }, K: { tpl: "overhead", dur: 0.36, dmg: 3, stun: 0.5, kb: [40, 0], word: "BONK" }, thrown: { dmg: 3, kb: [60, 0], word: "BONK" } },
  umbrella: { uses: 6, len: 66, metal: true, P: { tpl: "poke", dur: 0.32, dmg: 5, stun: 0.45, kb: [220, 0], word: "POKE" }, K: { tpl: "swing", dur: 0.42, dmg: 7, stun: 0.5, kb: [420, -220], word: "THWAP" }, thrown: { dmg: 5, kb: [260, -160], word: "THWAP" } },
  rake: { uses: 5, len: 84, P: { tpl: "poke", dur: 0.36, dmg: 6, stun: 0.5, kb: [300, 0], word: "POKE" }, K: { tpl: "overhead", dur: 0.48, dmg: 8, stun: 0.6, kb: [300, -300], word: "THWACK!" }, thrown: { dmg: 6, kb: [300, -200], word: "THWACK!" } },
};
const TPL: Record<Tpl, Key[]> = {
  swing: [[0, {}], [0.36, { fh: [-24, -46], bh: [-30, -30], lean: -0.1 }], [0.56, { fh: [70, -14], bh: [40, -6], lean: 0.4, ff: [36, 68], bf: [-30, 68] }], [0.82, { fh: [56, 10], lean: 0.35 }], [1, {}]],
  overhead: [[0, {}], [0.4, { fh: [0, -84], bh: [-6, -78], lean: -0.15 }], [0.58, { fh: [62, 20], bh: [52, 26], lean: 0.5, dy: 14 }], [0.86, { fh: [58, 24], lean: 0.45, dy: 14 }], [1, {}]],
  poke: [[0, {}], [0.32, { fh: [4, -14], lean: 0 }], [0.52, { fh: [80, -16], lean: 0.45, ff: [38, 68], bf: [-30, 68] }], [0.82, { fh: [76, -16], lean: 0.45 }], [1, {}]],
};
function weaponMove(k: WeaponKind, heavy: boolean, lag: number): Move {
  const w = WEAPON[k][heavy ? "K" : "P"];
  const dur = w.dur + lag;
  return { id: "weapon", wk: k, dur, a0: w.dur * 0.46 + lag, a1: w.dur * 0.66 + lag, dmg: w.dmg, stun: w.stun, kb: w.kb, limb: FH, r: 24, keys: TPL[w.tpl], heavy: w.heavy, launch: w.launch, wall: w.wall, word: w.word, dizzy: w.dizzy, travel: 18 };
}
/** A weapon lying around, falling from the sky, or flying after a throw. Banana peels and rakes on the floor are traps. */
export type Item = { kind: WeaponKind; x: number; y: number; vx: number; vy: number; rot: number; vr: number; state: "fall" | "floor" | "fly"; owner: number; t: number; uses: number; peel?: boolean; trap?: boolean; immune?: number; catchRoll?: number };
export const STAGE_WEAPONS: WeaponKind[] = ["bat", "pan", "nunchucks", "chicken", "chair", "banana"];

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
  kind: "spark" | "ink" | "dust" | "word" | "ring" | "flash" | "speed" | "shock" | "ember" | "slash" | "bolt" | "burger" | "say" | "bunny";
  x: number; y: number; vx: number; vy: number; t: number; life: number; size?: number; color?: string; text?: string; rot?: number; owner?: number;
};
export type Ev = "light" | "heavy" | "kick" | "whoosh" | "block" | "parry" | "grab" | "tech" | "roll" | "zap" | "launch" | "bounce" | "land" | "throw" | "ko" | "round" | "fight" | "special" | "slam" | "orb" | "jump" | "win" | "perfect";
export type Phase = "intro" | "fight" | "ko" | "roundEnd" | "over";
type HitSpec = { proj?: boolean; wk?: WeaponKind; dizzy?: number; dmg: number; stun: number; kb: [number, number]; launch?: boolean; knock?: boolean; heavy?: boolean; spike?: boolean; wall?: boolean; at: V; word?: string; unblockable?: boolean; kick?: boolean; low?: boolean; overhead?: boolean };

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
  /** Buttons pressed during the hit-freeze, used on the next step. */
  pend: [Partial<Input>, Partial<Input>] = [{}, {}];
  shake = 0;
  zoomPunch = 0;
  banner: { text: string; sub?: string; t: number; color: string } | null = null;
  winner = -1;
  roundWinner = -1;
  orbs: { x: number; y: number; vx: number; owner: number; t: number }[] = [];
  hats: { x: number; y: number; vx: number; vy: number; owner: number; t: number; back: boolean; spin: number }[] = [];
  /** Lightning: a marker on the floor (t < 0), then the bolt (t ≥ 0). */
  bolts: { x: number; t: number; owner: number; last: boolean; hit: boolean; target?: number }[] = [];
  intro: [string, string] | null = null;
  /** Weapon pickups: on/off, which ones this stage drops, the ones in play. */
  weaponsOn = true;
  pool: WeaponKind[] = STAGE_WEAPONS;
  items: Item[] = [];
  spawnT = 5;
  /** Playtest helper (?fullchi): both start every round with a full chi meter. */
  fullChi = false;
  constructor(a: Char, b: Char, public roundTime = 60, fullChi = false) {
    this.fullChi = fullChi;
    // a mirror match: the second fighter wears the alternate colour so the two never look alike
    if (b.name === a.name) b = mirrorChar(b);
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
    this.items = [];
    this.spawnT = 3 + Math.random() * 2;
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
      // a button tapped during the hit-freeze still counts once the world moves again
      for (const i of [0, 1]) for (const k of PRESS_KEYS) if (inputs[i][k] && !this.f[i].prev[k]) this.pend[i][k] = true;
      return;
    }
    for (const i of [0, 1])
      if (Object.keys(this.pend[i]).length) {
        inputs = [...inputs] as [Input, Input];
        inputs[i] = { ...inputs[i], ...this.pend[i] };
        this.pend[i] = {};
      }
    const sdt = dt * this.slow;
    this.phaseT += sdt;
    const crossed = (k: number) => this.phaseT >= k && this.phaseT - sdt < k;
    if (this.phase === "intro") {
      // round 1: both say their line before FIGHT!
      const talk = this.round === 1 ? 1.1 : 0;
      if (talk && crossed(0.1)) {
        // two who know each other have a little exchange; strangers say their own line
        const r = this.rel(this.f[0]);
        if (r) {
          this.intro = drawPair(`${this.f[0].ch.name}>${this.f[1].ch.name}:open`, r.open);
          this.say(this.f[0], this.intro[0], 1.25);
        } else {
          // a main fighter meeting a side character: "who are you?" / the side character introduces themselves and gets brushed off
          const [a, b] = this.f;
          const sa = STRANGER[a.ch.name], sb = STRANGER[b.ch.name];
          const intro = (f: Fighter) => drawLine(`${f.ch.name}:intro`, f.ch.lines.intro);
          if (sa && SIDE.has(b.ch.name)) this.intro = [drawLine(`${a.ch.name}:open`, sa.open), intro(b)];
          else if (sb && SIDE.has(a.ch.name)) this.intro = [intro(a), drawLine(`${b.ch.name}:reply`, sb.reply)];
          else this.intro = [intro(a), intro(b)];
          this.say(a, this.intro[0], 1.25);
        }
      }
      if (talk && crossed(1.0)) this.say(this.f[1], this.intro ? this.intro[1] : drawLine(`${this.f[1].ch.name}:intro`, this.f[1].ch.lines.intro), 1.25);
      if (this.phaseT > 1.0 + talk && this.banner?.text.startsWith("ROUND")) {
        this.banner = { text: "FIGHT!", t: 0, color: "#ff3b3b" };
        this.emit("fight");
      }
      if (this.phaseT > 1.6 + talk) {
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
      if (crossed(0.7) && this.roundWinner >= 0) this.talk(this.f[this.roundWinner], "win");
      if (this.phaseT > 2.6) this.afterRound();
    } else if (this.phase === "roundEnd") {
      if (crossed(0.3) && this.roundWinner >= 0) this.talk(this.f[this.roundWinner], "win");
      if (this.phaseT > 2.2) this.afterRound();
    }
    const live = this.phase === "fight";
    for (const f of this.f) this.stepFighter(f, live ? inputs[f.idx] : NO_INPUT, sdt);
    this.faceEachOther();
    this.separate();
    if (live) this.hits();
    this.stepOrbs(sdt);
    this.stepHats(sdt);
    this.stepBolts(sdt);
    this.stepItems(sdt);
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
    if (f.coneT > 0) {
      f.coneT -= dt;
      inp = { ...inp, left: inp.right, right: inp.left };
      if (f.coneT <= 0) this.word(f.x, f.y - 130, "I CAN SEE!", "#fff3e2", 0.7);
    }
    const pressed = (k: keyof Input) => inp[k] && !f.prev[k];
    if (pressed("punch")) f.pressedAt.punch = this.time;
    if (pressed("kick")) f.pressedAt.kick = this.time;
    const prevBack = f.face === 1 ? f.prev.left : f.prev.right;
    const backNow = f.face === 1 ? inp.left : inp.right;
    if (pressed("block") || (backNow && !prevBack)) f.blockPress = this.time;
    const fwd = f.face === 1 ? inp.right : inp.left;
    const back = f.face === 1 ? inp.left : inp.right;
    // shrunk by the hat: too scared to fight back, only run (and jump, block)
    const scared = f.shrinkT > 0;
    const pP = !scared && pressed("punch"), pK = !scared && pressed("kick"), pS = !scared && pressed("special"), pU = pressed("up"), pL = !scared && pressed("launch"), pT = !scared && pressed("throw"), pTa = !scared && pressed("taunt");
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
    if (pS && f.chi >= f.cost) f.specialAt = this.time;
    const wantS = !scared && f.chi >= f.cost && this.time - f.specialAt < 0.45;
    const throwTry = pT || (!scared && Math.abs(f.pressedAt.punch - f.pressedAt.kick) < 0.09 && (pP || pK));
    // something is coming at us: holding back (or Block) guards instead of walking away
    const threat = ((o.state === "atk" || !!o.special) && Math.abs(o.x - f.x) < 280) || this.orbs.some((ob) => ob.owner === o.idx && Math.abs(ob.x - f.x) < 320);
    const guard = inp.block || (back && threat);
    const near = !f.weapon && this.weaponsOn ? this.items.find((it) => it.state === "floor" && !it.peel && Math.abs(it.x - f.x) < 62 * f.s) : undefined;
    if (free && f.ground) {
      if (pT && near) {
        f.buffered = null;
        this.pickUp(f, near);
      } else if (pT && f.weapon) {
        f.buffered = null;
        this.throwWeapon(f);
      } else if (throwTry) {
        f.buffered = null;
        this.start(f, M.grab);
      } else if (wantS) {
        this.startSpecial(f, o);
      } else if (pTa) {
        f.state = "taunt";
        f.st = 0;
        f.vx = 0;
        f.cues = 0;
        f.running = 0;
        f.buffered = null;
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
        if (f.weapon && (k === "P" || k === "K")) this.swing(f, k === "K");
        else {
          const m = k === "L" ? M.launch : k === "dK" ? M.sweep : k === "dP" ? M.upper : k.endsWith("P") ? M.jab : M.front;
          this.start(f, m);
        }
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
      } else if (wantS) this.startSpecial(f, o);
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
    if (f.state === "taunt") this.stepTaunt(f);
    if (f.bopT > 0) f.bopT -= dt;
    if (scared && f.ground && Math.random() < dt * 0.6) this.word(f.x, f.y - 110 * f.s, ["EEP!", "NOPE", "HELP!", "MOMMY"][Math.floor(Math.random() * 4)], "#ffe9c9", 0.55);

    if (f.weapon?.kind === "umbrella" && !f.ground && f.vy > 240 && (f.state === "jump" || f.state === "atk")) f.vy = 240;
    // lightning finds metal while Volt is in the fight
    const voltHere = this.f.some((x) => x.ch.name === "Volt");
    if (voltHere && f.weapon && WEAPON[f.weapon.kind].metal && this.phase === "fight") {
      f.zapT += dt;
      if (f.zapT > 5.5) {
        f.zapT = 0;
        const owner = this.f.find((x) => x.ch.name === "Volt")!.idx;
        this.bolts.push({ x: f.x, t: -0.5, owner, last: false, hit: false, target: f.idx });
      }
    } else f.zapT = 0;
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
      let pt = f.pts[m.limb];
      if (m.wk) {
        const w = WEAPON[m.wk];
        const e = f.pts[FE], hnd = f.pts[FH];
        const l = Math.hypot(hnd.x - e.x, hnd.y - e.y) || 1;
        pt = { x: hnd.x + ((hnd.x - e.x) / l) * w.len * f.s, y: hnd.y + ((hnd.y - e.y) / l) * w.len * f.s, px: 0, py: 0 };
        if (f.selfHit) {
          // nunchucks: right in your own face
          f.selfHit = false;
          f.hitDone = true;
          f.hp = Math.max(1, f.hp - 3);
          f.flash = 0.1;
          f.state = "stun";
          f.st = 0;
          f.hitT = 0.6;
          f.move = null;
          this.word(f.pts[HEAD].x, f.pts[HEAD].y - 30, "OW! MY FACE", "#fff3e2", 0.85);
          this.emit("light");
          this.wsay(f, "self", 1);
          continue;
        }
      }
      if (m.grab) {
        if (o.ground && o.state !== "getup" && Math.abs(o.x - f.x) < 125 * f.s) {
          f.hitDone = true;
          this.doThrow(f, o);
        }
        continue;
      }
      if (!this.touches(pt, m.r, o)) continue;
      f.hitDone = true;
      if (m.wk === "banana") continue;
      const landed = this.land(f, o, { wk: m.wk, dizzy: m.dizzy, dmg: m.dmg, stun: m.stun, kb: m.kb, launch: m.launch, knock: m.knock, heavy: m.heavy, spike: m.spike, wall: m.wall, at: { x: pt.x, y: pt.y }, word: m.word, kick: m.limb === FF, low: m.low, overhead: m.air });
      if (m.wk && f.weapon) {
        if (landed && m.wk === "cone") this.coneOn(o);
        if (landed || m.wk === "chair") this.useUp(f);
      }
    }
  }

  private land(f: Fighter, o: Fighter, h: HitSpec): boolean {
    // Samon eating: close hits get belly-bopped back for double damage, anything from afar just bounces off
    if (o.special?.kind === "snack" && o.special.t > 0.15) {
      if (Math.abs(f.x - o.x) < 260 && Math.abs(f.y - o.y) < 160 && f.state !== "ko") {
        o.face = f.x >= o.x ? 1 : -1;
        o.bopT = 0.32;
        this.word(o.x + o.face * 30, o.y - 150, "BELLY BOP!", o.ch.color, 1.1);
        this.fx.push({ kind: "ring", x: o.x + o.face * 30, y: o.y - 10, vx: 0, vy: 0, t: 0, life: 0.4, size: 1.8, color: o.ch.color });
        f.move = null;
        this.clearSpecial(f);
        if (f.state === "taunt") f.state = "idle";
        this.react(o, "bop");
        this.react(f, "bopped");
        this.land(o, f, { dmg: (2 * h.dmg * f.ch.power) / o.ch.power, stun: 0.7, kb: [980, -560], at: { x: (f.x + o.x) / 2, y: o.y - 20 }, heavy: true, unblockable: true, wall: true });
      } else this.word(o.x, o.y - 140, "NOT NOW", "#fff3e2", 0.7);
      return false;
    }
    // a pan swung into a hit: CLANG
    if (o.move?.wk === "pan" && o.state === "atk" && o.mt < o.move.a1 + 0.06 && !h.proj && o.face === (f.x > o.x ? 1 : -1)) {
      this.word(h.at.x, h.at.y - 30, "CLANG!", "#cfe6ff", 1);
      f.state = "stun";
      f.st = 0;
      f.hitT = 0.5;
      f.move = null;
      f.vx = -f.face * 200;
      this.freeze = 0.06;
      this.emit("parry");
      return false;
    }
    // an open umbrella stops anything flying at you
    if (h.proj && o.weapon?.kind === "umbrella" && (o.state === "block" || o.state === "cblock" || o.state === "bstun")) {
      this.word(h.at.x, h.at.y - 30, "BLOCKED", "#cfe6ff", 0.8);
      this.emit("block");
      return false;
    }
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
        return false;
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
      return false;
    }
    // damage, scaled down over a long combo
    f.combo = f.comboT > 0 ? f.combo + 1 : 1;
    const pr = Math.max(0.35, 1 - (f.combo - 1) * 0.08);
    if (o.state === "taunt") this.word(o.x, o.y - 140, "RUDE!", "#fff3e2", 0.8);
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
    if (o.state === "sit" || o.state === "kneel" || o.state === "taunt") o.state = "stun";
    if (o.weapon && (h.heavy || h.launch || h.knock || !o.ground)) this.dropWeapon(o);
    if (h.dizzy) o.dizzy = Math.max(o.dizzy, h.dizzy);
    o.st = 0;
    o.hitT = h.stun;
    if (o.hp <= 0) {
      this.ko(f, o, h.at);
      return true;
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
    if (h.wk) this.weaponHitLines(f, o, h.wk);
    else if (h.heavy || h.launch || h.knock || f.combo >= 3) this.hitLine(f, 0.38);
    return true;
  }

  private ko(f: Fighter, o: Fighter, at: V) {
    this.dropWeapon(o);
    o.coneT = 0;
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
    this.dropWeapon(o);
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
    if (!this.react(o, "thrown")) this.hitLine(f, 0.5);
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

  /** A speech bubble over a fighter's head. */
  say(f: Fighter, text: string, life = 1.7) {
    f.sayAt = this.time;
    this.fx = this.fx.filter((e) => !(e.kind === "say" && e.owner === f.idx));
    this.fx.push({ kind: "say", x: f.x, y: f.y, vx: 0, vy: 0, t: 0, life, text, owner: f.idx, color: f.ch.color });
  }
  pick(l: string[]) {
    return l[Math.floor(Math.random() * l.length)];
  }
  sayLine(f: Fighter, which: keyof Lines) {
    this.say(f, this.pick(f.ch.lines[which]));
  }
  /** Last win line said by each side (the end screen shows it). */
  winLine: [string, string] = ["", ""];
  private rel(f: Fighter): Rel | undefined {
    return REL[f.ch.name]?.[this.f[1 - f.idx].ch.name];
  }
  /** A line for this matchup if the two know each other; generic lines otherwise (intro/taunt/win only). */
  talk(f: Fighter, cat: "hit" | "taunt" | "special" | "win") {
    const r = this.rel(f);
    const key = `${f.ch.name}>${this.f[1 - f.idx].ch.name}:${cat}`;
    let text: string | null = null;
    const o = this.f[1 - f.idx];
    const st = STRANGER[f.ch.name];
    if (r && r[cat].length) text = drawLine(key, r[cat]);
    else if (st && SIDE.has(o.ch.name) && (cat === "hit" || cat === "win") && st[cat].length) {
      // they barely notice side characters: only the odd remark mid-fight
      if (cat === "hit" && Math.random() > 0.3) return false;
      text = drawLine(key, st[cat]);
    }
    else if (cat === "hit" && SIDE_HIT[f.ch.name]) text = drawLine(`${f.ch.name}:hit`, SIDE_HIT[f.ch.name]);
    else if (cat === "taunt" || cat === "win") text = drawLine(`${f.ch.name}:${cat}`, f.ch.lines[cat]);
    if (!text) return false;
    this.say(f, text);
    if (cat === "win") this.winLine[f.idx] = text;
    return true;
  }
  /** f reacts to something (being shrunk, thrown, the other's special...). */
  react(f: Fighter, kind: React) {
    const l = this.rel(f)?.react?.[kind];
    if (!l?.length) return false;
    this.say(f, drawLine(`${f.ch.name}>${this.f[1 - f.idx].ch.name}:${kind}`, l));
    return true;
  }
  private hitLine(f: Fighter, chance: number) {
    if (this.phase === "fight" && this.time - f.sayAt > 3 && Math.random() < chance) this.talk(f, "hit");
  }

  private stepTaunt(f: Fighter) {
    const t = f.st;
    const kind = f.ch.taunt;
    const cue = (bit: number, at: number, fn: () => void) => {
      if (t >= at && !(f.cues & bit)) {
        f.cues |= bit;
        fn();
      }
    };
    f.vx = 0;
    const hd = f.pts[HEAD];
    cue(1, 0.05, () => this.talk(f, "taunt"));
    cue(1024, kind === "bunny" ? 1.3 : 0.9, () => this.react(this.f[1 - f.idx], "oppTaunt"));
    if (kind === "laugh") {
      cue(2, 0.35, () => this.word(hd.x, hd.y - 40, "HA", "#fff3e2", 0.7));
      cue(4, 0.8, () => this.word(hd.x + 20, hd.y - 50, "HAHA", "#fff3e2", 0.8));
      cue(8, 1.3, () => this.word(hd.x - 10, hd.y - 50, "HAHAHA", "#fff3e2", 0.9));
    } else if (kind === "beckon") {
      cue(2, 0.4, () => this.word(f.pts[FH].x, f.pts[FH].y - 40, "C'MON", f.ch.color, 0.7));
    } else if (kind === "stop") {
      cue(2, 0.3, () => this.fx.push({ kind: "ring", x: f.pts[FH].x, y: f.pts[FH].y, vx: 0, vy: 0, t: 0, life: 0.35, size: 0.7, color: f.ch.color }));
    } else if (kind === "burp") {
      cue(2, 0.5, () => this.word(f.pts[FH].x, f.pts[FH].y - 20, "*rub rub*", "#fff3e2", 0.6));
      cue(4, 1.25, () => {
        this.word(hd.x + f.face * 40, hd.y - 30, "BUURRRP!", f.ch.color, 1.3);
        this.shake = 8;
        for (let i = 0; i < 8; i++) this.fx.push({ kind: "dust", x: hd.x + f.face * 24, y: hd.y + 6, vx: f.face * (120 + Math.random() * 200), vy: (Math.random() - 0.6) * 120, t: 0, life: 0.8, size: 10 + Math.random() * 10, color: "#9be26a" });
        this.emit("slam");
      });
    } else if (kind === "bunny") {
      cue(2, 0.45, () => {
        this.word(f.pts[BH].x, f.pts[BH].y - 30, "POP", "#fff3e2", 0.7);
        this.emit("land");
      });
      // now and then the hat gives him a weapon instead of a bunny
      cue(2048, 0.05, () => {
        if (this.weaponsOn && !f.weapon && Math.random() < 0.3) f.cues |= 4096;
      });
      if (f.cues & 4096) {
        cue(4, 1.22, () => {
          const k = this.pool[Math.floor(Math.random() * this.pool.length)];
          f.weapon = { kind: k, uses: WEAPON[k].uses };
          this.word(hd.x, hd.y - 60, k.toUpperCase() + "?!", f.ch.color, 1);
          this.wsay(f, "hat", 1);
        });
      } else {
        cue(4, 1.22, () => this.word(hd.x, hd.y - 60, "TA-DA!", f.ch.color, 1));
        cue(8, 2.05, () => this.fx.push({ kind: "bunny", x: f.pts[FH].x, y: FLOOR, vx: f.face * 170, vy: 0, t: 0, life: 2.6, rot: f.face }));
      }
    } else if (kind === "zap") {
      if (t < 1 && Math.random() < 0.5) this.fx.push({ kind: "spark", x: f.x + (Math.random() - 0.5) * 60, y: f.y - Math.random() * 120, vx: (Math.random() - 0.5) * 300, vy: -Math.random() * 300, t: 0, life: 0.2, color: f.ch.color, size: 2 });
      cue(2, 1.0, () => {
        this.word(hd.x, hd.y - 50, "BZZT!", f.ch.color, 1.2);
        f.flash = 0.25;
        this.fx.push({ kind: "bolt", x: f.x, y: 0, vx: 0, vy: 0, t: 0, life: 0.3, color: f.ch.color });
        this.emit("zap");
      });
      cue(4, 1.45, () => this.word(hd.x, hd.y - 40, "...ow", "#fff3e2", 0.7));
    } else if (kind === "crack") {
      cue(2, 0.2, () => this.word(hd.x, hd.y - 50, "HAAAA...", "#fff3e2", 0.7));
      cue(4, 1.2, () => {
        this.word(f.pts[HIP].x, f.pts[HIP].y - 30, "CRACK!", f.ch.color, 1.1);
        this.emit("heavy");
      });
    } else if (kind === "tiptoe") {
      cue(2, 0.3, () => this.word(hd.x, hd.y - 60, "TALL!", f.ch.color, 0.9));
    }
    if (t >= TAUNT_DUR[kind]) {
      f.state = "idle";
      f.st = 0;
      f.chi = Math.min(300, f.chi + 25);
    }
  }

  // ---------------------------------------------------------------- weapons
  /** A weapon line (chance, and not right after another line). */
  wsay(f: Fighter, key: WKey, chance = 0.5, kind?: WeaponKind) {
    if (Math.random() > chance || this.time - f.sayAt < 1.5) return false;
    const spec = kind ? WLINES_FOR[f.ch.name]?.[kind]?.[key as "pickup" | "hit"] : undefined;
    const l = spec ?? WLINES[f.ch.name]?.[key];
    if (!l?.length) return false;
    this.say(f, drawLine(`${f.ch.name}:w:${key}${spec ? kind : ""}`, l));
    return true;
  }
  private weaponHitLines(f: Fighter, o: Fighter, k: WeaponKind) {
    if (f.ch.name === "Trickster" && o.ch.name === "Syla" && k === "chicken" && this.time - o.sayAt > 2) {
      this.say(o, "TRRIIICCCKKK MAAANN!!");
      return;
    }
    if (o.coneT > 0 && k === "cone") {
      this.say(o, "Who turned off the lights?!");
      return;
    }
    if (this.time - f.sayAt < 2.5 || Math.random() > 0.4) {
      if (Math.random() < 0.25) this.wsay(o, "hurt", 1);
      return;
    }
    const pair = REL_W[f.ch.name]?.[o.ch.name];
    if (pair && Math.random() < 0.6) this.say(f, drawLine(`${f.ch.name}>${o.ch.name}:w`, pair));
    else if (!this.wsay(f, "hit", 1, k) && SIDE_HIT[f.ch.name]) this.say(f, drawLine(`${f.ch.name}:hit`, SIDE_HIT[f.ch.name]));
  }
  private pickUp(f: Fighter, it: Item) {
    this.items = this.items.filter((x) => x !== it);
    f.vx = 0;
    this.emit("grab");
    if (it.kind === "banana" && f.ch.name === "Samon") {
      // Samon doesn't use bananas. He eats them. The peel is now a trap.
      f.hp = Math.min(100, f.hp + 8);
      this.word(f.pts[HEAD].x + f.face * 30, f.pts[HEAD].y - 30, "NOM", f.ch.color, 0.8);
      this.wsay(f, "eat", 1);
      this.items.push({ kind: "banana", x: f.x - f.face * 30, y: FLOOR, vx: 0, vy: 0, rot: 0, vr: 0, state: "floor", owner: f.idx, t: 0, uses: 1, peel: true, immune: 0.8 });
      return;
    }
    f.weapon = { kind: it.kind, uses: it.uses };
    it.trap = false;
    if (!this.wsay(f, "pickup", 0.6, it.kind)) this.wsay(f, "pickup", 0.6);
  }
  private swing(f: Fighter, heavy: boolean) {
    const k = f.weapon!.kind;
    if (k === "banana") {
      // drop the peel in front of you
      f.weapon = null;
      this.items.push({ kind: "banana", x: Math.max(WALL_L, Math.min(WALL_R, f.x + f.face * 46)), y: FLOOR, vx: 0, vy: 0, rot: 0, vr: 0, state: "floor", owner: f.idx, t: 0, uses: 1, peel: true, immune: 0.6 });
      this.word(f.x + f.face * 46, FLOOR - 50, "PEEL", "#ffe066", 0.6);
      return;
    }
    // Script's connection: every swing comes out a little late
    const lag = f.ch.name === "Script" ? 0.12 : 0;
    this.start(f, weaponMove(k, heavy, lag));
    if (lag && Math.random() < 0.2) this.wsay(f, "swing", 1);
    if (k === "nunchucks" && Math.random() < 0.2) f.selfHit = true;
    if (k === "chicken") this.emit("whoosh");
  }
  private useUp(f: Fighter) {
    if (!f.weapon) return;
    f.weapon.uses--;
    if (f.weapon.uses <= 0) {
      const k = f.weapon.kind;
      f.weapon = null;
      if (k !== "cone") this.splinter(f.pts[FH].x, f.pts[FH].y, k === "chair" ? 16 : 8);
      if (k !== "chair" && k !== "cone") this.word(f.pts[FH].x, f.pts[FH].y - 30, "BROKE", "#fff3e2", 0.6);
    }
  }
  private splinter(x: number, y: number, n: number) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      this.fx.push({ kind: "ink", x, y, vx: Math.cos(a) * 320, vy: Math.sin(a) * 320 - 160, t: 0, life: 0.6, size: 3 + Math.random() * 4 });
    }
  }
  dropWeapon(f: Fighter) {
    if (!f.weapon) return;
    const w = f.weapon;
    f.weapon = null;
    f.selfHit = false;
    this.items.push({ kind: w.kind, x: f.pts[FH].x, y: f.pts[FH].y, vx: (Math.random() - 0.5) * 300, vy: -380, rot: 0, vr: (Math.random() - 0.5) * 16, state: "fly", owner: -1, t: 0, uses: w.uses });
  }
  private throwWeapon(f: Fighter) {
    const w = f.weapon!;
    f.weapon = null;
    f.state = "throw";
    f.st = 0.2;
    f.vx = 0;
    this.emit("whoosh");
    this.items.push({ kind: w.kind, x: f.pts[FH].x + f.face * 10, y: f.pts[NECK].y, vx: f.face * 980, vy: -160, rot: 0, vr: f.face * 18, state: "fly", owner: f.idx, t: 0, uses: w.uses - (w.kind === "chair" ? 0 : 1) });
  }
  private coneOn(o: Fighter) {
    if (o.state === "ko") return;
    o.coneT = 3;
    this.word(o.x, o.y - 150, "CONED!", "#ff8a1f", 1);
  }
  private slip(f: Fighter, it: Item) {
    this.items = this.items.filter((x) => x !== it);
    this.word(f.x, f.y - 110, "WHOOPS!", "#ffe066", 1);
    this.emit("bounce");
    f.move = null;
    this.clearSpecial(f);
    this.dropWeapon(f);
    f.hp = Math.max(1, f.hp - 3);
    f.state = "thrown";
    f.st = 0.31;
    f.ground = false;
    f.vx = (f.vx >= 0 ? 1 : -1) * 320;
    f.vy = -620;
    f.spin = 0;
  }
  private stepItems(dt: number) {
    if (this.weaponsOn && this.phase === "fight") {
      this.spawnT -= dt;
      if (this.spawnT <= 0) {
        this.spawnT = 7 + Math.random() * 5;
        if (this.items.filter((i) => !i.peel).length < 2) {
          const k = this.pool[Math.floor(Math.random() * this.pool.length)];
          const x = WALL_L + 140 + Math.random() * (WALL_R - WALL_L - 280);
          this.items.push({ kind: k, x, y: -260, vx: 0, vy: 200, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 6, state: "fall", owner: -1, t: 0, uses: WEAPON[k].uses, trap: k === "rake" });
        }
      }
    }
    for (const it of this.items) {
      it.t += dt;
      if (it.immune) it.immune = Math.max(0, it.immune - dt);
      if (it.state === "floor") {
        // traps: banana peels and a rake lying teeth-up
        if (it.peel || it.trap) {
          for (const f of this.f) {
            if (!f.ground || (it.immune && it.owner === f.idx) || Math.abs(f.vx) < 40 || Math.abs(f.x - it.x) > 26) continue;
            if (f.state === "down" || f.state === "ko" || f.state === "roll" || f.state === "thrown" || f.state === "held") continue;
            if (it.peel) this.slip(f, it);
            else {
              it.trap = false;
              it.rot = 0;
              f.hp = Math.max(1, f.hp - 4);
              f.flash = 0.1;
              f.state = "stun";
              f.st = 0;
              f.hitT = 0.7;
              f.move = null;
              f.vx = 0;
              f.dizzy = 0.9;
              this.word(f.pts[HEAD].x, f.pts[HEAD].y - 30, "THWACK!", "#fff3e2", 1);
              this.emit("heavy");
            }
            break;
          }
        }
        continue;
      }
      it.vy += 1500 * dt;
      it.x += it.vx * dt;
      it.y += it.vy * dt;
      it.rot += it.vr * dt;
      if (it.x < WALL_L || it.x > WALL_R) {
        it.x = Math.max(WALL_L, Math.min(WALL_R, it.x));
        it.vx *= -0.4;
      }
      // falling from the sky onto a head
      if (it.state === "fall") {
        for (const f of this.f) {
          if (this.hittable(f) && Math.abs(f.pts[HEAD].x - it.x) < 26 && Math.abs(f.pts[HEAD].y - it.y) < 26 && it.vy > 0) {
            f.hp = Math.max(1, f.hp - 3);
            f.flash = 0.08;
            f.dizzy = Math.max(f.dizzy, 0.8);
            this.word(f.pts[HEAD].x, f.pts[HEAD].y - 30, "BONK!", "#fff3e2", 0.8);
            this.emit("light");
            it.vy = -300;
            it.vx = (Math.random() - 0.5) * 200;
            it.state = "fly";
          }
        }
      }
      if (it.state === "fly" && it.owner >= 0) {
        const o = this.f[1 - it.owner], f = this.f[it.owner];
        // Trickster catches it and sends it right back
        if (o.ch.name === "Trickster" && !o.weapon && it.catchRoll === undefined && Math.abs(o.x - it.x) < 110) {
          it.catchRoll = Math.random();
          const ready = (o.state === "idle" || o.state === "walk" || o.state === "block") && o.ground && o.shrinkT <= 0 && o.face === (it.vx < 0 ? 1 : -1);
          if (ready && it.catchRoll < 0.5 && it.kind !== "banana") {
            it.t = 99;
            o.weapon = { kind: it.kind, uses: Math.max(1, it.uses) };
            this.word(o.pts[FH].x, o.pts[FH].y - 30, "CAUGHT!", o.ch.color, 0.9);
            this.wsay(o, "catch", 1);
            this.emit("grab");
            continue;
          }
        }
        if (this.phase === "fight" && this.hittable(o) && this.touches({ x: it.x, y: it.y }, 22, o)) {
          const th = WEAPON[it.kind].thrown;
          const landed = this.land(f, o, { proj: true, wk: it.kind, dizzy: th.dizzy, dmg: th.dmg, stun: 0.6, kb: [th.kb[0] * Math.sign(it.vx) * f.face, th.kb[1]], at: { x: it.x, y: it.y }, heavy: th.heavy, word: th.word, wall: it.kind === "bat" });
          if (landed && it.kind === "cone") {
            this.coneOn(o);
            it.t = 99;
            continue;
          }
          if (it.kind === "chair") {
            this.splinter(it.x, it.y, 16);
            it.t = 99;
            continue;
          }
          it.vx = -it.vx * 0.25;
          it.vy = -400;
          it.owner = -1;
          if (it.kind === "banana") it.peel = true;
        }
      }
      if (it.y >= FLOOR - 6 && it.vy > 0) {
        it.y = FLOOR - 6;
        if (it.state === "fall") this.dust(it.x, 6);
        if (Math.abs(it.vy) > 500 && it.state === "fly") {
          it.vy = -it.vy * 0.3;
          it.vx *= 0.6;
          continue;
        }
        it.state = "floor";
        it.vx = 0;
        it.vy = 0;
        it.owner = -1;
        if (it.kind === "banana") it.peel = true;
        if (it.uses <= 0) it.t = 99;
        it.rot = it.trap ? 0 : Math.round(it.rot / Math.PI) * Math.PI;
      }
    }
    this.items = this.items.filter((i) => i.t < 99 && (i.state !== "floor" || i.t < 40));
  }

  // ---------------------------------------------------------------- specials
  private startSpecial(f: Fighter, o: Fighter) {
    f.specialAt = -9;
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
    this.word(f.x, f.y - 200 * f.s, f.ch.specialName.toUpperCase(), f.ch.color, 1);
    // either they say something about it, or the other one reacts
    if (!(Math.random() < 0.5 && this.react(o, "oppSpecial"))) {
      if (!(this.rel(f) && this.talk(f, "special"))) this.react(o, "oppSpecial");
    }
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
    return this.land(f, o, { dmg, stun: opts.stun ?? 0.6, kb, at: { x: at.x, y: at.y }, ...opts });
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
        // a magician's prank: vanish → tap them on the shoulder → they turn, nobody there → boot from behind →
        // bounce on their head twice → axe kick → pop out of the floor here, there... and right under them → bow
        f.invul = 0.05;
        const t = sp.t;
        const behind = () => Math.max(WALL_L, Math.min(WALL_R, o.x - o.face * 72 * o.s));
        const hold = () => {
          // they stand there confused until the launch
          if (o.state === "stun" || o.state === "idle" || o.state === "walk" || o.state === "block") {
            o.state = "stun";
            o.st = 0;
            o.hitT = 1;
            o.vx = 0;
          }
        };
        const show = (x: number, y: number) => {
          f.x = x;
          f.y = y;
          f.alpha = 1;
          this.fx.push({ kind: "ring", x: f.x, y: f.y - 40, vx: 0, vy: 0, t: 0, life: 0.3, size: 1, color: f.ch.color });
          this.emit("whoosh");
        };
        const at = (k: number) => t >= k && t - dt < k;
        if (sp.phase === 0) {
          fade(0, 0.14, true);
          if (t >= 0.14) {
            if (!this.hittable(o) || !o.ground) {
              sp.phase = 5;
              f.x = f.homeX;
              return;
            }
            sp.phase = 1;
            f.ground = true;
            show(behind(), f.standY());
            f.face = o.x >= f.x ? 1 : -1;
            f.hitCount = 0;
          }
        } else if (sp.phase === 1) {
          f.vx = 0;
          if (at(0.24)) {
            o.move = null;
            this.clearSpecial(o);
            o.state = "stun";
            this.word(o.pts[HEAD].x, o.pts[HEAD].y - 40, "?", "#fff3e2", 1);
            this.emit("land");
          }
          if (t > 0.24) hold();
          if (t > 0.34) fade(0.34, 0.42, true);
          if (at(0.44)) {
            o.face = o.face === 1 ? -1 : 1; // turns around... nobody
            this.word(o.pts[HEAD].x, o.pts[HEAD].y - 40, "??", "#fff3e2", 1);
          }
          if (t >= 0.52) {
            sp.phase = 2;
            show(behind(), f.standY());
            f.face = o.x >= f.x ? 1 : -1;
          }
        } else if (sp.phase === 2) {
          hold();
          if (t > 0.6 && t < 0.74 && f.hitCount === 0 && near(46)) {
            f.hitCount = 1;
            this.specialHit(f, o, f.pts[FF], 5, [40, 0], { unblockable: true, stun: 1, word: "BOOT!" });
            o.face = o.face === 1 ? -1 : 1;
          }
          if (t > 0.76) fade(0.76, 0.84, true);
          if (t >= 0.86) {
            sp.phase = 3;
            f.ground = false;
            f.vy = 0;
            f.vx = 0;
            show(o.x, o.pts[HEAD].y - 20 * o.s - 68 * f.s - 120);
            f.face = o.face === 1 ? -1 : 1;
          }
        } else if (sp.phase === 3) {
          hold();
          // three hops on their head (two BOINGs), then the axe kick
          const top = o.pts[HEAD].y - 20 * o.s - 68 * f.s;
          const k = (t - 0.86) / 0.6;
          f.x += (o.x - f.x) * Math.min(1, dt * 12);
          f.vy = 0;
          f.y = top - 110 * Math.abs(Math.sin(Math.min(1, k) * Math.PI * 3)) - (k < 0.12 ? (0.12 - k) * 400 : 0);
          for (const [i, kk] of [[1, 1 / 3], [2, 2 / 3]] as const) {
            if (f.hitCount === i && k >= kk) {
              f.hitCount = i + 1;
              this.specialHit(f, o, { x: o.x, y: o.pts[HEAD].y - 10 }, 2, [0, 0], { unblockable: true, stun: 1, word: "BOING" });
              this.emit("bounce");
            }
          }
          if (k >= 1 && f.hitCount === 3) {
            f.hitCount = 4;
            this.specialHit(f, o, { x: o.x, y: o.pts[HEAD].y }, 6, [0, 0], { unblockable: true, stun: 1, heavy: true, word: "FROM ABOVE" });
          }
          if (t > 1.48) fade(1.48, 1.56, true);
          if (t >= 1.58) {
            sp.phase = 4;
            f.ground = true;
            f.vy = 0;
            f.clipFloor = true;
            f.alpha = 1;
          }
        } else if (sp.phase === 4) {
          // whack-a-mole: his head pops up on one side, the other, then right under them
          f.vx = 0;
          f.clipFloor = true;
          const peek = (t0: number, x: number, word: string) => {
            if (t < t0 || t >= t0 + 0.2) return false;
            if (at(t0)) {
              this.dust(x, 8);
              this.word(x, FLOOR - 110, word, f.ch.color, 0.8);
              o.face = x >= o.x ? 1 : -1;
            }
            f.x = x;
            f.face = o.x >= x ? 1 : -1;
            f.y = f.standY() + f.s * (130 - 62 * Math.sin((Math.PI * (t - t0)) / 0.2));
            return true;
          };
          if (t < 1.98) {
            hold();
            const lx = Math.max(WALL_L, o.x - 130), rx = Math.min(WALL_R, o.x + 130);
            if (!peek(1.6, lx, "PEEK") && !peek(1.8, rx, "A-")) f.y = f.standY() + 150 * f.s;
          } else {
            if (at(1.98)) {
              f.x = o.x;
              f.face = o.face === 1 ? -1 : 1;
              this.dust(f.x, 16);
            }
            const u = Math.min(1, (t - 1.98) / 0.12);
            f.y = f.standY() + 120 * f.s * (1 - u);
            if (t > 2.02 && t < 2.16 && f.hitCount < 5 && near(46)) {
              f.hitCount = 5;
              this.specialHit(f, o, f.pts[FH], 8, [20, -1120], { unblockable: true, launch: true, heavy: true, word: "BOO!" });
            }
            if (t > 2.12) f.clipFloor = false;
            if (t > 2.16) fade(2.16, 2.26, true);
            if (t >= 2.28) {
              sp.phase = 5;
              f.x = f.homeX;
              f.y = f.standY();
              f.clipFloor = false;
            }
          }
        } else if (sp.phase === 5) {
          // back where he started, takes a bow
          f.ground = true;
          f.y = f.standY();
          f.vx = 0;
          f.x = f.homeX;
          f.clipFloor = false;
          if (f.alpha < 1) f.alpha = Math.min(1, f.alpha + dt * 8);
          if (f.cues === 0) {
            f.cues = 1;
            sp.t = Math.max(sp.t, 2.3);
            this.word(f.x, f.y - 150 * f.s, "TA-DA!", f.ch.color, 1);
            this.fx.push({ kind: "ring", x: f.x, y: f.y - 40, vx: 0, vy: 0, t: 0, life: 0.35, size: 1.2, color: f.ch.color });
          }
          if (sp.t >= 2.75) {
            f.cues = 0;
            done();
          }
        }
        break;
      }
      case "sword": {
        // draw, dash through to the far side, the cut lands a beat later and they sink to their knees
        f.sword = true;
        const t = sp.t;
        // Script's connection: he freezes and buffers, then lags across to the far side
        if (sp.phase === 0 && t >= 0.1 && t - dt < 0.1) this.word(f.x - f.face * 110 * f.s, f.y - 95 * f.s, "BUFFERING…", "#9fd8ff", 0.6);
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
        f.vx = 0;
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
          this.word(f.x, f.y - 150, "FULL!", f.ch.color, 0.9);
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
        this.land(f, o, { proj: true, dmg: 12, stun: 0.6, kb: [420, -520], at: { x: ob.x, y: ob.y }, heavy: true });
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
          if (this.land(f, o, { proj: true, dmg: 4, stun: 0.45, kb: [60, 0], at: { x: h.x, y: h.y } }) && o.state !== "ko") {
            o.shrinkT = 5;
            o.move = null;
            this.react(o, "shrunk");
            this.word(o.x, o.y - 150, "TINY!", f.ch.color, 1.1);
            this.fx.push({ kind: "ring", x: o.x, y: o.y - 40, vx: 0, vy: 0, t: 0, life: 0.5, size: 1.6, color: f.ch.color });
          }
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
        if (b.target !== undefined) {
          // lightning drawn to whoever holds metal (Volt included)
          const t = this.f[b.target];
          if (this.phase === "fight" && this.hittable(t) && Math.abs(t.x - b.x) < 60 * t.s) {
            t.hp = Math.max(1, t.hp - 6);
            t.flash = 0.2;
            t.state = "stun";
            t.st = 0;
            t.hitT = 0.7;
            t.move = null;
            this.clearSpecial(t);
            this.word(t.x, t.y - 120, "ZZZT!", "#ffe14a", 1);
            this.dropWeapon(t);
            if (t.ch.name === "Volt") this.wsay(t, "zap", 1);
          }
          continue;
        }
        if (this.phase === "fight" && this.hittable(o) && Math.abs(o.x - b.x) < 58 * o.s) {
          this.land(f, o, { proj: true, dmg: b.last ? 9 : 6, stun: b.last ? 1 : 0.7, kb: b.last ? [0, -700] : [0, 0], at: { x: o.x, y: o.pts[NECK].y }, heavy: true, unblockable: true, launch: b.last, word: "ZAP" });
        }
      }
    }
    this.bolts = this.bolts.filter((b) => b.t < 0.4);
  }

  dust(x: number, n: number) {
    for (let i = 0; i < n; i++) this.fx.push({ kind: "dust", x: x + (Math.random() - 0.5) * 40, y: FLOOR - 4, vx: (Math.random() - 0.5) * 300, vy: -Math.random() * 120, t: 0, life: 0.5 + Math.random() * 0.3, size: 6 + Math.random() * 10 });
  }

  /** Online screens don't run the fight: they only animate what the table sent (effects, hair, shake). */
  animate(dt: number) {
    this.shake = Math.max(0, this.shake - dt * 45);
    this.zoomPunch = Math.max(0, this.zoomPunch - dt * 2.5);
    if (this.banner) this.banner.t += dt;
    this.stepFx(dt);
    for (const f of this.f) this.stepHair(f, dt);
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
      if (e.kind === "bunny") {
        // hops away along the floor
        e.y = FLOOR - Math.abs(Math.sin(e.t * 7)) * 40;
      }
      if (e.kind === "say" && e.owner !== undefined) {
        const o = this.f[e.owner];
        e.x = o.pts[HEAD].x;
        e.y = o.pts[HEAD].y;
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
    // weapons: walk over and grab one; throw it now and then from range
    if (g.weaponsOn && me.ground && (me.state === "idle" || me.state === "walk" || me.state === "run" || me.state === "block" || me.state === "crouch")) {
      const it = !me.weapon ? g.items.find((i) => i.state === "floor" && !i.peel && !i.trap && Math.abs(i.x - me.x) < 560) : undefined;
      if (it && (dist > 120 || Math.abs(it.x - me.x) < 60) && r < [0.45, 0.7, 0.85][L]) {
        if (Math.abs(it.x - me.x) < 50) return this.go([{ at: 0, inp: { throw: true } }, { at: 0.05, inp: {} }]);
        this.hold = it.x > me.x ? { right: true } : { left: true };
        this.t = 0.15;
        return { ...NO_INPUT, ...this.hold };
      }
      if (me.weapon && dist > 260 && dist < 700 && r < [0.04, 0.08, 0.12][L]) return this.go([{ at: 0, inp: { throw: true } }, { at: 0.05, inp: {} }]);
    }
    if (me.shrinkT > 0 && me.ground) {
      // too small to fight: run away (and jump over them near a wall)
      const away = op.x > me.x ? { left: true } : { right: true };
      const cornered = me.x < WALL_L + 120 || me.x > WALL_R - 120;
      this.t = 0.25;
      this.hold = cornered && dist < 220 ? { up: true, ...(op.x > me.x ? { right: true } : { left: true }) } : { ...away, run: true };
      return { ...NO_INPUT, ...this.hold };
    }
    if ((op.state === "down" || op.state === "kneel" || op.shrinkT > 0) && dist > 260 && me.ground && r < 0.08) return this.go([{ at: 0, inp: { taunt: true } }, { at: 0.05, inp: {} }]);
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
