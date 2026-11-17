/**
 * Rooftop Scramble online: up to 8 runners at one table (teams of two in Duos). Plain TypeScript, used by the
 * tables Worker (tables/src/plugins/rooftop.ts) and by the browser.
 *
 * The table runs the one true race with the same engine as the game (engine.ts): every runner, the flock,
 * pushes, throws, traps, crumbling tiles. People only send what they pressed ("left", "jump", "push"…); Hops
 * runs the empty seats and anyone who leaves. 15 times a second every browser gets the whole race.
 *
 * So the controls never feel late, each browser also runs its own copy of the race: what you press happens
 * at once on your screen and is sent to the table. When a snapshot arrives, the browser takes the table's
 * race, re-applies whatever you pressed that the table hasn't seen yet, and runs it on to the present.
 * Small differences are eased out over a few frames instead of snapping.
 *
 * Everyone else is drawn from the table's own snapshots, not guessed: a moment in the past, blended between
 * the two snapshots around it (so their jumps, lane changes and Hops' choices are exactly the table's), and
 * moved on along the roof by their speed so they still sit where they really are beside you.
 *
 * The course itself never travels: it comes from the seed, the same on the table and every screen.
 */
import { CORNER, LANE_W, Race, type Runner } from "./engine";

export const LIVE_HZ = 15;
export const COUNT_MS = 4500;
const STEP = 1 / 60;
export const PALETTE = ["#c8f53b", "#ff6b2c", "#9b6dd6", "#1fd1c1", "#ff7aa8", "#ffd166", "#5b8def", "#ef476f"];

/** What a runner can do. L/R lane, J jump, S slide, A push/boost/counter, C tap (counter, wriggle free),
 *  U use your power-up, G give it to your teammate. */
export type Act = "L" | "R" | "J" | "S" | "A" | "C" | "U" | "G";
const ACTS = new Set<Act>(["L", "R", "J", "S", "A", "C", "U", "G"]);

export function applyAct(race: Race, r: Runner, a: Act) {
  if (race.over || r.out) return;
  if (a === "L") race.left(r);
  else if (a === "R") race.right(r);
  else if (a === "J") race.jump(r);
  else if (a === "S") race.slide(r);
  else if (a === "A") {
    if (r.pushedBy >= 0) race.counter(r);
    else if (race.boostReach(r)) race.boostMate(r);
    else race.push(r);
  } else if (a === "C") {
    if (r.pushedBy >= 0) race.counter(r);
    else if (r.trapped > 0 || r.grabbedBy >= 0) race.jump(r);
  } else if (a === "U") race.usePower(r, null);
  else if (a === "G") race.usePower(r, race.giveTarget(r));
}

export type LiveIn = { k: "sync"; c: number } | { k: "in"; a: Act; n: number } | { k: "look"; c: string; /** your runner: "b" Rio, "g" Nova */ ch?: string };
type Ph = "grid" | "race" | "over";

/** The whole race as it travels (and as the table saves it): everything that changes while running. */
export type RaceState = {
  t: number; chase: number; over: boolean;
  rs: Runner[];
  hz: Race["hazards"]; th: Race["throws"]; fd: Race["feed"];
  /** Tile states near the runners: [section, index, state, at]. */
  tl: [number, number, 0 | 1 | 2, number][];
};
export type LiveSnap = { k: "s"; now: number; ph: Ph; t0: number; ack: number; st: RaceState | null; cols: string[]; bots: boolean[]; duos: boolean; seed: number; n: number; id: string; /** the map (its course): "harbour" or absent */ map?: string; /** each seat's runner ("b" / "g", "" = not picked) */ ch?: string[] };
export type LiveOut = { k: "sync"; c: number; s: number } | LiveSnap;

export type RoofMatch = {
  id: string;
  /** the map, which picks the course ("harbour" has its own) */
  map?: string;
  n: number;
  seed: number;
  duos: boolean;
  names: string[];
  cols: string[];
  /** Each seat's runner: "b" Rio, "g" Nova, "" not sent (older pages: drawn by seat). */
  ch?: string[];
  bots: boolean[];
  ph: Ph;
  t0: number;
  simT: number;
  /** Last input number the table has applied, per seat. */
  ack: number[];
  win: number | null;
  /** The race as last saved (to rebuild it if the table restarts mid-race). */
  st: RaceState | null;
  savedT?: number;
  dirty?: boolean;
};

