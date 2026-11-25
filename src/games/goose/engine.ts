/**
 * Goose Road: the Game of the Goose (jeu de l'oie, juego de la oca, sugoroku) for 2–4 players. Pure and shared with the
 * online table. A turn is one roll of two dice; `roll` works the whole turn out and returns the steps to show, then passes
 * the turn on, playing out (as steps) any turns that are skipped at the inn, the well or the tower.
 *
 * Rules (the classic board, 63 squares; square 0 is the start meadow):
 * - Goose squares (5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54, 59): fly on by the same roll again (and again).
 * - 6 Bridge: on to 12. 19 Inn: miss a turn. 31 Well: stuck until someone else falls in, or three turns go by.
 * - 42 Maze: back to 30. 52 Tower: miss two turns. 58 Storm: blown back to 46.
 * - Landing where someone stands sends them back to where you started the roll.
 * - Reaching or passing 63 wins. (The classic exact-63 rule with a bounce back, and death on 58 sending you to the start, made
 *   the last squares a grind nobody could finish: Shoaib played 20 minutes without winning, 25 Nov 2026.)
 * - A first roll of 6+3 jumps to 26, 5+4 to 53.
 * The dice come only from the caller's random numbers (fair-play rule): nothing here reads how anyone has played.
 */
export const LAST = 63;
export const GEESE = [5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54, 59];
export const BRIDGE = 6, BRIDGE_TO = 12, INN = 19, WELL = 31, MAZE = 42, MAZE_TO = 30, TOWER = 52, STORM = 58, STORM_TO = 46;
export const WELL_TURNS = 3;
export type Special = "bridge" | "inn" | "well" | "maze" | "tower" | "storm";
export const SPECIALS: Record<number, Special> = { [BRIDGE]: "bridge", [INN]: "inn", [WELL]: "well", [MAZE]: "maze", [TOWER]: "tower", [STORM]: "storm" };

export type State = {
  n: number;
  pos: number[];
  /** turns still to miss (inn 1, tower 2) */
  skip: number[];
  /** turns left in the well, 0 = not in it */
  well: number[];
  /** has rolled at least once (the lucky first rolls only count on a player's first roll) */
  rolled: boolean[];
  turn: number;
  winner: number | null;
  /** rolls made in the game (for the end card) */
  rolls: number;
};

export type Step =
  | { k: "dice"; p: number; d: [number, number] }
  | { k: "walk"; p: number; to: number } // square by square (backwards when to < pos)
  | { k: "goose"; p: number; to: number }
  | { k: "jump"; p: number; to: number; why: Special | "first" }
  | { k: "stay"; p: number; why: "inn" | "well" | "tower" }
  | { k: "free"; p: number } // someone else fell in: out of the well
  | { k: "bump"; p: number; by: number; to: number }
  | { k: "bounce"; p: number; to: number }
  | { k: "skip"; p: number; why: "inn" | "tower" | "well" }
  | { k: "out"; p: number } // climbed out of the well after three turns
  | { k: "win"; p: number };

export function newGame(n: number, first = 0): State {
  const k = Math.max(2, Math.min(4, n));
  return { n: k, pos: new Array(k).fill(0), skip: new Array(k).fill(0), well: new Array(k).fill(0), rolled: new Array(k).fill(false), turn: first % k, winner: null, rolls: 0 };
}

export const isGoose = (sq: number) => GEESE.includes(sq);
const clone = (g: State): State => ({ ...g, pos: [...g.pos], skip: [...g.skip], well: [...g.well], rolled: [...g.rolled] });

