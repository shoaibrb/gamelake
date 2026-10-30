/**
 * 2048: slide all tiles one way; equal neighbours merge into one tile of
 * double the value. A new 2 (or sometimes a 4) appears after each move.
 */
import { mulberry32 } from "../cards/cards";

export type Dir = "up" | "down" | "left" | "right";
export type Tile = { id: number; v: number; r: number; c: number; merged?: boolean; fresh?: boolean };
export type State = { n: number; tiles: Tile[]; score: number; nextId: number; seed: number; spawns: number };

/** Deterministic spawns: the k-th new tile depends only on the seed and k (so the Daily is fair). */
function spawn(s: State): State {
  const free: [number, number][] = [];
  for (let r = 0; r < s.n; r++) for (let c = 0; c < s.n; c++) if (!s.tiles.some((t) => t.r === r && t.c === c)) free.push([r, c]);
  if (!free.length) return s;
  const rand = mulberry32(s.seed * 7919 + s.spawns * 104729);
  const [r, c] = free[Math.floor(rand() * free.length)];
  const v = rand() < 0.9 ? 2 : 4;
  return { ...s, tiles: [...s.tiles, { id: s.nextId, v, r, c, fresh: true }], nextId: s.nextId + 1, spawns: s.spawns + 1 };
}

export function start(n: number, seed: number): State {
  return spawn(spawn({ n, tiles: [], score: 0, nextId: 1, seed, spawns: 0 }));
}

export function move(s: State, dir: Dir): { s: State; moved: boolean; gained: number; best: number } {
  const n = s.n;
  const grid: (Tile | null)[][] = Array.from({ length: n }, () => Array(n).fill(null));
  for (const t of s.tiles) grid[t.r][t.c] = { ...t, merged: false, fresh: false };
  const out: Tile[] = [];
  let moved = false;
  let gained = 0;
  let best = 0;
  for (let line = 0; line < n; line++) {
    // cells of this line, in the order tiles travel toward
    const cells: [number, number][] = [];
    for (let k = 0; k < n; k++) {
      if (dir === "left") cells.push([line, k]);
      if (dir === "right") cells.push([line, n - 1 - k]);
      if (dir === "up") cells.push([k, line]);
      if (dir === "down") cells.push([n - 1 - k, line]);
    }
    const items = cells.map(([r, c]) => grid[r][c]).filter(Boolean) as Tile[];
    let pos = 0;
    for (let i = 0; i < items.length; i++) {
      const a = items[i];
      const b = items[i + 1];
      const [r, c] = cells[pos];
      if (b && b.v === a.v) {
        const v = a.v * 2;
        // the merged tile keeps the id of the one that moved the least, the other slides in and vanishes
        out.push({ id: a.id, v, r, c, merged: true });
        out.push({ id: b.id, v: b.v, r, c, merged: false, fresh: false, ...{ gone: true } } as Tile);
        gained += v;
        best = Math.max(best, v);
        if (a.r !== r || a.c !== c || true) moved = true;
        i++;
      } else {
        if (a.r !== r || a.c !== c) moved = true;
        out.push({ ...a, r, c });
      }
      pos++;
    }
  }
  if (!moved) return { s, moved: false, gained: 0, best: 0 };
  const next: State = { ...s, tiles: out, score: s.score + gained };
  return { s: next, moved: true, gained, best };
}

/** Drop tiles that merged away (kept for one frame so they can animate into place) and add a new tile. */
export function settle(s: State): State {
  return spawn({ ...s, tiles: s.tiles.filter((t) => !(t as Tile & { gone?: boolean }).gone) });
}

export const maxTile = (s: State) => s.tiles.reduce((m, t) => Math.max(m, t.v), 0);

export function canMove(s: State): boolean {
  if (s.tiles.length < s.n * s.n) return true;
  const at = new Map(s.tiles.map((t) => [`${t.r},${t.c}`, t.v]));
  for (const t of s.tiles) {
    if (at.get(`${t.r + 1},${t.c}`) === t.v || at.get(`${t.r},${t.c + 1}`) === t.v) return true;
  }
  return false;
}
