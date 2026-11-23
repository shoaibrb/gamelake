/**
 * Hopsketch (Guess the Drawing): 2–8 people take turns. The artist picks one of three words and draws it;
 * everyone else types guesses. Letters a guess gets in the right place fill in that player's blanks (a few
 * points each); the first person to type the whole word wins the turn (more the sooner) and the turn ends.
 * The artist scores when someone gets it. Letters of the word also appear for everyone as the clock runs down.
 *
 * Shared by the browser and the table server (tables/src/plugins/hopsketch.ts), so keep it free of React and
 * browser APIs. The word is only known to the table and the artist (and people who guessed it) until the
 * turn ends. Strokes use Draw Together's protocol (pieces while drawing, ops once finished) and are wiped
 * at every new turn.
 */
import type { Locale } from "@/lib/i18n";
import { cleanHead, MAX_STROKE_CHARS, validPts, type Head, type Op, type OpOut, type Piece } from "../drawtogether/engine";
import type { WordList } from "./words";

export const TURN_SECONDS = [60, 80, 100] as const;
export const ROUND_COUNTS = [1, 2, 3] as const;
/** Seconds to pick a word, and to look at the answer between turns. */
export const PICK_S = 15;
export const REVEAL_S = 6;
/** Points: difficulty multiplier, bonus for the first right guesses, and the artist's share per right guess. */
export const DIFF_MULT = [1, 1.25, 1.5] as const;
/** The winner of a turn: 50 + 100 → 20 over the turn; each letter found in the right place: 5 (× difficulty). */
export const WIN_BONUS = 50;
export const LETTER_PTS = 5;
/** A guess uncovers at most this many new letters, and letters never uncover the whole word. */
export const LETTERS_PER_GUESS = 2;
/** The artist's share of the winner's points. */
export const ARTIST_SHARE = 0.5;

export type Phase = "pick" | "draw" | "reveal" | "over";
export type Diff = 0 | 1 | 2;
/** Things that happened, sent once to the seats that may see them. */
export type Ev =
  /** a wrong guess (everyone sees it) */
  | { k: "g"; s: number; t: string }
  /** `s` got it right, for `p` points */
  | { k: "ok"; s: number; p: number }
  /** only to the guesser: their guess put `n` new letters in place, for `p` points */
  | { k: "letters"; n: number; p: number }
  /** only to the guesser: one letter off / part of the answer */
  | { k: "close"; t: string }
  | { k: "part"; t: string }
  /** `s` liked the drawing */
  | { k: "like"; s: number };

type Seeded = () => number;

export type HS = {
  n: number;
  lang: Locale;
  /** Word list: "xmas" draws Christmas words (the Christmas Drawing Game page, table option `theme`). */
  theme?: "xmas";
  rounds: number;
  turnMs: number;
  phase: Phase;
  round: number;
  /** Seats in drawing order; `at` is the index of the current artist. */
  order: number[];
  at: number;
  artist: number;
  /** Turn number (strokes are wiped when it changes). */
  tn: number;
  choices: { w: string; d: Diff }[];
  /** The drawing's shape this turn (width / height), from the artist's screen, so a wide screen draws wide. */
  ar: number;
  word: string;
  d: Diff;
  phaseEnds: number;
  drawStart: number;
  /** Letter positions shown to everyone. */
  hints: number[];
  /** Letter positions each guesser has found with their own guesses this turn. */
  found: number[][];
  score: number[];
  turnPts: number[];
  /** Seats that got it this turn, in order. */
  got: number[];
  liked: boolean[];
  likesTotal: number[];
  gotTotal: number[];
  fastest: { s: number; ms: number } | null;
  used: string[];
  seed: number;
  bots: boolean[];
  /** Strokes of this turn. */
  ops: Op[];
  bytes: number;
  sent: number[];
  own: boolean[];
  pv: (Piece & { s: number })[][];
  ev: Ev[][];
  open: Record<string, { hd: Head; p: string[]; len: number }>;
  lastGuess: number[];
  /** Something changed that everyone should see (a phase, a score). */
  dirty: boolean;
};

/* ---------------- words and guesses ---------------- */

/** Katakana → hiragana (the same as shared/kana's toHiragana, kept here so the page doesn't load the whole kana file). */
const toHiragana = (s: string) => s.normalize("NFC").replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

