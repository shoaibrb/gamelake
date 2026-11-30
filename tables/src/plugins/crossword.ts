import de from "../../../src/games/crossword/lib/de.json";
import en from "../../../src/games/crossword/lib/en.json";
import es from "../../../src/games/crossword/lib/es.json";
import fr from "../../../src/games/crossword/lib/fr.json";
import it from "../../../src/games/crossword/lib/it.json";
import ja from "../../../src/games/crossword/lib/ja.json";
import ko from "../../../src/games/crossword/lib/ko.json";
import nl from "../../../src/games/crossword/lib/nl.json";
import pl from "../../../src/games/crossword/lib/pl.json";
import pt from "../../../src/games/crossword/lib/pt.json";
import sv from "../../../src/games/crossword/lib/sv.json";
import tr from "../../../src/games/crossword/lib/tr.json";
import type { Locale } from "../../../src/lib/i18n";
import type { LivePlugin, Rand, TableCtx } from "./types";
import { paceOf } from "./botLevel";

/**
 * Crossword online (29 Nov 2026, the approved "Highlighter" canvas): two people on one full 9 × 9 grid from the
 * language's library (src/games/crossword/lib/<l>.json, the same grids the page plays).
 * - Challenge: each solves their own copy; the table keeps every seat's letters, sends only how many squares each
 *   has right, and the first to a fully right grid wins.
 * - Together: one shared grid; every letter goes to the table and back to both, with the other's cursor.
 * The round waits on its "ready" card until both press Start (Hops is ready at once). Check answers the asking seat
 * with its wrong squares. Hops in a seat (empty or left) fills a right square every few seconds, unless the table's
 * `hops` option is "0".
 */
type Diff = "easy" | "medium" | "hard";
type Lib = Record<Diff, string[]>;
const LIBS: Record<Locale, Lib> = { de, en, es, fr, it, ja, ko, nl, pl, pt, sv, tr } as unknown as Record<Locale, Lib>;

type S = {
  mode: "challenge" | "together";
  d: Diff;
  idx: number;
  sol: (string | null)[];
  open: number;
  phase: "ready" | "play" | "done";
  ready: boolean[];
  startAt: number;
  /** Per seat (Challenge), or one shared row at [0] (Together). */
  letters: string[][];
  prog: number[];
  secs: (number | null)[];
  winner: number | "draw" | null;
  bots: boolean[];
  botAt: number[];
  /** How long each seat's bot waits between squares, as a share of BOT_MS (fillers by band, botLevel.ts paceOf). */
  pace?: number[];
  hops: boolean;
  cur: number[];
  /** Per seat: the other's cursor still to send. */
  curQ: (number | null)[];
  rng: number;
  gen: number;
  dirty: boolean;
};

const BOT_MS: Record<Diff, number> = { easy: 5200, medium: 6600, hard: 8200 };

