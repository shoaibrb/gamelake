/**
 * Air Hockey against a person online: the table's referee (runs in the table server's Durable Object)
 * and the browser's side of it. Plain TypeScript, no browser APIs.
 *
 * How it stays smooth over 100–200 ms of lag: each half of the table belongs to the player who
 * defends it. While the puck is on your half, your browser runs the real physics with your mallet
 * (no delay at all when you hit it) and reports the puck to the table: on every hit, every 100 ms,
 * and when it crosses the centre line. While it's on the other half, your browser draws the puck
 * gliding on from the last report (the flight between hits is plain physics, so both screens agree)
 * until a newer report arrives or the puck crosses onto your half, where your browser takes over.
 *
 * Fairness: the table keeps the score. It only takes a puck report from the player whose half the
 * puck is on, checks that a hit happened next to that player's mallet and that a glide matches the
 * physics, and a goal counts when the defender says so or, if the defender stays silent, when the
 * table's own glide from the last report goes in (a defender can't refuse to concede).
 *
 * Coordinates: the table uses the engine's world with seat 0 at the bottom. A seat-1 browser draws
 * itself at the bottom too, so its positions are turned round (x → W − x, y → H − y) both ways.
 */
import { GOAL_W, H, MALLET_R, PUCK_CAP, PUCK_R, W, WIN_SCORE, goalsToWin, predict, servePoint, SPIN_FADE } from "./engine";

export const LIVE_HZ = 30;
/** The online puck's top speed. */
export const LIVE_CAP = PUCK_CAP.medium;
export const SERVE_MS = 1100;
export const FIRST_SERVE_MS = 1600;
export const GOAL_MS = 1100;
/** After the table's own glide goes into a goal, it waits this long for the defender's last-moment save
 * (the defender sees the puck a little in the past, see `lag` below). */
export const GRACE_MS = 900;
/** How often the owner reports the puck while it glides (ms). */
export const REPORT_MS = 100;

export type LivePh = "serve" | "play" | "goal" | "over";
export type PuckRep = { x: number; y: number; vx: number; vy: number; spin: number; t: number; seq: number; by: number; hit?: 0 | 1 };
type Pos = { x: number; y: number; t: number };

/** Browser → table. Positions in the table's world (the browser turns its own round first). */
export type LiveIn =
  | { k: "sync"; c: number }
  | { k: "m"; x: number; y: number; t?: number }
  | { k: "pk"; x: number; y: number; vx: number; vy: number; spin: number; t: number; hit: 0 | 1 }
  | { k: "goal" };

/** Table → browser, LIVE_HZ times a second. */
export type LiveSnap = {
  k: "s";
  now: number;
  ph: LivePh;
  end: number;
  sc: [number, number];
  sv: 0 | 1;
  win: 0 | 1 | null;
  pk: PuckRep;
  mal: [Pos, Pos];
  /** Who scored last (for the goal moment). */
  last: 0 | 1 | null;
  fast: [number, number];
};
export type LiveOut = { k: "sync"; c: number; s: number } | LiveSnap;

/* ================================ the table's referee ================================ */

export type LiveMatch = {
  sc: [number, number];
  /** A goal came in with a player's message: the next tick saves it (and ends the match on 7). */
  dirty?: boolean;
  ph: LivePh;
  end: number;
  sv: 0 | 1;
  win: 0 | 1 | null;
  pk: PuckRep;
  mal: [Pos, Pos];
  /** Recent mallet positions per seat (table time), to check a hit against where the mallet was then. */
  hist: [Pos[], Pos[]];
  last: 0 | 1 | null;
  fast: [number, number];
  /** Goals that win (first to 5, 7 or 10); older tables have none: 7. */
  to?: number;
};

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const fin = (v: unknown) => typeof v === "number" && Number.isFinite(v);