/** Lower case, no accents, single spaces, letters and digits only (so "Ice-cream!" matches "ice cream"). */
export function norm(t: string): string {
  // Japanese: katakana counts as hiragana (ネコ = ねこ); kana, ー and kanji stay, ゛ ゜ are put back after NFD
  return toHiragana(t)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ı/g, "i")
    .replace(/ł/g, "l")
    .replace(/ß/g, "ss")
    .normalize("NFC")
    // Hangul syllables are kept whole (NFD had split them into jamo, which the line below used to throw away)
    .replace(/[^a-z0-9\u3040-\u309f\u30fc\u4e00-\u9fff\uac00-\ud7a3]+/g, " ")
    .trim();
}
const squash = (t: string) => norm(t).replace(/ /g, "");

function edits(a: string, b: string, cap: number): number {
  if (Math.abs(a.length - b.length) > cap) return cap + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      best = Math.min(best, cur[j]);
    }
    if (best > cap) return cap + 1;
    prev = cur;
  }
  return prev[b.length];
}

/** How a guess compares with the word: right, one or two letters off, part of it, or not. */
export function judge(guess: string, word: string): "right" | "close" | "part" | "no" {
  const g = squash(guess), w = squash(word);
  if (!g) return "no";
  if (g === w) return "right";
  const cap = w.length >= 8 ? 2 : w.length >= 4 ? 1 : 0;
  if (cap && edits(g, w, cap) <= cap) return "close";
  const gw = norm(guess).split(" "), ww = norm(word).split(" ");
  // a whole word of a longer answer ("ice" for "ice cream"), or the answer inside a longer guess
  if (ww.length > 1 && gw.some((x) => x.length >= 3 && ww.includes(x))) return "part";
  if (g.length > w.length && g.includes(w)) return "close";
  return "no";
}

