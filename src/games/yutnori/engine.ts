/**
 * Yut Nori (윷놀이) rules. Pure TypeScript, no browser APIs.
 *
 * The board has 29 spots: 20 round the edge (0 = 출발 in the bottom-right corner, then up the right side, across the top,
 * down the left and along the bottom), two diagonals through the centre (8 spots and the centre). Four sticks are thrown:
 * 1 flat side up = 도 (1), 2 = 개 (2), 3 = 걸 (3), 4 = 윷 (4), none = 모 (5); the marked stick alone = 빽도 (one back).
 * 윷 and 모 throw again, and so does catching a rival. A piece that stops on a corner takes the shortcut through the middle
 * next time; one that stops in the middle takes the short way home. Your pieces on one spot stack (업기) and move together;
 * landing on a rival sends the whole stack home. A piece is home when it passes 출발 (stopping on it = 참먹이, one more step
 * to go). First with all four pieces home wins.
 */

export const PIECES = 4;
export type Level = "easy" | "medium" | "hard";

/** Spots: 0–19 the edge, 20–21 corner 5 → centre, 22 centre, 23–24 centre → corner 15, 25–26 corner 10 → centre, 27–28 centre → 출발. */
export const CENTRE = 22;
const R_OUT = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 0];
const R_5 = [5, 20, 21, CENTRE, 23, 24, 15, 16, 17, 18, 19, 0];
const R_10 = [10, 25, 26, CENTRE, 27, 28, 0];
const R_C = [CENTRE, 27, 28, 0];
export const ROUTES = [R_OUT, R_5, R_10, R_C];

/** Where a piece is: off the board (`at` -1), done (-2), or `step` along route `r` (`at` = the spot). */
export type Piece = { at: number; r: number; step: number };
export type State = {
  /** pieces[player][k] */
  pieces: Piece[][];
  turn: number;
  /** Throws waiting to be used this turn. */
  rolls: number[];
  /** Throws still to make this turn (윷, 모 and catches add one). */
  throws: number;
  winner: number | null;
  /** Stats for the end card. */
  caught: number[];
  mo: number[];
  stacked: number[];
  /** House rules: false = 빽도 counts as 도 (the marked stick is just a stick). */
  back?: boolean;
  /** Throws each player made (the end says "won in n throws"). */
  thrown?: number[];
  /** Players who resigned: their pieces are off the board and their turns are skipped. */
  out?: number[];
};

export type Rules = { pieces: number; back: boolean };
export const RULES: Rules = { pieces: PIECES, back: true };

export function newGame(players: number, rules: Rules = RULES): State {
  return {
    pieces: Array.from({ length: players }, () => Array.from({ length: rules.pieces === 2 ? 2 : PIECES }, () => ({ at: -1, r: 0, step: 0 }))),
    back: rules.back,
    turn: 0,
    rolls: [],
    throws: 1,
    winner: null,
    caught: Array(players).fill(0),
    mo: Array(players).fill(0),
    stacked: Array(players).fill(0),
    thrown: Array(players).fill(0),
    out: [],
  };
}

/** A throw from four sticks (rand gives each stick's side; flat side up a little likelier, like real sticks). */
export function throwSticks(rand: () => number, back = true): { value: number; flat: boolean[] } {
  const flat = [0, 1, 2, 3].map(() => rand() < 0.6);
  const n = flat.filter(Boolean).length;
  // stick 0 carries the back mark: when it is the only flat one, it's 빽도 (or a plain 도 with 빽도 off)
  if (n === 1 && flat[0] && back) return { value: -1, flat };
  return { value: n === 0 ? 5 : n, flat };
}
export const again = (v: number) => v === 4 || v === 5;

/** Where a piece ends after moving `n` (−1 = 빽도), or null if it can't move like that. */
export function moveTo(p: Piece, n: number): Piece | null {
  if (p.at === -2) return null;
  if (p.at === -1) {
    if (n < 1) return null;
    return settle({ at: R_OUT[n], r: 0, step: n });
  }
  if (n === -1) {
    // one step back along the way it came (a corner shortcut start steps back onto the edge)
    if (p.step === 0) {
      if (p.r === 1) return { at: 4, r: 0, step: 4 };
      if (p.r === 2) return { at: 9, r: 0, step: 9 };
      if (p.r === 3) return { at: 26, r: 2, step: 2 };
      return { at: 19, r: 0, step: 19 };
    }
    // back from the first spot lands on 출발 itself: one more step and it's home
    if (p.r === 0 && p.step === 1) return { at: 0, r: 0, step: 20 };
    const route = ROUTES[p.r];
    return settle({ at: route[p.step - 1], r: p.r, step: p.step - 1 });
  }
  const route = ROUTES[p.r];
  const step = p.step + n;
  if (step >= route.length) return { at: -2, r: p.r, step: route.length };
  return settle({ at: route[step], r: p.r, step });
}
/** Stopping on a corner or the centre switches to the shortcut from there. */
function settle(p: Piece): Piece {
  if (p.r === 0 && p.at === 5) return { at: 5, r: 1, step: 0 };
  if (p.r === 0 && p.at === 10) return { at: 10, r: 2, step: 0 };
  if ((p.r === 1 || p.r === 2) && p.at === CENTRE) return { at: CENTRE, r: 3, step: 0 };
  // 출발 at the end of the edge (step 20) stays as it is: one more step and it's home
  return p;
}

