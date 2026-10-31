/**
 * Sea battle on a 10 x 10 lake: each side hides five boats, then you take
 * turns firing. A hit (or sinking a boat) earns another shot.
 * Hop's three levels: Easy fires at random, Medium hunts around hits,
 * Hard also aims where boats are most likely to fit.
 */
export const N = 10;
export const FLEET = [5, 4, 3, 3, 2];

export type Boat = { r: number; c: number; len: number; vertical: boolean };
export type Board = { boats: Boat[]; shots: number[] }; // shots: cell indices (r * N + c)
export type Level = "easy" | "medium" | "hard";

export const cellsOf = (b: Boat) => Array.from({ length: b.len }, (_, k) => (b.r + (b.vertical ? k : 0)) * N + b.c + (b.vertical ? 0 : k));

function fits(boats: Boat[], b: Boat) {
  if (b.vertical ? b.r + b.len > N : b.c + b.len > N) return false;
  const taken = new Set<number>();
  // keep a one-cell gap around every boat so the fleet is easy to read
  for (const o of boats)
    for (const cell of cellsOf(o)) {
      const r = Math.floor(cell / N);
      const c = cell % N;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (r + dr >= 0 && r + dr < N && c + dc >= 0 && c + dc < N) taken.add((r + dr) * N + c + dc);
    }
  return cellsOf(b).every((x) => !taken.has(x));
}

export function randomFleet(rand: () => number = Math.random): Boat[] {
  for (;;) {
    const boats: Boat[] = [];
    let ok = true;
    for (const len of FLEET) {
      let placed = false;
      for (let t = 0; t < 200 && !placed; t++) {
        const vertical = rand() < 0.5;
        const b = { r: Math.floor(rand() * N), c: Math.floor(rand() * N), len, vertical };
        if (fits(boats, b)) {
          boats.push(b);
          placed = true;
        }
      }
      if (!placed) {
        ok = false;
        break;
      }
    }
    if (ok) return boats;
  }
}

/**
 * A fleet sent from elsewhere (an online player), checked against the same rules randomFleet follows:
 * one boat of each FLEET length, whole squares, inside the lake, not overlapping or touching. Returns a clean
 * copy, or null.
 */
export function validFleet(x: unknown): Boat[] | null {
  if (!Array.isArray(x) || x.length !== FLEET.length) return null;
  const boats: Boat[] = [];
  for (const b of x as Partial<Boat>[]) {
    const r = Number(b?.r);
    const c = Number(b?.c);
    const len = Number(b?.len);
    if (![r, c, len].every(Number.isInteger) || r < 0 || c < 0 || r >= N || c >= N) return null;
    const boat = { r, c, len, vertical: b?.vertical === true };
    if (!fits(boats, boat)) return null;
    boats.push(boat);
  }
  const want = [...FLEET].sort((a, b) => a - b).join();
  return boats.map((b) => b.len).sort((a, b) => a - b).join() === want ? boats : null;
}

export const boatAt = (board: Board, cell: number) => board.boats.findIndex((b) => cellsOf(b).includes(cell));
export const isSunk = (board: Board, i: number) => cellsOf(board.boats[i]).every((x) => board.shots.includes(x));
export const allSunk = (board: Board) => board.boats.every((_, i) => isSunk(board, i));

export type ShotResult = "miss" | "hit" | "sunk";

export function fire(board: Board, cell: number): { board: Board; result: ShotResult; boat: number } {
  const next = { ...board, shots: [...board.shots, cell] };
  const i = boatAt(next, cell);
  if (i < 0) return { board: next, result: "miss", boat: -1 };
  return { board: next, result: isSunk(next, i) ? "sunk" : "hit", boat: i };
}

/** Cells next to sunk boats can't hold a boat (boats never touch), so they're not worth shooting. */
function knownEmpty(board: Board): Set<number> {
  const out = new Set<number>();
  board.boats.forEach((b, i) => {
    if (!isSunk(board, i)) return;
    for (const cell of cellsOf(b)) {
      const r = Math.floor(cell / N);
      const c = cell % N;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (r + dr >= 0 && r + dr < N && c + dc >= 0 && c + dc < N) out.add((r + dr) * N + c + dc);
    }
  });
  return out;
}

/** Hop picks a cell to fire at on the player's board. */
export function aim(board: Board, level: Level, rand: () => number = Math.random): number {
  const shot = new Set(board.shots);
  const empty = level === "easy" ? new Set<number>() : knownEmpty(board);
  const open = [...Array(N * N).keys()].filter((x) => !shot.has(x) && !empty.has(x));

  // hits on boats that are still afloat
  const live = board.shots.filter((x) => {
    const i = boatAt(board, x);
    return i >= 0 && !isSunk(board, i);
  });

  if (live.length) {
    // target mode: extend a line of hits, or try around a single hit
    const cand = new Map<number, number>();
    const add = (r: number, c: number, w: number) => {
      if (r < 0 || r >= N || c < 0 || c >= N) return;
      const x = r * N + c;
      if (shot.has(x) || empty.has(x)) return;
      cand.set(x, (cand.get(x) ?? 0) + w);
    };
    for (const h of live) {
      const r = Math.floor(h / N);
      const c = h % N;
      const hor = live.includes(h - 1) || live.includes(h + 1);
      const ver = live.includes(h - N) || live.includes(h + N);
      if (hor || !ver) {
        add(r, c - 1, hor ? 3 : 1);
        add(r, c + 1, hor ? 3 : 1);
      }
      if (ver || !hor) {
        add(r - 1, c, ver ? 3 : 1);
        add(r + 1, c, ver ? 3 : 1);
      }
    }
    if (cand.size) {
      const best = Math.max(...cand.values());
      const top = [...cand.entries()].filter(([, w]) => w === best).map(([x]) => x);
      return top[Math.floor(rand() * top.length)];
    }
  }

  if (level === "easy") return open[Math.floor(rand() * open.length)];

  if (level === "medium") {
    // hunt on a checkerboard: every boat covers at least one dark square
    const dark = open.filter((x) => (Math.floor(x / N) + (x % N)) % 2 === 0);
    const pool = dark.length ? dark : open;
    return pool[Math.floor(rand() * pool.length)];
  }

  // hard: count how many ways each remaining boat could lie across each open cell
  const afloat = board.boats.filter((_, i) => !isSunk(board, i)).map((b) => b.len);
  const heat = new Array(N * N).fill(0);
  const blocked = (x: number) => shot.has(x) || empty.has(x);
  for (const len of afloat) {
    for (let r = 0; r < N; r++)
      for (let c = 0; c < N; c++)
        for (const vertical of [false, true]) {
          const cells = cellsOf({ r, c, len, vertical });
          if (vertical ? r + len > N : c + len > N) continue;
          if (cells.some(blocked)) continue;
          for (const x of cells) heat[x]++;
        }
  }
  let best = -1;
  let picks: number[] = [];
  for (const x of open) {
    if (heat[x] > best) {
      best = heat[x];
      picks = [x];
    } else if (heat[x] === best) picks.push(x);
  }
  return picks[Math.floor(rand() * picks.length)];
}
