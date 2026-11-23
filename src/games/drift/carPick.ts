/**
 * The garage: the three car bodies and the paints a driver can pick. A pick is one small number
 * (body × 8 + paint), saved as `gl-drift-car` and sent to online tables so everyone sees your car.
 */
/** Car body styles (defined here, not in car.ts, so the tables Worker can use the picks without the three.js car). */
export type Body = "gt" | "hatch" | "muscle";

export const CAR_BODIES: Body[] = ["gt", "hatch", "muscle"];
export const CAR_PAINTS = [0xff2d6f, 0x3ef0ff, 0xffc21a, 0x9b6bff, 0xf2f2f2, 0x22c58b, 0xff7a1a, 0x1e6bff];
export type CarPick = { b: number; p: number };
export const DEFAULT_PICK: CarPick = { b: 0, p: 0 };

export const packPick = (c: CarPick) => c.b * 8 + c.p;
export function unpackPick(v: unknown): CarPick | null {
  if (typeof v !== "number" || !Number.isInteger(v) || v < 0 || v >= CAR_BODIES.length * 8) return null;
  return { b: Math.floor(v / 8), p: v % 8 };
}
/** A seat's car until its driver picks one (a mix of bodies and colours). */
export const seatPick = (k: number): CarPick => ({ b: k % 3, p: (k + 1) % 8 });

/**
 * No two cars in a race share a colour (Shoaib, 23 Nov 2026): the people keep the paint they picked, and every bot
 * takes one nobody else has, keeping its own when it's still free (so bots don't change colour when someone else
 * picks). Eight paints for at most eight cars, so there is always one left. Used by the table and the page alike.
 */
export function freePaints(picks: CarPick[], people: boolean[]): CarPick[] {
  const taken = new Set<number>();
  picks.forEach((pk, k) => people[k] && taken.add(pk.p));
  const out = picks.map((pk) => ({ ...pk }));
  // bots in seat order: keep the own paint if free, else the first free one
  out.forEach((pk, k) => {
    if (people[k]) return;
    if (taken.has(pk.p)) pk.p = CAR_PAINTS.findIndex((_, i) => !taken.has(i));
    if (pk.p < 0) pk.p = 0;
    taken.add(pk.p);
  });
  return out;
}

export const lookOf = (c: CarPick) => ({
  body: CAR_BODIES[c.b],
  paint: CAR_PAINTS[c.p],
  accent: c.b === 0 && c.p !== 4 ? 0xffffff : undefined,
  caliper: c.p === 2 ? 0xff2d6f : 0xffc21a,
});

/** The browser's storage (absent on the tables Worker, which also builds this file). */
const store = () => (globalThis as { localStorage?: { getItem(k: string): string | null; setItem(k: string, v: string): void } }).localStorage;

export function loadPick(): CarPick {
  try {
    return unpackPick(Number(store()?.getItem("gl-drift-car"))) ?? DEFAULT_PICK;
  } catch {
    return DEFAULT_PICK;
  }
}
export function savePick(c: CarPick) {
  try {
    store()?.setItem("gl-drift-car", String(packPick(c)));
  } catch {
    /* private mode */
  }
}
