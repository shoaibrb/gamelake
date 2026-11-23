/**
 * Hanafuda Koi-Koi (花札 こいこい) for two: Ahrefs JP 花札 58K KD 10, こいこい 10K KD 10, 花札 ルール 7.0K (21 Nov 2026).
 * 48 cards, 12 months of 4. Card id = month × 4 + slot (month 0 = January … 11 = December), see CARDS.
 * Rules (the common modern set): 8 cards each and 8 on the field; play a card, take a field card of the same month (choose when
 * there are two, take all three when three wait), else it stays on the field; then turn the top of the pile and do the same.
 * A new or bigger yaku lets you stop (勝負) and score, or call こいこい and play on. Seven points or more score double, and so does
 * winning after the other player called こいこい. Nobody scores when both hands run out. Deterministic apart from the shuffle.
 */

export type Kind = "bright" | "tane" | "ribbon" | "kasu";
export type Card = { id: number; month: number; kind: Kind; special?: "rain" | "sake" | "clover" | "deer" | "butterfly" | "red" | "blue" | "plain" | "curtain" | "moon" };

/** The 48 cards in month order. Slot 0 is the month's best card. */
export const CARDS: Card[] = (() => {
  const k: [Kind, Card["special"]?][][] = [
    [["bright"], ["ribbon", "red"], ["kasu"], ["kasu"]], // 1 pine: crane
    [["tane"], ["ribbon", "red"], ["kasu"], ["kasu"]], // 2 plum: bush warbler
    [["bright", "curtain"], ["ribbon", "red"], ["kasu"], ["kasu"]], // 3 cherry: curtain
    [["tane"], ["ribbon", "plain"], ["kasu"], ["kasu"]], // 4 wisteria: cuckoo
    [["tane"], ["ribbon", "plain"], ["kasu"], ["kasu"]], // 5 iris: bridge
    [["tane", "butterfly"], ["ribbon", "blue"], ["kasu"], ["kasu"]], // 6 peony
    [["tane", "clover"], ["ribbon", "plain"], ["kasu"], ["kasu"]], // 7 bush clover
    [["bright", "moon"], ["tane"], ["kasu"], ["kasu"]], // 8 pampas: moon, geese
    [["tane", "sake"], ["ribbon", "blue"], ["kasu"], ["kasu"]], // 9 chrysanthemum: sake cup
    [["tane", "deer"], ["ribbon", "blue"], ["kasu"], ["kasu"]], // 10 maple
    [["bright", "rain"], ["tane"], ["ribbon", "plain"], ["kasu"]], // 11 willow: rain man, swallow, lightning
    [["bright"], ["kasu"], ["kasu"], ["kasu"]], // 12 paulownia: phoenix
  ];
  return k.flatMap((m, month) => m.map(([kind, special], s) => ({ id: month * 4 + s, month, kind, ...(special ? { special } : {}) })));
})();

export const monthOf = (id: number) => Math.floor(id / 4);

export type YakuId =
  | "goko"
  | "shiko"
  | "ameshiko"
  | "sanko"
  | "shikacho"
  | "akatan"
  | "aotan"
  | "akaao"
  | "hanami"
  | "tsukimi"
  | "tane"
  | "tan"
  | "kasu";
export type Yaku = { id: YakuId; pts: number };

