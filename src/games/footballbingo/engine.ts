/**
 * Football Bingo: an album page of 16 slots (clubs, countries, a league, positions, a decade, two trophies) and a pack of
 * 24 player stickers. Each sticker is called for 7 seconds: put him on a slot he fits before the clock runs out. A wrong
 * slot tears a life (3 lives); too slow and he goes back to the bottom of the pack (once; the second time he's gone).
 * Two swaps send a sticker back at once. Fill the page to win. Pure and deterministic, shared with the online table
 * (tables/src/plugins/footballbingo.ts).
 *
 * The players are Guess the Footballer's list (Wikidata, CC0); `feats.json` adds the World Cup / Champions League bits
 * from Football Grid's list (SOURCE.txt in public/footballbingo/). The page and the pack come only from the seed (the
 * day or a match's seed): nothing reads how anyone has played (fair-play rule). Every slot gets a well-known player of
 * its own in the pack, so a page can always be filled.
 */

/** [name, birth year, country index, club index, position 0 GK 1 DF 2 MF 3 FW, shirt, earlier clubs, fame] */
export type Row = [string, number, number, number, number, number, number[], number];
export type Db = { v: number; leagues: string[]; clubs: [string, number][]; countries: string[]; conf: number[]; p: Row[] };
/** feat bits per player of `Db.p`: 1 World Cup, 2 Champions League; -1 = unknown (never dealt). */
export type Feats = { v: number; f: number[] };
export type Pre = { db: Db; feats: number[]; pool: number[] };

/** A slot key: c<club> n<country> l<league> p<position> d<decade start> f<feat bit>. */
export type Key = string;
export type Kind = "c" | "n" | "l" | "p" | "d" | "f";

export const SLOTS = 16;
export const DECK = 24;
export const LIVES = 3;
export const SWAPS = 2;
export const CALL_MS = 7000;
export const DAILY_FROM = "2026-11-29";
/** Stickers come from this many of the best-known players (with known trophies). */
export const POOL = 700;
/** The page's mix, as in the approved album: 6 clubs, 4 countries, a league, 2 positions, a decade, 2 trophies. */
const MIX: [Kind, number][] = [["c", 6], ["n", 4], ["l", 1], ["p", 2], ["d", 1], ["f", 2]];

export function prepare(db: Db, feats: Feats): Pre {
  const order = db.p.map((_, i) => i).sort((a, b) => db.p[b][7] - db.p[a][7] || a - b);
  return { db, feats: feats.f, pool: order.filter((i) => (feats.f[i] ?? -1) >= 0).slice(0, POOL) };
}

export const kindOf = (k: Key) => k[0] as Kind;
const num = (k: Key) => +k.slice(1);

/** Does player p fit slot k? A club counts if he plays there now or did before (among the clubs of the list); a league
 *  is where he plays now. */
export function fits(pre: Pre, p: number, k: Key): boolean {
  const r = pre.db.p[p];
  if (!r) return false;
  const i = num(k);
  switch (kindOf(k)) {
    case "c":
      return r[3] === i || r[6].includes(i);
    case "n":
      return r[2] === i;
    case "l":
      return pre.db.clubs[r[3]][1] === i;
    case "p":
      return r[4] === i;
    case "d":
      return r[1] >= i && r[1] < i + 10;
    case "f":
      return ((pre.feats[p] ?? 0) & i) !== 0;
  }
  return false;
}

// ---------- seeds

