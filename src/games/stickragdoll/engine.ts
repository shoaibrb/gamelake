/**
 * Stickman Ragdoll: two floppy stickmen on a wobbly raft at sea. Knock the other one into the
 * water ("a dunk") to score; first to 3 dunks wins. Fighters are controlled bodies whose joints
 * spring toward a pose (so they wobble); a big hit turns them into a real ragdoll (Verlet points
 * and bone lengths) until they land on the raft again or splash into the sea.
 */

export const W = 1280;
export const H = 720;
export const RAFT_L = 330;
export const RAFT_R = 950;
export const RAFT_Y = 560;
export const RAFT_CX = 640;
/** The sea's surface beside the raft: below this a fighter is in the water. */
export const SEA_Y = 592;
export const STAND = 68;
const G = 2000;

export type Weapon = "chicken" | "pan" | "fish" | "noodle";
export const WEAPONS: Record<Weapon, { dmg: number; kb: number; range: number; uses: number; word: string; name: string }> = {
  chicken: { dmg: 10, kb: 1.75, range: 108, uses: 6, word: "BONK!", name: "Rubber chicken" },
  pan: { dmg: 18, kb: 1.45, range: 96, uses: 4, word: "CLANG!", name: "Frying pan" },
  fish: { dmg: 8, kb: 1.35, range: 104, uses: 8, word: "SLAP!", name: "Wet fish" },
  noodle: { dmg: 5, kb: 1.25, range: 140, uses: 10, word: "BOING!", name: "Pool noodle" },
};
const WEAPON_KEYS = Object.keys(WEAPONS) as Weapon[];

export type HatKind = "propeller" | "tophat" | "party" | "crown" | "chef" | "cap" | "cowboy" | "viking";
export type Stick = {
  name: string;
  hat: HatKind;
  color: string;
  line: string;
  /** Body size (1 = normal). */
  size: number;
  speed: number;
  /** How hard you are to knock away (1 = normal, higher = heavier). */
  weight: number;
  punch: number;
  kick: number;
  grab: number;
  start?: Weapon;
};

export const STICKS: Stick[] = [
  { name: "Noodle", hat: "propeller", color: "#9be22e", line: "Flails so hard it counts as a combo", size: 1, speed: 1.05, weight: 0.95, punch: 1, kick: 1, grab: 1 },
  { name: "Big Steve", hat: "tophat", color: "#ff6b2c", line: "Slow. Heavy. Very proud of his hat.", size: 1.16, speed: 0.84, weight: 1.35, punch: 1.2, kick: 1.1, grab: 1 },
  { name: "Lil Pencil", hat: "party", color: "#1fd1c1", line: "Tiny, fast, flies very far", size: 0.84, speed: 1.22, weight: 0.72, punch: 0.9, kick: 1, grab: 0.9 },
  { name: "Sir Pokes", hat: "crown", color: "#f2c230", line: "Long royal reach. Pokes with dignity.", size: 1, speed: 1, weight: 1, punch: 1.1, kick: 0.9, grab: 1 },
  { name: "Chef Twig", hat: "chef", color: "#e8434f", line: "Brings his own frying pan", size: 0.96, speed: 1, weight: 0.95, punch: 0.95, kick: 1, grab: 1, start: "pan" },
  { name: "Kevin", hat: "cap", color: "#5b8def", line: "Nobody knows why Kevin is here", size: 1, speed: 1, weight: 1, punch: 1, kick: 1, grab: 1 },
  { name: "Yeehaw", hat: "cowboy", color: "#c98a4b", line: "Grabs from further than seems fair", size: 1.02, speed: 0.98, weight: 1.05, punch: 0.95, kick: 1, grab: 1.45 },
  { name: "Grandma Bjorn", hat: "viking", color: "#b06ad8", line: "Flying kicks. Do not test her.", size: 0.95, speed: 0.95, weight: 1.1, punch: 1, kick: 1.45, grab: 1 },
];

export type Input = { left: boolean; right: boolean; jump: boolean; hit: boolean; grab: boolean; taunt: boolean };
export const NO_INPUT: Input = { left: false, right: false, jump: false, hit: false, grab: false, taunt: false };

type Pt = { x: number; y: number; px: number; py: number };
export type V = { x: number; y: number };

/** head, neck, hip, back elbow, back hand, front elbow, front hand, back knee, back foot, front knee, front foot */
export const HEAD = 0, NECK = 1, HIP = 2, BE = 3, BH = 4, FE = 5, FH = 6, BK = 7, BF = 8, FK = 9, FF = 10;
const BONES: [number, number, number][] = [
  [HEAD, NECK, 26], [NECK, HIP, 58], [NECK, BE, 28], [BE, BH, 28], [NECK, FE, 28], [FE, FH, 28],
  [HIP, BK, 34], [BK, BF, 34], [HIP, FK, 34], [FK, FF, 34],
];
export const LIMBS: number[][] = [[NECK, BE, BH], [HIP, BK, BF], [HEAD, NECK, HIP], [HIP, FK, FF], [NECK, FE, FH]];