/** Every yaku in a pile of captured cards, with its points (extra cards add a point where the rules say so). */
export function yakuOf(pile: number[]): Yaku[] {
  const cs = pile.map((i) => CARDS[i]);
  const out: Yaku[] = [];
  const brights = cs.filter((c) => c.kind === "bright");
  const rain = brights.some((c) => c.special === "rain");
  if (brights.length === 5) out.push({ id: "goko", pts: 10 });
  else if (brights.length === 4) out.push(rain ? { id: "ameshiko", pts: 7 } : { id: "shiko", pts: 8 });
  else if (brights.length === 3 && !rain) out.push({ id: "sanko", pts: 5 });
  const tane = cs.filter((c) => c.kind === "tane");
  const isd = ["clover", "deer", "butterfly"].every((sp) => tane.some((c) => c.special === sp));
  if (isd) out.push({ id: "shikacho", pts: 5 + Math.max(0, tane.length - 3) });
  if (tane.length >= 5) out.push({ id: "tane", pts: tane.length - 4 });
  const rib = cs.filter((c) => c.kind === "ribbon");
  const red = rib.filter((c) => c.special === "red").length;
  const blue = rib.filter((c) => c.special === "blue").length;
  if (red === 3 && blue === 3) out.push({ id: "akaao", pts: 10 + rib.length - 6 });
  else {
    if (red === 3) out.push({ id: "akatan", pts: 5 + rib.length - 3 });
    if (blue === 3) out.push({ id: "aotan", pts: 5 + rib.length - 3 });
  }
  if (rib.length >= 5) out.push({ id: "tan", pts: rib.length - 4 });
  const sake = cs.some((c) => c.special === "sake");
  if (sake && cs.some((c) => c.special === "curtain")) out.push({ id: "hanami", pts: 5 });
  if (sake && cs.some((c) => c.special === "moon")) out.push({ id: "tsukimi", pts: 5 });
  // the sake cup also counts as a plain card
  const kasu = cs.filter((c) => c.kind === "kasu").length + (sake ? 1 : 0);
  if (kasu >= 10) out.push({ id: "kasu", pts: kasu - 9 });
  return out;
}
export const pointsOf = (y: Yaku[]) => y.reduce((a, b) => a + b.pts, 0);

/** How close a pile is to each yaku (have / need), for the plates beside the table. */
export function progressOf(pile: number[]) {
  const cs = pile.map((i) => CARDS[i]);
  const brights = cs.filter((c) => c.kind === "bright").length;
  const sake = cs.some((c) => c.special === "sake");
  return {
    bright: brights,
    tane: cs.filter((c) => c.kind === "tane").length,
    ribbon: cs.filter((c) => c.kind === "ribbon").length,
    red: cs.filter((c) => c.special === "red").length,
    blue: cs.filter((c) => c.special === "blue").length,
    shikacho: cs.filter((c) => c.special === "clover" || c.special === "deer" || c.special === "butterfly").length,
    kasu: cs.filter((c) => c.kind === "kasu").length + (sake ? 1 : 0),
  };
}

export type Side = 0 | 1;
export type Step = "play" | "pickHand" | "pickDraw" | "decide" | "done";
export type Round = {
  hands: [number[], number[]];
  field: number[];
  pile: number[];
  caps: [number[], number[]];
  turn: Side;
  dealer: Side;
  step: Step;
  /** The card waiting for the player to choose which of two field cards it takes. */
  holding: number | null;
  /** The drawn card shown while it waits for a choice. */
  drawn: number | null;
  /** Points of yaku already offered at the last decision, so only a new or bigger yaku asks again. */
  offered: [number, number];
  koi: [number, number];
  /** Set when the round ends: who won it (null = nobody) and the points. */
  winner: Side | null;
  score: number;
  /** The last move, for the screen and the online replay: a card played or drawn and what it took. */
  log: Move[];
};
export type Move = { side: Side; card: number; took: number[]; drawn: boolean };

/** A seeded shuffle (mulberry32), so a deal can be replayed. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A fresh round: deal again while the field holds all four cards of a month (they could never be taken). */
export function deal(seed: number, dealer: Side): Round {
  const r = rng(seed);
  for (;;) {
    const d = Array.from({ length: 48 }, (_, i) => i);
    for (let i = d.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [d[i], d[j]] = [d[j], d[i]];
    }
    const field = d.slice(16, 24);
    const counts = new Array(12).fill(0);
    for (const c of field) counts[monthOf(c)]++;
    if (counts.some((n) => n === 4)) continue;
    const first: Side = dealer;
    const other: Side = first === 0 ? 1 : 0;
    const hands: [number[], number[]] = [[], []];
    hands[first] = d.slice(0, 8).sort((a, b) => a - b);
    hands[other] = d.slice(8, 16).sort((a, b) => a - b);
    return { hands, field, pile: d.slice(24), caps: [[], []], turn: first, dealer, step: "play", holding: null, drawn: null, offered: [0, 0], koi: [0, 0], winner: null, score: 0, log: [] };
  }
}