const r3 = (v: number) => Math.round(v * 1000) / 1000;
const HEX = /^#[0-9a-f]{6}$/i;

/** A new race for these seats, with the names and colours people see. */
export function makeRace(seed: number, n: number, names: string[], cols: string[], duos: boolean, bots: boolean[], you = -1, map?: string): Race {
  const r = new Race({ seed, runners: n, names, colors: cols, youIndex: you, duos, map });
  r.runners.forEach((x, k) => {
    // on the table only Hops' seats think for themselves; people's runners do what their players press
    x.bot = !!bots[k];
    if (x.bot) x.skill = 0.62 + (((seed >>> k) & 7) / 7) * 0.3;
  });
  return r;
}

export function saveRace(race: Race): RaceState {
  const live = race.runners.filter((r) => !r.out);
  const lo = Math.max(0, Math.min(...(live.length ? live : race.runners).map((r) => r.sec)) - 1);
  const hi = Math.max(...race.runners.map((r) => r.sec)) + 2;
  const tl: RaceState["tl"] = [];
  for (const s of race.course.sections) {
    if (s.i < lo || s.i > hi || !s.tiles) continue;
    s.tiles.forEach((t, j) => { if (t.state) tl.push([s.i, j, t.state, r3(t.at)]); });
  }
  return {
    t: r3(race.t), chase: r3(race.chase), over: race.over,
    rs: race.runners.map((r) => {
      const o = { ...r } as Record<string, unknown>;
      for (const k of Object.keys(o)) if (typeof o[k] === "number") o[k] = r3(o[k] as number);
      return o as unknown as Runner;
    }),
    hz: race.hazards.map((h) => ({ ...h, hit: h.hit ? [...h.hit] : undefined })),
    th: race.throws.map((t) => ({ ...t })),
    fd: race.feed.map((f) => ({ ...f })),
    tl,
  };
}

/** Put a race into this state (the course is rebuilt from the seed as far as it needs to go). */
export function loadRace(race: Race, st: RaceState, keepNames = true) {
  race.t = st.t;
  race.chase = st.chase;
  race.over = st.over;
  st.rs.forEach((src, k) => {
    const r = race.runners[k];
    if (!r) return;
    const { name, color, bot } = r;
    Object.assign(r, src);
    if (keepNames) { r.name = name; r.color = color; }
    r.bot = bot;
  });
  const far = Math.max(...race.runners.map((r) => (race.course.sections[r.sec]?.start ?? 0) + r.d), 0);
  const maxSec = Math.max(...st.rs.map((r) => r.sec));
  while (race.course.sections.length <= maxSec + 2) race.course.ensure(race.course.endOf(race.course.sections.length - 1));
  race.course.ensure(far);
  race.hazards = st.hz.map((h) => ({ ...h, hit: h.hit ? [...h.hit] : undefined }));
  race.throws = st.th.map((t) => ({ ...t }));
  race.feed = st.fd.map((f) => ({ ...f }));
  const lo = Math.max(0, Math.min(...st.rs.map((r) => r.sec)) - 1), hi = maxSec + 2;
  for (const s of race.course.sections) {
    if (s.i < lo || s.i > hi || !s.tiles) continue;
    for (const t of s.tiles) { t.state = 0; t.at = 0; }
  }
  for (const [si, j, state, at] of st.tl) {
    const t = race.course.sections[si]?.tiles?.[j];
    if (t) { t.state = state; t.at = at; }
  }
}

/* ---------------- the table's side ---------------- */

/** Races being run by this table server, by match id (the saved state rebuilds one after a restart). */
const running = new Map<string, Race>();

