/**
 * Sea battle on a 10 x 10 lake: each side hides five boats, then you take
 * turns firing. A hit (or sinking a boat) earns another shot.
 * Hops' three levels: Easy fires at random, Medium hunts around hits,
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

/** Boat `i` moved to `b`: still inside the waters and clear of every other boat (the placement screen's drag and turn). */
export const fitsAt = (boats: Boat[], i: number, b: Boat) => fits(boats.filter((_, k) => k !== i), b);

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

/** Hops picks a cell to fire at on the player's board. */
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

// ---- "Teach me" ---------------------------------------------------------------------------------

/** Which idea a "Teach me" lesson is about. */
export type LessonKind = "finish" | "line" | "lineEnd" | "gap" | "checker" | "biggest";

/**
 * One "Teach me" step on the enemy lake: the square to fire at, the hits that explain it (`src`),
 * squares to show with it (`spots`: the checkerboard, the room for the biggest boat, or the water next
 * to a sunk boat) and the length of the biggest boat still afloat.
 */
export type Lesson = { kind: LessonKind; cell: number; src: number[]; spots: number[]; len: number };

/**
 * Teach the next shot on `board` (the lake you're firing at) using only what a player can see:
 * the shots, which were hits, and the boats already sunk. Never peeks at a hidden boat.
 */
export function teach(board: Board): Lesson | null {
  const shot = new Set(board.shots);
  const sunkCells = new Set<number>();
  board.boats.forEach((b, i) => {
    if (isSunk(board, i)) for (const x of cellsOf(b)) sunkCells.add(x);
  });
  const afloat = board.boats.filter((_, i) => !isSunk(board, i)).map((b) => b.len);
  if (!afloat.length) return null;
  const biggest = Math.max(...afloat);
  const smallest = Math.min(...afloat);
  const empty = knownEmpty(board);
  const blocked = (x: number) => shot.has(x) || empty.has(x);
  const live = board.shots.filter((x) => boatAt(board, x) >= 0 && !sunkCells.has(x));
  const liveSet = new Set(live);
  const rc = (x: number) => [Math.floor(x / N), x % N];
  const inLake = (r: number, c: number) => r >= 0 && r < N && c >= 0 && c < N;

  /** Ways an afloat boat could lie over `must` (all of them), with every other square open or a live hit. */
  const ways = (must: number[], lens: number[] = afloat) => {
    let n = 0;
    for (const len of lens)
      for (const vertical of [false, true])
        for (let r = 0; r < N; r++)
          for (let c = 0; c < N; c++) {
            if (vertical ? r + len > N : c + len > N) continue;
            const cells = cellsOf({ r, c, len, vertical });
            if (!must.every((m) => cells.includes(m))) continue;
            if (cells.some((x) => blocked(x) && !liveSet.has(x))) continue;
            n++;
          }
    return n;
  };

  if (live.length) {
    // group touching hits (boats never touch, so each group is one boat) and chase the biggest group
    const seen = new Set<number>();
    let group: number[] = [];
    for (const h of live) {
      if (seen.has(h)) continue;
      const g: number[] = [];
      const stack = [h];
      seen.add(h);
      while (stack.length) {
        const x = stack.pop()!;
        g.push(x);
        const [r, c] = rc(x);
        for (const [dr, dc] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
          const y = (r + dr) * N + c + dc;
          if (inLake(r + dr, c + dc) && liveSet.has(y) && !seen.has(y)) {
            seen.add(y);
            stack.push(y);
          }
        }
      }
      if (g.length > group.length) group = g;
    }
    group.sort((a, b) => a - b);
    if (group.length >= 2) {
      const vertical = group[1] - group[0] === N;
      const [r0, c0] = rc(group[0]);
      const [r1, c1] = rc(group[group.length - 1]);
      const ends = vertical
        ? [[r0 - 1, c0], [r1 + 1, c1]]
        : [[r0, c0 - 1], [r1, c1 + 1]];
      const open = ends.filter(([r, c]) => inLake(r, c) && !blocked(r * N + c)).map(([r, c]) => r * N + c);
      if (open.length) {
        const cell = open.length === 2 && ways([...group, open[1]]) > ways([...group, open[0]]) ? open[1] : open[0];
        return { kind: open.length === 1 ? "lineEnd" : "line", cell, src: group, spots: [], len: biggest };
      }
    }
    // a single hit: the rest of the boat is in one of the four squares next to it
    const h = group[0];
    const [r, c] = rc(h);
    const around = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]
      .filter(([rr, cc]) => inLake(rr, cc) && !blocked(rr * N + cc))
      .map(([rr, cc]) => rr * N + cc);
    if (around.length) {
      let cell = around[0];
      for (const x of around) if (ways([h, x]) > ways([h, cell])) cell = x;
      return { kind: "finish", cell, src: group, spots: around.filter((x) => x !== cell), len: biggest };
    }
  }

  // hunting: every boat covers at least `smallest` squares in a row, so a grid of every `smallest`-th
  // square can't miss one. With the 2-boat still afloat that's the checkerboard.
  const open = [...Array(N * N).keys()].filter((x) => !blocked(x));
  const step = Math.max(2, smallest);
  const lattice = (x: number) => {
    const [r, c] = rc(x);
    return (r + c) % step === 0;
  };
  const pool = open.filter(lattice).length ? open.filter(lattice) : open;
  const heatBig = (x: number) => ways([x], [biggest]);
  let best = pool[0];
  for (const x of pool) {
    const d = heatBig(x) - heatBig(best);
    if (d > 0 || (d === 0 && ways([x]) > ways([best]))) best = x;
  }

  // just sank a boat: point out the water around it that can't hold anything
  const lastShot = board.shots[board.shots.length - 1];
  if (lastShot !== undefined && sunkCells.has(lastShot)) {
    const i = boatAt(board, lastShot);
    const ring = [...empty].filter((x) => !shot.has(x) && !cellsOf(board.boats[i]).includes(x));
    const near = new Set<number>();
    for (const x of cellsOf(board.boats[i])) {
      const [r, c] = rc(x);
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (inLake(r + dr, c + dc)) near.add((r + dr) * N + c + dc);
    }
    const spots = ring.filter((x) => near.has(x));
    if (spots.length) return { kind: "gap", cell: best, src: [], spots, len: biggest };
  }

  // early on, the checkerboard is the lesson; later, where the biggest boat still fits
  const hits = board.shots.filter((x) => boatAt(board, x) >= 0).length;
  if (board.shots.length < 14 && hits === 0 && step === 2) {
    return { kind: "checker", cell: best, src: [], spots: pool.filter((x) => x !== best), len: biggest };
  }
  // show one way the biggest boat fits over the target
  let room: number[] = [];
  for (const vertical of [false, true])
    for (let k = 0; k < biggest && !room.length; k++) {
      const [r, c] = rc(best);
      const b = { r: vertical ? r - k : r, c: vertical ? c : c - k, len: biggest, vertical };
      if (b.r < 0 || b.c < 0 || (vertical ? b.r + biggest > N : b.c + biggest > N)) continue;
      const cells = cellsOf(b);
      if (cells.every((x) => !blocked(x))) room = cells.filter((x) => x !== best);
    }
  return { kind: "biggest", cell: best, src: [], spots: room, len: biggest };
}
