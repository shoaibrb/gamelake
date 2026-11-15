/**
 * Ragdoll Ruckus online: 1v1 on one table. Plain TypeScript (runs in the tables Worker and the browser).
 *
 * The table runs the fight: both players send only their buttons, the table steps the real engine at 120 Hz
 * and sends both screens what happened 30 times a second (the fighters, the weapons, the effects and the
 * sounds). Nobody can fake a hit and both screens always agree. Hops fights for an empty seat or a leaver
 * with the same CPU as offline.
 *
 * The engine itself lives in memory next to the table (a class can't be saved); what's saved is small: the
 * picks, the stage, the round wins. If the table restarts mid-fight, the fight carries on from those.
 */
import { Bot, CHARS, Game, NO_INPUT, STAGE_WEAPONS, STEP, type Ev, type Fx, type Input, type Item, type State, type WeaponKind } from "./engine";

export const LIVE_HZ = 30;
/** Time to pick a fighter before the table picks for you. */
export const PICK_MS = 15000;
export const LIVE_STAGES = ["dusk", "moon", "street", "garden"] as const;
export type LiveStage = (typeof LIVE_STAGES)[number];
export const isLiveStage = (v: unknown): v is LiveStage => typeof v === "string" && (LIVE_STAGES as readonly string[]).includes(v);
const STAGE_EXTRA: Record<LiveStage, WeaponKind[]> = { dusk: [], moon: [], street: ["cone", "umbrella"], garden: ["rake"] };

/** Buttons as bits (what a player sends). */
const KEYS: (keyof Input)[] = ["left", "right", "up", "down", "punch", "kick", "launch", "throw", "block", "special", "run", "taunt"];
export const packInput = (i: Input) => KEYS.reduce((b, k, n) => (i[k] ? b | (1 << n) : b), 0);
const unpack = (b: number): Input => {
  const o = { ...NO_INPUT };
  KEYS.forEach((k, n) => (o[k] = !!(b & (1 << n))));
  return o;
};

export type LiveMatch = {
  id: string;
  n: number;
  stage: LiveStage;
  weapons: boolean;
  ph: "pick" | "fight" | "over";
  /** Pick deadline. */
  until: number;
  picks: number[];
  /** Round wins (saved, so a restart keeps the score). */
  wins: number[];
  win: number | null;
  simT: number;
};
export type LiveIn = { k: "pick"; c: number } | { k: "i"; b: number };

type Runtime = { g: Game | null; inp: number[]; latch: number[]; bots: (Bot | null)[]; fx: Fx[]; ev: Ev[]; seenFx: Set<Fx>; wins: number[] };
const RT = new Map<string, Runtime>();
const rt = (m: LiveMatch): Runtime => {
  let r = RT.get(m.id);
  if (!r) {
    r = { g: null, inp: [0, 0], latch: [0, 0], bots: [null, null], fx: [], ev: [], seenFx: new Set(), wins: [...m.wins] };
    RT.set(m.id, r);
  }
  return r;
};

export function liveInit(now: number, seed: number, stage: LiveStage, weapons: boolean): LiveMatch {
  return { id: `${seed.toString(36)}${now.toString(36)}`, n: 2, stage, weapons, ph: "pick", until: now + PICK_MS, picks: [-1, -1], wins: [0, 0], win: null, simT: now };
}

/** Set up the fight once both have picked (or time ran out). */
function begin(m: LiveMatch, r: Runtime, now: number) {
  for (let k = 0; k < 2; k++) if (m.picks[k] < 0) m.picks[k] = Math.floor(Math.random() * CHARS.length);
  const g = new Game(CHARS[m.picks[0]], CHARS[m.picks[1]]);
  g.weaponsOn = m.weapons;
  g.pool = [...STAGE_WEAPONS, ...STAGE_EXTRA[m.stage]];
  // a table that restarted mid-fight: the round score carries on
  g.f[0].wins = m.wins[0];
  g.f[1].wins = m.wins[1];
  g.round = m.wins[0] + m.wins[1] + 1;
  r.g = g;
  r.seenFx = new Set();
  m.ph = "fight";
  m.simT = now;
}