function r01(s: S): number {
  let t = (s.rng = (s.rng + 0x6d2b79f5) | 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const right = (s: S, row: string[]) => s.sol.reduce((n, v, i) => n + (v !== null && row[i] === v ? 1 : 0), 0);
const rowOf = (s: S, seat: number) => s.letters[s.mode === "together" ? 0 : seat];

function solved(s: S, seat: number, now: number) {
  const secs = Math.max(1, Math.round((now - s.startAt) / 1000));
  if (s.mode === "together") {
    s.secs = s.secs.map(() => secs);
    s.winner = "draw";
    s.phase = "done";
  } else if (s.secs[seat] === null) {
    s.secs[seat] = secs;
    if (s.winner === null) {
      s.winner = seat;
      s.phase = "done";
    }
  }
}

function put(s: S, seat: number, i: number, ch: string, now: number) {
  if (s.phase !== "play" || !Number.isInteger(i) || i < 0 || i > 80 || s.sol[i] === null) return;
  const row = rowOf(s, seat);
  if (row[i] === ch) return;
  row[i] = ch;
  if (s.mode === "together") s.prog = s.prog.map(() => right(s, row));
  else s.prog[seat] = right(s, row);
  s.dirty = true;
  if (s.prog[seat] === s.open) solved(s, seat, now);
}

function maybeStart(s: S, now: number) {
  if (s.phase === "ready" && s.ready.every((r, i) => r || s.bots[i])) {
    s.phase = "play";
    s.startAt = now;
    s.botAt = s.bots.map((b, i) => (b && s.hops ? now + BOT_MS[s.d] * (0.7 + r01(s) * 0.6) * (s.pace?.[i] ?? 1) : 0));
    s.dirty = true;
  }
}

export const crossword: LivePlugin<S> = {
  kind: "live",
  hz: 0,
  init(seats, rand: Rand, round, now, ctx?: TableCtx) {
    const lib = LIBS[(ctx?.locale ?? "en") as Locale] ?? LIBS.en;
    const d = (["easy", "medium", "hard"] as const).find((x) => x === ctx?.options?.diff) ?? "medium";
    const list = lib[d];
    const idx = Math.floor(rand() * list.length);
    const sol = Array.from(list[idx]).map((ch) => (ch === "#" ? null : ch));
    const mode = ctx?.options?.mode === "together" ? "together" : "challenge";
    const bots = Array.from({ length: seats }, (_, i) => !!ctx?.bots?.[i]);
    return {
      mode,
      d,
      idx,
      sol,
      open: sol.filter((x) => x !== null).length,
      phase: "ready",
      ready: bots.slice(),
      startAt: 0,
      letters: Array.from({ length: mode === "together" ? 1 : seats }, () => sol.map(() => "")),
      prog: new Array(seats).fill(0),
      secs: new Array(seats).fill(null),
      winner: null,
      bots,
      botAt: new Array(seats).fill(0),
      hops: ctx?.options?.hops !== "0",
      cur: new Array(seats).fill(-1),
      curQ: new Array(seats).fill(null),
      rng: Math.floor(rand() * 2 ** 31),
      gen: round,
      dirty: false,
    };
  },
  input(s, seat, d, now) {
    if (seat < 0 || seat >= s.ready.length || !d || typeof d !== "object") return null;
    const m = d as { go?: unknown; l?: unknown; c?: unknown; k?: unknown };
    if (m.go === 1 && s.phase === "ready" && !s.ready[seat]) {
      s.ready[seat] = true;
      s.dirty = true;
      maybeStart(s, now);
    }
    if (Array.isArray(m.l) && m.l.length === 2 && typeof m.l[0] === "number" && typeof m.l[1] === "string" && m.l[1].length <= 2)
      put(s, seat, m.l[0], m.l[1], now);
    if (s.mode === "together" && typeof m.c === "number" && Number.isInteger(m.c) && m.c >= 0 && m.c <= 80) {
      s.cur[seat] = m.c;
      s.curQ.forEach((_, to) => to !== seat && (s.curQ[to] = m.c as number));
    }
    if (m.k === 1 && s.phase === "play") {
      const row = rowOf(s, seat);
      return { wrong: s.sol.flatMap((v, i) => (v !== null && row[i] && row[i] !== v ? [i] : [])) };
    }
    return null;
  },
  tick(s, now, _rand, ctx) {
    if (ctx?.bots) s.pace = ctx.bots.map((_, i) => paceOf(ctx, i));
    if (ctx?.bots)
      ctx.bots.forEach((on, i) => {
        if (i >= s.bots.length) return;
        if (on && !s.bots[i]) {
          s.ready[i] = true;
          if (s.phase === "play" && s.hops) s.botAt[i] = now + BOT_MS[s.d] * (s.pace?.[i] ?? 1);
        }
        if (!on) s.botAt[i] = 0;
        s.bots[i] = on;
      });
    maybeStart(s, now);
    if (s.phase === "play")
      s.botAt.forEach((at, seat) => {
        if (!at || now < at || s.phase !== "play") return;
        const row = rowOf(s, seat);
        const open = s.sol.flatMap((v, i) => (v !== null && row[i] !== v ? [i] : []));
        if (open.length) {
          const i = open[Math.floor(r01(s) * open.length)];
          put(s, seat, i, s.sol[i]!, now);
          if (s.mode === "together") s.curQ.forEach((_, to) => to !== seat && (s.curQ[to] = i));
        }
        s.botAt[seat] = now + BOT_MS[s.d] * (0.7 + r01(s) * 0.6) * (s.pace?.[seat] ?? 1);
      });
    const changed = s.dirty;
    s.dirty = false;
    return changed;
  },
  flushAt(s) {
    const t = s.botAt.filter((x) => x > 0);
    return t.length ? Math.min(...t) : null;
  },
  snap(s, seat) {
    const c = s.curQ[seat];
    if (c === null || c === undefined) return null;
    s.curQ[seat] = null;
    return { c };
  },
  result(s) {
    return s.phase === "done" && s.winner !== null ? { winner: s.winner } : null;
  },
  view(s) {
    return {
      mode: s.mode,
      d: s.d,
      idx: s.idx,
      phase: s.phase,
      ready: s.ready,
      prog: s.prog,
      secs: s.secs,
      letters: s.mode === "together" ? s.letters[0].map((x) => x || ".").join("") : undefined,
      startAt: s.startAt,
      gen: s.gen,
    };
  },
};
