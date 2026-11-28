import { makeSim } from "./scribbleSim.gen";
import type { LivePlugin, TableCtx } from "./types";

/**
 * Scribble Scuffle online (2–6 doodles, by Shoaib): everyone draws at once on their own page (20 s), then the table runs the
 * fight with the page's own fight code (scribbleSim.gen.ts, copied from public/scribble-scuffle/js by
 * scripts/scribble/sim.mjs), so every screen sees the same fight and nobody can fake a win. Hops' seats (and anyone who drew
 * nothing) get one of the shape-named doodles.
 *
 * Browser → table: `{k:"d", s, z}` a finished drawing (the stampbook's packed strokes in a 260 box, and the size it was
 * drawn at), `{k:"p", c, p}` a scribble dropped mid-fight (world points, 2 a seat), `{k:"full"}` send the fighters again.
 * Table → browser (20 a second): `{k:"d"}` while drawing (time left, who's done), then `{k:"s"}` with each fighter's pieces
 * (centre and angle), props, peels, the clock and the round's events (pop-up words, stars, commentary, sounds). The
 * fighters' shapes (`d`) go once to each page: the page builds the same pieces from them and only moves them.
 * The fight itself never goes into storage (it isn't plain data); a table woken up mid-fight calls the round off.
 */
type Sim = ReturnType<typeof makeSim>;
type Phase = "draw" | "intro" | "fight" | "ko" | "over";
type Run = {
  api: Sim;
  S: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  defs: unknown[];
  props: Map<unknown, number>;
  propDefs: unknown[];
  ev: unknown[];
  last: number;
  base: Record<string, unknown> | null;
};
export type SsLive = {
  n: number;
  gen: number;
  ph: Phase;
  /** When this phase ends (epoch ms). */
  until: number;
  ink: (string | null)[];
  z: number[];
  got: boolean[];
  names: string[];
  bots: boolean[];
  drops: number[];
  need: boolean[];
  /** The winner's seat, -2 a tie, null while it's on. */
  win: number | null;
};

export const LIVE_HZ = 20;
const DRAW_MS = 20_000;
/** Pages send their drawing when their own clock runs out: a little longer here so a slow connection still gets in. */
const GRACE_MS = 3_000;
const INTRO_MS = 4_000;
const KO_MS = 2_200;
const STEP_MS = 1000 / 60;
const NET_W = 820;
const NET_H = 900;
const MAX_INK = 20_000;
const MAX_DROP_PTS = 400;

const runs = new WeakMap<SsLive, Run>();
const fin = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const r1 = (v: number) => Math.round(v * 10) / 10;

export function liveInit(n: number, gen: number, now: number, ctx?: TableCtx): SsLive {
  n = Math.max(2, Math.min(6, n));
  const bots = Array.from({ length: n }, (_, i) => !!ctx?.bots[i]);
  const names = Array.from({ length: n }, (_, i) => (bots[i] ? "" : (ctx?.names?.[i] ?? "")).slice(0, 24));
  return { n, gen, ph: "draw", until: now + DRAW_MS + GRACE_MS, ink: Array(n).fill(null), z: Array(n).fill(1), got: bots.slice(), names, bots, drops: Array(n).fill(0), need: Array(n).fill(true), win: null };
}

/** A fresh fight run for this round: the page's fight code with the table's own hooks for words, sounds and the end. */
function newRun(s: SsLive): Run {
  const view = { w: NET_W, h: NET_H, gy: NET_H - 110, s: 1, ox: 0, oy: 0 };
  const S = { mode: "intro", fighters: [], props: [], peels: [], ents: [], koOrder: [], over: false, frame: 0, hitStop: 0, shake: 0, scrib: 0, fx: [] };
  const run = { S, defs: [], props: new Map(), propDefs: [], ev: [], last: 0, base: null } as unknown as Run;
  const color = (c: unknown) => (c === api.BLUE ? 1 : 0);
  const addFx = (x: number, y: number, txt: string, size: number, c: unknown, life: number) => run.ev.push(["x", Math.round(x), Math.round(y), String(txt), size, color(c), life]);
  const sfx = (name: string) => (arg?: number) => run.ev.push(["s", name, fin(arg) ? Math.round(arg) : 0]);
  const api: Sim = makeSim({
    view,
    S,
    addFx,
    say: (f: { cx: number; top: number; side: number }, txt: string, size?: number) => addFx(f.cx, Math.max(70, f.top - 46), txt, size || 40, api.TEAM[f.side], 70),
    stars: (x: number, y: number, k: number) => run.ev.push(["*", Math.round(x), Math.round(y), k]),
    comment: (txt: string, pri?: number) => run.ev.push(["c", String(txt), pri || 0]),
    SFX: { boing: sfx("boing"), flap: sfx("flap"), whoosh: sfx("whoosh"), bonk: sfx("bonk"), pop: sfx("pop"), ko: sfx("ko"), win: sfx("win") },
    endRound: (w: number) => {
      if (S.over) return;
      S.over = true;
      s.win = w;
    },
    outText: (f: { side: number }) => (s.names[f.side] || "a doodle") + " is out! ",
  });
  run.api = api;
  return run;
}

