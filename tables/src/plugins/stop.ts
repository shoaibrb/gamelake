import de from "../../../src/games/stop/banks/de.json";
import en from "../../../src/games/stop/banks/en.json";
import es from "../../../src/games/stop/banks/es.json";
import fr from "../../../src/games/stop/banks/fr.json";
import it from "../../../src/games/stop/banks/it.json";
import ja from "../../../src/games/stop/banks/ja.json";
import ko from "../../../src/games/stop/banks/ko.json";
import nl from "../../../src/games/stop/banks/nl.json";
import pl from "../../../src/games/stop/banks/pl.json";
import pt from "../../../src/games/stop/banks/pt.json";
import sv from "../../../src/games/stop/banks/sv.json";
import tr from "../../../src/games/stop/banks/tr.json";
import { counts, hopsPlan, isKnown, makeBank, planRounds, PENS_MS, PER_ROUND, rng, scoreRound, startsOk, WRITE_MS, type Bank, type BankFile, type HopsPlan, type Mark, type Round } from "../../../src/games/stop/engine";
import type { Locale } from "../../../src/lib/i18n";
import type { LivePlugin, Rand, TableCtx } from "./types";
import { levelOfBand, seatBand } from "./botLevel";

/**
 * Stop! online for 2–8 people (engine: src/games/stop/engine.ts). The table draws the letters, keeps everyone's answers and
 * runs the clock; nobody sees anyone else's words until the pens are down. A round: the letter shows (`COUNT_MS`), everyone
 * writes (pages send their answers as they type, a few times a second at most), the first with all 8 filled calls STOP and
 * the others get `PENS_MS`; at `WRITE_MS` the pens go down anyway. Then the review: answers our word bank knows count, the
 * rest count unless at least half of the other people at the table strike them. Everyone taps Ready (or `REVIEW_MS`) and
 * the next letter comes; 3 or 5 letters a game (option `length`). Hops fills empty seats at Normal. Clockless (hz 0).
 */
const FILES: Record<Locale, BankFile> = { de, en, es, fr, it, ja, ko, nl, pl, pt, sv, tr } as unknown as Record<Locale, BankFile>;
const banks = new Map<Locale, Bank>();
function bankOf(l: Locale): Bank {
  let b = banks.get(l);
  if (!b) {
    b = makeBank(l, FILES[l] ?? FILES.en);
    banks.set(l, b);
  }
  return b;
}

export const COUNT_MS = 3_500;
export const REVIEW_MS = 30_000;
const SEND_GAP_MS = 150;

export type StopPhase = "count" | "write" | "pens" | "review" | "done";
type S = {
  n: number;
  /** Each seat's bot strength (botLevel.ts seatBand), copied from the table on every tick. */
  band?: number[];
  locale: Locale;
  rounds: Round[];
  r: number;
  phase: StopPhase;
  /** When the phase ends (table time). */
  at: number;
  /** When writing started (Hops' plans count from here). */
  writeAt: number;
  ans: string[][];
  stopBy: number;
  /** strikes[seat][i] = the seats that struck that answer. */
  strikes: number[][][];
  known: boolean[][];
  ready: boolean[];
  totals: number[];
  /** The last finished round per seat (for the end card). */
  last: number[];
  bots: boolean[];
  plans: (HopsPlan | null)[];
  /** Per seat: how many of Hops' planned answers are written. */
  done: number[];
  sentAt: number[];
  rng: number;
  dirty?: boolean;
};