type AtkKind = "punch" | "swing" | "kick" | "grab";
type Atk = { kind: AtkKind; t: number; dur: number; a0: number; a1: number; hit: boolean };

export class Fighter {
  x: number;
  y: number;
  vx = 0;
  vy = 0;
  face: 1 | -1;
  ground = true;
  bal = 100;
  pts: Pt[] = [];
  rag = 0;
  atk: Atk | null = null;
  cd = 0;
  stun = 0;
  taunt = 0;
  dance = 0;
  weapon: Weapon | null = null;
  uses = 0;
  walk = 0;
  hatOn = true;
  wet = false;
  score = 0;
  grabbedT = 0;
  prev: Input = NO_INPUT;
  lastHitBy = -1;
  constructor(public idx: number, public stick: Stick, x: number) {
    this.x = x;
    this.y = RAFT_Y - STAND * stick.size;
    this.face = idx === 0 ? 1 : -1;
    const tg = this.pose(0);
    this.pts = tg.map((p) => ({ x: p.x, y: p.y, px: p.x, py: p.y }));
    if (stick.start) this.arm(stick.start);
  }
  get s() {
    return this.stick.size;
  }
  arm(w: Weapon) {
    this.weapon = w;
    this.uses = WEAPONS[w].uses;
  }
  reset(x: number, face: 1 | -1) {
    this.x = x;
    this.y = RAFT_Y - STAND * this.s - 160;
    this.vx = this.vy = 0;
    this.face = face;
    this.ground = false;
    this.bal = 100;
    this.rag = 0;
    this.atk = null;
    this.cd = 0.3;
    this.stun = 0;
    this.taunt = 0;
    this.dance = 0;
    this.wet = false;
    this.hatOn = true;
    this.grabbedT = 0;
    this.weapon = null;
    if (this.stick.start) this.arm(this.stick.start);
    const tg = this.pose(0);
    this.pts = tg.map((p) => ({ x: p.x, y: p.y, px: p.x, py: p.y }));
  }