/** Everyone drew (or ran out of time): build every doodle and put them on the page. */
function buildFight(s: SsLive, now: number) {
  const run = newRun(s);
  const { api } = run;
  const bps: unknown[] = [];
  const defs: unknown[] = [];
  const used: string[] = [];
  const inks: string[] = [];
  for (let i = 0; i < s.n; i++) {
    const strokes = s.ink[i] ? api.unpackStrokes(s.ink[i]) : null;
    const bp = strokes ? api.playerBlueprint(strokes, s.z[i]) : null;
    if (bp) {
      bps.push(bp);
      inks.push(bp.mainInk);
      defs.push({ s: s.ink[i], z: bp.size, c: bp.mainInk === api.BLUE ? 1 : 0, name: s.names[i] || "a doodle", tag: s.names[i] || "a doodle" });
      continue;
    }
    // Hops' seats, and anyone who drew nothing: one of the shape-named doodles, in the other ink
    const c = i % 2 ? 1 : 0;
    const o = api.botBlueprint(c ? api.BLUE : api.INK, used);
    used.push(o.name);
    // the page rebuilds this doodle from the very strokes the table used, rounded the same way
    const b = (o.pts as number[][][]).map((st) => st.flatMap((q) => [r1(q[0]), r1(q[1])]));
    bps.push(o.bp);
    inks.push(c ? api.BLUE : api.INK);
    // a person who drew nothing keeps their own name on the doodle that fights for them
    const who = s.names[i];
    defs.push({ b, c, name: who || "the " + o.name, tag: who || o.name });
    if (!s.names[i]) s.names[i] = "the " + o.name;
  }
  // two doodles drawn in the same ink: the second one's name, HP bar and pop-ups take the other ink, so the two read apart
  if (s.n === 2 && inks[0] === inks[1]) {
    inks[1] = inks[1] === api.BLUE ? api.INK : api.BLUE;
    (defs[1] as { c: number }).c = inks[1] === api.BLUE ? 1 : 0;
  }
  api.TEAM.length = 0;
  api.TEAM.push(...inks);
  const F = api.spawnAll(bps, false);
  run.S.fighters = F;
  run.S.ents = F.slice();
  defs.forEach((d, i) => Object.assign(d as object, { sc: F[i].sc, hp: F[i].maxHp, q: F[i].quirks.map((q: string[]) => q[1]) }));
  run.defs = defs;
  run.last = now;
  runs.set(s, run);
  s.ph = "intro";
  s.until = now + INTRO_MS;
  s.need.fill(true);
}

export function liveInput(s: SsLive, seat: number, d: unknown, now: number) {
  const m = d as Record<string, unknown> | null;
  if (!m || typeof m !== "object" || seat < 0 || seat >= s.n) return;
  if (m.k === "full") s.need[seat] = true;
  else if (m.k === "d" && s.ph === "draw" && !s.got[seat]) {
    const ink = typeof m.s === "string" && m.s.length <= MAX_INK ? m.s : "";
    s.ink[seat] = ink && makeCheck().unpackStrokes(ink) ? ink : null;
    s.z[seat] = fin(m.z) ? Math.max(0.45, Math.min(1.7, m.z)) : 1;
    s.got[seat] = true;
    if (s.got.every(Boolean)) buildFight(s, now);
  } else if (m.k === "p" && s.ph === "fight" && s.drops[seat] < 2 && Array.isArray(m.p)) {
    const run = runs.get(s);
    if (!run) return;
    const pts = (m.p as unknown[]).slice(0, MAX_DROP_PTS).filter((q): q is number[] => Array.isArray(q) && fin(q[0]) && fin(q[1])).map((q) => [Math.max(0, Math.min(NET_W, q[0])), Math.max(0, Math.min(NET_H, q[1]))]);
    if (pts.length < 2) return;
    const before = run.S.props.length;
    if (!run.api.dropAt(pts, m.c === 1 ? run.api.BLUE : run.api.INK)) return;
    s.drops[seat]++;
    if (run.S.props.length > before) {
      // a new prop: every page builds it from the same points and moves it with the snapshots
      const p = run.S.props[run.S.props.length - 1];
      const id = run.props.size + 1;
      run.props.set(p, id);
      const def = ["P", id, pts.flat(), m.c === 1 ? 1 : 0];
      run.propDefs.push(def);
      run.ev.push(def);
    }
  }
}