export function liveInit(now: number, round: number, to: unknown = WIN_SCORE): LiveMatch {
  const sv: 0 | 1 = round % 2 === 1 ? 0 : 1;
  const sp = servePoint(sv);
  return {
    sc: [0, 0],
    ph: "serve",
    end: now + FIRST_SERVE_MS,
    sv,
    win: null,
    pk: { x: sp.x, y: sp.y, vx: 0, vy: 0, spin: 0, t: now, seq: 1, by: -1 },
    mal: [
      { x: W / 2, y: H - 110, t: now },
      { x: W / 2, y: 110, t: now },
    ],
    hist: [[], []],
    last: null,
    fast: [0, 0],
    to: goalsToWin(to),
  };
}

/** How close the seat's mallet came to (x, y) around table time t. */
function malletNear(m: LiveMatch, seat: 0 | 1, x: number, y: number, t: number): number {
  let best = Infinity;
  for (const p of m.hist[seat]) if (Math.abs(p.t - t) < 260) best = Math.min(best, Math.hypot(p.x - x, p.y - y));
  // the mallet sent with the hit counts too: a report's time is the puck's clock (behind by the page's lag),
  // so the newest mallet could fall outside the window and a real hit was refused (4 Dec 2026)
  return Math.min(best, Math.hypot(m.mal[seat].x - x, m.mal[seat].y - y));
}

/** Where the puck glides to from a report, `ms` later (rails, spin, drag; no mallets). Also reports a goal on the way. */
export function glide(p: PuckRep, ms: number): { x: number; y: number; vx: number; vy: number; spin: number; goal: 0 | 1 | null; goalAt: number } {
  const secs = Math.max(0, ms) / 1000;
  if (secs < 1e-4) return { x: p.x, y: p.y, vx: p.vx, vy: p.vy, spin: p.spin, goal: null, goalAt: 0 };
  const path = predict(p, secs, 1 / 240);
  for (const q of path) {
    // a goal: over an end line inside a mouth (y < 0: into seat 1's goal, so seat 0 scores)
    if (q.y < 0 || q.y > H) return { ...q, spin: 0, goal: q.y < 0 ? 0 : 1, goalAt: p.t + q.t * 1000 };
  }
  const e = path[path.length - 1] ?? { x: p.x, y: p.y, vx: p.vx, vy: p.vy };
  return { x: e.x, y: e.y, vx: e.vx, vy: e.vy, spin: p.spin * Math.exp(-SPIN_FADE * secs), goal: null, goalAt: 0 };
}

/** A player's message. Returns a reply for that player only (clock sync), or null. */
export function liveInput(m: LiveMatch, seat: 0 | 1, d: unknown, now: number): LiveOut | null {
  const msg = d as Partial<LiveIn> & Record<string, unknown>;
  if (!msg || typeof msg !== "object") return null;
  if (msg.k === "sync") return fin(msg.c) ? { k: "sync", c: msg.c as number, s: now } : null;
  if (msg.k === "m") {
    if (!fin(msg.x) || !fin(msg.y)) return null;
    const y0 = seat === 0 ? H / 2 + MALLET_R : MALLET_R;
    const y1 = seat === 0 ? H - MALLET_R : H / 2 - MALLET_R;
    const t = fin(msg.t) ? clamp(msg.t as number, now - 600, now) : now;
    m.mal[seat] = { x: clamp(msg.x as number, MALLET_R, W - MALLET_R), y: clamp(msg.y as number, y0, y1), t };
    const h = m.hist[seat];
    h.push(m.mal[seat]);
    if (h.length > 24) h.splice(0, h.length - 24);
    return null;
  }
  if (m.ph !== "play") return null;
  if (msg.k === "goal") {
    // the defender says the puck went into their own goal
    score(m, seat === 0 ? 1 : 0, now);
    return null;
  }
  if (msg.k !== "pk") return null;
  if (![msg.x, msg.y, msg.vx, msg.vy, msg.spin, msg.t].every(fin)) return null;
  const t = clamp(msg.t as number, now - 750, now);
  if (t < m.pk.t) return null;
  const x = msg.x as number;
  const y = msg.y as number;
  // only from the half the puck is on (a little slack round the centre line)
  if (seat === 0 ? y < H / 2 - 70 : y > H / 2 + 70) return null;
  if (x < PUCK_R - 4 || x > W - PUCK_R + 4 || y < -PUCK_R * 2 || y > H + PUCK_R * 2) return null;
  let vx = msg.vx as number;
  let vy = msg.vy as number;
  const v = Math.hypot(vx, vy);
  if (v > LIVE_CAP * 1.05) {
    vx *= LIVE_CAP / v;
    vy *= LIVE_CAP / v;
  }
  if (msg.hit) {
    // a hit happens at the reporter's mallet
    if (malletNear(m, seat, x, y, t) > MALLET_R + PUCK_R + 90) return null;
    if (Math.hypot(vx, vy) > m.fast[seat]) m.fast[seat] = Math.hypot(vx, vy);
  } else {
    // a glide must match the physics from the last report (rails and spin included)
    const g = glide(m.pk, t - m.pk.t);
    const slack = 46 + (Math.hypot(m.pk.vx, m.pk.vy) * (t - m.pk.t)) / 1000 * 0.08;
    // the defender may have touched it with a quick block the table hasn't heard of yet: allow a hit
    // near their mallet too
    const nearMallet = malletNear(m, seat, x, y, t) < MALLET_R + PUCK_R + 90;
    if (Math.hypot(g.x - x, g.y - y) > slack && !nearMallet) return null;
  }
  m.pk = { x, y, vx, vy, spin: clamp(msg.spin as number, -3, 3), t, seq: m.pk.seq + 1, by: seat, hit: msg.hit ? 1 : 0 };
  return null;
}