export function liveInput(m: LiveMatch, seat: number, d: unknown): null {
  const msg = d as Partial<LiveIn> & Record<string, unknown>;
  if (!msg || typeof msg !== "object" || seat < 0 || seat > 1) return null;
  const r = rt(m);
  if (msg.k === "pick") {
    const c = msg.c as number;
    if (m.ph === "pick" && Number.isInteger(c) && c >= 0 && c < CHARS.length) m.picks[seat] = c;
    return null;
  }
  if (msg.k === "i" && typeof msg.b === "number" && Number.isFinite(msg.b)) {
    const b = msg.b & 0xfff;
    // a quick tap (press and release between two steps) still counts once
    r.latch[seat] |= b & ~r.inp[seat];
    r.inp[seat] = b;
  }
  return null;
}

/** Advance the fight to `now`. Returns true when something worth saving happened (a pick, a round, the end). */
export function liveTick(m: LiveMatch, now: number, bots: boolean[] = []): boolean {
  const r = rt(m);
  let changed = false;
  for (let k = 0; k < 2; k++) {
    if (bots[k] && !r.bots[k]) r.bots[k] = new Bot(1);
    if (!bots[k]) r.bots[k] = null;
    if (bots[k] && m.ph === "pick" && m.picks[k] < 0) {
      m.picks[k] = Math.floor(Math.random() * CHARS.length);
      changed = true;
    }
  }
  if (m.ph === "pick") {
    if ((m.picks[0] >= 0 && m.picks[1] >= 0) || now >= m.until) {
      begin(m, r, now);
      changed = true;
    }
    return changed;
  }
  if (m.ph === "over") return false;
  if (!r.g) begin(m, r, now);
  const g = r.g!;
  const steps = Math.min(30, Math.floor((now - m.simT) / (STEP * 1000)));
  for (let s = 0; s < steps; s++) {
    const inputs = [0, 1].map((k) => {
      const bot = r.bots[k];
      if (bot) return bot.think(g, g.f[k], g.f[1 - k], STEP);
      return unpack(r.inp[k] | r.latch[k]);
    }) as [Input, Input];
    r.latch = [0, 0];
    const before = g.f[0].wins + g.f[1].wins;
    g.step(STEP, inputs);
    r.ev.push(...g.events);
    g.events.length = 0;
    if (g.f[0].wins + g.f[1].wins !== before) {
      m.wins = [g.f[0].wins, g.f[1].wins];
      changed = true;
    }
    if (g.phase === "over" && m.win === null) {
      m.win = g.winner;
      m.ph = "over";
      changed = true;
      break;
    }
  }
  m.simT += steps * STEP * 1000;
  if (now - m.simT > 1000) m.simT = now; // fell far behind (a hiccup): don't fast-forward the fight
  // effects that appeared since the last snapshot
  for (const e of g.fx) {
    if (r.seenFx.has(e)) continue;
    r.seenFx.add(e);
    r.fx.push(e);
  }
  if (r.seenFx.size > 600) r.seenFx = new Set(g.fx);
  if (m.ph === "over") RT.delete(m.id);
  return changed;
}

const q = (v: number) => Math.round(v * 10) / 10;
/** Leave out what's zero/off (most fields, most of the time): the screen reads a missing value as 0. */
function slim<T extends object>(o: T): T {
  for (const k of Object.keys(o) as (keyof T)[]) if (o[k] === 0 || o[k] === null) delete o[k];
  return o;
}