// the stroke unpacker without a whole fight (checking a drawing as it comes in)
let checker: Sim | null = null;
function makeCheck(): Sim {
  return (checker ??= makeSim({ view: { w: NET_W, h: NET_H, gy: NET_H - 110, s: 1, ox: 0, oy: 0 }, S: {}, addFx() {}, say() {}, stars() {}, comment() {}, SFX: {}, endRound() {}, outText: () => "" }));
}

// a piece's place on the page: its centre and angle (the page lays the drawn piece there), ×10 and ×1000
function pieces(f: { pcs: { ps: { x: number; y: number }[]; ang: number }[] }) {
  const out: number[] = [];
  for (const P of f.pcs) {
    let x = 0;
    let y = 0;
    for (const p of P.ps) {
      x += p.x;
      y += p.y;
    }
    out.push(Math.round((x / P.ps.length) * 10), Math.round((y / P.ps.length) * 10), Math.round(P.ang * 1000));
  }
  return out;
}

export function liveTick(s: SsLive, now: number): boolean {
  if (s.ph === "over") return false;
  if (s.ph === "draw") {
    if (now >= s.until) {
      s.got.fill(true);
      buildFight(s, now);
      return true;
    }
    return false;
  }
  const run = runs.get(s);
  if (!run) {
    // woken up mid-fight (the fight wasn't saved): call this round off
    s.ph = "over";
    s.win = -2;
    return true;
  }
  const S = run.S;
  run.ev.length = 0;
  let changed = false;
  if (s.ph === "intro" && now >= s.until) {
    s.ph = "fight";
    S.mode = "fight";
    s.until = now + (s.n > 2 ? run.api.PARTY_TIME : run.api.ROUND_TIME) * 1000;
    run.last = now;
    run.ev.push(["x", NET_W / 2, Math.round(NET_H * 0.42), "FIGHT!", 120, 0, 70], ["s", "boing", 0], ["c", "and they're off!", 1]);
    changed = true;
  }
  if (s.ph === "fight" || s.ph === "ko") {
    let k = Math.min(8, Math.floor((now - run.last) / STEP_MS));
    run.last += k * STEP_MS;
    if (now - run.last > 200) run.last = now;
    while (k-- > 0) {
      if (S.hitStop > 0) S.hitStop--;
      else {
        S.frame++;
        run.api.step();
      }
      S.shake *= 0.86;
      if (S.shake < 0.3) S.shake = 0;
    }
    if (s.ph === "fight" && S.over) {
      s.ph = "ko";
      s.until = now + KO_MS;
      changed = true;
    } else if (s.ph === "fight" && now >= s.until) {
      run.ev.push(["x", NET_W / 2, Math.round(NET_H * 0.42), "TIME!", 120, 0, 110]);
      S.over = true;
      s.win = run.api.bestByHp();
      s.ph = "ko";
      s.until = now + KO_MS;
      changed = true;
    } else if (s.ph === "ko" && now >= s.until) {
      s.ph = "over";
      changed = true;
    }
  }
  // one snapshot for every page this tick (the fighters' shapes are added per page)
  run.base = {
    k: "s",
    g: s.gen,
    ph: s.ph,
    t: Math.max(0, s.until - now),
    w: s.win,
    sh: Math.round(S.shake * 10) / 10,
    f: S.fighters.map((f: { hp: number; ko: boolean; flash: number; rage: boolean; pcs: never }) => [Math.max(0, Math.round(f.hp)), (f.ko ? 1 : 0) | (f.flash > 0 ? 2 : 0) | (f.rage ? 4 : 0), ...pieces(f)]),
    p: S.props.map((p: { life: number; pcs: never }) => [run.props.get(p) ?? 0, p.life, ...pieces(p)]),
    pl: S.peels.map((pl: { x0: number; x1: number; life: number; color: unknown }) => [Math.round(pl.x0), Math.round(pl.x1), pl.color === run.api.BLUE ? 1 : 0, pl.life]),
    e: run.ev.slice(),
  };
  return changed;
}

export function liveSnap(s: SsLive, seat: number, now: number) {
  if (s.ph === "draw") return { k: "d", g: s.gen, t: Math.max(0, s.until - GRACE_MS - now), got: s.got, names: s.names };
  const run = runs.get(s);
  if (!run?.base) return null;
  if (!s.need[seat]) return run.base;
  s.need[seat] = false;
  return { ...run.base, d: { n: s.n, f: run.defs, p: run.propDefs, names: s.names } };
}

export const scribble: LivePlugin<SsLive> = {
  kind: "live",
  hz: LIVE_HZ,
  init: (n, _rand, round, now, ctx) => liveInit(n, round, now, ctx),
  input: (s, seat, d, now) => {
    liveInput(s, seat, d, now);
    return null;
  },
  tick: (s, now) => liveTick(s, now),
  snap: (s, seat, now) => liveSnap(s, seat, now),
  result: (s) => (s.ph === "over" ? { winner: s.win !== null && s.win >= 0 ? s.win : "draw" } : null),
  view: (s) => ({ ph: s.ph }),
};
