/**
 * Two Truths and a Lie: each player writes three statements about themself, two true and one a lie; the others
 * guess which is the lie. Catching it scores TT_CATCH for the guesser; every player fooled scores TT_FOOL for the
 * teller. Shared by the page (same phone) and the online table (tables/src/plugins/twotruths.ts).
 */

export const TT_CATCH = 10;
export const TT_FOOL = 10;
export const LINE_MAX = 90;
/** How many times each player tells (the game's length). */
export const TELLS = [1, 2, 3] as const;
export const PACKS = ["tt_us", "tt_know", "tt_child", "tt_travel", "tt_party"] as const;
export type Pack = (typeof PACKS)[number];
/** Hops' own statements when he fills a seat online: indices into the client's `hopsLines` (12 per language). */
export const HOPS_LINES = 12;

/** A statement: the player's text, or one of Hops' lines (by index, so each screen shows it in its own language). */
export type Line = string | { h: number };
export type Tale = { lines: [Line, Line, Line]; lie: 0 | 1 | 2 };

/** A statement as sent by a browser: one line, trimmed, at most LINE_MAX characters. */
export function cleanLine(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const s = raw.replace(/\s+/g, " ").trim().slice(0, LINE_MAX);
  return s.length ? s : null;
}

/** A whole tale as sent by a browser, or null when it isn't three lines and a lie. */
export function cleanTale(raw: unknown): Tale | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as { lines?: unknown; lie?: unknown };
  if (!Array.isArray(r.lines) || r.lines.length !== 3) return null;
  const lines = r.lines.map((l): Line | null => {
    if (l && typeof l === "object" && Number.isInteger((l as { h?: unknown }).h) && (l as { h: number }).h >= 0 && (l as { h: number }).h < HOPS_LINES) return { h: (l as { h: number }).h };
    return cleanLine(l);
  });
  if (lines.some((l) => !l)) return null;
  const lie = r.lie;
  if (lie !== 0 && lie !== 1 && lie !== 2) return null;
  return { lines: lines as [Line, Line, Line], lie };
}

/** Hops' tale: three of his lines, a random one the lie. */
export function hopsTale(rand: () => number): Tale {
  const ids: number[] = [];
  while (ids.length < 3) {
    const k = Math.floor(rand() * HOPS_LINES);
    if (!ids.includes(k)) ids.push(k);
  }
  return { lines: [{ h: ids[0] }, { h: ids[1] }, { h: ids[2] }], lie: Math.floor(rand() * 3) as 0 | 1 | 2 };
}

/** Points for one tale: each guesser's gain and the teller's (guesses[k] null = no guess / the teller). */
export function scoreTale(lie: number, teller: number, guesses: (number | null)[]): number[] {
  const out = guesses.map(() => 0);
  guesses.forEach((g, k) => {
    if (k === teller || g === null) return;
    if (g === lie) out[k] += TT_CATCH;
    else out[teller] += TT_FOOL;
  });
  return out;
}

/** Who caught the most lies and who fooled the most people, from every turn's tale and guesses. */
export function awards(turns: { teller: number; lie: number; guesses: (number | null)[] }[], n: number) {
  const caught = new Array(n).fill(0);
  const fooled = new Array(n).fill(0);
  for (const t of turns)
    t.guesses.forEach((g, k) => {
      if (k === t.teller || g === null) return;
      if (g === t.lie) caught[k]++;
      else fooled[t.teller]++;
    });
  const top = (a: number[]) => a.reduce((b, v, k) => (v > a[b] ? k : b), 0);
  return { detector: top(caught), caught, poker: top(fooled), fooled };
}