export function liveInit(n: number, now: number, bots: boolean[], seed: number, names: string[], duos: boolean, map?: string): RoofMatch {
  const id = `${seed}-${now}`;
  const cols = Array.from({ length: n }, (_, k) => PALETTE[k % PALETTE.length]);
  const nm = Array.from({ length: n }, (_, k) => (names[k] || "Runner").slice(0, 16));
  const m: RoofMatch = {
    id, n, seed, map: map === "harbour" ? "harbour" : undefined, duos: duos && n % 2 === 0, names: nm, cols, bots: Array.from({ length: n }, (_, k) => !!bots[k]),
    ph: "grid", t0: now + COUNT_MS, simT: now, ack: new Array(n).fill(0), win: null, st: null,
  };
  running.set(id, makeRace(seed, n, nm, cols, m.duos, m.bots, -1, m.map));
  return m;
}

function raceOf(m: RoofMatch): Race {
  let r = running.get(m.id);
  if (!r) {
    r = makeRace(m.seed, m.n, m.names, m.cols, m.duos, m.bots, -1, m.map);
    if (m.st) loadRace(r, m.st);
    running.set(m.id, r);
  }
  return r;
}

export function liveInput(m: RoofMatch, seat: number, d: unknown, now: number): LiveOut | null {
  const msg = d as Partial<LiveIn> & Record<string, unknown>;
  if (!msg || typeof msg !== "object") return null;
  if (msg.k === "sync") return typeof msg.c === "number" && Number.isFinite(msg.c) ? { k: "sync", c: msg.c, s: now } : null;
  if (m.bots[seat] || m.ph === "over" || seat < 0 || seat >= m.n) return null;
  if (msg.k === "look") {
    // your runner (Rio or Nova), so the others see the one you picked
    if (m.ph === "grid" && (msg.ch === "b" || msg.ch === "g")) {
      const ch = m.ch ?? (m.ch = new Array(m.n).fill(""));
      if (ch[seat] !== msg.ch) { ch[seat] = msg.ch; m.dirty = true; }
    }
    // your hoodie colour from the Looks shop, before the start
    // (first come: a colour someone else already wears stays theirs)
    if (m.ph === "grid" && typeof msg.c === "string" && HEX.test(msg.c) && m.cols[seat] !== msg.c && !m.cols.some((c, k) => k !== seat && !m.bots[k] && c.toLowerCase() === msg.c!.toString().toLowerCase())) {
      const race = raceOf(m), old = m.cols[seat];
      // Hops wearing that colour swaps to the player's old one
      m.cols.forEach((c, k) => { if (k !== seat && m.bots[k] && c.toLowerCase() === (msg.c as string).toLowerCase()) { m.cols[k] = old; race.runners[k].color = old; } });
      m.cols[seat] = msg.c;
      race.runners[seat].color = msg.c;
      m.dirty = true;
    }
    return null;
  }
  if (msg.k === "in" && typeof msg.a === "string" && ACTS.has(msg.a as Act) && typeof msg.n === "number") {
    if (msg.n <= m.ack[seat]) return null;
    m.ack[seat] = Math.min(msg.n, m.ack[seat] + 50);
    if (m.ph !== "race") return null;
    const race = raceOf(m);
    stepTo(m, race, now);
    applyAct(race, race.runners[seat], msg.a as Act);
  }
  return null;
}

function stepTo(m: RoofMatch, race: Race, now: number) {
  const steps = Math.min(90, Math.floor((now - m.simT) / (STEP * 1000)));
  for (let i = 0; i < steps && !race.over; i++) race.step(STEP);
  m.simT += steps * STEP * 1000;
  if (now - m.simT > 1500) m.simT = now; // the table was asleep: don't run minutes of race in one go
}

export function liveTick(m: RoofMatch, now: number, bots?: boolean[]): boolean {
  let changed = !!m.dirty;
  m.dirty = false;
  const race = raceOf(m);
  if (bots) for (let k = 0; k < m.n; k++) {
    const b = !!bots[k];
    if (b !== m.bots[k]) {
      // someone left: Hops takes over their runner where it is
      m.bots[k] = b;
      race.runners[k].bot = b;
      if (b) race.runners[k].skill = 0.7;
      changed = true;
    }
  }
  if (m.ph === "grid") {
    if (now < m.t0) return changed;
    m.ph = "race";
    m.simT = m.t0;
    changed = true;
  }
  if (m.ph !== "race") return changed;
  stepTo(m, race, now);
  if (race.over) {
    m.ph = "over";
    const first = race.runners.find((r) => r.place === 1) ?? race.runners[0];
    m.win = first.id;
    m.st = saveRace(race);
    running.delete(m.id);
    return true;
  }
  // a copy to rebuild from, about every 5 s (kept with the table's state)
  if (race.t - (m.savedT ?? 0) > 5) { m.savedT = race.t; m.st = saveRace(race); }
  return changed;
}

