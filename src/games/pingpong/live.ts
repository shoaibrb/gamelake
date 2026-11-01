/**
 * Ping Pong against a person online: the table's referee (runs in the table server's Durable Object)
 * and the browser's view of it. Plain TypeScript, no browser APIs, so a test can run both sides with
 * a simulated network in between.
 *
 * How it stays fair and smooth over 100–200 ms of lag:
 *  - The table owns the ball. Between paddle touches the flight is fixed (engine.ts steps it with
 *    plain arithmetic), so the table only sends where and when the ball last left a paddle; every
 *    screen draws the same flight from that.
 *  - All times are "ball time", the table's clock. Each browser draws the ball at its own ball time
 *    `tau`, which runs a little slower or faster than the real clock: it slows down while the ball
 *    flies towards the other player (so the answer "did they hit it?" is already here when the ball
 *    reaches them) and catches up while the ball flies towards you (so it's right on time when it
 *    reaches you).
 *  - Your paddle is never delayed: it moves under your finger. When the ball reaches your paddle line
 *    on your screen, your browser sends exactly where your paddle was at that ball time, and plays
 *    the return straight away. The table judges the hit with that same position, so what you saw is
 *    what counts (the table only refuses positions that are too old or impossible).
 *  - The other paddle is drawn at your ball time from the positions its player sent, so the ball meets
 *    it where it really met it on their screen.
 */
import {
  clamp,
  clampPad,
  flight,
  hitBall,
  lineY,
  serveBall,
  serverFor,
  STEP_MS,
  stepBall,
  TUNE,
  W,
  winnerOf,
  type Ball,
  type Flight,
  type Side,
  type Tune,
} from "./engine";

/** The table's tick rate (state sent to both players this often). */
export const LIVE_HZ = 30;
/** How long the table waits for a player's paddle position at a touch before using the latest it has. */
export const GRACE_MS = 450;
/** The serve waits this long; after a point the ball flies off for this long. */
export const SERVE_MS = 1500;
export const FIRST_SERVE_MS = 2600;
export const POINT_MS = 1100;
/** Paddle positions older than this (ball time) are refused. */
export const MAX_BACK_MS = 600;

export type LivePhase = "serve" | "rally" | "point" | "over";

/** Browser → table. `p`: paddle position at ball time t (c: the touch or serve it answers). */
export type LiveIn =
  | { k: "p"; x: number; v: number; t: number; c?: number }
  /** Several positions in one message (t, x, v, t, x, v…): fewer messages for the table to count. */
  | { k: "ps"; d: number[] }
  | { k: "sync"; c: number };

/** Table → browser, LIVE_HZ times a second. */
export type LiveSnap = {
  k: "s";
  now: number;
  /** Which flight this is (goes up at every serve and touch). */
  seq: number;
  /** The flight: the ball as it left the paddle, and when. Null while waiting to serve. */
  b0: Ball | null;
  t0: number;
  ph: LivePhase;
  /** Serve: when it goes. Point: when the next serve starts waiting. */
  end: number;
  sc: [number, number];
  sv: Side;
  rally: number;
  longest: number;
  /** The current flight went past the paddle it was heading for. */
  miss: boolean;
  /** The next serve's angle pick (so the server's browser can play it at once). */
  sr: number;
  /** Recent paddle positions per seat: t, x, v, t, x, v… */
  pads: [number[], number[]];
  win: Side | null;
};
export type LiveOut = { k: "sync"; c: number; s: number } | LiveSnap;

export type Sample = { t: number; x: number; v: number; c?: number };

/* ================================ the table's referee ================================ */

