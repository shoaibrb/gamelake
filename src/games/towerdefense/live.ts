/**
 * Defend together (online co-op, 2 players): the table runs the one true game with the same engine and both browsers replay it.
 * The engine is deterministic, so the table sends only what changes it: who did what before which step (build, upgrade, sell,
 * send the wave, speed, a new map) and the step it has reached. A browser steps its own copy up to that step, playing every
 * action at the same step the table did, so both screens see the same skeletons without sending them. A few numbers ride
 * along (gold, lives, how many fell); if they ever differ (a phone whose maths came out a hair different) the browser asks
 * for the whole game once and carries on from that.
 */
import { buildTower, newGame, sell, sendWave, tick, upgrade, STEP, type Diff, type State, type TowerKind } from "./engine";
import { MAPS } from "./maps";

export const LIVE_HZ = 10;
export type Act =
  | { k: "b"; c: number; r: number; kind: TowerKind }
  | { k: "u"; id: number }
  | { k: "s"; id: number }
  | { k: "w" }
  | { k: "x"; x: number };
/** An action, the step it was played before, and its number in the game's log. */
export type Logged = [at: number, seat: number, a: Act, n: number];
export type TdLive = {
  st: State | null;
  gen: number;
  speed: number;
  last: number;
  acc: number;
  log: Logged[];
  n: number;
  /** The step each seat has been sent up to, and whether it needs the whole game. */
  sent: number[];
  full: boolean[];
};
export type TdSnap = {
  g: number;
  t: number;
  a: Logged[];
  h: [number, number, number];
  x: number;
  full?: State;
  /** With a whole game: the log number it already includes. */
  n?: number;
};

export const check = (s: State): [number, number, number] => [s.gold, s.lives, s.killed];

export function liveInit(now: number): TdLive {
  return { st: null, gen: 0, speed: 1, last: now, acc: 0, log: [], n: 0, sent: [0, 0], full: [true, true] };
}

/** Play an action on a state (the table's and the browsers' copies alike). */
export function playAct(s: State, a: Act, owner: number) {
  if (a.k === "b") buildTower(s, a.c, a.r, a.kind, owner);
  else if (a.k === "u") upgrade(s, a.id);
  else if (a.k === "s") sell(s, a.id);
  else if (a.k === "w") sendWave(s);
}

export function liveInput(s: TdLive, seat: number, d: unknown, now: number) {
  const m = d as { k?: string; m?: number; d?: Diff; c?: number; r?: number; kind?: TowerKind; id?: number; x?: number };
  if (!m || typeof m.k !== "string") return;
  if (m.k === "go") {
    const mi = Number(m.m);
    const diff = m.d === "easy" || m.d === "hard" ? m.d : "medium";
    if (!Number.isInteger(mi) || mi < 0 || mi >= MAPS.length) return;
    s.st = newGame(mi, diff);
    // co-op: a little more gold to share between two builders
    s.st.gold = Math.round(s.st.gold * 1.25);
    s.gen++;
    s.log = [];
    s.speed = 1;
    s.acc = 0;
    s.last = now;
    s.full = s.full.map(() => true);
    return;
  }
  if (m.k === "full") {
    s.full[seat] = true;
    return;
  }
  const st = s.st;
  if (!st || st.over) return;
  let a: Act | null = null;
  if (m.k === "b" && Number.isInteger(m.c) && Number.isInteger(m.r) && (m.kind === "archer" || m.kind === "catapult" || m.kind === "mage" || m.kind === "knights"))
    a = { k: "b", c: m.c!, r: m.r!, kind: m.kind };
  else if ((m.k === "u" || m.k === "s") && Number.isInteger(m.id)) a = { k: m.k, id: m.id! };
  else if (m.k === "w") a = { k: "w" };
  else if (m.k === "x" && (m.x === 1 || m.x === 2)) a = { k: "x", x: m.x };
  if (!a) return;
  if (a.k === "x") s.speed = a.x;
  else playAct(st, a, seat);
  s.log.push([st.tick, seat, a, ++s.n]);
  if (s.log.length > 400) s.log.splice(0, s.log.length - 400);
}

/** Step the table's game to `now`. */
export function liveTick(s: TdLive, now: number): boolean {
  const dt = Math.min(1, (now - s.last) / 1000);
  s.last = now;
  const st = s.st;
  if (!st || st.over) return false;
  s.acc += dt * s.speed;
  while (s.acc >= STEP) {
    tick(st);
    s.acc -= STEP;
  }
  return !!st.over;
}

export function liveSnap(s: TdLive, seat: number): TdSnap | null {
  const st = s.st;
  if (!st) return null;
  const snap: TdSnap = { g: s.gen, t: st.tick, a: [], h: check(st), x: s.speed };
  if (s.full[seat]) {
    s.full[seat] = false;
    snap.full = structuredClone({ ...st, ev: [] });
    snap.n = s.n;
    snap.a = [];
  } else snap.a = s.log.filter(([at]) => at >= s.sent[seat]);
  s.sent[seat] = st.tick;
  return snap;
}

/** A browser's copy: step to the table's step, playing every logged action before the step it came before. `seen` is the
 *  last log number this copy has played. */
export function follow(local: State | null, snap: TdSnap, seen: { n: number }, onTick?: (s: State) => void): { st: State; resync: boolean } {
  let st = local;
  if (snap.full) {
    st = structuredClone(snap.full);
    seen.n = snap.n ?? 0;
  }
  if (!st) return { st: newGame(0, "medium"), resync: true };
  const todo = snap.a.filter((l) => l[3] > seen.n).sort((x, y) => x[3] - y[3]);
  // an action played before a step this copy already took means it fell out of line: ask for the whole game
  if (todo.some(([at]) => at < st!.tick)) return { st, resync: true };
  let i = 0;
  const playDue = () => {
    while (i < todo.length && todo[i][0] === st!.tick) {
      const [, who, a, n] = todo[i++];
      if (a.k !== "x") playAct(st!, a, who);
      seen.n = n;
    }
  };
  while (st.tick < snap.t && !st.over) {
    playDue();
    tick(st);
    onTick?.(st);
  }
  playDue();
  const h = check(st);
  const resync = st.tick === snap.t && (h[0] !== snap.h[0] || h[1] !== snap.h[1] || h[2] !== snap.h[2]);
  return { st, resync };
}
