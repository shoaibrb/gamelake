/**
 * 8-ball rules, the way most people play online: break from the kitchen, the table stays open until someone
 * legally pots a ball after the break, then solids (1–7) and stripes (9–15); a foul gives the other player ball in
 * hand anywhere; the 8 goes last into a pocket you call. Pure: the page, the bots and the online table share it.
 */
import { type Ball, type Event, clone, HEAD_X, R, TABLE, rack8, respot, newBall } from "./engine";

export type Group = "solids" | "stripes";
export type Foul = "scratch" | "nohit" | "wrongfirst" | "norail" | "offtable";
export type EndWhy = "win" | "early8" | "foul8" | "wrongpocket";
export type Outcome = {
  foul: Foul | null;
  /** potted object balls (not the cue ball), in order */
  potted: number[];
  /** the shooter keeps the table */
  again: boolean;
  /** groups were decided by this shot */
  assigned: boolean;
  /** the 8 went down: who won and why */
  end: null | { winner: 0 | 1; why: EndWhy };
  /** the 8 was potted on the break and put back */
  respotted8: boolean;
};

export type Match = {
  balls: Ball[];
  turn: 0 | 1;
  groups: [Group | null, Group | null];
  /** the next shot is a break */
  breakShot: boolean;
  /** where the cue ball may be placed before the next shot */
  inHand: null | "kitchen" | "anywhere";
  over: null | { winner: 0 | 1; why: EndWhy };
  shots: number;
  seed: number;
};

export const groupOf = (id: number): Group | null => (id >= 1 && id <= 7 ? "solids" : id >= 9 && id <= 15 ? "stripes" : null);

export function newMatch(seed: number, first: 0 | 1 = 0): Match {
  return { balls: rack8(seed), turn: first, groups: [null, null], breakShot: true, inHand: "kitchen", over: null, shots: 0, seed };
}

/** The balls of a group still on the table. */
export function left(m: Match, g: Group): number[] {
  return m.balls.filter((b) => b.pocket < 0 && groupOf(b.id) === g).map((b) => b.id);
}

/** Which balls the player to shoot may hit first. */
export function targets(m: Match, who: 0 | 1 = m.turn): number[] {
  const on = m.balls.filter((b) => b.id !== 0 && b.pocket < 0).map((b) => b.id);
  const g = m.groups[who];
  if (m.breakShot) return on;
  if (!g) return on.filter((id) => id !== 8);
  const mine = on.filter((id) => groupOf(id) === g);
  return mine.length ? mine : on.filter((id) => id === 8);
}

/** Shooting at the 8 this turn (so a pocket must be called). */
export function onEight(m: Match, who: 0 | 1 = m.turn): boolean {
  const g = m.groups[who];
  return !m.breakShot && !!g && left(m, g).length === 0;
}

/**
 * Judge a finished shot. `before` is the match as it was before the shot (groups, turn), `events` the
 * engine's record, `call` the pocket called for the 8 (or -1). Returns the outcome; `apply` moves the match on.
 */
export function judge(before: Match, after: Ball[], events: Event[], call: number): Outcome {
  const who = before.turn;
  const g = before.groups[who];
  const potted: number[] = [];
  let cuePotted = false;
  let off: number[] = [];
  let first = -1;
  let railAfter = false;
  let contact = false;
  let eightPocket = -1;
  for (const e of events) {
    if (e.k === "ball" && !contact && (e.a === 0 || e.b === 0)) {
      contact = true;
      first = e.a === 0 ? e.b : e.a;
    } else if (e.k === "cush" && contact) railAfter = true;
    else if (e.k === "pot") {
      if (e.a === 0) cuePotted = true;
      else {
        potted.push(e.a);
        if (e.a === 8) eightPocket = e.p;
      }
    } else if (e.k === "off") {
      if (e.a === 0) cuePotted = true;
      else off.push(e.a);
    }
  }
  off = [...new Set(off)];
  let foul: Foul | null = null;
  if (cuePotted) foul = "scratch";
  else if (!contact) foul = "nohit";
  else if (!before.breakShot) {
    const legal = targets(before, who);
    if (!legal.includes(first)) foul = "wrongfirst";
    else if (!potted.length && !railAfter) foul = "norail";
  }
  if (!foul && off.length) foul = "offtable";

  const out: Outcome = { foul, potted, again: false, assigned: false, end: null, respotted8: false };

  // the 8
  if (potted.includes(8) || off.includes(8)) {
    if (before.breakShot && potted.includes(8) && !off.includes(8)) {
      out.respotted8 = true;
    } else {
      const ready = onEight(before, who);
      const other = (1 - who) as 0 | 1;
      if (!ready) out.end = { winner: other, why: "early8" };
      else if (foul) out.end = { winner: other, why: "foul8" };
      else if (call >= 0 && eightPocket !== call) out.end = { winner: other, why: "wrongpocket" };
      else out.end = { winner: who, why: "win" };
      return out;
    }
  }

  const objects = potted.filter((id) => id !== 8);
  if (foul) return out;
  if (before.breakShot) {
    out.again = objects.length > 0;
    return out;
  }
  if (!g) {
    // open table: the first ball potted decides
    if (objects.length) {
      out.assigned = true;
      out.again = true;
    }
    return out;
  }
  out.again = objects.some((id) => groupOf(id) === g);
  return out;
}

/** Move the match on after a judged shot. */
export function apply(before: Match, after: Ball[], o: Outcome): Match {
  const m: Match = { ...before, balls: clone(after), shots: before.shots + 1, breakShot: false, inHand: null };
  const who = before.turn;
  if (o.end) {
    m.over = { winner: o.end.winner, why: o.end.why };
    return m;
  }
  if (o.respotted8) respot(m.balls, 8);
  // object balls that left the table come back to the foot spot
  for (const b of m.balls) if (b.id !== 0 && b.pocket === 99) respot(m.balls, b.id);
  if (o.assigned) {
    const firstG = groupOf(o.potted.filter((id) => id !== 8)[0])!;
    const other: typeof firstG = firstG === "solids" ? "stripes" : "solids";
    m.groups = who === 0 ? [firstG, other] : [other, firstG];
  }
  const cue = m.balls.find((b) => b.id === 0)!;
  if (o.foul) {
    m.turn = (1 - who) as 0 | 1;
    m.inHand = "anywhere";
    if (cue.pocket >= 0) Object.assign(cue, newBall(0, HEAD_X, 0));
  } else if (!o.again) m.turn = (1 - who) as 0 | 1;
  return m;
}

/** Where the cue ball may go with ball in hand (kitchen = behind the head string). */
export function placeOk(m: Match, x: number, y: number): boolean {
  if (!m.inHand) return false;
  const kitchen = m.inHand === "kitchen";
  if (Math.abs(x) > 1.27 - R || Math.abs(y) > 0.635 - R) return false;
  if (kitchen && x > HEAD_X) return false;
  // never over or in a pocket: the whole ball must sit on cloth, clear of the hole and its jaws
  for (const p of TABLE.pockets) {
    const px = p.x - x;
    const py = p.y - y;
    if (px * px + py * py < (p.r + R) * (p.r + R)) return false;
  }
  for (const b of m.balls) {
    if (b.id === 0 || b.pocket >= 0) continue;
    const dx = b.x - x;
    const dy = b.y - y;
    if (dx * dx + dy * dy < 4.08 * R * R) return false;
  }
  return true;
}