/**
 * The race for a snapshot, packed: runners as plain value lists under one shared list of field names (`rk`/`rv`)
 * instead of ~55 named fields each, which roughly halves what every player downloads 15 times a second. Built once per
 * table step and shared by every seat. The names travel with it, so a page and a table from different releases
 * still understand each other.
 */
const packed = new WeakMap<RoofMatch, { now: number; st: RaceState | null }>();
function packRace(st: RaceState | null): RaceState | null {
  if (!st) return st;
  const rk = Object.keys(st.rs[0] ?? {});
  const rv = st.rs.map((r) => rk.map((k) => (r as unknown as Record<string, unknown>)[k]));
  const { rs: _drop, ...rest } = st;
  return { ...rest, rk, rv } as unknown as RaceState;
}
/** Undo packRace (a snapshot from an older table has `rs` already and is left as it is). */
export function unpackRace(st: RaceState | null): RaceState | null {
  const p = st as unknown as { rk?: string[]; rv?: unknown[][]; rs?: unknown } | null;
  if (!p || !p.rk || !p.rv || p.rs) return st;
  const rk = p.rk;
  (p as { rs: unknown }).rs = p.rv.map((v) => Object.fromEntries(rk.map((k, i) => [k, v[i]])));
  delete p.rk; delete p.rv;
  return st;
}
export function liveSnap(m: RoofMatch, seat: number, now: number): LiveSnap {
  const race = m.ph === "over" ? null : raceOf(m);
  let c = packed.get(m);
  if (!c || c.now !== now) { c = { now, st: packRace(race ? saveRace(race) : m.st) }; packed.set(m, c); }
  return { k: "s", now, ph: m.ph, t0: m.t0, ack: m.ack[seat] ?? 0, st: c.st, cols: [...m.cols], bots: [...m.bots], duos: m.duos, seed: m.seed, n: m.n, id: m.id, map: m.map, ch: m.ch ? [...m.ch] : undefined };
}

/** Finishing order for the table view (the runner in front, then the others by distance; caught last). */
export function standings(m: RoofMatch): number[] {
  const st = m.st ?? (running.has(m.id) ? saveRace(running.get(m.id)!) : null);
  if (!st) return [];
  return [...st.rs].sort((a, b) => a.place - b.place).map((r) => r.id);
}

/* ---------------- the browser's side ---------------- */