  /** Where each joint wants to be this frame (the controlled pose). */
  pose(time: number): V[] {
    const s = this.face;
    const k = this.s;
    let hx = this.x;
    const hy = this.y;
    if (this.dance > 0) hx += Math.sin(this.dance * 15) * 9 * k;
    const lean = Math.max(-1, Math.min(1, this.vx / 300)) * 9;
    let neck = { x: hx + lean * k, y: hy - 58 * k };
    const hurt = this.stun > 0 || this.grabbedT > 0;
    if (hurt) neck = { x: neck.x - s * 14 * k, y: neck.y + 4 };
    if (this.atk?.kind === "kick") neck = { x: neck.x - s * 14 * k, y: neck.y + 6 };
    const bob = this.ground ? Math.abs(Math.sin(this.walk)) * 3 * Math.min(1, Math.abs(this.vx) / 120) : 0;
    neck.y -= bob;
    const head = { x: neck.x + s * 2 * k + (this.dance > 0 ? Math.sin(this.dance * 15 + 1) * 6 : 0), y: neck.y - 26 * k };
    const hip = { x: hx, y: hy };
    const at = (o: V, dx: number, dy: number) => ({ x: o.x + dx * k, y: o.y + dy * k });
    const mid = (a: V, b: V, dx: number, dy: number) => ({ x: (a.x + b.x) / 2 + dx * k, y: (a.y + b.y) / 2 + dy * k });

    // legs
    let bf: V, ff: V, bk: V, fk: V;
    if (this.ground) {
      const sp = Math.min(1, Math.abs(this.vx) / 160);
      const a = Math.sin(this.walk) * sp;
      const lift1 = Math.max(0, Math.cos(this.walk)) * 10 * sp;
      const lift2 = Math.max(0, -Math.cos(this.walk)) * 10 * sp;
      bf = at(hip, -14 * s + a * 22, 68 - lift1);
      ff = at(hip, 14 * s - a * 22, 68 - lift2);
      if (this.dance > 0) {
        bf = at(hip, -18 + Math.sin(this.dance * 15) * 6, 68);
        ff = at(hip, 18 + Math.sin(this.dance * 15) * 6, 68);
      }
      bk = mid(hip, bf, s * 8, 0);
      fk = mid(hip, ff, s * 9, 0);
    } else {
      bf = at(hip, -14 * s, 48);
      ff = at(hip, 10 * s, 52);
      bk = at(hip, s * 4, 26);
      fk = at(hip, s * 18, 24);
    }
    // arms
    const sw = this.ground ? Math.sin(this.walk) * Math.min(1, Math.abs(this.vx) / 160) * 10 : 0;
    let bh = at(neck, s * 6 - sw, 42);
    let fh = at(neck, s * 28 + sw, 8);
    let be = mid(neck, bh, -s * 10, 4);
    let fe = mid(neck, fh, s * 2, 10);
    if (!this.ground) {
      bh = at(neck, -s * 26, -16);
      fh = at(neck, s * 30, -10);
      be = mid(neck, bh, 0, 8);
      fe = mid(neck, fh, 0, 8);
    }
    if (hurt) {
      bh = at(neck, -s * 30, -30 + Math.sin(time * 30) * 8);
      fh = at(neck, s * 16, -36 + Math.cos(time * 28) * 8);
      be = mid(neck, bh, 0, 6);
      fe = mid(neck, fh, 0, 6);
    }
    if (this.dance > 0) {
      const w = Math.sin(this.dance * 15);
      bh = at(neck, -30, -36 + w * 12);
      fh = at(neck, 30, -36 - w * 12);
      be = at(neck, -24, -8);
      fe = at(neck, 24, -8);
    }
    const a = this.atk;
    if (a) {
      const u = a.t / a.dur;
      if (a.kind === "punch") {
        const ext = u < 0.35 ? u / 0.35 : Math.max(0, 1 - (u - 0.35) / 0.65);
        fh = at(neck, s * (26 + 44 * ext * this.stick.punch), 6 - 4 * ext);
        fe = mid(neck, fh, 0, 8 * (1 - ext));
      } else if (a.kind === "swing") {
        const ang = this.swingAngle();
        fh = { x: neck.x + s * Math.cos(ang) * 48 * k, y: neck.y + 6 + Math.sin(ang) * 48 * k };
        fe = mid(neck, fh, 0, 6);
        bh = at(neck, -s * 18, 30);
      } else if (a.kind === "kick") {
        const ext = u < 0.2 ? u / 0.2 : u < 0.8 ? 1 : Math.max(0, 1 - (u - 0.8) / 0.2);
        ff = at(hip, s * (14 + 52 * ext), 40 - 26 * ext);
        fk = mid(hip, ff, s * 4, -10 * (1 - ext));
        bf = at(hip, -s * 12, 44);
        bk = at(hip, s * 2, 24);
      } else if (a.kind === "grab") {
        const ext = u < 0.4 ? u / 0.4 : 1 - (u - 0.4) / 0.6;
        const r = 40 * this.stick.grab;
        fh = at(neck, s * (20 + r * ext), 8);
        bh = at(neck, s * (14 + (r - 6) * ext), 16);
        fe = mid(neck, fh, 0, 6);
        be = mid(neck, bh, 0, 8);
      }
    }
    return [head, neck, hip, be, bh, fe, fh, bk, bf, fk, ff];
  }

  swingAngle() {
    const a = this.atk!;
    const u = a.t / a.dur;
    if (u < 0.3) return -1.9 - u * 0.6;
    if (u < 0.6) return -2.08 + ((u - 0.3) / 0.3) * 2.8;
    return 0.72;
  }

  /** Where the attack lands (in world space), if it is in its active window. */
  hitPoint(): V | null {
    const a = this.atk;
    if (!a || a.hit || a.t < a.a0 || a.t > a.a1) return null;
    const p = this.pts;
    if (a.kind === "kick") return { x: p[FF].x, y: p[FF].y };
    if (a.kind === "swing") {
      const r = WEAPONS[this.weapon ?? "fish"].range * 0.55;
      const ang = this.swingAngle();
      return { x: p[FH].x + this.face * Math.cos(ang) * r, y: p[FH].y + Math.sin(ang) * r };
    }
    return { x: p[FH].x, y: p[FH].y };
  }
}

export type Fx = {
  kind: "word" | "splash" | "spark" | "hat" | "feather" | "drop" | "star" | "ring" | "chunk";
  x: number; y: number; vx: number; vy: number; t: number; life: number;
  text?: string; color?: string; rot?: number; vr?: number; hat?: HatKind; size?: number;
};
export type Ev = "punch" | "kick" | "bonk" | "clang" | "slap" | "boing" | "whoosh" | "jump" | "land" | "splash" | "grab" | "throw" | "pickup" | "dunk" | "tilt" | "break" | "win" | "squeak";
export type Item = { w: Weapon; x: number; y: number; vx: number; vy: number; landed: boolean; life: number; rot: number };