export type LiveMatch = {
  tune: Tune;
  score: [number, number];
  first: Side;
  server: Side;
  phase: LivePhase;
  end: number;
  seq: number;
  b0: Ball | null;
  t0: number;
  /** Where the current flight reaches a paddle line. */
  contact: { side: Side; T: number; at: Ball } | null;
  rally: number;
  longest: number;
  miss: boolean;
  sr: number;
  samples: [Sample[], Sample[]];
  /** Each seat's latest report for a touch or serve (kept apart, so ordering can't drop it). */
  touch: [Sample | null, Sample | null];
  win: Side | null;
  /** Touches judged with the player's own report vs. after the grace period (for testing). */
  judged: { own: number; late: number };
};

export function liveInit(
  now: number,
  round: number,
  rand: () => number,
): LiveMatch {
  const first: Side = round % 2 === 1 ? 0 : 1;
  return {
    tune: TUNE.duel,
    score: [0, 0],
    first,
    server: first,
    phase: "serve",
    end: now + FIRST_SERVE_MS,
    seq: 1,
    b0: null,
    t0: now,
    contact: null,
    rally: 0,
    longest: 0,
    miss: false,
    sr: rand(),
    samples: [[], []],
    touch: [null, null],
    win: null,
    judged: { own: 0, late: 0 },
  };
}

/** A player's message. Returns a reply for that player only (clock sync), or null. */
export function liveInput(
  m: LiveMatch,
  seat: Side,
  d: unknown,
  now: number,
): LiveOut | null {
  const msg = d as Partial<LiveIn> | null;
  if (!msg || typeof msg !== "object") return null;
  if (msg.k === "sync") {
    const c = Number(msg.c);
    return Number.isFinite(c) ? { k: "sync", c, s: now } : null;
  }
  if (msg.k === "ps") {
    const d = Array.isArray(msg.d) ? msg.d.slice(0, 30) : [];
    for (let i = 0; i + 2 < d.length; i += 3)
      addSample(m, seat, { t: d[i], x: d[i + 1], v: d[i + 2] }, now);
    return null;
  }
  if (msg.k !== "p") return null;
  addSample(m, seat, msg, now);
  return null;
}

function addSample(
  m: LiveMatch,
  seat: Side,
  msg: { t?: unknown; x?: unknown; v?: unknown; c?: unknown },
  now: number,
) {
  const t = Number(msg.t);
  let x = Number(msg.x);
  let v = Number(msg.v);
  if (!Number.isFinite(t) || !Number.isFinite(x) || !Number.isFinite(v)) return;
  if (t < now - MAX_BACK_MS || t > now + 150) return;
  const list = m.samples[seat];
  const last = list[list.length - 1];
  const c = msg.c === undefined ? undefined : Math.floor(Number(msg.c));
  if (c !== undefined && Number.isFinite(c)) {
    // a touch report: judged on its own, checked against the positions around it
    const near = padAt(list, t, x);
    const most = 3000 * (Math.abs(t - (last?.t ?? t)) / 1000) + 40;
    m.touch[seat] = {
      t,
      x: clamp(clamp(x, 0, W), near.x - most, near.x + most),
      v: clamp(v, -1600, 1600),
      c,
    };
    return;
  }
  if (last && t < last.t) return;
  x = clamp(x, 0, W);
  v = clamp(v, -1600, 1600);
  // no teleporting paddles: at most a very fast swipe since the last position
  if (last) {
    const most = 3000 * ((t - last.t) / 1000) + 24;
    x = clamp(x, last.x - most, last.x + most);
  }
  list.push({ t, x, v });
  if (list.length > 60) list.splice(0, list.length - 60);
}

/** Paddle position and speed at ball time t from a list of samples. */
export function padAt(
  list: Sample[],
  t: number,
  fallback = W / 2,
): { x: number; v: number } {
  if (!list.length) return { x: fallback, v: 0 };
  if (t <= list[0].t) return { x: list[0].x, v: list[0].v };
  for (let i = list.length - 1; i >= 0; i--) {
    const a = list[i];
    if (a.t <= t) {
      const b = list[i + 1];
      if (!b || b.t === a.t) return { x: a.x, v: a.v };
      const k = (t - a.t) / (b.t - a.t);
      return { x: a.x + (b.x - a.x) * k, v: a.v + (b.v - a.v) * k };
    }
  }
  return { x: list[0].x, v: list[0].v };
}