/** Plays the current player's roll of `d`. Returns the new state and the steps to show, in order. */
export function roll(g0: State, d: [number, number]): { g: State; steps: Step[] } {
  const g = clone(g0), steps: Step[] = [];
  if (g.winner !== null) return { g, steps };
  const p = g.turn, sum = d[0] + d[1], from = g.pos[p];
  g.rolls++;
  steps.push({ k: "dice", p, d });
  const first = !g.rolled[p];
  g.rolled[p] = true;
  const lucky = first && from === 0 ? (sum === 9 && (d[0] === 6 || d[0] === 3) ? 26 : sum === 9 ? 53 : 0) : 0;
  if (lucky) {
    g.pos[p] = lucky;
    steps.push({ k: "jump", p, to: lucky, why: "first" });
  } else {
    move(g, p, sum, steps);
  }
  land(g, p, sum, steps);
  if (g.pos[p] === LAST) {
    g.winner = p;
    steps.push({ k: "win", p });
    return { g, steps };
  }
  // bump: someone already standing here goes back to where this roll began
  const other = g.pos.findIndex((q, i) => i !== p && q === g.pos[p] && g.pos[p] !== 0 && g.well[i] === 0);
  if (other >= 0 && from !== g.pos[p]) {
    g.pos[other] = from;
    steps.push({ k: "bump", p: other, by: p, to: from });
  }
  pass(g, steps);
  return { g, steps };
}

/** Walk `sum` squares forward; 63 stops the walk. */
function move(g: State, p: number, sum: number, steps: Step[]) {
  const to = Math.min(LAST, g.pos[p] + sum);
  steps.push({ k: "walk", p, to });
  g.pos[p] = to;
}

/** What the square does, until it stops doing things (geese can chain). */
function land(g: State, p: number, sum: number, steps: Step[]) {
  for (let guard = 0; guard < 24; guard++) {
    const sq = g.pos[p];
    if (sq === LAST || sq === 0) return;
    if (isGoose(sq)) {
      // a flight that reaches or passes 63 lands on 63 and wins
      const to = Math.min(LAST, sq + sum);
      g.pos[p] = to;
      steps.push({ k: "goose", p, to });
      continue;
    }
    switch (SPECIALS[sq]) {
      case "bridge":
        g.pos[p] = BRIDGE_TO;
        steps.push({ k: "jump", p, to: BRIDGE_TO, why: "bridge" });
        continue;
      case "inn":
        g.skip[p] = 1;
        steps.push({ k: "stay", p, why: "inn" });
        return;
      case "well":
        for (let i = 0; i < g.n; i++)
          if (i !== p && g.well[i] > 0) {
            g.well[i] = 0;
            steps.push({ k: "free", p: i });
          }
        g.well[p] = WELL_TURNS;
        steps.push({ k: "stay", p, why: "well" });
        return;
      case "maze":
        g.pos[p] = MAZE_TO;
        steps.push({ k: "jump", p, to: MAZE_TO, why: "maze" });
        return;
      case "tower":
        g.skip[p] = 2;
        steps.push({ k: "stay", p, why: "tower" });
        return;
      case "storm":
        g.pos[p] = STORM_TO;
        steps.push({ k: "jump", p, to: STORM_TO, why: "storm" });
        return;
      default:
        return;
    }
  }
}

/** Hands the turn on, playing out turns that are missed. */
function pass(g: State, steps: Step[]) {
  for (let guard = 0; guard < 40; guard++) {
    g.turn = (g.turn + 1) % g.n;
    const q = g.turn;
    if (g.well[q] > 0) {
      g.well[q]--;
      if (g.well[q] > 0) {
        steps.push({ k: "skip", p: q, why: "well" });
        continue;
      }
      steps.push({ k: "out", p: q });
      return;
    }
    if (g.skip[q] > 0) {
      g.skip[q]--;
      steps.push({ k: "skip", p: q, why: g.pos[q] === TOWER ? "tower" : "inn" });
      continue;
    }
    return;
  }
}

/** Two fair dice from a 0–1 random source. */
export function throwDice(rand: () => number): [number, number] {
  return [1 + Math.floor(rand() * 6), 1 + Math.floor(rand() * 6)];
}

/** Checks a state that came from elsewhere (the table, a saved game). */
export function validState(g: unknown): g is State {
  const s = g as State;
  return !!s && typeof s.n === "number" && Array.isArray(s.pos) && s.pos.length === s.n && Array.isArray(s.skip) && Array.isArray(s.well) && typeof s.turn === "number";
}