/** Field cards of the same month as `card`. */
export const matchesOf = (field: number[], card: number) => field.filter((f) => monthOf(f) === monthOf(card));

const clone = (r: Round): Round => ({
  ...r,
  hands: [[...r.hands[0]], [...r.hands[1]]],
  field: [...r.field],
  pile: [...r.pile],
  caps: [[...r.caps[0]], [...r.caps[1]]],
  offered: [...r.offered] as [number, number],
  koi: [...r.koi] as [number, number],
  log: [...r.log],
});

/** Put `card` against the field: take one (or the chosen) match, or all three, or leave it there. Returns the cards taken. */
function lay(r: Round, side: Side, card: number, choice: number | null): number[] {
  const m = matchesOf(r.field, card);
  let took: number[] = [];
  if (m.length === 0) r.field.push(card);
  else if (m.length === 1 || m.length === 3) took = [card, ...m];
  else took = [card, choice ?? m[0]];
  if (took.length) {
    r.field = r.field.filter((f) => !took.includes(f));
    r.caps[side].push(...took);
  }
  return took;
}

/** Play a card from the hand. With two matching field cards the move needs `choice` (one of them). */
export function play(r0: Round, card: number, choice: number | null = null): Round {
  const r = clone(r0);
  const side = r.turn;
  if (r.step !== "play" || !r.hands[side].includes(card)) return r0;
  const m = matchesOf(r.field, card);
  if (m.length === 2 && (choice === null || !m.includes(choice))) return { ...r0, step: "pickHand", holding: card };
  r.hands[side] = r.hands[side].filter((c) => c !== card);
  const took = lay(r, side, card, choice);
  r.log.push({ side, card, took, drawn: false });
  r.holding = null;
  return turnOver(r);
}

/** Choose which of two matching field cards the held hand card takes. */
export function pick(r0: Round, field: number): Round {
  if (r0.step === "pickHand" && r0.holding !== null) return play({ ...r0, step: "play" }, r0.holding, field);
  if (r0.step === "pickDraw" && r0.drawn !== null) {
    const r = clone(r0);
    const side = r.turn;
    if (!matchesOf(r.field, r.drawn!).includes(field)) return r0;
    const took = lay(r, side, r.drawn!, field);
    r.log.push({ side, card: r.drawn!, took, drawn: true });
    r.drawn = null;
    return check(r);
  }
  return r0;
}

/** After the hand card: turn the top of the pile. Two matches wait for a choice. */
function turnOver(r: Round): Round {
  const side = r.turn;
  const top = r.pile.shift();
  if (top === undefined) return check(r);
  const m = matchesOf(r.field, top);
  if (m.length === 2) {
    r.drawn = top;
    r.step = "pickDraw";
    return r;
  }
  const took = lay(r, side, top, null);
  r.log.push({ side, card: top, took, drawn: true });
  return check(r);
}

/** End of a turn: a new or bigger yaku asks こいこい / 勝負 (or stops by itself when the hand is empty), else the other plays. */
function check(r: Round): Round {
  const side = r.turn;
  const pts = pointsOf(yakuOf(r.caps[side]));
  if (pts > r.offered[side]) {
    if (r.hands[side].length === 0) return stop(r, side);
    r.step = "decide";
    return r;
  }
  return next(r);
}

function next(r: Round): Round {
  const other: Side = r.turn === 0 ? 1 : 0;
  if (r.hands[0].length === 0 && r.hands[1].length === 0) {
    r.step = "done";
    r.winner = null;
    r.score = 0;
    return r;
  }
  r.turn = other;
  r.step = "play";
  return r;
}

