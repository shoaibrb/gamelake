/**
 * Defend together (online co-op, 2 players): the table runs the one true game with the same engine and both browsers replay it.
 * The engine is deterministic, so the table sends only what changes it: who did what before which step (build, upgrade, sell,
 * send the wave, speed, a new map) and the step it has reached. A browser steps its own copy up to that step, playing every
 * action at the same step the table did, so both screens see the same skeletons without sending them. A few numbers ride
 * along (gold, lives, how many fell); if they ever differ (a phone whose maths came out a hair different) the browser asks
 * for the whole game once and carries on from that.
 *
 * Race (table option mode "race"): each person defends their own castle on the same map against the same endless waves. The table
 * runs both games the same way and sends each browser its own game's actions plus a few numbers of the rival's. The castle that
 * holds more waves wins: decided as soon as one has fallen and the other has held more, or at RACE_CAP waves.
 */
import { buildTower, held, newGame, sell, sendWave, tick, upgrade, STEP, WAVE_GAP, type Diff, type State, type TowerKind } from "./engine";
import { MAPS } from "./maps";

export const LIVE_HZ = 10;
/** A race ends when both castles have held this many waves (then lives, then skeletons felled decide). */
export const RACE_CAP = 40;
export type Act =
  | { k: "b"; c: number; r: number; kind: TowerKind }
  | { k: "u"; id: number }
  | { k: "s"; id: number }
  | { k: "w" }
  | { k: "x"; x: number };
/** An action, the step it was played before, and its number in its game's log. */
export type Logged = [at: number, seat: number, a: Act, n: number];
export type TdLive = {
  race: boolean;
  /** Defend together: one game; race: one game per seat. */
  games: (State | null)[];
  gen: number;
  speed: number[];
  last: number;
  acc: number[];
  log: Logged[][];
  n: number[];
  /** The step each seat has been sent up to, and whether it needs the whole game. */
  sent: number[];
  full: boolean[];
  /** Race result once decided. */
  winner: number | "draw" | null;
};
/** The rival's game in a race: waves held, lives, skeletons felled, 1 = their castle fell. */
export type Rival = [held: number, lives: number, killed: number, fell: number, wave: number];
export type TdSnap = {
  g: number;
  t: number;
  a: Logged[];
  h: [number, number, number];
  x: number;
  full?: State;
  /** With a whole game: the log number it already includes. */
  n?: number;
  o?: Rival;
};

export const check = (s: State): [number, number, number] => [s.gold, s.lives, s.killed];
const gi = (s: TdLive, seat: number) => (s.race ? seat : 0);

export function liveInit(now: number, race = false): TdLive {
  const k = race ? 2 : 1;
  return {
    race, games: Array(k).fill(null), gen: 0, speed: Array(k).fill(1), last: now, acc: Array(k).fill(0),
    log: Array.from({ length: k }, () => []), n: Array(k).fill(0), sent: [0, 0], full: [true, true], winner: null,
  };
}

/** Play an action on a state (the table's and the browsers' copies alike). */
export function playAct(s: State, a: Act, owner: number) {
  if (a.k === "b") buildTower(s, a.c, a.r, a.kind, owner);
  else if (a.k === "u") upgrade(s, a.id);
  else if (a.k === "s") sell(s, a.id);
  else if (a.k === "w") sendWave(s);
}

