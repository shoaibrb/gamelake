/**
 * Rooftop Rush looks: the runner, hoodie colours and shoe colours, bought with the coins you collect on runs.
 * Everything is kept in this browser (localStorage): the wallet, what you own, and what you're wearing.
 */
export type LookKind = "char" | "hoodie" | "shoes";
export type LookItem = { id: string; kind: LookKind; name: string; price: number; color: string; colors?: string[] };

export const LOOKS: LookItem[] = [
  // the runner you play (both free); `color` is the icon's backdrop
  { id: "c-boy", kind: "char", name: "Rio", price: 0, color: "#8b5cf6" },
  { id: "c-girl", kind: "char", name: "Nova", price: 0, color: "#ff5c8a" },
  { id: "h-lime", kind: "hoodie", name: "Lime", price: 0, color: "#c8f53b" },
  { id: "h-sky", kind: "hoodie", name: "Sky", price: 120, color: "#5bc8ff" },
  { id: "h-tangerine", kind: "hoodie", name: "Tangerine", price: 120, color: "#ff8a2c" },
  { id: "h-grape", kind: "hoodie", name: "Grape", price: 160, color: "#8b5cf6" },
  { id: "h-rose", kind: "hoodie", name: "Rose", price: 160, color: "#ff5c8a" },
  { id: "h-mint", kind: "hoodie", name: "Mint", price: 200, color: "#4be3b0" },
  { id: "h-snow", kind: "hoodie", name: "Snow", price: 250, color: "#f4f6f8" },
  { id: "h-ink", kind: "hoodie", name: "Ink", price: 300, color: "#23262d" },
  { id: "h-gold", kind: "hoodie", name: "Gold", price: 600, color: "#f2c230" },
  { id: "s-white", kind: "shoes", name: "Classic white", price: 0, color: "#f4f4f4" },
  { id: "s-black", kind: "shoes", name: "Black", price: 80, color: "#1c1d21" },
  { id: "s-red", kind: "shoes", name: "Red", price: 120, color: "#e23b30" },
  { id: "s-blue", kind: "shoes", name: "Blue", price: 120, color: "#2f6fe0" },
  { id: "s-neon", kind: "shoes", name: "Neon", price: 200, color: "#b6ff2e" },
  { id: "s-gold", kind: "shoes", name: "Gold", price: 450, color: "#f2c230" },
];

export type Look = { char: string; hoodie: string; shoes: string };
const K_WALLET = "gl-rooftop-coins", K_OWNED = "gl-rooftop-owned", K_LOOK = "gl-rooftop-look";
const DEFAULT: Look = { char: "c-boy", hoodie: "h-lime", shoes: "s-white" };

const read = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } };
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage off */ } };

// Trails were taken out of the shop (Shoaib, 17 Nov 2026): anyone who bought some gets those coins back, once
const TRAIL_PRICES: Record<string, number> = { "t-dust": 150, "t-sparks": 300, "t-bubbles": 300, "t-hearts": 350, "t-rainbow": 800 };
(() => {
  try {
    if (typeof localStorage === "undefined") return;
    const had = read<string[]>(K_OWNED, []), back = had.reduce((n, id) => n + (TRAIL_PRICES[id] ?? 0), 0);
    if (had.some((id) => id.startsWith("t-"))) write(K_OWNED, had.filter((id) => !id.startsWith("t-")));
    if (back > 0) write(K_WALLET, read<number>(K_WALLET, 0) + back);
    const lk = read<Record<string, unknown>>(K_LOOK, {});
    if ("trail" in lk) { delete lk.trail; write(K_LOOK, lk); }
  } catch { /* storage off */ }
})();

export const wallet = () => read<number>(K_WALLET, 0);
export const addCoins = (n: number) => { const w = wallet() + Math.max(0, Math.floor(n)); write(K_WALLET, w); return w; };
export const owned = () => new Set(read<string[]>(K_OWNED, []).concat(LOOKS.filter((l) => l.price === 0).map((l) => l.id)));
export const currentLook = (): Look => { const r = read<Partial<Look>>(K_LOOK, {}); return { char: r.char ?? DEFAULT.char, hoodie: r.hoodie ?? DEFAULT.hoodie, shoes: r.shoes ?? DEFAULT.shoes }; };
export const item = (id: string) => LOOKS.find((l) => l.id === id) ?? LOOKS[0];

/** Buy (if you can afford it and don't own it yet) and wear. Returns false if you can't afford it. */
export function buyOrWear(id: string): boolean {
  const it = item(id), have = owned();
  if (!have.has(id)) {
    const w = wallet();
    if (w < it.price) return false;
    write(K_WALLET, w - it.price);
    write(K_OWNED, [...have, id]);
  }
  write(K_LOOK, { ...currentLook(), [it.kind]: id });
  return true;
}
