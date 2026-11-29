/**
 * Football Quiz: a penalty shootout where every kick is a question. Four answers sit in the goal's corners; the right
 * one scores, a wrong one (or none in time) is saved. Five kicks each, then sudden death. On the other side's kick you
 * dive: answer right before they do and you save it. Pure and deterministic, shared with the online table
 * (tables/src/plugins/footballquiz.ts).
 *
 * Questions are made from Guess the Footballer's player list (Wikidata, CC0) and Football Bingo's trophy bits (the
 * names that are in Football Grid's list). The questions come only from the seed (the day or a match's seed): nothing
 * reads how anyone has played (fair-play rule).
 */

export type Row = [string, number, number, number, number, number, number[], number];
export type Db = { v: number; leagues: string[]; clubs: [string, number][]; countries: string[]; conf: number[]; p: Row[] };
export type Feats = { v: number; f: number[] };
export type Pre = { db: Db; feats: number[]; top: number[]; clubsBig: number[] };

/** Question kinds: club played for, country, league now, position, a club's player, the oldest, a World Cup winner,
 *  a Champions League winner. */
export type Kind = "club" | "nation" | "league" | "pos" | "plays" | "oldest" | "wc" | "cl";
/** subject: a player (club/nation/league/pos), a club (plays) or nothing; opts: 4 answers (ids by kind), right: index. */
export type Q = { k: Kind; s: number; opts: number[]; right: number };

export const KICKS = 5;
export const SUDDEN = 10;
export const DAILY_KICKS = 10;
export const SHOT_MS = 8000;
export const DAILY_FROM = "2026-11-29";
const TOP = 380;

export function prepare(db: Db, feats: Feats): Pre {
  const order = db.p.map((_, i) => i).sort((a, b) => db.p[b][7] - db.p[a][7] || a - b);
  const top = order.slice(0, TOP);
  const n = new Map<number, number>();
  for (const p of order.slice(0, 420)) for (const c of new Set([db.p[p][3], ...db.p[p][6]])) n.set(c, (n.get(c) ?? 0) + 1);
  const clubsBig = [...n.entries()].filter(([, v]) => v >= 12).map(([c]) => c).sort((a, b) => a - b);
  return { db, feats: feats.f, top, clubsBig };
}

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
export const dailySeed = (day: string) => hash("fquiz-daily-" + Math.max(0, dayNo(day)));

const shuffle = <T,>(a: T[], r: () => number) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** One question of a kind, or null when the dice found no fair one (the caller tries again). */
function make(pre: Pre, k: Kind, r: () => number): Q | null {
  const { db } = pre;
  const pl = (n = TOP) => pre.top[Math.floor(Math.pow(r(), 1.4) * Math.min(n, pre.top.length))];
  const four = (right: number, wrong: number[]): Q | null => {
    const w = shuffle([...new Set(wrong)].filter((x) => x !== right), r).slice(0, 3);
    if (w.length < 3) return null;
    const opts = shuffle([right, ...w], r);
    return { k, s: -1, opts, right: opts.indexOf(right) };
  };
  if (k === "club") {
    const p = pl();
    const row = db.p[p];
    const his = new Set([row[3], ...row[6]]);
    const right = r() < 0.5 || !row[6].length ? row[3] : row[6][Math.floor(r() * row[6].length)];
    if (!pre.clubsBig.includes(right) && r() < 0.7) return null;
    const lg = db.clubs[right][1];
    const wrong = pre.clubsBig.filter((c) => !his.has(c) && db.clubs[c][1] === lg);
    const q = four(right, wrong.length >= 3 ? wrong : pre.clubsBig.filter((c) => !his.has(c)));
    return q && { ...q, s: p };
  }
  if (k === "nation") {
    const p = pl();
    const row = db.p[p];
    const conf = db.conf[row[2]];
    const seen = new Set(pre.top.map((x) => db.p[x][2]));
    const near = [...seen].filter((c) => c !== row[2] && db.conf[c] === conf);
    const q = four(row[2], near.length >= 3 ? near : [...seen].filter((c) => c !== row[2]));
    return q && { ...q, s: p };
  }
  if (k === "league") {
    const p = pl();
    const right = db.clubs[db.p[p][3]][1];
    const q = four(right, [0, 1, 2, 3, 4]);
    return q && { ...q, s: p };
  }
  if (k === "pos") {
    const p = pl(220);
    const q = four(db.p[p][4], [0, 1, 2, 3]);
    return q && { ...q, s: p };
  }
  if (k === "plays") {
    const c = pre.clubsBig[Math.floor(r() * pre.clubsBig.length)];
    const now = pre.top.filter((p) => db.p[p][3] === c);
    if (!now.length) return null;
    const right = now[Math.floor(r() * Math.min(4, now.length))];
    const lg = db.clubs[c][1];
    const wrong = pre.top.filter((p) => db.p[p][3] !== c && !db.p[p][6].includes(c) && db.clubs[db.p[p][3]][1] === lg).slice(0, 30);
    const q = four(right, wrong);
    return q && { ...q, s: c };
  }
  if (k === "oldest") {
    const picks: number[] = [];
    const years = new Set<number>();
    for (let i = 0; i < 40 && picks.length < 4; i++) {
      const p = pl(220);
      if (!years.has(db.p[p][1])) {
        years.add(db.p[p][1]);
        picks.push(p);
      }
    }
    if (picks.length < 4) return null;
    const right = picks.reduce((a, b) => (db.p[b][1] < db.p[a][1] ? b : a));
    return four(right, picks);
  }
  // a trophy: one winner, three well-known players who never won it (their bits are known)
  const bit = k === "wc" ? 1 : 2;
  const known = pre.top.filter((p) => (pre.feats[p] ?? -1) >= 0);
  const yes = known.filter((p) => pre.feats[p] & bit);
  const no = known.filter((p) => !(pre.feats[p] & bit)).slice(0, 160);
  if (!yes.length || no.length < 3) return null;
  return four(yes[Math.floor(Math.pow(r(), 1.3) * Math.min(80, yes.length))], no);
}