const empty = () => new Array<string>(PER_ROUND).fill("");
const round = (s: S) => s.rounds[s.r];
function r01(s: S): number {
  let t = (s.rng = (s.rng + 0x6d2b79f5) | 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function startRound(s: S, now: number) {
  s.phase = "count";
  s.at = now + COUNT_MS;
  s.writeAt = s.at;
  s.ans = Array.from({ length: s.n }, empty);
  s.stopBy = -1;
  s.strikes = Array.from({ length: s.n }, () => Array.from({ length: PER_ROUND }, () => [] as number[]));
  s.known = Array.from({ length: s.n }, () => new Array<boolean>(PER_ROUND).fill(false));
  s.ready = new Array<boolean>(s.n).fill(false);
  s.done = new Array<number>(s.n).fill(0);
  s.plans = s.bots.map((b, i) => (b ? planFor(s, i) : null));
}

function planFor(s: S, seat: number): HopsPlan {
  const seed = Math.floor(r01(s) * 2 ** 31);
  return hopsPlan(bankOf(s.locale), round(s), levelOfBand(s.band?.[seat], () => r01(s)), rng(seed));
}

/** Pens down: work out which answers the bank knows, open the review. */
function toReview(s: S, now: number) {
  const b = bankOf(s.locale);
  const rd = round(s);
  s.known = s.ans.map((a) => a.map((w, i) => !!w.trim() && startsOk(s.locale, rd.letter, w) && isKnown(b, rd.cats[i], w)));
  s.phase = "review";
  s.at = now + REVIEW_MS;
  s.ready = s.bots.slice();
}


function score(s: S): { marks: Mark[][]; pts: number[][]; total: number[] } {
  return scoreRound(s.locale, round(s).letter, s.ans, (seat, i) => counts(s, seat, i));
}

function finishReview(s: S, now: number) {
  const sc = score(s);
  s.last = sc.total;
  s.totals = s.totals.map((t, i) => t + sc.total[i]);
  if (s.r + 1 >= s.rounds.length) {
    s.phase = "done";
    return;
  }
  s.r++;
  startRound(s, now);
}

function sanitize(a: unknown): string[] | null {
  if (!Array.isArray(a) || a.length !== PER_ROUND) return null;
  const out: string[] = [];
  for (const v of a) {
    if (typeof v !== "string") return null;
    out.push(v.normalize("NFC").replace(/[\u0000-\u001f<>]/g, "").slice(0, 32));
  }
  return out;
}

export const stop: LivePlugin<S> = {
  kind: "live",
  hz: 0,
  init(seats, rand: Rand, _round, now, ctx?: TableCtx) {
    const n = Math.max(2, Math.min(8, seats));
    const locale = ctx?.locale ?? "en";
    const len = ctx?.options?.length === "5" ? 5 : 3;
    const s: S = {
      n,
      locale,
      rounds: planRounds(locale, Math.floor(rand() * 2 ** 31), len),
      r: 0,
      phase: "count",
      at: 0,
      writeAt: 0,
      ans: [],
      stopBy: -1,
      strikes: [],
      known: [],
      ready: [],
      totals: new Array<number>(n).fill(0),
      last: new Array<number>(n).fill(0),
      bots: Array.from({ length: n }, (_, i) => !!ctx?.bots?.[i]),
      plans: [],
      done: [],
      sentAt: new Array<number>(n).fill(0),
      rng: Math.floor(rand() * 2 ** 31),
    };
    startRound(s, now);
    return s;
  },
  input(s, seat, d, now) {
    if (seat < 0 || seat >= s.n || !d || typeof d !== "object" || s.phase === "done") return null;
    const m = d as { a?: unknown; stop?: unknown; x?: unknown; of?: unknown; ready?: unknown };
    if (m.a !== undefined) {
      if (s.phase !== "write" && !(s.phase === "pens" && now <= s.at + 400)) return null;
      if (now - s.sentAt[seat] < SEND_GAP_MS) return { slow: 1 };
      const a = sanitize(m.a);
      if (!a) return null;
      s.sentAt[seat] = now;
      s.ans[seat] = a;
      s.dirty = true;
      if (m.stop === true && s.phase === "write" && a.every((w) => startsOk(s.locale, round(s).letter, w))) {
        s.phase = "pens";
        s.stopBy = seat;
        s.at = now + PENS_MS;
      }
      return null;
    }
    if (s.phase !== "review") return null;
    if (m.ready === true) {
      s.ready[seat] = true;
      s.dirty = true;
      return null;
    }
    if (typeof m.x === "number" && typeof m.of === "number") {
      const i = m.x;
      const of = m.of;
      if (!Number.isInteger(i) || !Number.isInteger(of) || i < 0 || i >= PER_ROUND || of < 0 || of >= s.n || of === seat) return null;
      if (s.known[of][i] || !s.ans[of][i].trim()) return null;
      const list = s.strikes[of][i];
      const k = list.indexOf(seat);
      if (k >= 0) list.splice(k, 1);
      else list.push(seat);
      s.dirty = true;
    }
    return null;
  },
  tick(s, now, _rand, ctx) {
    let changed = !!s.dirty;
    s.dirty = false;
    if (ctx?.bots) {
      const first = !s.band;
      s.band = ctx.bots.map((_, i) => seatBand(ctx, i));
      // the round's plans were made before the table told us the fillers' strength: make them again
      if (first && (s.phase === "count" || s.phase === "write")) s.plans = s.bots.map((on, i) => (on ? planFor(s, i) : null));
    }
    if (ctx?.bots) {
      ctx.bots.forEach((b, i) => {
        if (i >= s.n || b === s.bots[i]) return;
        s.bots[i] = b;
        s.plans[i] = b && (s.phase === "count" || s.phase === "write") ? planFor(s, i) : null;
        s.done[i] = 0;
        if (b && s.phase === "review") s.ready[i] = true;
        changed = true;
      });
    }
    if (s.phase === "done") return changed;
    if (s.phase === "count" && now >= s.at) {
      s.phase = "write";
      s.writeAt = s.at;
      s.at = s.writeAt + WRITE_MS;
      changed = true;
    }
    if (s.phase === "write") {
      const t = now - s.writeAt;
      s.plans.forEach((p, seat) => {
        if (!p) return;
        while (s.done[seat] < p.fills.length && p.fills[s.done[seat]].at <= t) {
          const f = p.fills[s.done[seat]++];
          s.ans[seat][f.i] = f.word;
          changed = true;
        }
        if (p.stopAt !== null && t >= p.stopAt && s.phase === "write" && s.done[seat] >= p.fills.length) {
          s.phase = "pens";
          s.stopBy = seat;
          s.at = now + PENS_MS;
          changed = true;
        }
      });
      if (s.phase === "write" && now >= s.at) {
        s.phase = "pens";
        s.at = now + 600;
        changed = true;
      }
    }
    if (s.phase === "pens" && now >= s.at) {
      toReview(s, now);
      changed = true;
    }
    if (s.phase === "review" && (now >= s.at || s.ready.every(Boolean))) {
      finishReview(s, now);
      changed = true;
    }
    return changed;
  },
  flushAt(s) {
    if (s.phase === "done") return null;
    let at = s.at;
    if (s.phase === "write")
      s.plans.forEach((p, seat) => {
        if (!p) return;
        const next = p.fills[s.done[seat]];
        if (next) at = Math.min(at, s.writeAt + next.at);
        else if (p.stopAt !== null) at = Math.min(at, s.writeAt + p.stopAt);
      });
    return at;
  },
  snap: () => null,
  result(s) {
    if (s.phase !== "done") return null;
    const best = Math.max(...s.totals);
    const top = s.totals.map((t, i) => (t === best ? i : -1)).filter((i) => i >= 0);
    return { winner: top.length === 1 ? top[0] : "draw" };
  },
  view(s, seat) {
    const rd = round(s);
    const open = s.phase === "review" || s.phase === "done";
    const sc = open ? score(s) : null;
    return {
      locale: s.locale,
      phase: s.phase,
      at: s.at,
      r: s.r,
      of: s.rounds.length,
      letter: s.phase === "count" && seat < 0 ? "" : rd.letter,
      cats: rd.cats,
      stopBy: s.stopBy,
      totals: s.totals,
      last: s.last,
      ready: s.ready,
      bots: s.bots,
      /** Before the review only the seat's own words; the others' as a count of answers that start with the letter. */
      ans: open ? s.ans : s.ans.map((a, i) => (i === seat ? a : [])),
      filled: s.ans.map((a) => a.filter((w) => startsOk(s.locale, rd.letter, w)).length),
      known: open ? s.known : [],
      strikes: open ? s.strikes : [],
      marks: sc?.marks ?? [],
      pts: sc?.pts ?? [],
    };
  },
};

export type StopView = {
  locale: Locale;
  phase: StopPhase;
  at: number;
  r: number;
  of: number;
  letter: string;
  cats: Round["cats"];
  stopBy: number;
  totals: number[];
  last: number[];
  ready: boolean[];
  bots: boolean[];
  ans: string[][];
  filled: number[];
  known: boolean[][];
  strikes: number[][][];
  marks: Mark[][];
  pts: number[][];
};