/** The final score: yaku points, doubled at 7 or more, doubled again if the other player had called こいこい. */
export function scoreFor(r: Round, side: Side) {
  const base = pointsOf(yakuOf(r.caps[side]));
  const other = side === 0 ? 1 : 0;
  return base * (base >= 7 ? 2 : 1) * (r.koi[other] > 0 ? 2 : 1);
}

function stop(r: Round, side: Side): Round {
  r.step = "done";
  r.winner = side;
  r.score = scoreFor(r, side);
  return r;
}

/** The player with a new yaku stops (勝負) or plays on (こいこい). */
export function decide(r0: Round, koi: boolean): Round {
  if (r0.step !== "decide") return r0;
  const r = clone(r0);
  const side = r.turn;
  if (!koi) return stop(r, side);
  r.koi[side]++;
  r.offered[side] = pointsOf(yakuOf(r.caps[side]));
  return next(r);
}

/** All the moves a side can make now: a hand card and, where it matters, the field card it takes. */
export function moves(r: Round): { card: number; choice: number | null }[] {
  const out: { card: number; choice: number | null }[] = [];
  for (const c of r.hands[r.turn]) {
    const m = matchesOf(r.field, c);
    if (m.length === 2) for (const f of m) out.push({ card: c, choice: f });
    else out.push({ card: c, choice: null });
  }
  return out;
}

/* ---------------- Hops ---------------- */

export type Level = "easy" | "medium" | "hard";


/** What a card is worth to the side that takes it: yaku cards first, then by what the pile still needs. */
function worth(card: number, pile: number[]) {
  const c = CARDS[card];
  const p = progressOf(pile);
  if (c.kind === "bright") return c.special === "rain" ? 5 : 9 + p.bright * 2;
  if (c.special === "sake") return 9;
  if (c.special === "clover" || c.special === "deer" || c.special === "butterfly") return 6 + p.shikacho * 2;
  if (c.kind === "tane") return 3 + Math.max(0, p.tane - 2);
  if (c.special === "red") return 4 + p.red * 2;
  if (c.special === "blue") return 4 + p.blue * 2;
  if (c.kind === "ribbon") return 2.5 + Math.max(0, p.ribbon - 2);
  return 1 + Math.max(0, p.kasu - 6) * 0.6;
}

/** A pile's value: its yaku points weigh most, then how close it is to the next ones. */
function pileValue(pile: number[]) {
  const pts = pointsOf(yakuOf(pile));
  let v = pts * 12;
  for (const c of pile) v += worth(c, pile.filter((x) => x !== c)) * 0.35;
  return v;
}

/** Cards the side to move can't see: the other hand and the pile. */
function unseen(r: Round, side: Side) {
  const known = new Set([...r.hands[side], ...r.field, ...r.caps[0], ...r.caps[1]]);
  return CARDS.map((c) => c.id).filter((i) => !known.has(i));
}

/** Hops' move. Easy takes what it sees (often carelessly), Medium weighs captures, Hard also plays out the draw and the reply. */
export function botMove(r: Round, level: Level, rand = Math.random): { card: number; choice: number | null } {
  const ms = moves(r);
  const side = r.turn;
  const me = r.caps[side];
  const scored = ms.map((m) => {
    const took = (() => {
      const mm = matchesOf(r.field, m.card);
      if (mm.length === 0) return [] as number[];
      if (mm.length === 3) return [m.card, ...mm];
      return [m.card, m.choice ?? mm[0]];
    })();
    let v = took.reduce((a, c) => a + worth(c, me), 0);
    const after = [...me, ...took];
    v += (pointsOf(yakuOf(after)) - pointsOf(yakuOf(me))) * 15;
    if (!took.length) {
      // a card left on the field may feed the other player: worse the more it is worth to them
      v -= worth(m.card, r.caps[side === 0 ? 1 : 0]) * (level === "hard" ? 0.8 : 0.4);
    }
    return { m, v };
  });
  if (level === "hard" && ms.length > 1) return rollouts(r, ms, rand);
  if (level === "easy") {
    if (rand() < 0.45) return ms[Math.floor(rand() * ms.length)];
    const caps = scored.filter((s) => s.v > 0);
    return (caps.length ? caps : scored)[Math.floor(rand() * (caps.length || scored.length))].m;
  }
  scored.sort((a, b) => b.v - a.v);
  return scored[0].m;
}

