/**
 * Duet Rhythm online: two people, one part each (seat 0 the melody, seat 1 the drums), each on their own device.
 * Plain TypeScript (runs in the tables Worker and the browser).
 *
 * The table picks the moment the song starts (`t0`, server time, a few seconds ahead) so both devices start the
 * same song together; each device builds the song and its notes itself (songs.ts is deterministic), plays it,
 * judges its own presses and reports 8 times a second: its score and counts, and its latest judged notes (id and
 * judgement) so the other device can show them and count duet notes hit together. A device reports `done` at
 * the song's end; when both have (or 20 s after the song should have ended) the song is over. Either player then
 * starts the next song, or the same one again (`go`). Nobody wins: the round goes on until someone leaves.
 */
export const LIVE_HZ = 8;
export const SONG_COUNT = 12;
export const LEAD_MS = 4500;
export const DIFFS = ["easy", "medium", "hard"] as const;

export type DuStats = { sc: number; pf: number; gr: number; gd: number; ms: number; cb: number; bc: number };
/** Judged notes as pairs: note id, judgement (0 perfect, 1 great, 2 good, 3 miss). */
export type DuIn = ({ k: "p"; gen: number; h: number[]; d: 0 | 1; len: number } & DuStats) | { k: "go"; song: number; diff: number; gen: number };
export type DuSnap = { k: "s"; song: number; diff: number; gen: number; t0: number; now: number; st: (DuStats | null)[]; h: number[][]; done: boolean };

export type DuLive = { song: number; diff: number; gen: number; t0: number; st: (DuStats | null)[]; h: number[][]; fin: boolean[]; len: number; done: boolean; now: number };

const fin = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const int = (v: unknown, lo: number, hi: number) => (fin(v) ? Math.max(lo, Math.min(hi, Math.floor(v))) : lo);

export function liveInit(now: number, song = 0, diff = 1): DuLive {
  return { song: int(song, 0, SONG_COUNT - 1), diff: int(diff, 0, 2), gen: 1, t0: now + LEAD_MS, st: [null, null], h: [[], []], fin: [false, false], len: 0, done: false, now };
}

export const songOpt = (v: unknown) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= 1 && n <= SONG_COUNT ? n - 1 : 0;
};
export const diffOpt = (v: unknown) => Math.max(0, DIFFS.indexOf(v as (typeof DIFFS)[number]));

export function liveInput(m: DuLive, seat: number, d: unknown, now: number) {
  const msg = d as Partial<DuIn> & Record<string, unknown>;
  if (!msg || typeof msg !== "object" || (seat !== 0 && seat !== 1)) return;
  if (msg.k === "go") {
    if (!m.done || msg.gen !== m.gen) return;
    m.song = int(msg.song, 0, SONG_COUNT - 1);
    m.diff = int(msg.diff, 0, 2);
    m.gen++;
    m.t0 = now + LEAD_MS;
    m.st = [null, null];
    m.h = [[], []];
    m.fin = [false, false];
    m.len = 0;
    m.done = false;
    return;
  }
  if (msg.k !== "p" || msg.gen !== m.gen || m.done) return;
  m.st[seat] = { sc: int(msg.sc, 0, 1e8), pf: int(msg.pf, 0, 9999), gr: int(msg.gr, 0, 9999), gd: int(msg.gd, 0, 9999), ms: int(msg.ms, 0, 9999), cb: int(msg.cb, 0, 9999), bc: int(msg.bc, 0, 9999) };
  // the latest judged notes (id, judgement pairs), at most 40 values
  m.h[seat] = Array.isArray(msg.h) ? (msg.h as unknown[]).slice(-40).map((v, i) => (i % 2 ? int(v, 0, 3) : int(v, 0, 99999))) : [];
  if (msg.d === 1) m.fin[seat] = true;
  if (fin(msg.len)) m.len = Math.max(m.len, Math.min(600, msg.len as number));
  liveTick(m, now);
}

/** The song ends when both have reported its end, or 20 s after it should have. */
export function liveTick(m: DuLive, now: number): boolean {
  m.now = now;
  if (m.done) return false;
  if ((m.fin[0] && m.fin[1]) || (m.len > 0 && now > m.t0 + m.len * 1000 + 20000)) {
    m.done = true;
    return true;
  }
  return false;
}

export function liveSnap(m: DuLive): DuSnap {
  return { k: "s", song: m.song, diff: m.diff, gen: m.gen, t0: m.t0, now: m.now, st: m.st, h: m.h, done: m.done };
}

export const liveView = (m: DuLive) => ({ song: m.song, diff: m.diff, gen: m.gen, done: m.done });

export const J_CODE = { perfect: 0, great: 1, good: 2, miss: 3 } as const;
export const J_OF = ["perfect", "great", "good", "miss"] as const;