function score(m: LiveMatch, scorer: 0 | 1, now: number) {
  m.sc[scorer]++;
  m.last = scorer;
  m.dirty = true;
  const conceded: 0 | 1 = scorer === 0 ? 1 : 0;
  m.pk = { x: W / 2, y: scorer === 0 ? -PUCK_R * 2 : H + PUCK_R * 2, vx: 0, vy: 0, spin: 0, t: now, seq: m.pk.seq + 1, by: -1 };
  if (m.sc[scorer] >= (m.to ?? WIN_SCORE)) {
    m.win = scorer;
    m.ph = "over";
    return;
  }
  m.sv = conceded;
  m.ph = "goal";
  m.end = now + GOAL_MS;
}

/** Advance to `now`. Returns true when something worth saving changed (a goal, the serve, the end). */
export function liveTick(m: LiveMatch, now: number): boolean {
  if (m.dirty) {
    m.dirty = false;
    return true;
  }
  if (m.ph === "over") return false;
  if (m.ph === "goal" && now >= m.end) {
    m.ph = "serve";
    m.end = now + SERVE_MS;
    return true;
  }
  if (m.ph === "serve" && now >= m.end) {
    const sp = servePoint(m.sv);
    m.pk = { x: sp.x, y: sp.y, vx: 0, vy: 0, spin: 0, t: now, seq: m.pk.seq + 1, by: -1 };
    m.ph = "play";
    return true;
  }
  if (m.ph !== "play") return false;
  // the defender has gone quiet while the puck glides into their goal: it counts
  const g = glide(m.pk, now - m.pk.t);
  if (g.goal !== null && now > g.goalAt + GRACE_MS) {
    score(m, g.goal, now);
    return true;
  }
  // a puck that has stopped dead with nobody reporting it for 6 s (on the centre line, or tucked against an
  // end line where no mallet reaches) is served again, from the half it lies on
  if (now - m.pk.t > 6000 && Math.hypot(g.vx, g.vy) < 10) {
    if (Math.abs(g.y - H / 2) > PUCK_R + 8) m.sv = g.y > H / 2 ? 0 : 1;
    const sp = servePoint(m.sv);
    m.pk = { x: sp.x, y: sp.y, vx: 0, vy: 0, spin: 0, t: now, seq: m.pk.seq + 1, by: -1 };
    return true;
  }
  return false;
}

export function liveSnap(m: LiveMatch, now: number): LiveSnap {
  return {
    k: "s",
    now,
    ph: m.ph,
    end: m.end,
    sc: [m.sc[0], m.sc[1]],
    sv: m.sv,
    win: m.win,
    pk: { ...m.pk },
    mal: [{ ...m.mal[0] }, { ...m.mal[1] }],
    last: m.last,
    fast: [m.fast[0], m.fast[1]],
  };
}