export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
export function rng(seed: number) {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const dayNo = (day: string) => Math.round((Date.parse(day + "T00:00:00Z") - Date.parse(DAILY_FROM + "T00:00:00Z")) / 864e5);
export const dailySeed = (day: string) => hash("fbingo-daily-" + Math.max(0, dayNo(day)));

// ---------- dealing a page and its pack

export type Deal = { slots: Key[]; deck: number[] };

/** A page and its pack from a seed. Every slot has its own player in the pack (the best known who fits it and no slot
 *  dealt so far), then 8 more stickers who fit at least one slot; then the pack is shuffled. */
export function deal(pre: Pre, seed: number): Deal {
  const r = rng(seed);
  const pick = <T,>(a: T[]) => a[Math.floor(r() * a.length)];
  const top = pre.pool.slice(0, 420);
  const counts = (k: Key) => top.reduce((n, p) => n + (fits(pre, p, k) ? 1 : 0), 0);
  for (let tries = 0; tries < 60; tries++) {
    const slots: Key[] = [];
    const used = new Set<string>();
    const add = (k: Key) => {
      if (used.has(k) || counts(k) < (k[0] === "c" ? 12 : 3)) return false;
      used.add(k);
      slots.push(k);
      return true;
    };
    for (const [kind, n] of MIX) {
      let got = 0, guard = 0;
      while (got < n && guard++ < 200) {
        const p = pick(top.slice(0, 260));
        const row = pre.db.p[p];
        const k: Key =
          kind === "c" ? "c" + (r() < 0.75 ? row[3] : row[6].length ? pick(row[6]) : row[3]) :
          kind === "n" ? "n" + row[2] :
          kind === "l" ? "l" + Math.floor(r() * pre.db.leagues.length) :
          kind === "p" ? "p" + Math.floor(r() * 4) :
          kind === "d" ? "d" + pick([1980, 1990, 2000]) :
          "f" + pick([1, 2]);
        if (add(k)) got++;
      }
    }
    if (slots.length !== SLOTS) continue;
    // one player of his own for each slot, rarest slots first
    const own = new Map<Key, number>();
    const taken = new Set<number>();
    const order = slots.slice().sort((a, b) => counts(a) - counts(b));
    let ok = true;
    for (const k of order) {
      const c = top.filter((p) => !taken.has(p) && fits(pre, p, k));
      if (!c.length) {
        ok = false;
        break;
      }
      const p = c[Math.floor(Math.pow(r(), 1.8) * Math.min(c.length, 40))];
      own.set(k, p);
      taken.add(p);
    }
    if (!ok) continue;
    const extra = pre.pool.filter((p) => !taken.has(p) && slots.some((k) => fits(pre, p, k)));
    while (taken.size < DECK && extra.length) {
      const j = Math.floor(Math.pow(r(), 1.5) * Math.min(extra.length, 200));
      taken.add(extra.splice(j, 1)[0]);
    }
    const deck = [...taken];
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    // the page in a shuffled order too (not grouped by kind)
    for (let i = slots.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [slots[i], slots[j]] = [slots[j], slots[i]];
    }
    return { slots, deck };
  }
  throw new Error("no page");
}

// ---------- a run

/** queue = the pack still to come (the current sticker is queue[0]); back = stickers already sent back once. */
export type Run = {
  slots: Key[];
  /** the player stuck on each slot, -1 = empty */
  got: number[];
  queue: number[];
  back: number[];
  lives: number;
  swaps: number;
  streak: number;
  best: number;
  score: number;
  /** stickers in the pack at the start */
  total: number;
  done: boolean;
  won: boolean;
};
export const newRun = (d: Deal): Run => ({
  slots: d.slots, got: d.slots.map(() => -1), queue: d.deck.slice(), back: [], lives: LIVES, swaps: SWAPS, streak: 0,
  best: 0, score: 0, total: d.deck.length, done: false, won: false,
});
export const current = (r: Run) => (r.done ? -1 : (r.queue[0] ?? -1));
/** Stickers called so far (a sticker that comes back doesn't count again). */
export const calledOf = (r: Run) => r.total - r.queue.slice(r.done ? 0 : 1).filter((p) => !r.back.includes(p)).length;
export const filled = (r: Run) => r.got.filter((p) => p >= 0).length;
export const multOf = (streak: number) => Math.min(5, 1 + Math.floor(streak / 2));
/** Can the current sticker go anywhere still open? */
export const anyFit = (pre: Pre, r: Run) => r.slots.some((k, i) => r.got[i] < 0 && fits(pre, current(r), k));

export type Step = { k: "put"; s: number } | { k: "swap" } | { k: "late" };
export type Out = { run: Run; ok?: boolean; tore?: boolean; gone?: boolean };

/** Ends the run when the page is full, the lives are gone or the pack is empty. */
function settle(r: Run): Run {
  if (r.got.every((p) => p >= 0)) return { ...r, done: true, won: true, score: r.score + r.lives * 300 };
  if (r.lives <= 0 || !r.queue.length) return { ...r, done: true, won: false };
  return r;
}
/** The sticker leaves the hand: to the bottom once, the second time out of the pack. */
function sendBack(r: Run): { run: Run; gone: boolean } {
  const p = r.queue[0];
  const rest = r.queue.slice(1);
  const gone = r.back.includes(p);
  const queue = gone ? rest : [...rest, p];
  return { run: { ...r, queue, back: gone ? r.back : [...r.back, p] }, gone };
}
export function step(pre: Pre, r: Run, a: Step): Out | null {
  if (r.done) return null;
  const p = r.queue[0];
  if (p === undefined) return null;
  if (a.k === "put") {
    const s = a.s;
    if (!Number.isInteger(s) || s < 0 || s >= r.slots.length || r.got[s] >= 0) return null;
    if (!fits(pre, p, r.slots[s])) {
      return { run: settle({ ...r, lives: r.lives - 1, streak: 0 }), tore: true };
    }
    const got = r.got.slice();
    got[s] = p;
    const streak = r.streak + 1;
    const rest = r.queue.slice(1);
    const next: Run = {
      ...r, got, queue: rest, streak, best: Math.max(r.best, streak), score: r.score + 100 * multOf(streak),
    };
    return { run: settle(next), ok: true };
  }
  if (a.k === "swap") {
    if (r.swaps <= 0) return null;
    const b = sendBack({ ...r, swaps: r.swaps - 1 });
    return { run: settle(b.run), gone: b.gone };
  }
  // too slow: the streak breaks
  const b = sendBack({ ...r, streak: 0 });
  return { run: settle(b.run), gone: b.gone };
}

/** Replays a run from its steps (the table does this). */
export function replay(pre: Pre, d: Deal, steps: Step[]): Run {
  let r = newRun(d);
  for (const a of steps) r = step(pre, r, a)?.run ?? r;
  return r;
}

// ---------- the opponent's brain (a rival who looks like any other player, and Hops at a friend's table)

/** One move a football fan might make with the current sticker: the right slot most of the time (sometimes the best
 *  one of several), now and then a wrong one, or a swap when nothing fits. It sees only the page and the sticker. */
export function botStep(pre: Pre, r: Run, rand: () => number, skill = 0.86): Step {
  const p = current(r);
  const open = r.slots.map((k, i) => ({ k, i })).filter((x) => r.got[x.i] < 0);
  const ok = open.filter((x) => fits(pre, p, x.k));
  if (!ok.length) return r.swaps > 0 && rand() < 0.6 ? { k: "swap" } : { k: "late" };
  if (rand() > skill) {
    const bad = open.filter((x) => !fits(pre, p, x.k));
    if (bad.length && rand() < 0.4) return { k: "put", s: bad[Math.floor(rand() * bad.length)].i };
    return { k: "late" };
  }
  // the slot fewest other stickers could fill, as a careful collector would
  const left = r.queue.slice(1);
  const need = (k: Key) => left.filter((q) => fits(pre, q, k)).length;
  ok.sort((a, b) => need(a.k) - need(b.k));
  return { k: "put", s: ok[rand() < 0.7 ? 0 : Math.floor(rand() * ok.length)].i };
}

/** Score race: page filled first wins; else more slots, then the higher score. */
export const bingoScore = (r: Run, ms: number) => (r.won ? 100000 + Math.max(0, 9999 - Math.floor(ms / 100)) : filled(r) * 1000) + r.score;

// ---------- a slot's look

/** Short code shown in an empty slot's chip. */
export function codeOf(pre: Pre, k: Key): string {
  const i = num(k);
  switch (kindOf(k)) {
    case "c": {
      const n = pre.db.clubs[i][0].replace(/^(FC|AC|RB|Real|Man)\s/, (m) => m);
      const w = n.split(/[\s-]+/).filter(Boolean);
      return (w.length > 1 ? w[0][0] + w[1][0] : n.slice(0, 2)).toUpperCase();
    }
    case "n":
      return pre.db.countries[i] === "NIR" ? "NI" : pre.db.countries[i];
    case "l":
      return ["PL", "LL", "SA", "BL", "L1"][i] ?? "?";
    case "p":
      return ["GK", "DF", "MF", "FW"][i];
    case "d":
      return String(i % 100).padStart(2, "0");
    case "f":
      return i === 1 ? "WC" : "CL";
  }
}