export class Game {
  f: [Fighter, Fighter];
  items: Item[] = [];
  fx: Fx[] = [];
  events: Ev[] = [];
  time = 0;
  raftA = 0;
  raftDy = 0;
  tilt = 0;
  tiltTarget = 0;
  tiltClock = 10;
  tiltWarn = -1;
  itemClock = 4;
  matchT: number;
  state: "play" | "dunk" | "over" = "play";
  stateT = 0;
  winner = -1;
  lastDunk = -1;
  shake = 0;
  freeze = 0;
  target = 3;
  sudden = false;
  constructor(a: Stick, b: Stick, seconds = 120) {
    this.f = [new Fighter(0, a, 520), new Fighter(1, b, 760)];
    this.matchT = seconds;
  }

  floorY(x: number) {
    return RAFT_Y + this.raftDy + (x - RAFT_CX) * Math.tan(this.raftA);
  }
  onRaft(x: number) {
    return x >= RAFT_L && x <= RAFT_R;
  }

  emit(e: Ev) {
    this.events.push(e);
  }
  word(x: number, y: number, text: string, color = "#ffd64a", size = 1) {
    this.fx.push({ kind: "word", x, y, vx: 0, vy: -60, t: 0, life: 0.8, text, color, rot: (Math.random() - 0.5) * 0.3, size });
  }

  step(dt: number, inputs: [Input, Input]) {
    if (this.freeze > 0) {
      this.freeze -= dt;
      this.stepFx(dt * 0.3);
      return;
    }
    this.time += dt;
    this.shake = Math.max(0, this.shake - dt * 40);

    // raft: a constant gentle bob plus a big tilt every so often
    if (this.state !== "over") {
      this.tiltClock -= dt;
      if (this.tiltClock < 3 && this.tiltWarn < 0 && this.tiltTarget === 0) {
        this.tiltWarn = 3;
        this.tiltDir = Math.random() < 0.5 ? -1 : 1;
      }
      if (this.tiltWarn > 0) {
        this.tiltWarn -= dt;
        if (this.tiltWarn <= 0) {
          this.tiltWarn = -1;
          this.tiltTarget = 0.12 * this.tiltDir;
          this.tiltClock = 3.4;
          this.emit("tilt");
        }
      } else if (this.tiltTarget !== 0 && this.tiltClock <= 0) {
        this.tiltTarget = 0;
        this.tiltClock = 11 + Math.random() * 5;
      }
    }
    this.tilt += (this.tiltTarget - this.tilt) * Math.min(1, dt * 3);
    this.raftA = this.tilt + 0.014 * Math.sin(this.time * 1.7);
    this.raftDy = 4 * Math.sin(this.time * 1.3);

    if (this.state === "play") {
      this.matchT -= dt;
      if (this.matchT <= 0 && !this.sudden) {
        this.matchT = 0;
        if (this.f[0].score !== this.f[1].score) this.finish(this.f[0].score > this.f[1].score ? 0 : 1);
        else {
          this.sudden = true;
          this.word(640, 300, "SUDDEN DUNK!", "#ff6b2c", 1.4);
        }
      }
    }

    for (const f of this.f) this.stepFighter(f, this.state === "over" && f.idx !== this.winner ? NO_INPUT : inputs[f.idx], dt);
    this.bump();
    if (this.state !== "over") this.stepItems(dt);
    this.hits();
    this.stepFx(dt);

    if (this.state === "play") {
      for (const f of this.f) {
        if (f.pts[HIP].y > SEA_Y + 26) {
          this.dunk(f);
          break;
        }
      }
    } else if (this.state === "dunk") {
      this.stateT -= dt;
      if (this.stateT <= 0) this.respawn();
    }
  }
  private tiltDir = 1;

  /** Standing fighters push each other apart (no walking through each other). */
  private bump() {
    const [a, b] = this.f;
    if (a.rag > 0 || b.rag > 0 || a.wet || b.wet) return;
    if (Math.abs(a.y - b.y) > 70) return;
    const dx = b.x - a.x;
    const min = 34 * (a.s + b.s) / 2;
    if (Math.abs(dx) >= min) return;
    const push = (min - Math.abs(dx)) / 2;
    const sgn = dx === 0 ? (a.face === 1 ? 1 : -1) : Math.sign(dx);
    a.x -= sgn * push;
    b.x += sgn * push;
  }

  private finish(w: number) {
    this.state = "over";
    this.winner = w;
    this.emit("win");
  }

  private dunk(f: Fighter) {
    const other = this.f[1 - f.idx];
    other.score++;
    this.lastDunk = other.idx;
    this.splash(f.pts[HIP].x, 1.4);
    this.word(Math.max(200, Math.min(1080, f.pts[HIP].x)), 470, "DUNK!", "#ffffff", 1.6);
    this.emit("dunk");
    this.shake = 14;
    if (other.score >= this.target || this.sudden) this.finish(other.idx);
    else {
      this.state = "dunk";
      this.stateT = 1.7;
    }
  }