/** The player's paddle at a touch: their own report for it if it came, else from their positions. */
function padFor(
  m: LiveMatch,
  seat: Side,
  T: number,
  now: number,
): { x: number; v: number; own: boolean } | null {
  const list = m.samples[seat];
  const own = m.touch[seat]?.c === m.seq ? m.touch[seat] : null;
  if (own) return { x: own.x, v: own.v, own: true };
  const newest = list[list.length - 1];
  if (newest && newest.t >= T + 40) return { ...padAt(list, T), own: false };
  if (now >= T + GRACE_MS) return { ...padAt(list, T), own: false };
  return null;
}

function launch(m: LiveMatch, b0: Ball, t0: number) {
  m.seq++;
  m.b0 = b0;
  m.t0 = t0;
  m.miss = false;
  const f = flight(b0);
  m.contact = { side: f.side, T: t0 + f.n * STEP_MS, at: f.at };
}

/** Advance the table to `now`. Returns true when the score or phase changed (worth saving). */
export function liveTick(
  m: LiveMatch,
  now: number,
  rand: () => number,
): boolean {
  if (m.phase === "over") return false;
  if (m.phase === "serve") {
    if (now < m.end) return false;
    const p = padFor(m, m.server, m.end, now);
    if (!p) return false;
    m.phase = "rally";
    m.rally = 0;
    launch(
      m,
      serveBall(
        m.server,
        clampPad(p.x, m.tune.padW[m.server]),
        p.v,
        m.sr,
        m.tune,
      ),
      m.end,
    );
    return false;
  }
  if (m.phase === "point") {
    if (now < m.end) return false;
    const w = winnerOf(m.score);
    if (w !== null) {
      m.phase = "over";
      m.win = w;
      return true;
    }
    m.server = serverFor(m.score, m.first);
    m.phase = "serve";
    // a new number, so a report for the missed touch can't count as the serve
    m.seq++;
    m.end = now + SERVE_MS;
    m.b0 = null;
    m.contact = null;
    m.sr = rand();
    return true;
  }
  // rally: judge the touch once the player's paddle at that moment is known
  const c = m.contact;
  if (!c || now < c.T) return false;
  const p = padFor(m, c.side, c.T, now);
  if (!p) return false;
  if (p.own) m.judged.own++;
  else m.judged.late++;
  const w = m.tune.padW[c.side];
  const px = clampPad(p.x, w);
  if (Math.abs(c.at.x - px) <= w / 2 + 6) {
    m.rally++;
    m.longest = Math.max(m.longest, m.rally);
    launch(m, hitBall(c.at, px, p.v, w, c.side, m.rally, m.tune), c.T);
    return false;
  }
  const to: Side = c.side === 0 ? 1 : 0;
  m.score[to]++;
  m.miss = true;
  m.contact = null;
  m.phase = "point";
  m.end = now + POINT_MS;
  return true;
}

export function liveSnap(m: LiveMatch, now: number): LiveSnap {
  const recent = (l: Sample[]) => {
    const out: number[] = [];
    for (const s of l)
      if (s.t > now - 700)
        out.push(Math.round(s.t), Math.round(s.x * 10) / 10, Math.round(s.v));
    return out;
  };
  return {
    k: "s",
    now,
    seq: m.seq,
    b0: m.b0,
    t0: m.t0,
    ph: m.phase,
    end: m.end,
    sc: m.score,
    sv: m.server,
    rally: m.rally,
    longest: m.longest,
    miss: m.miss,
    sr: m.sr,
    pads: [recent(m.samples[0]), recent(m.samples[1])],
    win: m.win,
  };
}

/* ================================ the browser's side ================================ */

