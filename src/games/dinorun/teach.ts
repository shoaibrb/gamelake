import {
  clone,
  DINO_X,
  IN_DUCK,
  IN_JUMP,
  step,
  VIEW_W,
  type ObKind,
  type State,
} from "./engine";

/** What Hops' "Teach me" coach says. */
export type TipKind =
  | "reed"
  | "rock"
  | "logTap"
  | "logHold"
  | "pair"
  | "flyLow"
  | "flyMid"
  | "flyHigh"
  | "drop"
  | "berries"
  | "clear"
  /** A reed or rock that needs a held jump (a slow run makes a tap jump short). */
  | "bigJump";

export type Tip = {
  kind: TipKind;
  /** The action to take: a jump (tap or hold), a duck, or nothing. */
  act: "jump" | "hold" | "duck" | "none";
  /** True when it's time to act; false while Hops says "get ready". */
  now: boolean;
  /** What to watch (screen x, height above the ground, size). */
  target: { x: number; y: number; w: number; h: number } | null;
};

type Plan = "tap" | "hold" | "duck" | "idle";

/** Inputs for a plan, `wait` ticks from now. */
function inputAt(plan: Plan, t: number, wait: number): number {
  if (t < wait || plan === "idle") return 0;
  if (plan === "tap") return t === wait ? IN_JUMP : 0;
  if (plan === "hold") return t - wait < 18 ? IN_JUMP : 0;
  return IN_DUCK;
}

/** Does this plan get the dino safely past everything up to `until` (an x the course has to pass)? */
function survives(st: State, plan: Plan, wait: number, until: number): boolean {
  const s = clone(st);
  s.safe = 0;
  s.lives = 1;
  const startRun = s.run;
  // before the plan starts, let go of whatever is held (so a new jump is a fresh press)
  s.prevIn = 0;
  for (let t = 0; t < 140; t++) {
    step(s, inputAt(plan, t, wait));
    if (s.over) return false;
    if (s.run - startRun > until && s.ground) return true;
  }
  return true;
}

/** Waits (ticks from now) for which a plan works, scanning a little way ahead. */
function window(st: State, plan: Plan, until: number, maxWait: number) {
  let first = -1;
  let last = -1;
  for (let w = 0; w <= maxWait; w += 2) {
    if (survives(st, plan, w, until)) {
      if (first < 0) first = w;
      last = w;
    } else if (first >= 0) break;
  }
  return first < 0 ? null : { first, last };
}

const kindOf = (
  k: ObKind,
  w: number,
  alt: number,
  pair: boolean,
  hold: boolean,
): TipKind => {
  if (pair) return "pair";
  if (k === "fly") return alt < 20 ? "flyLow" : alt < 50 ? "flyMid" : "flyHigh";
  if (k === "log") return hold ? "logHold" : "logTap";
  if (hold) return "bigJump";
  return k === "reed" ? "reed" : w > 0 ? "rock" : "rock";
};

/**
 * Hops' coaching for the shore as it is now. He looks ahead with the real engine: for the next
 * obstacle he tries a tap jump, a held jump and a duck at different moments, finds the moments that
 * work, and calls "now" once that window is open, early enough for a person to react in time.
 * `memo` keeps the plan (tap or hold) chosen for each obstacle, so the advice doesn't flip as it nears.
 */
export function coach(
  st: State,
  lead = 0,
  memo?: Map<number, "tap" | "hold">,
): Tip | null {
  if (st.over) return null;
  const next = st.obs
    .filter((o) => !o.hit && o.x + o.w > DINO_X - 2 && o.x < VIEW_W)
    .sort((a, b) => a.x - b.x)[0];
  if (!st.ground) {
    // already in the air: would letting go land on something? then drop (or keep holding)
    if (!next) return null;
    const until = next.x + next.w - DINO_X + 30;
    if (survives(st, "idle", 0, until)) return null;
    if (survives(st, "hold", 0, until))
      return { kind: "logHold", act: "hold", now: true, target: box(next) };
    if (survives(st, "duck", 0, until))
      return { kind: "drop", act: "duck", now: true, target: box(next) };
    return null;
  }
  if (!next) {
    const up = st.food.find(
      (b) => !b.got && b.y > 40 && b.x > DINO_X && b.x < VIEW_W,
    );
    return {
      kind: up ? "berries" : "clear",
      act: "none",
      now: false,
      target: null,
    };
  }
  // anything right behind it is cleared with the same move (a pair of obstacles)
  const group = st.obs.filter(
    (o) => !o.hit && o.x >= next.x && o.x < next.x + next.w + 40,
  );
  const end = Math.max(...group.map((o) => o.x + o.w));
  const pair = group.length > 1;
  const until = end - DINO_X + 30;
  const target = {
    x: next.x,
    y: next.y,
    w: end - next.x,
    h: Math.max(...group.map((o) => o.y + o.h)) - next.y,
  };
  if (survives(st, "idle", 0, until)) {
    const kind = next.kind === "fly" && next.y >= 50 ? "flyHigh" : "clear";
    return {
      kind,
      act: "none",
      now: false,
      target: kind === "flyHigh" ? target : null,
    };
  }
  // how many ticks until it reaches the dino: no need to look further than that
  const reach = Math.max(0, Math.ceil((next.x - DINO_X) / st.v));
  const maxWait = Math.min(60, reach + 4);
  if (next.kind === "fly" && next.y >= 20) {
    const w = window(st, "duck", until, maxWait);
    if (w) {
      return {
        kind: kindOf(next.kind, next.w, next.y, false, false),
        act: "duck",
        now: w.last <= NOW_DUCK + lead,
        target,
      };
    }
  }
  // a quick tap if that leaves a comfortable moment to press; otherwise a held, higher jump
  // (decided once both windows are fully in range, then kept, so the advice doesn't flip as the
  // obstacle nears; until then it's too far off to jump anyway, so Hops just says "get ready")
  if (reach + 4 > 60)
    return {
      kind: kindOf(next.kind, next.w, next.y, pair, false),
      act: "jump",
      now: false,
      target,
    };
  const tapW = window(st, "tap", until, maxWait);
  const holdW = window(st, "hold", until, maxWait);
  const width = (x: { first: number; last: number } | null) =>
    x ? x.last - x.first : -1;
  let plan = memo?.get(next.id);
  if (!plan || (plan === "tap" && !tapW) || (plan === "hold" && !holdW)) {
    plan =
      tapW && (width(tapW) >= 10 || width(tapW) >= width(holdW))
        ? "tap"
        : "hold";
    memo?.set(next.id, plan);
  }
  const w = plan === "tap" ? tapW : holdW;
  if (!w) return null;
  return {
    kind: kindOf(next.kind, next.w, next.y, pair, plan === "hold"),
    act: plan === "tap" ? "jump" : "hold",
    // "now" once the jump works and there's still time for a person to react to the call
    now: w.first <= 0 && w.last <= NOW_JUMP + lead,
    target,
  };
}

/** Hops calls "now" when this many ticks (or fewer) are left to start the move: about a third of a
 * second, so a player who reacts to the call still lands inside the window. */
const NOW_JUMP = 18;
const NOW_DUCK = 14;

const box = (o: { x: number; y: number; w: number; h: number }) => ({
  x: o.x,
  y: o.y,
  w: o.w,
  h: o.h,
});