export function liveInput(s: TdLive, seat: number, d: unknown, now: number) {
  if (!s.games) return;
  const m = d as { k?: string; m?: number; d?: Diff; e?: number; c?: number; r?: number; kind?: TowerKind; id?: number; x?: number };
  if (!m || typeof m.k !== "string") return;
  if (m.k === "go") {
    const mi = Number(m.m);
    const diff = m.d === "easy" || m.d === "hard" ? m.d : "medium";
    if (!Number.isInteger(mi) || mi < 0 || mi >= MAPS.length) return;
    // a race is always endless: the same waves for both, as long as a castle stands
    const endless = s.race || m.e === 1;
    s.games = s.games.map(() => {
      const st = newGame(mi, diff, endless);
      // a race stops sending waves at the cap; the castle that holds it waits for the other. Its first wave walks in by itself
      // after the usual gap, so nobody can hold a race still by never starting
      if (s.race) {
        st.cap = RACE_CAP;
        st.next = Math.round(WAVE_GAP / STEP);
      }
      // co-op: a little more gold to share between two builders
      if (!s.race) st.gold = Math.round(st.gold * 1.25);
      return st;
    });
    s.gen++;
    s.log = s.games.map(() => []);
    s.speed = s.games.map(() => 1);
    s.acc = s.games.map(() => 0);
    s.last = now;
    s.full = s.full.map(() => true);
    s.winner = null;
    return;
  }
  if (m.k === "full") {
    s.full[seat] = true;
    return;
  }
  const g = gi(s, seat);
  const st = s.games[g];
  if (!st || st.over || s.winner !== null) return;
  let a: Act | null = null;
  if (m.k === "b" && Number.isInteger(m.c) && Number.isInteger(m.r) && (m.kind === "archer" || m.kind === "catapult" || m.kind === "mage" || m.kind === "knights"))
    a = { k: "b", c: m.c!, r: m.r!, kind: m.kind };
  else if ((m.k === "u" || m.k === "s") && Number.isInteger(m.id)) a = { k: m.k, id: m.id! };
  else if (m.k === "w") a = { k: "w" };
  else if (m.k === "x" && (m.x === 1 || m.x === 2)) a = { k: "x", x: m.x };
  if (!a) return;
  if (a.k === "x") s.speed[g] = a.x;
  else playAct(st, a, seat);
  s.log[g].push([st.tick, seat, a, ++s.n[g]]);
  if (s.log[g].length > 400) s.log[g].splice(0, s.log[g].length - 400);
}

/** Who wins a race so far (null = not decided yet). */
export function raceWinner(a: State, b: State): number | "draw" | null {
  const ha = held(a), hb = held(b);
  const fa = a.over === "lost", fb = b.over === "lost";
  const tie = () => (a.lives !== b.lives ? (a.lives > b.lives ? 0 : 1) : a.killed !== b.killed ? (a.killed > b.killed ? 0 : 1) : "draw");
  if (fa && fb) return ha !== hb ? (ha > hb ? 0 : 1) : tie();
  if (fa && hb > ha) return 1;
  if (fb && ha > hb) return 0;
  if (ha >= RACE_CAP && hb >= RACE_CAP) return tie();
  return null;
}

/** Step the table's games to `now`. Returns true when something worth saving happened (a game ended). */
export function liveTick(s: TdLive, now: number): boolean {
  if (!s.games) return false;
  const dt = Math.min(1, (now - s.last) / 1000);
  s.last = now;
  if (s.winner !== null) return false;
  let ended = false;
  s.games.forEach((st, g) => {
    if (!st || st.over) return;
    s.acc[g] += dt * s.speed[g];
    while (s.acc[g] >= STEP && !st.over) {
      tick(st);
      s.acc[g] -= STEP;
    }
    if (st.over) ended = true;
  });
  if (s.race && s.games[0] && s.games[1]) {
    const w = raceWinner(s.games[0], s.games[1]);
    if (w !== null) {
      s.winner = w;
      ended = true;
    }
  }
  return ended;
}

export function liveSnap(s: TdLive, seat: number): TdSnap | null {
  if (!s.games) return null;
  const g = gi(s, seat);
  const st = s.games[g];
  if (!st) return null;
  const snap: TdSnap = { g: s.gen, t: st.tick, a: [], h: check(st), x: s.speed[g] };
  if (s.full[seat]) {
    s.full[seat] = false;
    snap.full = structuredClone({ ...st, ev: [] });
    snap.n = s.n[g];
    snap.a = [];
  } else snap.a = s.log[g].filter(([at]) => at >= s.sent[seat]);
  s.sent[seat] = st.tick;
  if (s.race) {
    const r = s.games[1 - seat];
    if (r) snap.o = [held(r), r.lives, r.killed, r.over === "lost" ? 1 : 0, r.wave];
  }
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
