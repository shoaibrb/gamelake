// Hops' advice (Teach me) and the bots' brain: where a tower would cover the most road, which tower is worth upgrading.
// Reads only what the player can see (the map, the towers, the next wave's list): never anything hidden.
import { MAPS } from "./maps";
import { TOWERS, built, cellKey, centre, wavesFor, type State, type TowerKind } from "./engine";

/** Road points a tower on this hex would see, per lane. */
export function coverage(s: State, col: number, row: number, range = 2.6): number[] {
  const [x, y] = centre(col, row);
  const r = range * (built(s.map).hill.has(cellKey(col, row)) ? 1.2 : 1);
  return built(s.map).lanes.map((l) => l.pts.filter(([px, py]) => Math.hypot(px - x, py - y) <= r).length);
}

/** How much road every lane already has under fire. */
function laneCover(s: State) {
  const n = built(s.map).lanes.map(() => 0);
  for (const t of s.towers) if (t.kind !== "knights") coverage(s, t.col, t.row).forEach((v, i) => (n[i] += v));
  return n;
}

/** The best free hex for a new tower: most road in reach, lanes with little cover first. */
export function bestSpot(s: State): { col: number; row: number } | null {
  const b = built(s.map);
  const have = laneCover(s);
  let best: { col: number; row: number } | null = null;
  let bg = 0;
  for (const k of b.build) {
    const col = k % 64, row = Math.floor(k / 64);
    if (s.towers.some((t) => t.col === col && t.row === row)) continue;
    const g = coverage(s, col, row).reduce((a, n, i) => a + n / (1 + have[i] * 0.25), 0);
    if (g > bg) {
      bg = g;
      best = { col, row };
    }
  }
  return best;
}

/** Which tower fits the next wave: necromancers want magic, shield bearers stones or magic, crowds stones. */
export function kindFor(s: State): TowerKind {
  const def = MAPS[s.map];
  const next = wavesFor(def)[Math.min(def.waves - 1, s.wave)] ?? [];
  const count = (k: string) => next.filter((g) => g.kind === k).reduce((a, g) => a + g.n, 0);
  const have = (k: TowerKind) => s.towers.filter((t) => t.kind === k).length;
  if (have("archer") === 0) return "archer";
  if (count("mage") > 0 && have("mage") === 0) return "mage";
  if (count("warrior") >= 3 && have("catapult") <= have("mage")) return "catapult";
  if (have("knights") === 0 && s.towers.length >= 2) return "knights";
  const order: TowerKind[] = ["archer", "catapult", "mage", "archer", "knights"];
  return order[s.towers.length % order.length];
}

export type Advice =
  | { k: "build"; col: number; row: number; kind: TowerKind }
  | { k: "up"; id: number; kind: TowerKind }
  | { k: "send" }
  | { k: "wait" };

/** Damage a second a tower deals at a level (knights: their blows and the time they hold the road). */
const dps = (k: TowerKind, lvl: number) => {
  const l = TOWERS[k][lvl];
  return k === "knights" ? l.dmg * 3 + (l.men ?? 2) * 6 : l.dmg * l.rate * (l.splash ? 2.2 : 1);
};

/** The best thing to spend gold on now: a new tower or an upgrade, by the damage it adds on the road per coin. */
export function advise(s: State): Advice {
  const lanes = built(s.map).lanes.length;
  const have = laneCover(s);
  const kind = kindFor(s);
  const spot = bestSpot(s);
  let best: Advice | null = null;
  let bv = 0;
  if (spot && s.gold >= TOWERS[kind][0].cost) {
    const gain = coverage(s, spot.col, spot.row).reduce((a2, n, i) => a2 + n / (1 + have[i] * 0.12), 0);
    // the first towers on a road count double: an uncovered road is how castles fall
    const empty = coverage(s, spot.col, spot.row).some((n, i) => n > 0 && have[i] === 0) ? 2 : 1;
    bv = (gain * dps(kind, 0) * empty) / TOWERS[kind][0].cost;
    best = { k: "build", ...spot, kind };
    // every road gets a tower before anything is upgraded
    if (s.towers.length <= lanes) return best;
  }
  for (const t of s.towers) {
    if (t.lvl >= 2 || s.gold < TOWERS[t.kind][t.lvl + 1].cost) continue;
    const c = coverage(s, t.col, t.row).reduce((a2, b) => a2 + b, 0);
    const v = (c * (dps(t.kind, t.lvl + 1) - dps(t.kind, t.lvl)) * 1.15) / TOWERS[t.kind][t.lvl + 1].cost;
    if (v > bv) {
      bv = v;
      best = { k: "up", id: t.id, kind: t.kind };
    }
  }
  if (best && (s.towers.length > lanes || best.k === "build")) return best;
  if (s.enemies.length === 0 && s.queue.length === 0 && s.wave < MAPS[s.map].waves && s.towers.length > 0) return { k: "send" };
  return { k: "wait" };
}