export class RoofClient {
  seat: number;
  /** The table round this follows (a new round starts a new race). */
  matchId = "";
  race: Race;
  offset = 0;
  rtt = 150;
  private bestRtt = Infinity;
  private syncs = 0;
  private lastSync = -1e9;
  snap: LiveSnap | null = null;
  private fresh = false;
  private seq = 0;
  private pending: { n: number; a: Act }[] = [];
  out: LiveIn[] = [];
  private lookSent = "";
  look: string;
  /** Your runner, sent with your look: "b" Rio, "g" Nova. */
  ch: string;
  /** The table's last snapshots of the race (server time, race time, runners), for drawing the others. */
  private hist: { now: number; t: number; rs: Runner[] }[] = [];
  /** How far in the past the others are drawn (ms), eased; snapshot age and its spread, measured. */
  private delay = 140;
  private age = 80;
  private ageDev = 15;
  private lead: number[] = [];
  constructor(seat: number, race: Race, look: string, ch = "b") {
    this.seat = seat;
    this.race = race;
    this.look = look;
    this.ch = ch;
  }
  serverNow(local: number) {
    return local + this.offset;
  }
  onMsg(d: LiveOut, local: number) {
    if (d.k === "sync") {
      const rtt = local - d.c;
      const off = d.s - (d.c + rtt / 2);
      if (rtt <= this.bestRtt * 1.25 || this.syncs < 3) {
        this.bestRtt = Math.min(this.bestRtt, rtt);
        this.rtt = rtt;
        this.offset = this.syncs === 0 ? off : this.offset * 0.6 + off * 0.4;
      }
      this.syncs++;
      return;
    }
    if (this.syncs === 0) this.offset = d.now - local;
    if (this.snap && d.now < this.snap.now) return; // out of order
    unpackRace(d.st);
    this.snap = d;
    this.fresh = true;
    if (d.ph === "race" && d.st) {
      if (this.hist.length && d.now <= this.hist[this.hist.length - 1].now) return;
      this.hist.push({ now: d.now, t: d.st.t, rs: d.st.rs });
      if (this.hist.length > 16) this.hist.shift();
      // how old a snapshot is when it gets here, and how much that wobbles
      const age = this.serverNow(local) - d.now;
      if (Number.isFinite(age)) {
        this.ageDev += (Math.abs(age - this.age) - this.ageDev) * 0.1;
        this.age += (age - this.age) * 0.1;
      }
    }
  }
  /** You pressed something: it happens now on your screen, and goes to the table. */
  act(a: Act) {
    const me = this.race.runners[this.seat];
    if (!me || !this.snap || this.snap.ph !== "race") return;
    applyAct(this.race, me, a);
    const n = ++this.seq;
    this.pending.push({ n, a });
    this.out.push({ k: "in", a, n });
  }
  /** Clock syncs and your look, then the race: the table's latest, your unconfirmed presses, run on to now. */
  frame(local: number, dt: number) {
    if (local - this.lastSync > (this.syncs < 5 ? 300 : 4000)) {
      this.lastSync = local;
      this.out.push({ k: "sync", c: local });
    }
    const sn = this.snap;
    const lookKey = this.look + this.ch;
    if (sn?.ph === "grid" && this.lookSent !== lookKey && (sn.cols[this.seat] !== this.look || (sn.ch?.[this.seat] ?? "") !== this.ch)) {
      this.lookSent = lookKey;
      this.out.push({ k: "look", c: this.look, ch: this.ch });
    }
    if (!sn || !sn.st) return;
    sn.cols.forEach((c, k) => { if (this.race.runners[k]) this.race.runners[k].color = c; });
    sn.bots.forEach((b, k) => { const r = this.race.runners[k]; if (r && k !== this.seat) r.bot = b; });
    if (sn.ph !== "race") {
      if (this.fresh) { loadRace(this.race, sn.st); this.fresh = false; }
      return;
    }
    if (this.fresh) {
      this.fresh = false;
      // where everyone was on my screen, to ease out the difference
      const before = this.race.runners.map((r) => ({ s: this.race.S(r), sec: r.sec, x: r.x, y: r.y }));
      loadRace(this.race, sn.st);
      this.pending = this.pending.filter((p) => p.n > sn.ack);
      const me = this.race.runners[this.seat];
      for (const p of this.pending) applyAct(this.race, me, p.a);
      const ahead = Math.max(0, Math.min(0.35, (this.serverNow(local) - sn.now) / 1000));
      for (let t = 0; t < ahead - 1e-4; t += STEP) this.race.step(STEP);
      // your own runner: ease out the table's correction (forward, sideways and height) instead of snapping
      const me2 = this.race.runners[this.seat], b = before[this.seat];
      if (me2 && b) {
        const diff = b.s - this.race.S(me2), dx = b.x - me2.x, dy = b.y - me2.y;
        me2.visD = Math.abs(diff) < 3 && b.sec === me2.sec ? (me2.visD ?? 0) + diff : 0;
        me2.visX = Math.abs(dx) < LANE_W * 1.2 && me2.fall <= 0 ? (me2.visX ?? 0) + dx : 0;
        me2.visY = Math.abs(dy) < 1.5 && me2.fall <= 0 ? (me2.visY ?? 0) + dy : 0;
      }
    } else this.race.step(Math.min(0.05, dt));
    const me = this.race.runners[this.seat];
    if (me) for (const key of ["visD", "visX", "visY"] as const) {
      const v = me[key];
      if (v) me[key] = Math.abs(v) < 0.005 ? 0 : v * Math.exp(-dt * 12);
    }
    this.drawOthers(local, dt);
  }