  private respawn() {
    this.state = "play";
    this.f[0].reset(520, 1);
    this.f[1].reset(760, -1);
    this.items = [];
    this.itemClock = 3;
  }

  splash(x: number, big = 1) {
    this.emit("splash");
    for (let i = 0; i < 18 * big; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
      const v = (300 + Math.random() * 420) * big;
      this.fx.push({ kind: "drop", x: x + (Math.random() - 0.5) * 30, y: SEA_Y, vx: Math.cos(a) * v * 0.6, vy: Math.sin(a) * v, t: 0, life: 1.2, size: 4 + Math.random() * 6 });
    }
    this.fx.push({ kind: "ring", x, y: SEA_Y + 6, vx: 0, vy: 0, t: 0, life: 1, size: big });
  }

  private stepFighter(f: Fighter, inp: Input, dt: number) {
    const pressed = (k: keyof Input) => inp[k] && !f.prev[k];
    const jumpP = pressed("jump"), hitP = pressed("hit"), grabP = pressed("grab");
    f.prev = inp;
    f.cd -= dt;
    f.stun = Math.max(0, f.stun - dt);
    f.grabbedT = Math.max(0, f.grabbedT - dt);

    if (f.rag > 0 || f.wet) {
      this.ragdoll(f, dt);
      return;
    }
    const sp = f.stick.speed;
    let dir = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
    if (f.stun > 0) dir = 0;
    if (f.atk && f.atk.kind !== "kick") dir *= 0.3;
    if (inp.taunt && f.ground && !f.atk && f.stun <= 0) {
      dir = 0;
      f.dance += dt;
      f.taunt += dt;
      if (f.taunt > 1.3) {
        f.taunt = 0.5;
        f.bal = Math.min(100, f.bal + 10);
        this.word(f.x, f.y - 120, "+10", "#9be22e", 0.7);
      }
    } else {
      f.dance = 0;
      f.taunt = 0;
    }
    const want = dir * 280 * sp;
    // while stunned a hit's push carries on (slides on the logs) instead of stopping dead
    const acc = f.stun > 0 ? 700 : f.ground ? 2600 : 1500;
    if (f.vx < want) f.vx = Math.min(want, f.vx + acc * dt);
    else if (f.vx > want) f.vx = Math.max(want, f.vx - acc * dt);
    if (dir !== 0 && !f.atk) f.face = dir > 0 ? 1 : -1;
    if (f.ground) f.vx += Math.sin(this.raftA) * 1100 * dt;

    if (jumpP && f.ground && f.stun <= 0) {
      f.vy = -780;
      f.ground = false;
      this.emit("jump");
    }
    if (hitP && f.cd <= 0 && !f.atk && f.stun <= 0) {
      if (!f.ground) f.atk = { kind: "kick", t: 0, dur: 0.42, a0: 0.06, a1: 0.34, hit: false };
      else if (f.weapon) f.atk = { kind: "swing", t: 0, dur: 0.36, a0: 0.12, a1: 0.24, hit: false };
      else f.atk = { kind: "punch", t: 0, dur: 0.24, a0: 0.05, a1: 0.14, hit: false };
      f.cd = f.atk.dur + 0.06;
      this.emit("whoosh");
    }
    if (grabP && f.cd <= 0 && !f.atk && f.ground && f.stun <= 0) {
      f.atk = { kind: "grab", t: 0, dur: 0.34, a0: 0.07, a1: 0.18, hit: false };
      f.cd = 0.75;
    }
    if (f.atk) {
      f.atk.t += dt;
      if (f.atk.t >= f.atk.dur) f.atk = null;
    }

    f.vy += G * dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    const st = STAND * f.s;
    if (this.onRaft(f.x)) {
      const fy = this.floorY(f.x) - st;
      if (f.ground || (f.vy >= 0 && f.y >= fy && f.y - f.vy * dt <= fy + 24)) {
        if (!f.ground && f.vy > 300) this.emit("land");
        f.y = fy;
        f.vy = 0;
        f.ground = true;
        if (f.atk?.kind === "kick") f.atk = null;
      }
    } else f.ground = false;
    if (f.ground) f.walk += Math.abs(f.vx) * dt * 0.045;
    if (f.y > SEA_Y - 20) {
      f.rag = 2;
      f.wet = true;
    }

    // joints spring toward the pose: a little lag and overshoot makes them wobble
    const tg = f.pose(this.time);
    const p = f.pts;
    for (let i = 0; i < p.length; i++) {
      const q = p[i];
      const k = i === HEAD ? 0.28 : i === HIP ? 0.9 : 0.42;
      const d = i === HEAD ? 0.62 : 0.5;
      const vx = (q.x - q.px) * d, vy = (q.y - q.py) * d;
      q.px = q.x;
      q.py = q.y;
      q.x += vx + (tg[i].x - q.x) * k;
      q.y += vy + (tg[i].y - q.y) * k;
    }
    this.solve(f, 2);
  }