/** The word as everyone sees it: letters hidden (null) except the hints; spaces and dashes stay. */
export function maskOf(word: string, hints: number[]): (string | null)[] {
  return [...word].map((ch, i) => (/[\s\-'’]/.test(ch) || hints.includes(i) ? ch : null));
}

function mulberry(seed: number): Seeded {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** The next random number for this game (kept in the state, so a saved game goes on the same way). */
function rnd(s: HS): number {
  const r = mulberry(s.seed)();
  s.seed = (s.seed + 0x9e3779b9) >>> 0;
  return r;
}

/** The word lists this copy of the engine knows, keyed "<lang>" or "xmas:<lang>". The table registers every language
 * (`words.ts` `registerAllWords`); a page loads only its own language first (`loadWords`), so the drawing page doesn't
 * carry twelve word lists in its first scripts. */
const LISTS: Record<string, WordList> = {};
export function setWords(key: string, list: WordList): void {
  LISTS[key] = list;
}
function pickWords(s: HS): { w: string; d: Diff }[] {
  const lists = (s.theme === "xmas" ? LISTS[`xmas:${s.lang}`] ?? LISTS[`xmas:en`] : undefined) ?? LISTS[s.lang] ?? LISTS.en;
  const out: { w: string; d: Diff }[] = [];
  ([0, 1, 2] as Diff[]).forEach((d) => {
    const pool = [lists.e, lists.m, lists.h][d];
    let w = pool[Math.floor(rnd(s) * pool.length)];
    for (let k = 0; k < 20 && (s.used.includes(w) || out.some((o) => o.w === w)); k++) w = pool[Math.floor(rnd(s) * pool.length)];
    out.push({ w, d });
  });
  return out;
}

/* ---------------- the game ---------------- */

export type HsOptions = { rounds?: number; seconds?: number; theme?: string };

export function newGame(n: number, lang: Locale, seed: number, now: number, bots: boolean[] = [], opt: HsOptions = {}): HS {
  const rounds = ROUND_COUNTS.includes(opt.rounds as 1) ? (opt.rounds as number) : n > 5 ? 1 : 2;
  const secs = TURN_SECONDS.includes(opt.seconds as 60) ? (opt.seconds as number) : 80;
  const s: HS = {
    n,
    lang,
    ...(opt.theme === "xmas" ? { theme: "xmas" as const } : {}),
    rounds,
    turnMs: secs * 1000,
    phase: "pick",
    round: 1,
    order: Array.from({ length: n }, (_, i) => i),
    at: -1,
    artist: -1,
    tn: 0,
    choices: [],
    ar: 1,
    word: "",
    d: 0,
    phaseEnds: 0,
    drawStart: 0,
    hints: [],
    found: Array.from({ length: n }, () => []),
    score: new Array(n).fill(0),
    turnPts: new Array(n).fill(0),
    got: [],
    liked: new Array(n).fill(false),
    likesTotal: new Array(n).fill(0),
    gotTotal: new Array(n).fill(0),
    fastest: null,
    used: [],
    seed: seed >>> 0,
    bots: Array.from({ length: n }, (_, i) => !!bots[i]),
    ops: [],
    bytes: 0,
    sent: new Array(n).fill(0),
    own: new Array(n).fill(false),
    pv: Array.from({ length: n }, () => []),
    ev: Array.from({ length: n }, () => []),
    open: {},
    lastGuess: new Array(n).fill(0),
    dirty: true,
  };
  // a random seat starts, then everyone in turn
  const first = Math.floor(rnd(s) * n);
  s.order = Array.from({ length: n }, (_, i) => (first + i) % n);
  nextTurn(s, now);
  return s;
}

const people = (s: HS) => s.order.filter((i) => !s.bots[i]);

/** Hand the pen to the next person; after the last one, the next round; after the last round, the end. */
export function nextTurn(s: HS, now: number) {
  if (people(s).length < 2 && s.n > 1) return endGame(s);
  for (let k = 0; k <= s.n; k++) {
    s.at++;
    if (s.at >= s.order.length) {
      s.at = 0;
      s.round++;
      if (s.round > s.rounds) return endGame(s);
    }
    if (!s.bots[s.order[s.at]]) break;
  }
  s.artist = s.order[s.at];
  s.tn++;
  s.phase = "pick";
  s.choices = pickWords(s);
  s.ar = 1;
  s.word = "";
  s.hints = [];
  s.found = Array.from({ length: s.n }, () => []);
  s.got = [];
  s.turnPts = new Array(s.n).fill(0);
  s.liked = new Array(s.n).fill(false);
  s.phaseEnds = now + PICK_S * 1000;
  s.ops = [];
  s.bytes = 0;
  s.sent = new Array(s.n).fill(0);
  s.pv = Array.from({ length: s.n }, () => []);
  s.open = {};
  s.dirty = true;
}

function endGame(s: HS) {
  s.phase = "over";
  s.phaseEnds = 0;
  s.dirty = true;
}

/** Shapes a drawing may have (width / height): from a tall phone to a wide screen. */
export const AR_MIN = 0.75;
export const AR_MAX = 1.8;
export const cleanAr = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.round(Math.max(AR_MIN, Math.min(AR_MAX, v)) * 100) / 100 : 1);

/** The artist chose a word (or the clock chose for them), on a screen of shape `ar`. */
export function choose(s: HS, i: number, now: number, ar?: number) {
  if (s.phase !== "pick") return;
  s.ar = cleanAr(ar ?? 1);
  const c = s.choices[Math.max(0, Math.min(s.choices.length - 1, Math.floor(i)))];
  if (!c) return;
  s.word = c.w;
  s.d = c.d;
  s.used.push(c.w);
  s.phase = "draw";
  s.drawStart = now;
  s.phaseEnds = now + s.turnMs;
  s.dirty = true;
}

const round5 = (v: number) => Math.round(v / 5) * 5;

/** Points for typing the word `ms` into the turn. */
export function guessPoints(s: HS, ms: number): number {
  const f = Math.max(0, Math.min(1, ms / s.turnMs));
  return round5((WIN_BONUS + 20 + 80 * (1 - f)) * DIFF_MULT[s.d]);
}

/** `seat` typed the word: they win the turn, the artist gets a share, and the turn ends. */
export function gotIt(s: HS, seat: number, now: number) {
  if (s.phase !== "draw" || seat === s.artist || s.got.includes(seat) || seat < 0 || seat >= s.n) return;
  const ms = now - s.drawStart;
  const p = guessPoints(s, ms);
  s.got.push(seat);
  s.turnPts[seat] += p;
  s.score[seat] += p;
  s.gotTotal[seat]++;
  if (!s.fastest || ms < s.fastest.ms) s.fastest = { s: seat, ms };
  const a = round5(p * ARTIST_SHARE);
  s.turnPts[s.artist] += a;
  s.score[s.artist] += a;
  for (let k = 0; k < s.n; k++) s.ev[k].push({ k: "ok", s: seat, p });
  s.dirty = true;
  endTurn(s, now);
}

/** Positions of the word's letters (not spaces or dashes), in order. */
const letterSlots = (word: string) => [...word].map((ch, i) => (/[\s\-'’]/.test(ch) ? -1 : i)).filter((i) => i >= 0);

/**
 * A wrong guess: letters in the right place (letter by letter, ignoring spaces) fill in that player's blanks,
 * a few points each. At most LETTERS_PER_GUESS new ones a guess, and never the last hidden letter, so the
 * word itself still has to be typed. Returns the number of new letters.
 */
export function findLetters(s: HS, seat: number, guess: string): number {
  if (seat === s.artist || seat < 0 || seat >= s.n) return 0;
  const g = squash(guess);
  const slots = letterSlots(s.word);
  const w = slots.map((i) => squash(s.word[i]));
  const mine = s.found[seat];
  const known = new Set([...mine, ...s.hints]);
  // a guess of one letter repeated ("eeeee") finds nothing
  if (g.length >= 3 && new Set(g).size === 1) return 0;
  let added = 0;
  for (let k = 0; k < Math.min(g.length, slots.length) && added < LETTERS_PER_GUESS; k++) {
    if (!w[k] || g[k] !== w[k] || known.has(slots[k])) continue;
    if (known.size >= slots.length - 1) break;
    mine.push(slots[k]);
    known.add(slots[k]);
    added++;
  }
  if (added) {
    const p = round5(added * LETTER_PTS * DIFF_MULT[s.d]) || added * LETTER_PTS;
    s.turnPts[seat] += p;
    s.score[seat] += p;
    s.ev[seat].push({ k: "letters", n: added, p });
    s.dirty = true;
  }
  return added;
}

/** Time's up (or someone got it, or the artist left): show the word for a few seconds. */
export function endTurn(s: HS, now: number) {
  if (s.phase !== "draw" && s.phase !== "pick") return;
  if (s.phase === "pick") s.word = s.choices[0]?.w ?? "";
  s.phase = "reveal";
  s.phaseEnds = now + REVEAL_S * 1000;
  s.open = {};
  s.dirty = true;
}

/** Show another letter (at half time and at three quarters). */
function hintsDue(s: HS, now: number) {
  const letters = [...s.word].map((ch, i) => (/[\s\-'’]/.test(ch) ? -1 : i)).filter((i) => i >= 0);
  const f = (now - s.drawStart) / s.turnMs;
  const want = letters.length < 3 ? 0 : (f >= 0.5 ? 1 : 0) + (f >= 0.75 && letters.length >= 5 ? 1 : 0);
  while (s.hints.length < want) {
    const free = letters.filter((i) => !s.hints.includes(i));
    if (!free.length) break;
    s.hints.push(free[Math.floor(rnd(s) * free.length)]);
    s.dirty = true;
  }
}
/** When the next hint is due (epoch ms), or null. */
function nextHintAt(s: HS): number | null {
  const letters = [...s.word].filter((ch) => !/[\s\-'’]/.test(ch)).length;
  if (letters < 3) return null;
  if (s.hints.length < 1) return s.drawStart + s.turnMs * 0.5;
  if (s.hints.length < 2 && letters >= 5) return s.drawStart + s.turnMs * 0.75;
  return null;
}

/** Move the game on to `now`. Returns true when something everyone should see changed. */
export function step(s: HS, now: number, bots?: boolean[]): boolean {
  if (bots)
    for (let i = 0; i < s.n; i++)
      if (!!bots[i] !== s.bots[i]) {
        s.bots[i] = !!bots[i];
        s.dirty = true;
      }
  if (s.phase !== "over") {
    // the artist left mid-turn: that turn ends; too few people left: the game ends
    if (people(s).length < 2 && s.n > 1) endGame(s);
    else if (s.bots[s.artist] && (s.phase === "pick" || s.phase === "draw")) endTurn(s, now);
  }
  if (s.phase === "pick" && now >= s.phaseEnds) choose(s, Math.floor(rnd(s) * s.choices.length), now);
  if (s.phase === "draw") {
    hintsDue(s, now);
    if (now >= s.phaseEnds) endTurn(s, now);
  }
  if (s.phase === "reveal" && now >= s.phaseEnds) nextTurn(s, now);
  const d = s.dirty;
  s.dirty = false;
  return d;
}

/** When the table should wake the game next (epoch ms). */
export function wakeAt(s: HS): number | null {
  if (s.phase === "over") return null;
  if (s.phase === "draw") return Math.min(s.phaseEnds, nextHintAt(s) ?? Infinity);
  return s.phaseEnds;
}

/* ---------------- messages from the browsers ---------------- */

const validId = (v: unknown): v is string => typeof v === "string" && /^[A-Za-z0-9]{4,16}$/.test(v);
const MAX_TURN_BYTES = 600_000;
export const GUESS_MAX = 40;

/** A message from `seat`: a word pick, strokes, undo or clear (artist); a guess or a like (the others); hello. */
/** `shown`: the table's chat filter for wrong guesses (online only; the same device needs none). */
export function input(s: HS, seat: number, d: unknown, now: number, shown?: (t: string) => boolean) {
  if (!d || typeof d !== "object" || seat < 0 || seat >= s.n) return;
  const m = d as Record<string, unknown>;
  // hello: which turn this page has, and how many of its ops (a fresh page has 0)
  if (typeof m.h === "number") {
    const same = m.tn === s.tn;
    s.sent[seat] = same ? Math.max(0, Math.min(s.ops.length, Math.floor(m.h))) : 0;
    s.own[seat] = !same || m.f === 1;
  }
  const artist = seat === s.artist;
  if (artist && typeof m.pick === "number") choose(s, m.pick, now, m.ar as number);
  if (artist && s.phase === "draw") {
    if (Array.isArray(m.a)) strokes(s, seat, m.a);
    if (validId(m.u)) {
      s.ops.push({ k: "u", id: m.u });
    }
    if (validId(m.r)) s.ops.push({ k: "r", id: m.r });
    if (m.x === 1) s.ops.push({ k: "x" });
  }
  if (!artist && typeof m.g === "string" && s.phase === "draw" && !s.got.includes(seat) && !s.bots[seat]) {
    if (now - s.lastGuess[seat] < 600) return;
    s.lastGuess[seat] = now;
    guessFrom(s, seat, m.g, now, shown);
  }
  if (m.like === 1 && !artist && (s.phase === "draw" || s.phase === "reveal") && !s.liked[seat]) {
    s.liked[seat] = true;
    s.likesTotal[s.artist]++;
    for (let k = 0; k < s.n; k++) s.ev[k].push({ k: "like", s: seat });
    s.dirty = true;
  }
  // keep each seat's waiting events short (a page that's gone doesn't need a pile)
  for (const q of s.ev) if (q.length > 60) q.splice(0, q.length - 60);
}

/** `seat` typed a guess (online, or on the shared device): the word wins the turn; otherwise letters may fill in. */
export function guessFrom(s: HS, seat: number, raw: string, now: number, shown?: (t: string) => boolean) {
  if (s.phase !== "draw" || seat === s.artist || s.got.includes(seat) || s.bots[seat]) return;
  const t = raw.replace(/\s+/g, " ").trim().slice(0, GUESS_MAX);
  if (!t) return;
  const j = judge(t, s.word);
  if (j === "right") return gotIt(s, seat, now);
  findLetters(s, seat, t);
  if (j === "close") s.ev[seat].push({ k: "close", t });
  else if (j === "part") s.ev[seat].push({ k: "part", t });
  // wrong guesses go to everyone (half the fun), unless the table's chat filter stops them: then only the guesser sees it
  else if (shown && !shown(t)) s.ev[seat].push({ k: "g", s: seat, t });
  else for (let k = 0; k < s.n; k++) s.ev[k].push({ k: "g", s: seat, t });
}

function strokes(s: HS, seat: number, list: unknown[]) {
  for (const raw of list.slice(0, 24)) {
    if (!raw || typeof raw !== "object") continue;
    const pc = raw as Record<string, unknown>;
    if (!validId(pc.i) || !validPts(pc.p, 6000)) continue;
    let st = s.open[pc.i];
    if (st && pc.hd) {
      delete s.open[pc.i];
      st = undefined as unknown as typeof st;
    }
    if (!st) {
      const hd = cleanHead(pc.hd);
      if (!hd) continue;
      const ids = Object.keys(s.open);
      if (ids.length >= 4) delete s.open[ids[0]];
      st = s.open[pc.i] = { hd, p: [], len: 0 };
    }
    if (pc.p) {
      if (st.len + pc.p.length + 1 > MAX_STROKE_CHARS) continue;
      st.p.push(pc.p);
      st.len += pc.p.length + 1;
    }
    for (let k = 0; k < s.n; k++) {
      if (k === seat) continue;
      const q = s.pv[k];
      if (q.reduce((n, x) => n + x.p.length, 0) + pc.p.length < 40_000) q.push({ s: seat, i: pc.i, ...(pc.hd ? { hd: st.hd } : {}), p: pc.p, ...(pc.e === 1 ? { e: 1 as const } : {}) });
    }
    if (pc.e === 1) {
      delete s.open[pc.i];
      if (!st.p.length) continue;
      const p = st.p.join(".");
      if (s.bytes + p.length > MAX_TURN_BYTES) continue;
      s.bytes += p.length;
      s.ops.push({ k: "s", id: pc.i, s: seat, hd: st.hd, p });
    }
  }
}

/* ---------------- what each seat gets ---------------- */

export type Snap = { tn: number; ar?: number; n?: number; o?: OpOut[]; pv?: (Piece & { s: number })[]; ev?: Ev[] };

/** New strokes, previews and events for `seat` (null if nothing). */
export function snap(s: HS, seat: number): Snap | null {
  const out: Snap = { tn: s.tn, ...(s.phase === "draw" ? { ar: s.ar } : {}) };
  let from = s.sent[seat] ?? 0;
  if (from < s.ops.length) {
    const list: OpOut[] = [];
    let chars = 0;
    out.n = from;
    while (from < s.ops.length && (chars < 14_000 || !list.length)) {
      const op = s.ops[from];
      if (op.k === "s" && op.s === seat && !s.own[seat]) {
        list.push({ k: "s", id: op.id, s: op.s, me: 1 });
        chars += 40;
      } else {
        list.push(op);
        chars += op.k === "s" ? op.p.length + 120 : 30;
      }
      from++;
    }
    out.o = list;
    s.sent[seat] = from;
    if (from >= s.ops.length) s.own[seat] = false;
  }
  if (s.pv[seat]?.length) out.pv = s.pv[seat].splice(0, 80);
  if (s.ev[seat]?.length) out.ev = s.ev[seat].splice(0, 40);
  return out.o || out.pv || out.ev ? out : null;
}

/** The game as `seat` may see it: the word only for the artist, people who got it, and once the turn is over. */
export function view(s: HS, seat: number) {
  const knows = seat === s.artist || s.got.includes(seat) || s.phase === "reveal" || s.phase === "over";
  return {
    phase: s.phase,
    round: s.round,
    rounds: s.rounds,
    artist: s.artist,
    order: s.order,
    tn: s.tn,
    ar: s.ar,
    ends: s.phaseEnds,
    turnS: s.turnMs / 1000,
    d: s.d,
    word: knows ? s.word : null,
    // your own blanks: the letters everyone gets as the clock runs down, plus the ones your guesses found
    mask: s.phase === "draw" ? maskOf(s.word, seat >= 0 && s.found[seat] ? [...s.hints, ...s.found[seat]] : s.hints) : null,
    found: seat >= 0 && s.found[seat] ? s.found[seat].length : 0,
    choices: seat === s.artist && s.phase === "pick" ? s.choices : null,
    score: s.score,
    turnPts: s.turnPts,
    got: s.got,
    likes: s.liked.filter(Boolean).length,
    liked: !!s.liked[seat],
    likesTotal: s.likesTotal,
    gotTotal: s.gotTotal,
    fastest: s.fastest,
    bots: s.bots,
  };
}
export type HsView = ReturnType<typeof view>;

/** Who won: the highest score (a tie for first is a draw). */
export function result(s: HS): { winner: number | "draw" } | null {
  if (s.phase !== "over") return null;
  const best = Math.max(...s.score);
  const top = s.score.map((v, i) => (v === best ? i : -1)).filter((i) => i >= 0);
  return { winner: top.length === 1 ? top[0] : "draw" };
}
