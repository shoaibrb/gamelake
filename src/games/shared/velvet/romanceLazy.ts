/** The Velvet band's code (romance.ts), fetched on demand and shared by every caller so it downloads once. */
type Romance = typeof import("./romance");
let mod: Romance | null = null;
let loading: Promise<Romance> | null = null;
export const romanceNow = (): Romance | null => mod;
export const loadRomance = (): Promise<Romance> => (loading ??= import("./romance").then((m) => (mod = m)));