/**
 * Hard: try every move against many guesses of the hidden cards (the other hand and the pile shuffled), play each guess out
 * with Medium on both sides and keep the move with the best average result (points won minus points lost this month).
 */
const SAMPLES = 60;
function rollouts(r: Round, ms: { card: number; choice: number | null }[], rand: () => number) {
  const side = r.turn;
  const other: Side = side === 0 ? 1 : 0;
  const hidden = unseen(r, side);
  const nOpp = r.hands[other].length;
  const total = ms.map(() => 0);
  for (let k = 0; k < SAMPLES; k++) {
    const d = [...hidden];
    for (let i = d.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [d[i], d[j]] = [d[j], d[i]];
    }
    const guess = clone(r);
    guess.hands[other] = d.slice(0, nOpp);
    guess.pile = d.slice(nOpp);
    ms.forEach((m, i) => {
      let g = play(guess, m.card, m.choice);
      let n = 0;
      while (g.step !== "done" && n++ < 80) {
        if (g.step === "play") {
          const b = botMove(g, "medium", rand);
          g = play(g, b.card, b.choice);
        } else if (g.step === "pickHand" || g.step === "pickDraw") g = pick(g, botPick(g));
        else if (g.step === "decide") g = decide(g, botKoi(g, "medium", rand));
      }
      total[i] += g.winner === side ? g.score : g.winner === other ? -g.score : 0;
    });
  }
  let best = 0;
  for (let i = 1; i < ms.length; i++) if (total[i] > total[best]) best = i;
  return ms[best];
}

/** Hops at a こいこい / 勝負 call: stop when the points are good or the other player is close to a yaku. */
export function botKoi(r: Round, level: Level, rand = Math.random): boolean {
  const side = r.turn;
  const other: Side = side === 0 ? 1 : 0;
  const pts = pointsOf(yakuOf(r.caps[side]));
  if (level === "easy") return rand() < 0.35;
  const left = r.hands[side].length;
  const theirs = progressOf(r.caps[other]);
  const threat = theirs.bright >= 2 || theirs.red >= 2 || theirs.blue >= 2 || theirs.shikacho >= 2 || theirs.tane >= 4 || theirs.ribbon >= 4 || theirs.kasu >= 8;
  if (pts >= 6 || left <= 2) return false;
  if (level === "medium") return pts <= 2 && !threat;
  // hard: play on only with cards left, a weak score and no danger across the table
  const mine = pileValue(r.caps[side]);
  const them = pileValue(r.caps[other]);
  return pts <= 3 && !threat && left >= 4 && mine > them;
}

/** Teach me: Hard's move and why, for the hint line. */
export function teach(r: Round): { card: number; choice: number | null; took: number[]; yaku: YakuId | null } {
  const m = botMove(r, "hard");
  const mm = matchesOf(r.field, m.card);
  const took = mm.length === 0 ? [] : mm.length === 3 ? [m.card, ...mm] : [m.card, m.choice ?? mm[0]];
  const before = new Set(yakuOf(r.caps[r.turn]).map((y) => y.id));
  const after = yakuOf([...r.caps[r.turn], ...took]).find((y) => !before.has(y.id));
  return { ...m, took, yaku: after?.id ?? null };
}

/** The draw step's choice for Hops: take the field card worth more. */
export function botPick(r: Round): number {
  const card = r.step === "pickHand" ? r.holding! : r.drawn!;
  const m = matchesOf(r.field, card);
  return m.sort((a, b) => worth(b, r.caps[r.turn]) - worth(a, r.caps[r.turn]))[0];
}