  /** Everyone but you, as the table had them a moment ago (blended between snapshots), moved on by their speed. */
  private drawOthers(local: number, dt: number) {
    const h = this.hist;
    if (!h.length) return;
    // far enough back that the next snapshot has nearly always arrived: its usual age, a gap, and the wobble
    const want = Math.max(70, Math.min(450, this.age + 1000 / LIVE_HZ + 2.5 * this.ageDev + 10));
    this.delay += (want - this.delay) * Math.min(1, dt * 0.8);
    const rt = this.serverNow(local) - this.delay;
    let i = h.length - 1;
    while (i > 0 && h[i - 1].now > rt) i--;
    // a = the snapshot at or before rt, b = the one after (or none: run on from the newest)
    const a = i > 0 && h[i].now > rt ? h[i - 1] : h[i];
    const b = a === h[i] ? null : h[i];
    const f = b ? Math.max(0, Math.min(1, (rt - a.now) / Math.max(1, b.now - a.now))) : 0;
    const over = b ? 0 : Math.max(0, Math.min(250, rt - a.now)) / 1000;
    const viewT = b ? a.t + (b.t - a.t) * f : a.t + over;
    const shift = this.race.t - viewT;
    const secs = this.race.course.sections;
    this.race.runners.forEach((r, k) => {
      if (k === this.seat) return;
      const ra = a.rs[k], rb = b?.rs[k];
      if (!ra) return;
      // blend only a smooth stretch: a respawn, a fall or a jump across lanes is shown as it is
      const sA = (secs[ra.sec]?.start ?? 0) + ra.d, sB = rb ? (secs[rb.sec]?.start ?? 0) + rb.d : sA;
      const smooth = !!rb && Math.abs(sB - sA) < 6 && Math.abs(rb.x - ra.x) < LANE_W * 1.6 && Math.abs(rb.sec - ra.sec) <= 1 && ra.fall <= 0 && rb.fall <= 0 && ra.out === rb.out;
      const src = rb && f >= 0.5 ? rb : ra;
      const { name, color, bot } = r;
      Object.assign(r, src);
      r.name = name; r.color = color; r.bot = bot;
      r.anim = src.anim ? { ...src.anim, t: src.anim.t + shift } : null;
      r.ev = src.ev ? { ...src.ev, t: src.ev.t + shift } : null;
      r.outAt = src.outAt + shift;
      r.bumped = src.bumped + shift;
      r.fallFrom = src.fallFrom ? { ...src.fallFrom } : null;
      r.visD = 0; r.visX = 0; r.visY = 0;
      if (smooth && rb) {
        const s = sA + (sB - sA) * f;
        r.sec = src.sec;
        r.d = s - (secs[r.sec]?.start ?? 0);
        r.x = ra.x + (rb.x - ra.x) * f;
        r.y = ra.y + (rb.y - ra.y) * f;
        r.speed = ra.speed + (rb.speed - ra.speed) * f;
      }
      // the moment in the past, made up by their speed (only while simply running on)
      const running = r.fall <= 0 && !r.out && r.hold <= 0 && r.trapped <= 0 && r.grabbedBy < 0 && (r.climb ?? 0) <= 0;
      const target = running ? r.speed * (this.delay / 1000 + over) : 0;
      this.lead[k] = (this.lead[k] ?? target) + (target - (this.lead[k] ?? target)) * Math.min(1, dt * 6);
      let d = r.d + this.lead[k], sec = r.sec;
      while (secs[sec + 1] && d > secs[sec].len + CORNER) { d -= secs[sec + 1].start - secs[sec].start; sec++; }
      if (sec !== r.sec && !secs[sec]) return;
      r.sec = sec; r.d = d;
    });
  }
  drain(): LiveIn[] {
    const o = this.out;
    this.out = [];
    return o;
  }
}

export const sectionEnd = (race: Race, i: number) => race.course.sections[i].start + race.course.sections[i].len + CORNER;