/* ================================ the browser's side ================================ */

/** Turn a position round for the top seat (it sees itself at the bottom). */
export const turn = (seat: 0 | 1, p: { x: number; y: number }) => (seat === 1 ? { x: W - p.x, y: H - p.y } : { x: p.x, y: p.y });
export const turnV = (seat: 0 | 1, p: { vx: number; vy: number }) => (seat === 1 ? { vx: -p.vx, vy: -p.vy } : { vx: p.vx, vy: p.vy });

/**
 * The browser's view of a live match, always as if it sat at the bottom (local coordinates).
 * The page asks it each frame whether it owns the puck: if so it runs the engine with its own mallet
 * and calls `report` / `handover` / `conceded`; if not it draws `follow()`.
 */
export class AhLiveClient {
  seat: 0 | 1;
  offset = 0;
  rtt = 160;
  private bestRtt = Infinity;
  private syncs = 0;
  private lastSync = -1e9;
  private lastMal = -1e9;
  private lastRep = -1e9;
  snap: LiveSnap | null = null;
  /** The report the puck is gliding from (local coordinates, table time). */
  base: PuckRep | null = null;
  /** True while the puck is on my half and my browser runs it. */
  own = false;
  /** The other player's hits I haven't shown yet (position, speed), for the sound and sparks. */
  oppHits: { x: number; y: number; power: number }[] = [];
  /** I have hit the puck since it came over to me. */
  private touched = false;
  out: LiveIn[] = [];
  /** A puck the page must load into its physics now (a serve onto my half). */
  load: PuckRep | null = null;
  /** When a newer report moves the puck, it slides over to the new path instead of jumping: what's left of that slide. */
  private corr = { x: 0, y: 0 };
  private lastShown: { x: number; y: number } | null = null;
  private lastFollow = 0;
  /**
   * My first report the table hasn't taken yet: when (page time) and the table's puck seq then. If the
   * table never takes it (a hit it judged too far from my mallet, a glide that didn't match), its own
   * puck is the truth: without this both sides waited for each other for good (4 Dec 2026).
   */
  private pending: { at: number; seq: number } | null = null;
  /** How often that happened (tests read it). */
  resyncs = 0;

  constructor(seat: 0 | 1) {
    this.seat = seat;
  }

  serverNow(local: number) {
    return local + this.offset;
  }