  private ragdoll(f: Fighter, dt: number) {
    const p = f.pts;
    const inSea = (y: number) => y > SEA_Y + 4;
    for (const q of p) {
      const sea = inSea(q.y);
      const damp = sea ? 0.9 : 0.995;
      const vx = (q.x - q.px) * damp, vy = (q.y - q.py) * damp;
      q.px = q.x;
      q.py = q.y;
      q.x += vx;
      q.y += vy + (sea ? G * 0.12 : G) * dt * dt;
      if (!sea && !f.wet && this.onRaft(q.x)) {
        const fy = this.floorY(q.x) - 3;
        if (q.y > fy && q.py <= fy + 14) {
          q.y = fy;
          q.px = q.x - (q.x - q.px) * 0.6;
          q.py = q.y + (q.y - q.py) * 0.3;
        }
      }
    }
    this.solve(f, 5);
    // keep the head from folding through the body too much (it reads as a stick, not spaghetti)
    f.x = p[HIP].x;
    f.y = p[HIP].y;
    f.vx = (p[HIP].x - p[HIP].px) / dt;
    f.vy = (p[HIP].y - p[HIP].py) / dt;
    if (f.wet) return;
    f.rag -= dt;
    if (f.rag <= 0) {
      const over = this.onRaft(p[HIP].x);
      const fy = this.floorY(p[HIP].x);
      const low = Math.max(...p.map((q) => q.y));
      if (over && low > fy - 30 && Math.abs(f.vy) < 500) {
        f.rag = 0;
        f.x = p[HIP].x;
        f.y = fy - STAND * f.s;
        f.vx = 0;
        f.vy = 0;
        f.ground = true;
        f.stun = 0.25;
        f.bal = Math.max(f.bal, 20);
      } else f.rag = 0.05;
    }
  }

  private solve(f: Fighter, iters: number) {
    const p = f.pts;
    const k = f.s;
    for (let n = 0; n < iters; n++) {
      for (const [a, b, len] of BONES) {
        const A = p[a], B = p[b];
        const dx = B.x - A.x, dy = B.y - A.y;
        const d = Math.hypot(dx, dy) || 0.001;
        const diff = (d - len * k) / d / 2;
        A.x += dx * diff;
        A.y += dy * diff;
        B.x -= dx * diff;
        B.y -= dy * diff;
      }
    }
  }

  private launch(f: Fighter, vx: number, vy: number, time: number) {
    f.rag = time;
    f.atk = null;
    f.ground = false;
    f.dance = 0;
    const dt = 1 / 60;
    for (let i = 0; i < f.pts.length; i++) {
      const q = f.pts[i];
      const j = i === HEAD ? 1.25 : i === HIP ? 0.9 : 1 + (Math.random() - 0.5) * 0.5;
      q.px = q.x - vx * j * dt;
      q.py = q.y - vy * j * dt;
    }
    if (f.hatOn && Math.hypot(vx, vy) > 650) {
      f.hatOn = false;
      const h = f.pts[HEAD];
      this.fx.push({ kind: "hat", x: h.x, y: h.y - 20, vx: vx * 0.6 + (Math.random() - 0.5) * 100, vy: vy * 0.8 - 300, t: 0, life: 2.4, rot: 0, vr: (Math.random() < 0.5 ? -1 : 1) * 12, hat: f.stick.hat });
    }
  }