type Traj = { seq: number; b0: Ball; t0: number; f: Flight; T: number };
const traj = (seq: number, b0: Ball, t0: number): Traj => {
  const f = flight(b0);
  return { seq, b0, t0, f, T: t0 + f.n * STEP_MS };
};

export type LiveFrame = {
  /** The ball to draw (null: none, e.g. before the first serve). */
  ball: Ball | null;
  /** The other player's paddle. */
  oppX: number;
  /** Messages to send to the table now. */
  send: LiveIn[];
  /** Something happened on screen this frame. */
  hit: Side | null;
  /** Your paddle touched (true) or missed (false) the ball just now, as your screen saw it. */
  mine: boolean | null;
};

/** Stats a test reads to measure how it plays. */
export type LiveStats = {
  myTouches: number;
  /** My screen said hit/miss and the table agreed. */
  agreed: number;
  /** …and disagreed (the ball would jump). */
  overruled: number;
  /** Longest time the ball stood still at the other paddle waiting for the table, ms. */
  maxHold: number;
  holds: number[];
  /** Slowest and fastest ball-clock rate used. */
  minRate: number;
  maxRate: number;
  /** Frames where the drawn ball jumped further than 2.5× a normal frame's travel. */
  jumps: number;
  /** Lag of the ball clock at my own touches (ms behind the table). */
  lagAtMine: number[];
  /** Distance between where I drew the other paddle at their touch and where the table had it. */
  oppErr: number[];
  rtt: number;
  /** Frames by ball-clock rate: <0.7, 0.7–0.85, 0.85–1.15, 1.15–1.35, >1.35 (holds not counted). */
  rates: [number, number, number, number, number];
  /** Where jumps happened (testing). */
  jumpAt: string[];
};

export class LiveClient {
  seat: Side;
  offset = 0;
  rtt = 150;
  private bestRtt = Infinity;
  private syncs = 0;
  private lastSync = -1e9;
  private lastSend = -1e9;
  private lastSample = -1e9;
  private batch: number[] = [];
  tau = 0;
  private started = false;
  snap: LiveSnap | null = null;
  private server: Traj | null = null;
  /** The flight before the latest one: still drawn until the ball clock reaches the new one's start. */
  private older: Traj | null = null;
  /** My own touch or serve, played before the table confirms it. */
  private pred: (Traj & { forSeq: number }) | null = null;
  private predMiss: number | null = null;
  private sentFor = new Set<number>();
  private cache: { key: Traj | null; n: number; b: Ball } = {
    key: null,
    n: 0,
    b: { x: 0, y: 0, vx: 0, vy: 0, s: 0 },
  };
  private opp: Sample[] = [];
  /** Expected wait for the table's answer to the other player's touch, ms (average + spread). */
  delay = 200;
  private delayAvg = 180;
  private delayDev = 30;
  private holdStart: number | null = null;
  private waitingFor: { seq: number; E: number } | null = null;
  private lastBall: { x: number; y: number; speed: number } | null = null;
  stats: LiveStats = {
    myTouches: 0,
    agreed: 0,
    overruled: 0,
    maxHold: 0,
    holds: [],
    minRate: 1,
    maxRate: 1,
    jumps: 0,
    lagAtMine: [],
    oppErr: [],
    rtt: 0,
    rates: [0, 0, 0, 0, 0],
    jumpAt: [],
  };
  /** The last result of my own touch, waiting for the table: [seq, hit]. */
  private myCall: [number, boolean] | null = null;

  constructor(seat: Side) {
    this.seat = seat;
  }

  /** Table time now, from this device's clock. */
  serverNow(local: number) {
    return local + this.offset;
  }