  /**
   * The puck runs on its own clock, `lag` ms behind the table's: it slows down a little while the
   * puck heads towards me from the other half (so the other player's hit has reached me before the
   * puck does, and I see the whole flight instead of a puck that pops up near my goal), and catches up
   * while it's on my half or going away. Everything about the puck (reports, glides) uses this clock.
   */
  lag = 0;
  puckNow(local: number) {
    return this.serverNow(local) - this.lag;
  }
  /** Advance the puck clock's lag by `dt` ms of real time; returns how fast my physics should run (1 = normal). */
  pace(dt: number, coming: boolean): number {
    const want = Math.min(400, this.rtt * 0.9 + 30);
    if (!this.own && coming && this.lag < want) {
      const add = Math.min(want - this.lag, dt * 0.4);
      this.lag += add;
      return 1;
    }
    // the lag is only made up while my browser runs the puck: on the other half it stays, so their hit
    // reaches me before the puck I draw gets to their mallet (without it the puck slid through it)
    if (this.lag > 0 && this.own) {
      const cut = Math.min(this.lag, dt * 0.2);
      this.lag -= cut;
      return 1.2;
    }
    return 1;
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
    const prev = this.snap;
    this.snap = d;
    const pk = d.pk;
    if (this.pending) {
      if (pk.seq > this.pending.seq) this.pending = null;
      else if (local - this.pending.at > Math.max(700, this.rtt * 2 + 350)) {
        // the table didn't take what I sent: go back to its puck (on my half it's mine again)
        this.pending = null;
        this.resyncs++;
        const p = turn(this.seat, pk);
        this.base = { ...pk, ...p, ...turnV(this.seat, pk) };
        this.lastShown = null;
        this.corr = { x: 0, y: 0 };
        this.touched = false;
        this.own = d.ph === "play" && p.y > H / 2;
        if (this.own) this.load = { ...this.base };
        if (prev && prev.ph !== d.ph && d.ph !== "play") this.own = false;
        return;
      }
    }
    if (!this.base || pk.seq > this.base.seq) {
      const mine = pk.by === this.seat;
      if (pk.by === -1) {
        this.pending = null;
        // the table's serve or a goal resets everything
        const p = turn(this.seat, pk);
        this.base = { ...pk, ...p, ...turnV(this.seat, pk) };
        this.lastShown = null;
        // a serve onto my half: it's mine straight away (the page loads it into its physics)
        this.own = d.ph === "play" && p.y > H / 2;
        if (this.own) this.load = { ...this.base };
      } else if (mine) {
        // the table took my report: keep gliding from my own copy, just note how far the table has got
        if (this.base) this.base.seq = pk.seq;
        else this.base = { ...pk, ...turn(this.seat, pk), ...turnV(this.seat, pk) };
      } else if (!this.own || !this.touched) {
        // the other player's report replaces my glide. Once the puck is on my half and I have hit it,
        // my browser runs it and their older view can't undo that; until I touch it, theirs is the truth
        // (it may not have crossed yet, or they caught it on the centre line).
        const p = turn(this.seat, pk);
        this.base = { ...pk, ...p, ...turnV(this.seat, pk) };
        if (pk.hit) this.oppHits.push({ x: p.x, y: p.y, power: Math.hypot(pk.vx, pk.vy) });
        const g = this.own ? glide(this.base, this.puckNow(local) - this.base.t) : null;
        if (g && g.goal === null && g.y > H / 2) {
          // by now it has come over, as I thought: keep it, just put it where their report says it is
          this.load = { ...this.base, x: g.x, y: g.y, vx: g.vx, vy: g.vy, spin: g.spin, t: this.puckNow(local) };
        } else {
          this.own = false;
          this.touched = false;
        }
      } else if (this.base) this.base.seq = pk.seq;
    }
    if (prev && prev.ph !== d.ph && d.ph !== "play") this.own = false;
  }

  /** Where the puck is now when I don't own it: gliding on from the last report. Takes over when it reaches my half. */
  follow(local: number, me?: { x: number; y: number }): { x: number; y: number; vx: number; vy: number; spin: number; takeover: boolean } | null {
    const b = this.base;
    if (!b || !this.snap) return null;
    const now = this.puckNow(local);
    if (this.snap.ph !== "play") return { x: b.x, y: b.y, vx: 0, vy: 0, spin: 0, takeover: false };
    const g = glide(b, now - b.t);
    // it has come over to my side: from here my browser runs it
    // (or it is about to meet my mallet standing at the line: my browser takes it a moment early, so
    // the mallet strikes it instead of the puck gliding through it)
    const meets = !!me && g.vy > 0 && g.y > H / 2 - 60 && Math.hypot(g.x - me.x, g.y - me.y) < MALLET_R + PUCK_R + 6;
    const takeover = g.goal === null && (g.y > H / 2 + 2 || meets);
    // a jump from the path I was showing (a newer report): slide over in about a tenth of a second
    if (this.lastShown) {
      const jx = this.lastShown.x - (g.x + this.corr.x);
      const jy = this.lastShown.y - (g.y + this.corr.y);
      const vStep = (Math.hypot(g.vx, g.vy) * Math.max(16, local - this.lastFollow)) / 1000 + 12;
      if (Math.hypot(jx, jy) > vStep && Math.hypot(jx, jy) < 260) {
        this.corr.x += jx;
        this.corr.y += jy;
      }
    }
    const k = Math.exp(-Math.max(0, local - this.lastFollow) / 70);
    this.corr.x *= k;
    this.corr.y *= k;
    this.lastFollow = local;
    let x = g.x + this.corr.x;
    let y = g.y + this.corr.y;
    // never draw it through their mallet: until their hit arrives it rests against the mallet's edge
    const om = y < H / 2 ? this.oppMallet() : null;
    if (om) {
      const dx = x - om.x;
      const dy = y - om.y;
      const d = Math.hypot(dx, dy);
      const R = MALLET_R + PUCK_R;
      if (d < R) {
        const nx = d > 1e-3 ? dx / d : 0;
        const ny = d > 1e-3 ? dy / d : 1;
        x = om.x + nx * R;
        y = om.y + ny * R;
      }
    }
    // nor through mine: just after my hit at the line the puck's report runs a frame behind, and it was
    // drawn back inside my mallet (it looked as if the mallet went through it)
    if (me && !takeover) {
      const dx = x - me.x;
      const dy = y - me.y;
      const d = Math.hypot(dx, dy);
      const R = MALLET_R + PUCK_R;
      if (d < R) {
        const nx = d > 1e-3 ? dx / d : 0;
        const ny = d > 1e-3 ? dy / d : -1;
        x = me.x + nx * R;
        y = me.y + ny * R;
      }
    }
    this.lastShown = { x, y };
    // taking over: hand the real position to the physics (the slide is only for drawing)
    if (takeover) {
      this.corr = { x: 0, y: 0 };
      this.lastShown = null;
      return { x: g.x, y: g.y, vx: g.vx, vy: g.vy, spin: g.spin, takeover };
    }
    return { x, y, vx: g.vx, vy: g.vy, spin: g.spin, takeover };
  }