/** What both screens get each tick. */
export type FSnap = {
  x: number; y: number; vy: number; fc: number; s: State; st: number; hp: number; chi: number; w: number; p: number[];
  a: number; cf: 0 | 1; sw: 0 | 1; bg: 0 | 1; hat: 0 | 1; sk: number; skT: number; cn: number; dz: number; fl: number; bop: number; rag: number;
  wp: [WeaponKind, number] | null; sp: [string, number, number] | null; cb: number; cbd: number; cbt: number; ml: number; flip: number; g: 0 | 1;
};
export type LiveSnap = {
  k: "s"; ph: LiveMatch["ph"]; /** ms left to pick */ left: number; picks: number[]; stage: LiveStage; weapons: boolean;
  g?: {
    ph: Game["phase"]; pt: number; tm: number; rd: number; bn: Game["banner"]; win: number; rw: number; zp: number; sh: number; sl: number;
    f: FSnap[]; it: Item[]; hats: Game["hats"]; bolts: Game["bolts"]; orbs: Game["orbs"]; wl: [string, string]; time: number;
  };
  fx: Fx[]; ev: Ev[];
};

export function liveSnap(m: LiveMatch, now: number): LiveSnap {
  const r = RT.get(m.id);
  const out: LiveSnap = { k: "s", ph: m.ph, left: Math.max(0, m.until - now), picks: m.picks, stage: m.stage, weapons: m.weapons, fx: [], ev: [] };
  const g = r?.g;
  if (!r || !g) return out;
  out.fx = r.fx.map((e) => ({ ...e, x: q(e.x), y: q(e.y), vx: q(e.vx), vy: q(e.vy) }));
  out.ev = r.ev;
  out.g = {
    ph: g.phase, pt: q(g.phaseT), tm: q(g.timer), rd: g.round, bn: g.banner, win: g.winner, rw: g.roundWinner, zp: q(g.zoomPunch), sh: q(g.shake), sl: g.slow,
    f: g.f.map((f) => ({
      x: q(f.x), y: q(f.y), vy: q(f.vy), fc: f.face, s: f.state, st: q(f.st * 100) / 100, hp: q(f.hp), chi: Math.round(f.chi), w: f.wins,
      p: f.pts.flatMap((pt) => [Math.round(pt.x), Math.round(pt.y)]),
      a: q(f.alpha), cf: f.clipFloor ? 1 : 0, sw: f.sword ? 1 : 0, bg: f.burger ? 1 : 0, hat: f.hatOn ? 1 : 0, sk: Math.round(f.shrinkK * 100) / 100, skT: q(f.shrinkT),
      cn: q(f.coneT), dz: q(f.dizzy), fl: q(f.flash * 100) / 100, bop: q(f.bopT * 100) / 100, rag: q(f.ragT),
      wp: f.weapon ? [f.weapon.kind, f.weapon.uses] : null, sp: f.special ? [f.special.kind, q(f.special.t * 100) / 100, f.special.phase] : null,
      cb: f.combo, cbd: Math.round(f.comboDmg), cbt: q(f.comboT * 100) / 100, ml: f.move ? f.move.limb + 1 : 0, flip: f.flipT + 1, g: f.ground ? 1 : 0,
    }) as FSnap).map(slim),
    it: g.items.map((i) => ({ ...i, x: q(i.x), y: q(i.y), rot: q(i.rot) })),
    hats: g.hats, bolts: g.bolts, orbs: g.orbs, wl: g.winLine, time: q(g.time),
  };
  r.fx = [];
  r.ev = [];
  return out;
}

export const liveResult = (m: LiveMatch) => (m.win === null ? null : { winner: m.win });

/**
 * The browser's side: it never runs the fight, it shows the table's. A local Game holds what's on screen;
 * each snapshot overwrites it and the fighters glide to their new pose until the next one.
 */