  onMsg(m: LiveOut, local: number) {
    if (m.k === "sync") {
      const rtt = local - m.c;
      if (rtt < 0) return;
      this.rtt = this.rtt * 0.7 + rtt * 0.3;
      this.stats.rtt = Math.round(this.rtt);
      // the quickest round trips give the truest clock
      if (rtt <= this.bestRtt * 1.25 || this.syncs < 3) {
        this.bestRtt = Math.min(this.bestRtt, rtt);
        const off = m.s + rtt / 2 - local;
        this.offset = this.syncs === 0 ? off : this.offset * 0.6 + off * 0.4;
      }
      this.syncs++;
      if (!this.started && this.syncs >= 2) {
        this.started = true;
        this.tau = this.serverNow(local);
      }
      return;
    }
    const prev = this.snap;
    this.snap = m;
    if (this.syncs === 0) {
      // until the first clock sync: the snapshot's time is close enough
      this.offset = m.now - local;
    }
    if (!this.started && this.syncs === 0 && !prev) {
      this.tau = m.now;
    }
    // the other paddle's positions
    const oppSeat = this.seat === 0 ? 1 : 0;
    const raw = m.pads[oppSeat];
    for (let i = 0; i + 2 < raw.length; i += 3) {
      const s = { t: raw[i], x: raw[i + 1], v: raw[i + 2] };
      const last = this.opp[this.opp.length - 1];
      if (!last || s.t > last.t) this.opp.push(s);
    }
    if (this.opp.length > 120) this.opp.splice(0, this.opp.length - 120);

    // a new flight from the table
    if (m.b0 && (!this.server || this.server.seq !== m.seq)) {
      const nt = traj(m.seq, m.b0, m.t0);
      // learn how long the table takes to answer the other player's touches and serves
      const w = this.waitingFor;
      if (w && m.seq > w.seq) {
        const took = this.serverNow(local) - w.E;
        this.delayDev =
          this.delayDev * 0.7 + Math.abs(took - this.delayAvg) * 0.3;
        this.delayAvg = this.delayAvg * 0.7 + took * 0.3;
        this.delay = clamp(this.delayAvg + 1.5 * this.delayDev + 15, 60, 500);
        this.waitingFor = null;
      }
      this.older = this.pred ?? this.server;
      this.server = nt;
      this.resolvePred(m);
    }
    if (m.miss && this.server && this.server.seq === m.seq) this.resolvePred(m);
    if (!m.b0) {
      this.server = null;
    }
  }

  /** The table answered: does my own touch stand? */
  private resolvePred(m: LiveSnap) {
    if (this.myCall) {
      const [seq, hit] = this.myCall;
      const tableHit = m.seq > seq;
      const tableMiss = m.seq === seq && m.miss;
      if (tableHit || tableMiss) {
        if (tableHit === hit) this.stats.agreed++;
        else this.stats.overruled++;
        this.myCall = null;
      }
    }
    if (this.pred && m.seq > this.pred.forSeq) this.pred = null;
    if (this.predMiss !== null && (m.seq > this.predMiss || m.miss))
      this.predMiss = null;
    if (this.pred && m.seq === this.pred.forSeq && m.miss) this.pred = null;
  }

  private ballAt(t: Traj, tau: number): Ball {
    const steps = Math.max(0, (tau - t.t0) / STEP_MS);
    const n = Math.floor(steps);
    const c = this.cache;
    if (c.key !== t || c.n > n) {
      c.key = t;
      c.n = 0;
      c.b = { ...t.b0 };
    }
    while (c.n < n) {
      stepBall(c.b);
      c.n++;
    }
    // draw between this step and the next
    const nb = { ...c.b };
    stepBall(nb);
    const k = steps - n;
    const flipped = Math.abs(nb.x - c.b.x) > 40;
    return {
      x: flipped ? c.b.x : c.b.x + (nb.x - c.b.x) * k,
      y: c.b.y + (nb.y - c.b.y) * k,
      vx: c.b.vx,
      vy: c.b.vy,
      s: c.b.s,
    };
  }