  private hits() {
    for (const a of this.f) {
      const b = this.f[1 - a.idx];
      const hp = a.hitPoint();
      if (!hp || b.wet) continue;
      const atk = a.atk!;
      const bp = b.pts;
      // distance from the hit point to the body line (head to hip) and the legs
      const dist = Math.min(segDist(hp, bp[HEAD], bp[HIP]), segDist(hp, bp[HIP], bp[FF]), segDist(hp, bp[HIP], bp[BF]));
      const reach = atk.kind === "swing" ? 30 : atk.kind === "grab" ? 26 : 24;
      if (dist > reach + 6 * b.s) continue;
      atk.hit = true;
      if (atk.kind === "grab") {
        this.throwIt(a, b);
        continue;
      }
      let dmg = 7, kb = 250, word = "POW!", ev: Ev = "punch";
      if (atk.kind === "punch") {
        dmg = 7 * a.stick.punch;
        kb = 240 * a.stick.punch;
        word = ["POW!", "BIFF!", "WHAP!"][Math.floor(Math.random() * 3)];
      } else if (atk.kind === "kick") {
        dmg = 12 * a.stick.kick;
        kb = 360 * a.stick.kick;
        word = "WHAM!";
        ev = "kick";
        a.vx = -a.face * 260;
        a.vy = -380;
      } else if (atk.kind === "swing" && a.weapon) {
        const w = WEAPONS[a.weapon];
        dmg = w.dmg;
        kb = 250 * w.kb;
        word = w.word;
        ev = a.weapon === "chicken" ? "bonk" : a.weapon === "pan" ? "clang" : a.weapon === "fish" ? "slap" : "boing";
        if (a.weapon === "chicken") {
          this.emit("squeak");
          for (let i = 0; i < 6; i++) this.fx.push({ kind: "feather", x: hp.x, y: hp.y, vx: (Math.random() - 0.5) * 300, vy: -Math.random() * 300, t: 0, life: 1.6, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 8 });
        }
        a.uses--;
        if (a.uses <= 0) {
          this.fx.push({ kind: "chunk", x: hp.x, y: hp.y, vx: a.face * 120, vy: -380, t: 0, life: 1.6, rot: 0, vr: 9, text: a.weapon });
          this.word(a.x, a.y - 140, "It broke!", "#ffffff", 0.7);
          a.weapon = null;
          this.emit("break");
        }
      }
      this.hurt(b, a.face, dmg, kb, a.idx);
      this.word(hp.x, hp.y - 30, word, "#ffd64a", Math.min(1.5, 0.8 + kb / 900));
      this.fx.push({ kind: "spark", x: hp.x, y: hp.y, vx: 0, vy: 0, t: 0, life: 0.22, size: 0.6 + kb / 600 });
      this.emit(ev);
    }
  }

  private hurt(b: Fighter, dir: number, dmg: number, kb: number, from: number) {
    b.bal = Math.max(0, b.bal - dmg);
    b.lastHitBy = from;
    b.dance = 0;
    b.taunt = 0;
    const mult = (1 + (100 - b.bal) / 42) / b.stick.weight;
    const power = kb * mult;
    const vx = dir * power;
    const vy = -power * 0.5 - 140;
    if (power > 520 || b.bal <= 0 || b.rag > 0) {
      this.launch(b, vx, vy, 0.7 + power / 1600);
    } else {
      b.atk = null;
      b.stun = 0.28;
      b.vx = vx;
      if (power > 300) {
        b.vy = vy * 0.55;
        b.ground = false;
      }
    }
    this.freeze = 0.045 + Math.min(0.12, power / 7000);
    this.shake = Math.min(18, power / 70);
    for (let i = 0; i < 3; i++) {
      const h = b.pts[HEAD];
      this.fx.push({ kind: "star", x: h.x, y: h.y - 26, vx: (Math.random() - 0.5) * 200, vy: -150 - Math.random() * 150, t: 0, life: 0.7, rot: 0, vr: 6 });
    }
  }

  private throwIt(a: Fighter, b: Fighter) {
    b.bal = Math.max(0, b.bal - 6);
    b.lastHitBy = a.idx;
    const mult = Math.sqrt((1 + (100 - b.bal) / 42) / b.stick.weight);
    b.grabbedT = 0.2;
    this.launch(b, a.face * 430 * mult, -560, 1.1);
    this.word(b.x, b.y - 110, "YEET!", "#1fd1c1", 1.2);
    this.emit("throw");
    this.shake = 10;
    this.freeze = 0.08;
  }

  private stepItems(dt: number) {
    this.itemClock -= dt;
    if (this.itemClock <= 0 && this.items.length < 2 && this.state === "play") {
      this.itemClock = 6 + Math.random() * 4;
      const w = WEAPON_KEYS[Math.floor(Math.random() * WEAPON_KEYS.length)];
      this.items.push({ w, x: RAFT_L + 70 + Math.random() * (RAFT_R - RAFT_L - 140), y: -40, vx: 0, vy: 0, landed: false, life: 16, rot: 0 });
    }
    for (const it of this.items) {
      it.life -= dt;
      if (!it.landed) {
        it.vy += G * 0.6 * dt;
        it.y += it.vy * dt;
        it.rot += dt * 4;
        if (this.onRaft(it.x) && it.y >= this.floorY(it.x) - 10) {
          it.y = this.floorY(it.x) - 10;
          it.landed = true;
          it.rot = 0;
          this.emit("land");
        }
      } else {
        it.vx += Math.sin(this.raftA) * 700 * dt;
        it.vx *= 0.98;
        it.x += it.vx * dt;
        if (this.onRaft(it.x)) it.y = this.floorY(it.x) - 10;
        else {
          it.vy += G * dt;
          it.y += it.vy * dt;
          if (it.y > SEA_Y) {
            this.splash(it.x, 0.4);
            it.life = 0;
          }
        }
      }
      for (const f of this.f) {
        if (it.life > 0 && it.landed && !f.weapon && f.rag <= 0 && f.ground && Math.abs(f.x - it.x) < 42) {
          f.arm(it.w);
          it.life = 0;
          this.word(f.x, f.y - 130, WEAPONS[it.w].name + "!", "#ffffff", 0.7);
          this.emit("pickup");
        }
      }
    }
    this.items = this.items.filter((i) => i.life > 0);
  }