  /** My mallet, sent ~20 times a second (and always right before a hit, so the table sees it at the puck). */
  mallet(local: number, x: number, y: number, now = false) {
    if (!now && local - this.lastMal < 50) return;
    this.lastMal = local;
    const p = turn(this.seat, { x, y });
    this.out.push({ k: "m", x: p.x, y: p.y, t: this.serverNow(local) });
  }

  /** The puck as my browser runs it: on a hit right away, otherwise every REPORT_MS. */
  report(local: number, p: { x: number; y: number; vx: number; vy: number; spin: number }, hit: boolean) {
    if (!hit && local - this.lastRep < REPORT_MS) return;
    this.lastRep = local;
    const t = this.puckNow(local);
    if (hit) this.touched = true;
    this.pending ??= { at: local, seq: this.snap?.pk.seq ?? 0 };
    const q = turn(this.seat, p);
    const v = turnV(this.seat, p);
    this.out.push({ k: "pk", x: q.x, y: q.y, vx: v.vx, vy: v.vy, spin: p.spin, t, hit: hit ? 1 : 0 });
    this.base = { x: p.x, y: p.y, vx: p.vx, vy: p.vy, spin: p.spin, t, seq: this.base?.seq ?? 0, by: this.seat };
  }

  /** The puck crossed onto the other half: report it and let it glide. */
  handover(local: number, p: { x: number; y: number; vx: number; vy: number; spin: number }) {
    this.lastRep = -1e9;
    this.report(local, p, false);
    this.own = false;
    this.touched = false;
  }

  /** The puck went into my own goal. */
  conceded() {
    this.out.push({ k: "goal" });
    this.own = false;
  }

  /** The other player's mallet in local coordinates (drawn where it was a moment ago). */
  oppMallet(): { x: number; y: number } | null {
    const s = this.snap;
    if (!s) return null;
    return turn(this.seat, s.mal[this.seat === 0 ? 1 : 0]);
  }

  /** Clock syncs while the match is young, then now and then. */
  tick(local: number) {
    if (local - this.lastSync > (this.syncs < 5 ? 150 : 2000)) {
      this.lastSync = local;
      this.out.push({ k: "sync", c: local });
    }
  }

  /** The score as I see it: [mine, theirs]. */
  myScore(): [number, number] {
    const s = this.snap?.sc ?? [0, 0];
    return this.seat === 0 ? [s[0], s[1]] : [s[1], s[0]];
  }
}

/** The goal mouths online are always the normal width. */
export const LIVE_GOAL_W = GOAL_W;