export type Move = { player: number; piece: number; roll: number; to: Piece };

/** Every legal move for the player with the throws waiting (pieces on one spot move as one: the lowest index stands for the stack). */
export function movesFor(s: State): Move[] {
  const out: Move[] = [];
  const pl = s.turn;
  const seen = new Set<string>();
  for (const roll of new Set(s.rolls)) {
    let offDone = false;
    s.pieces[pl].forEach((p, k) => {
      if (p.at === -2) return;
      if (p.at === -1) {
        if (offDone) return;
        offDone = true;
      } else {
        const key = `${roll}:${p.at}:${p.r}:${p.step}`;
        if (seen.has(key)) return;
        seen.add(key);
      }
      const to = moveTo(p, roll);
      if (to) out.push({ player: pl, piece: k, roll, to });
    });
  }
  return out;
}

const sameSpot = (a: Piece, b: Piece) => a.at >= 0 && a.at === b.at;

/** Play a move: the stack moves, a rival stack there goes home (and the player throws again). Returns what happened. */
export function play(s: State, m: Move): { caught: number; stacked: boolean; home: number } {
  const pl = m.player;
  const from = s.pieces[pl][m.piece];
  const group = from.at >= 0 ? s.pieces[pl].map((p, k) => (sameSpot(p, from) && p.r === from.r && p.step === from.step ? k : -1)).filter((k) => k >= 0) : [m.piece];
  s.rolls.splice(s.rolls.indexOf(m.roll), 1);
  let caught = 0;
  let stacked = false;
  let home = 0;
  for (const k of group) s.pieces[pl][k] = { ...m.to };
  if (m.to.at === -2) home = group.length;
  else {
    // join my own pieces already there
    s.pieces[pl].forEach((p, k) => {
      if (!group.includes(k) && sameSpot(p, m.to)) {
        stacked = true;
        s.pieces[pl][k] = { ...m.to };
      }
    });
    s.pieces.forEach((ps, o) => {
      if (o === pl) return;
      ps.forEach((p, k) => {
        if (sameSpot(p, m.to)) {
          ps[k] = { at: -1, r: 0, step: 0 };
          caught++;
        }
      });
    });
  }
  if (caught) {
    s.throws++;
    s.caught[pl] += caught;
  }
  if (stacked) s.stacked[pl]++;
  if (s.pieces[pl].every((p) => p.at === -2)) s.winner = pl;
  return { caught, stacked, home };
}

/** Record a throw. */
export function addThrow(s: State, v: number) {
  s.throws--;
  if (again(v)) s.throws++;
  if (v === 5) s.mo[s.turn]++;
  if (s.thrown) s.thrown[s.turn] = (s.thrown[s.turn] ?? 0) + 1;
  s.rolls.push(v);
}

/** The turn is over when nothing is left to throw and no waiting throw can be used. */
export function turnDone(s: State): boolean {
  if (s.winner !== null) return true;
  if (s.throws > 0) return false;
  return movesFor(s).length === 0;
}
export function nextTurn(s: State) {
  const n = s.pieces.length;
  let t = s.turn;
  for (let k = 0; k < n; k++) {
    t = (t + 1) % n;
    if (!s.out?.includes(t)) break;
  }
  s.turn = t;
  s.rolls = [];
  s.throws = 1;
}

/** `seat` resigns: its pieces leave the board and its turns are skipped; the last one left wins. False if it can't. */
export function resign(s: State, seat: number): boolean {
  if (s.winner !== null || seat < 0 || seat >= s.pieces.length || s.out?.includes(seat)) return false;
  s.out = [...(s.out ?? []), seat];
  s.pieces[seat] = s.pieces[seat].map((p) => (p.at === -2 ? p : { at: -1, r: 0, step: 0 }));
  const left = s.pieces.map((_, i) => i).filter((i) => !s.out!.includes(i));
  if (left.length === 1) s.winner = left[0];
  else if (s.turn === seat) nextTurn(s);
  return true;
}