  private stepFx(dt: number) {
    for (const e of this.fx) {
      e.t += dt;
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      if (e.kind === "drop" || e.kind === "hat" || e.kind === "chunk" || e.kind === "star") e.vy += G * 0.8 * dt;
      if (e.kind === "feather") {
        e.vy = Math.min(e.vy + 400 * dt, 60);
        e.vx *= 0.97;
      }
      if (e.rot !== undefined && e.vr) e.rot += e.vr * dt;
      if ((e.kind === "hat" || e.kind === "chunk") && e.y > SEA_Y + 4 && e.vy > 0) {
        if (e.life - e.t > 0.6) this.splash(e.x, 0.3);
        e.vy = 0;
        e.vx *= 0.9;
        e.life = Math.min(e.life, e.t + 0.6);
      }
    }
    this.fx = this.fx.filter((e) => e.t < e.life);
  }
}

function segDist(p: V, a: V, b: V) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const l = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l));
  return Math.hypot(p.x - (a.x + dx * t), p.y - (a.y + dy * t));
}

/** The computer player. Reaction time and how often it swings depend on the level. */
export class Bot {
  private t = 0;
  private hold: Input = { ...NO_INPUT };
  private jumpT = 0;
  constructor(public level: 0 | 1 | 2) {}
  think(g: Game, me: Fighter, op: Fighter, dt: number): Input {
    this.t -= dt;
    this.jumpT -= dt;
    if (this.t > 0) {
      // only presses last one frame; movement is held
      const out = { ...this.hold };
      this.hold.hit = false;
      this.hold.grab = false;
      this.hold.jump = false;
      return out;
    }
    const react = [0.34, 0.2, 0.1][this.level];
    const aggro = [0.35, 0.6, 0.85][this.level];
    this.t = react * (0.7 + Math.random() * 0.6);
    const inp: Input = { ...NO_INPUT };
    if (g.state === "over") {
      inp.taunt = g.winner === me.idx;
      this.hold = inp;
      return inp;
    }
    if (me.rag > 0 || g.state !== "play") {
      this.hold = inp;
      return inp;
    }
    const dx = op.x - me.x;
    const dist = Math.abs(dx);
    const toward: "left" | "right" = dx > 0 ? "right" : "left";
    const away: "left" | "right" = dx > 0 ? "left" : "right";
    const edgeL = RAFT_L + 46, edgeR = RAFT_R - 46;
    const reach = me.weapon ? WEAPONS[me.weapon].range - 10 : 72 * me.stick.punch;
    const item = g.items.find((i) => i.landed && Math.abs(i.x - me.x) < Math.abs(i.x - op.x));
    if (me.x < edgeL) inp.right = true;
    else if (me.x > edgeR) inp.left = true;
    else if (!me.weapon && item && dist > 120) {
      if (item.x > me.x + 10) inp.right = true;
      else if (item.x < me.x - 10) inp.left = true;
    } else if (op.rag > 0 && dist > 160) {
      inp[toward] = true;
    } else if (dist > reach) {
      inp[toward] = true;
      if (dist < 200 && this.jumpT <= 0 && Math.random() < 0.12 + this.level * 0.08) {
        inp.jump = true;
        this.jumpT = 1.2;
      }
    } else if (dist < 46 && op.rag <= 0) {
      inp[away] = true;
    } else {
      // face them: tap toward if facing away
      if ((dx > 0 ? 1 : -1) !== me.face) inp[toward] = true;
      const opNearEdge = (dx > 0 && op.x > RAFT_R - 140) || (dx < 0 && op.x < RAFT_L + 140);
      const r = Math.random();
      if (opNearEdge && r < 0.35 + this.level * 0.1) inp.grab = true;
      else if (r < aggro) inp.hit = true;
      else if (op.atk && r < aggro + 0.2) inp[away] = true;
      else if (r < aggro + 0.25 && this.jumpT <= 0) {
        inp.jump = true;
        this.jumpT = 1;
      }
    }
    if (!me.ground && dist < 110 && Math.random() < 0.5 + this.level * 0.2) inp.hit = true;
    if (me.bal < 40 && dist > 320 && Math.random() < 0.4) {
      inp.left = inp.right = false;
      inp.taunt = true;
    }
    this.hold = { ...inp };
    return inp;
  }
}