const KINDS: Kind[] = ["club", "nation", "club", "league", "pos", "plays", "oldest", "nation", "wc", "club", "cl", "plays"];

/** n questions from a seed, never the same subject twice, kinds mixed. */
export function questions(pre: Pre, seed: number, n: number): Q[] {
  const r = rng(seed);
  const out: Q[] = [];
  const seen = new Set<string>();
  const kinds = shuffle(KINDS.slice(), r);
  for (let i = 0, guard = 0; out.length < n && guard < 2000; guard++) {
    const k = kinds[i % kinds.length];
    const q = make(pre, k, r);
    if (!q) continue;
    const id = q.k + ":" + q.s + ":" + q.opts.slice().sort().join(",");
    const subj = q.s >= 0 ? (q.k === "plays" ? "c" : "p") + q.s : id;
    if (seen.has(subj) || seen.has(id)) continue;
    seen.add(subj);
    seen.add(id);
    out.push(q);
    i++;
  }
  return out;
}

// ---------- the shootout

/** A kick: who shot (0 you, 1 them) and whether it went in (null = not taken yet). */
export type Kick = { by: 0 | 1; goal: boolean | null };
export type Shoot = { kicks: Kick[]; done: boolean; winner: 0 | 1 | null };
export const newShoot = (): Shoot => ({ kicks: [], done: false, winner: null });
export const goalsOf = (s: Shoot, by: 0 | 1) => s.kicks.filter((k) => k.by === by && k.goal).length;
export const takenOf = (s: Shoot, by: 0 | 1) => s.kicks.filter((k) => k.by === by && k.goal !== null).length;
/** Who kicks next: you first, then turn about. */
export const nextBy = (s: Shoot): 0 | 1 => (s.kicks.length % 2 === 0 ? 0 : 1);

/** Records a kick and decides the shootout as soon as nobody can catch up (5 each, then pairs of sudden death). */
export function kick(s: Shoot, goal: boolean): Shoot {
  if (s.done) return s;
  const kicks = [...s.kicks, { by: nextBy(s), goal }];
  const a = kicks.filter((k) => k.by === 0), b = kicks.filter((k) => k.by === 1);
  const ga = a.filter((k) => k.goal).length, gb = b.filter((k) => k.goal).length;
  let winner: 0 | 1 | null = null;
  if (a.length <= KICKS && b.length <= KICKS) {
    const la = KICKS - a.length, lb = KICKS - b.length;
    if (ga > gb + lb) winner = 0;
    else if (gb > ga + la) winner = 1;
  } else if (a.length === b.length && ga !== gb) winner = ga > gb ? 0 : 1;
  if (winner === null && a.length === b.length && a.length >= KICKS + SUDDEN) winner = ga >= gb ? 0 : 1;
  return { kicks, done: winner !== null, winner };
}

/** How sure a fan is of each kind (the rival's chance of knowing the answer at Normal). */
const KNOW: Record<Kind, number> = { club: 0.72, nation: 0.8, league: 0.82, pos: 0.78, plays: 0.7, oldest: 0.55, wc: 0.62, cl: 0.6 };
/** The rival's answer to a question: the right corner with its chance, else a wrong one; and how long it takes. */
export function botAnswer(q: Q, rand: () => number, skill = 1): { pick: number; ms: number } {
  const knows = rand() < Math.min(0.95, KNOW[q.k] * skill);
  const wrong = [0, 1, 2, 3].filter((i) => i !== q.right);
  return { pick: knows ? q.right : wrong[Math.floor(rand() * 3)], ms: 2200 + rand() * 4200 };
}