/** Places at the end: the winner, then by pieces home, then by how far the rest got; players who resigned last. */
export function placesOf(s: State): number[] {
  const left = (pl: number) => s.pieces[pl].reduce((a, p) => a + toGo(p), 0);
  const home = (pl: number) => s.pieces[pl].filter((p) => p.at === -2).length;
  return s.pieces
    .map((_, i) => i)
    .sort((a, b) => {
      if (a === s.winner) return -1;
      if (b === s.winner) return 1;
      const oa = s.out?.includes(a) ? 1 : 0;
      const ob = s.out?.includes(b) ? 1 : 0;
      return oa - ob || home(b) - home(a) || left(a) - left(b) || a - b;
    });
}

/** How far a piece still has to go (for Hops). */
function toGo(p: Piece): number {
  if (p.at === -2) return 0;
  if (p.at === -1) return 21;
  return ROUTES[p.r].length - p.step;
}
/** The chance a spot gets hit next turn by a rival piece 1–5 behind it, roughly. */
const HIT = [0, 0.15, 0.35, 0.35, 0.13, 0.03];
function danger(s: State, pl: number, at: number): number {
  let d = 0;
  s.pieces.forEach((ps, o) => {
    if (o === pl) return;
    for (const p of ps)
      for (let n = 1; n <= 5; n++) {
        const t = moveTo(p, n);
        if (t && t.at === at) d += HIT[n];
      }
  });
  return Math.min(1, d);
}

/** Hops' move: Easy mostly random, Normal greedy, Hard greedy with the danger of where it lands. */
export function hopsMove(s: State, level: Level, rand: () => number): Move | null {
  const ms = movesFor(s);
  if (!ms.length) return null;
  if (level === "easy" && rand() < 0.5) return ms[Math.floor(rand() * ms.length)];
  let best = ms[0];
  let bestV = -Infinity;
  for (const m of ms) {
    const from = s.pieces[m.player][m.piece];
    const size = from.at >= 0 ? s.pieces[m.player].filter((p) => sameSpot(p, from)).length : 1;
    let v = (toGo(from) - toGo(m.to)) * size;
    if (m.to.at === -2) v += 12 * size;
    if (m.to.at >= 0) {
      s.pieces.forEach((ps, o) => {
        if (o !== m.player && ps.some((p) => sameSpot(p, m.to))) v += 18 + 6 * ps.filter((p) => sameSpot(p, m.to)).length;
      });
      if (s.pieces[m.player].some((p, k) => k !== m.piece && sameSpot(p, m.to))) v += 4;
      if (m.to.r !== 0 && from.r === 0) v += 6;
      if (level === "hard") v -= danger(s, m.player, m.to.at) * (toGo({ at: -1, r: 0, step: 0 }) - toGo(m.to)) * size;
    }
    if (m.roll === -1 && from.at >= 0) v -= 1;
    v += rand() * (level === "easy" ? 6 : 1);
    if (v > bestV) {
      bestV = v;
      best = m;
    }
  }
  return best;
}

/** The call for a throw, in Korean (the sticks' names are the game's own words in every language). */
export const CALL: Record<number, string> = { [-1]: "빽도", 1: "도", 2: "개", 3: "걸", 4: "윷", 5: "모" };

/** Spot positions on a 100 × 100 board (for drawing). */
export function spotXY(i: number): [number, number] {
  const m = 8;
  const e = 92;
  const k = (e - m) / 5;
  if (i <= 5) return [e, e - k * i];
  if (i <= 10) return [e - k * (i - 5), m];
  if (i <= 15) return [m, m + k * (i - 10)];
  if (i <= 19) return [m + k * (i - 15), e];
  const c: [number, number] = [50, 50];
  const lerp = (a: [number, number], b: [number, number], t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  if (i === 20) return lerp([e, m], c, 1 / 3);
  if (i === 21) return lerp([e, m], c, 2 / 3);
  if (i === CENTRE) return c;
  if (i === 23) return lerp(c, [m, e], 1 / 3);
  if (i === 24) return lerp(c, [m, e], 2 / 3);
  if (i === 25) return lerp([m, m], c, 1 / 3);
  if (i === 26) return lerp([m, m], c, 2 / 3);
  if (i === 27) return lerp(c, [e, e], 1 / 3);
  return lerp(c, [e, e], 2 / 3);
}