export class RuckusLiveClient {
  g: Game | null = null;
  snap: LiveSnap | null = null;
  me: number;
  private lastBits = -1;
  private lastSend = 0;
  private target: number[][] = [[], []];
  constructor(me: number) {
    this.me = me;
  }
  onMsg(d: LiveSnap) {
    if (!d || d.k !== "s") return;
    this.snap = d;
    const s = d.g;
    if (!s) return;
    if (!this.g && d.picks[0] >= 0 && d.picks[1] >= 0) {
      this.g = new Game(CHARS[d.picks[0]], CHARS[d.picks[1]]);
      this.g.weaponsOn = d.weapons;
      this.g.pool = [...STAGE_WEAPONS, ...STAGE_EXTRA[d.stage]];
    }
    const g = this.g;
    if (!g) return;
    g.phase = s.ph;
    g.phaseT = s.pt;
    g.timer = s.tm;
    g.round = s.rd;
    g.banner = s.bn;
    g.winner = s.win;
    g.roundWinner = s.rw;
    g.zoomPunch = s.zp;
    g.shake = Math.max(g.shake, s.sh);
    g.slow = s.sl;
    g.items = s.it;
    g.hats = s.hats;
    g.bolts = s.bolts;
    g.orbs = s.orbs;
    g.winLine = s.wl;
    g.time = s.time;
    s.f.forEach((fs, k) => {
      const f = g.f[k];
      const jump = Math.abs(fs.x - f.x) > 200;
      f.x = fs.x ?? 0;
      f.y = fs.y ?? 0;
      f.vy = fs.vy ?? 0;
      f.face = fs.fc === 1 ? 1 : -1;
      if (f.state !== fs.s && (fs.s === "ko" || fs.s === "thrown")) f.trail = [];
      f.state = fs.s;
      f.st = fs.st ?? 0;
      f.hp = fs.hp ?? 0;
      f.chi = fs.chi ?? 0;
      f.wins = fs.w ?? 0;
      f.alpha = fs.a ?? 0;
      f.clipFloor = !!fs.cf;
      f.sword = !!fs.sw;
      f.burger = !!fs.bg;
      f.hatOn = !!fs.hat;
      f.shrinkK = fs.sk ?? 1;
      f.shrinkT = fs.skT ?? 0;
      f.coneT = fs.cn ?? 0;
      f.dizzy = fs.dz ?? 0;
      f.flash = fs.fl ?? 0;
      f.bopT = fs.bop ?? 0;
      f.ragT = fs.rag ?? 0;
      f.weapon = fs.wp ? { kind: fs.wp[0], uses: fs.wp[1] } : null;
      f.special = fs.sp ? { kind: fs.sp[0] as never, t: fs.sp[1], phase: fs.sp[2] } : null;
      f.combo = fs.cb ?? 0;
      f.comboDmg = fs.cbd ?? 0;
      f.comboT = fs.cbt ?? 0;
      f.flipT = (fs.flip ?? 0) - 1;
      f.ground = !!fs.g;
      (f as unknown as { liveLimb: number }).liveLimb = (fs.ml ?? 0) - 1;
      this.target[k] = fs.p;
      if (jump || f.pts.length !== 11) f.pts = Array.from({ length: 11 }, (_, i) => ({ x: fs.p[i * 2], y: fs.p[i * 2 + 1], px: fs.p[i * 2], py: fs.p[i * 2 + 1] }));
    });
    for (const e of d.fx) g.fx.push(e);
    for (const e of d.ev) g.events.push(e);
  }
  /** Each frame: glide the bodies toward the latest pose, animate effects and hair. */
  frame(dt: number) {
    const g = this.g;
    if (!g) return;
    const k = Math.min(1, dt * 22);
    g.f.forEach((f, i) => {
      const t = this.target[i];
      if (!t?.length) return;
      for (let j = 0; j < 11; j++) {
        const pt = f.pts[j];
        pt.px = pt.x;
        pt.py = pt.y;
        pt.x += (t[j * 2] - pt.x) * k;
        pt.y += (t[j * 2 + 1] - pt.y) * k;
      }
      // the striking limb's trail
      const limb = (f as unknown as { liveLimb?: number }).liveLimb ?? -1;
      if (limb >= 0) {
        f.trail.push({ x: f.pts[limb].x, y: f.pts[limb].y });
        if (f.trail.length > 9) f.trail.shift();
      } else if (f.trail.length) f.trail.shift();
    });
    g.animate(dt);
  }
  /** My buttons: sent when they change, and every 150 ms anyway (a lost message can't stick a button). */
  send(inp: Input, now: number, send: (d: LiveIn) => void) {
    const b = packInput(inp);
    if (b === this.lastBits && now - this.lastSend < 150) return;
    this.lastBits = b;
    this.lastSend = now;
    send({ k: "i", b });
  }
}