  /**
   * One screen frame. `myX`/`myV`: my paddle now. Returns what to draw and what to send.
   */
  frame(local: number, dtMs: number, myX: number, myV: number): LiveFrame {
    const out: LiveFrame = {
      ball: null,
      oppX: W / 2,
      send: [],
      hit: null,
      mine: null,
    };
    // keep the clock in step
    if (local - this.lastSync > (this.syncs < 5 ? 150 : 2000)) {
      this.lastSync = local;
      out.send.push({ k: "sync", c: local });
    }
    const m = this.snap;
    const now = this.serverNow(local);
    if (!this.started) this.tau = now;
    if (!m) return out;
    const me = this.seat;
    const oppSeat: Side = me === 0 ? 1 : 0;

    // ---- the ball clock: how fast `tau` runs this frame ----
    const lag = now - this.tau;
    const cur = this.pred ?? this.server;
    let rate = 1;
    let holdAt: number | null = null;
    const build = (E: number) => {
      // slow down so the lag has grown to `delay` by the time the ball reaches E
      const f = E - this.tau;
      if (f <= 0) return 0;
      return clamp(f / Math.max(1, f + this.delay - lag), 0.55, 1.6);
    };
    const catchUp = (E: number | null) => {
      if (lag <= 1) return 1;
      if (E === null) return clamp(1 + lag / 250, 1, 1.6);
      const f = E - this.tau;
      return f > lag + 30 ? clamp(f / (f - lag), 1, 1.6) : 1.6;
    };
    if (m.ph === "serve" && !this.pred) {
      if (m.sv === oppSeat) {
        rate = build(m.end);
        holdAt = m.end;
        if (!this.waitingFor || this.waitingFor.seq !== m.seq)
          this.waitingFor = { seq: m.seq, E: m.end };
      } else rate = catchUp(m.end);
    } else if (cur && !(m.miss && m.seq === cur.seq)) {
      if (cur.f.side === oppSeat) {
        rate = build(cur.T);
        holdAt = cur.T;
        if (!this.waitingFor || this.waitingFor.seq !== cur.seq)
          this.waitingFor = { seq: cur.seq, E: cur.T };
      } else rate = catchUp(cur.T);
    } else rate = catchUp(null);
    if (this.started && rate > 0 && m.ph !== "serve") {
      const r = this.stats.rates;
      r[
        rate < 0.7
          ? 0
          : rate < 0.85
            ? 1
            : rate <= 1.15
              ? 2
              : rate <= 1.35
                ? 3
                : 4
      ]++;
    }
    if (this.started && rate > 0) {
      this.stats.minRate = Math.min(this.stats.minRate, rate);
      this.stats.maxRate = Math.max(this.stats.maxRate, rate);
    }
    const before = this.tau;
    let tau = Math.min(now, this.tau + rate * dtMs);
    if (holdAt !== null && tau >= holdAt) {
      tau = Math.max(before, holdAt);
      if (this.holdStart === null) this.holdStart = local;
    } else if (this.holdStart !== null) {
      const held = local - this.holdStart;
      this.stats.holds.push(held);
      this.stats.maxHold = Math.max(this.stats.maxHold, held);
      this.holdStart = null;
    }
    this.tau = tau;

    // ---- my serve: when the clock reaches the serve time, I serve at once ----
    if (
      m.ph === "serve" &&
      m.sv === me &&
      !this.pred &&
      before < m.end &&
      tau >= m.end &&
      !this.sentFor.has(m.seq)
    ) {
      this.sentFor.add(m.seq);
      this.flush(out);
      out.send.push({ k: "p", x: myX, v: myV, t: m.end, c: m.seq });
      const tune = TUNE.duel;
      const b0 = serveBall(me, clampPad(myX, tune.padW[me]), myV, m.sr, tune);
      this.pred = { ...traj(m.seq + 1, b0, m.end), forSeq: m.seq };
      out.hit = me;
    }

    // ---- my touch: the ball reached my paddle line on my screen ----
    const c2 = this.pred ?? this.server;
    if (
      c2 &&
      c2.f.side === me &&
      before < c2.T &&
      tau >= c2.T &&
      !this.sentFor.has(c2.seq) &&
      !(m.miss && m.seq === c2.seq)
    ) {
      this.sentFor.add(c2.seq);
      this.flush(out);
      out.send.push({ k: "p", x: myX, v: myV, t: c2.T, c: c2.seq });
      const tune = TUNE.duel;
      const w = tune.padW[me];
      const px = clampPad(myX, w);
      const hit = Math.abs(c2.f.at.x - px) <= w / 2 + 6;
      this.stats.myTouches++;
      this.stats.lagAtMine.push(Math.round(now - c2.T));
      this.myCall = [c2.seq, hit];
      out.mine = hit;
      if (hit) {
        const rally = (m.rally ?? 0) + 1;
        const b0 = hitBall(c2.f.at, px, myV, w, me, rally, tune);
        this.pred = { ...traj(c2.seq + 1, b0, c2.T), forSeq: c2.seq };
        out.hit = me;
      } else {
        this.predMiss = c2.seq;
      }
    }

    // ---- the other paddle, at my ball time ----
    const oppNewest = this.opp[this.opp.length - 1];
    out.oppX = padAt(this.opp, oppNewest ? Math.min(tau, oppNewest.t) : tau).x;
    // when their touch comes due on my screen, note how far my drawing of their paddle was off
    if (cur && cur.f.side === oppSeat && before < cur.T && tau >= cur.T) {
      const truth = padAt(this.opp, cur.T).x;
      this.stats.oppErr.push(Math.abs(truth - out.oppX));
    }

    // ---- the ball ----
    const show = this.pred ?? this.server;
    if (m.ph === "serve" && !this.pred) {
      const x = m.sv === me ? myX : out.oppX;
      out.ball = { x, y: lineY(m.sv), vx: 0, vy: 0, s: 0 };
    } else if (show) {
      // the new flight starts a moment ahead of my ball clock: finish drawing the old one up to it
      const draw =
        show.t0 > tau && this.older && this.older.t0 <= tau ? this.older : show;
      out.ball = this.ballAt(draw, Math.max(tau, draw.t0));
    }
    if (out.ball && this.lastBall && m.ph !== "serve") {
      const d = Math.hypot(
        out.ball.x - this.lastBall.x,
        out.ball.y - this.lastBall.y,
      );
      const normal = (this.lastBall.speed * dtMs) / 1000;
      if (d > normal * 2.5 + 3) {
        this.stats.jumps++;
        if (this.stats.jumpAt.length < 12)
          this.stats.jumpAt.push(
            `${m.ph} d=${d.toFixed(1)} n=${normal.toFixed(1)} y=${out.ball.y.toFixed(0)} pred=${!!this.pred} sinceT0=${show ? (tau - show.t0).toFixed(0) : "-"} lag=${(now - tau).toFixed(0)} seq=${m.seq} rate=${rate.toFixed(2)}`,
          );
      }
    }
    this.lastBall = out.ball
      ? {
          x: out.ball.x,
          y: out.ball.y,
          speed: Math.hypot(out.ball.vx, out.ball.vy),
        }
      : null;

    // ---- my paddle: sampled ~30 times a second, sent in pairs ----
    if (local - this.lastSample >= 1000 / LIVE_HZ - 1) {
      this.lastSample = local;
      this.batch.push(
        Math.floor(tau),
        Math.round(myX * 10) / 10,
        Math.round(myV),
      );
      if (local - this.lastSend >= 2000 / LIVE_HZ - 1) this.flush(out);
    }
    return out;
  }

  private flush(out: LiveFrame) {
    if (!this.batch.length) return;
    out.send.push({ k: "ps", d: this.batch });
    this.batch = [];
    this.lastSend = this.lastSample;
  }
}
