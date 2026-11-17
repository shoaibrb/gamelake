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
