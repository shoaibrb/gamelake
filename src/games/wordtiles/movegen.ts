import { BLANK, CELLS, CENTRE, N, RACK, boardEmpty, check, pointsOf, type Cell, type Dict, type DictLocale, type Move, type Placed, type State } from "./engine";

/**
 * Hops' moves: every legal play for a rack (anchor squares + cross-checks over a trie, the classic way), then a pick by
 * level. Shared by the page's worker (bot.worker.ts) and the table (tables/src/plugins/wordtiles.ts). Built once per
 * language and kept.
 */

export type Trie = { kids: Map<string, number>[]; end: Uint8Array };

export function buildTrie(words: string[]): Trie {
  const kids: Map<string, number>[] = [new Map()];
  const endList: number[] = [];
  for (const w of words) {
    let n = 0;
    for (const ch of w) {
      let nx = kids[n].get(ch);
      if (nx === undefined) {
        nx = kids.length;
        kids.push(new Map());
        kids[n].set(ch, nx);
      }
      n = nx;
    }
    endList.push(n);
  }
  const end = new Uint8Array(kids.length);
  for (const n of endList) end[n] = 1;
  return { kids, end };
}

export type Lexicon = { dict: Dict; trie: Trie; common: Set<string> };

export function makeLexicon(words: string[], common: number): Lexicon {
  const set = new Set(words);
  const c = new Set(words.slice(0, common));
  return { dict: { has: (w) => set.has(w), common: c }, trie: buildTrie(words), common: c };
}

export type Found = { tiles: Placed[]; score: number; main: string };

/** Every legal play for `rack` on the board (scored), deduplicated. */
export function allMoves(st: Pick<State, "board" | "locale">, rack: string[], lex: Lexicon, limit = 4000): Found[] {
  const out: Found[] = [];
  const seen = new Set<string>();
  const b = st.board;
  const first = boardEmpty(b);
  const alpha = Object.keys(pointsOf(st.locale)).filter((c) => c !== BLANK);
  for (const across of [true, false]) {
    // read the board as rows in this direction: idx(line, pos)
    const idx = (line: number, pos: number) => (across ? line * N + pos : pos * N + line);
    for (let line = 0; line < N; line++) {
      // cross-checks: which letters may stand at each empty square, given the tiles above/below (across) or left/right
      const cross: (Set<string> | null)[] = [];
      const anchor: boolean[] = [];
      for (let pos = 0; pos < N; pos++) {
        const i = idx(line, pos);
        if (b[i]) {
          cross.push(null);
          anchor.push(false);
          continue;
        }
        let pre = "";
        let k = line - 1;
        while (k >= 0 && b[idx(k, pos)]) {
          pre = b[idx(k, pos)]!.l + pre;
          k--;
        }
        let suf = "";
        k = line + 1;
        while (k < N && b[idx(k, pos)]) {
          suf += b[idx(k, pos)]!.l;
          k++;
        }
        if (!pre && !suf) cross.push(null);
        else {
          const ok = new Set<string>();
          for (const c of alpha) if (lex.dict.has(pre + c + suf)) ok.add(c);
          cross.push(ok);
        }
        const nb =
          (pos > 0 && !!b[idx(line, pos - 1)]) || (pos < N - 1 && !!b[idx(line, pos + 1)]) || (line > 0 && !!b[idx(line - 1, pos)]) || (line < N - 1 && !!b[idx(line + 1, pos)]);
        anchor.push(first ? i === CENTRE : nb);
      }
      const allowed = (pos: number, c: string) => {
        const s = cross[pos];
        return !s || s.has(c);
      };
      const record = (placed: { pos: number; l: string; b: boolean }[], word: string) => {
        if (!placed.length || out.length >= limit) return;
        const tiles: Placed[] = placed.map((p) => (p.b ? { i: idx(line, p.pos), l: p.l, b: 1 } : { i: idx(line, p.pos), l: p.l }));
        const key = tiles
          .map((t) => `${t.i}${t.l}${t.b ? "*" : ""}`)
          .sort()
          .join(",");
        if (seen.has(key)) return;
        seen.add(key);
        const c = check(st, rack, tiles, lex.dict);
        if (c.ok) out.push({ tiles, score: c.score, main: word });
      };
      const rk = rack.slice();
      const take = (l: string): string | null => {
        let k = rk.indexOf(l);
        if (k >= 0) {
          rk.splice(k, 1);
          return l;
        }
        k = rk.indexOf(BLANK);
        if (k >= 0) {
          rk.splice(k, 1);
          return BLANK;
        }
        return null;
      };
      const placed: { pos: number; l: string; b: boolean }[] = [];
      const extendRight = (node: number, pos: number, word: string, anchorSeen: boolean) => {
        if (out.length >= limit) return;
        if (pos >= N || !b[idx(line, pos)]) {
          if (lex.trie.end[node] && anchorSeen && placed.length && (pos >= N || !b[idx(line, pos)])) record(placed, word);
        }
        if (pos >= N) return;
        const i = idx(line, pos);
        const here = b[i];
        if (here) {
          const nx = lex.trie.kids[node].get(here.l);
          if (nx !== undefined) extendRight(nx, pos + 1, word + here.l, anchorSeen);
          return;
        }
        for (const [c, nx] of lex.trie.kids[node]) {
          if (!allowed(pos, c)) continue;
          const used = take(c);
          if (!used) continue;
          placed.push({ pos, l: c, b: used === BLANK });
          extendRight(nx, pos + 1, word + c, anchorSeen || anchor[pos]);
          placed.pop();
          rk.push(used);
        }
      };
      // left parts: start positions from each anchor going left over empty non-anchor squares (or the tiles already there)
      for (let a = 0; a < N; a++) {
        if (!anchor[a]) continue;
        if (a > 0 && b[idx(line, a - 1)]) {
          // a fixed left part: the tiles already left of the anchor
          let s = a - 1;
          while (s > 0 && b[idx(line, s - 1)]) s--;
          let node = 0;
          let word = "";
          let okp = true;
          for (let p = s; p < a; p++) {
            const nx = lex.trie.kids[node].get(b[idx(line, p)]!.l);
            if (nx === undefined) {
              okp = false;
              break;
            }
            node = nx;
            word += b[idx(line, p)]!.l;
          }
          if (okp) extendRight(node, a, word, false);
          continue;
        }
        // free left part: up to the previous anchor or tile, at most RACK - 1 squares
        let room = 0;
        for (let p = a - 1; p >= 0 && room < RACK - 1; p--) {
          if (b[idx(line, p)] || anchor[p]) break;
          room++;
        }
        for (let L = 0; L <= room; L++) {
          const start = a - L;
          // place L letters from start to a-1 by walking the trie, then extend from the anchor
          const leftWalk = (node: number, pos: number, word: string) => {
            if (out.length >= limit) return;
            if (pos === a) {
              extendRight(node, a, word, false);
              return;
            }
            for (const [c, nx] of lex.trie.kids[node]) {
              if (!allowed(pos, c)) continue;
              const used = take(c);
              if (!used) continue;
              placed.push({ pos, l: c, b: used === BLANK });
              leftWalk(nx, pos + 1, word + c);
              placed.pop();
              rk.push(used);
            }
          };
          leftWalk(0, start, "");
        }
      }
    }
  }
  return out;
}

/** How good the tiles left on the rack are (Hard keeps a balanced rack). */
export function leaveValue(locale: DictLocale, left: string[]): number {
  const pts = pointsOf(locale);
  const vowels = "AEIOUYÅÄÖÜĄĘÓIİÖÜ";
  let v = 0;
  const seen = new Map<string, number>();
  let nv = 0;
  for (const c of left) {
    if (c === BLANK) v += 22;
    else if (pts[c] <= 1) v += 1.5;
    else if (pts[c] >= 8) v -= 4;
    seen.set(c, (seen.get(c) ?? 0) + 1);
    if (vowels.includes(c)) nv++;
  }
  for (const [, n] of seen) if (n > 1) v -= 3.5 * (n - 1);
  if (left.length) v -= Math.abs(nv - left.length * 0.4) * 2.5;
  return v;
}

export type Level = "easy" | "medium" | "hard";

/** Hops' choice for `seat` (a play, a swap or a pass). `rand` only picks between near-equal plays. */
export function hopsMove(st: State, seat: number, lex: Lexicon, level: Level, rand: () => number): Move {
  const rack = st.racks[seat];
  let moves = allMoves(st, rack, lex);
  if (level === "easy") moves = moves.filter((m) => lex.common.has(m.main) && m.tiles.length <= 6);
  if (moves.length) {
    moves.sort((x, y) => y.score - x.score);
    let pick: Found;
    if (level === "easy") {
      // a modest play from the middle of the list
      const k = Math.floor(moves.length * (0.08 + rand() * 0.3));
      pick = moves[Math.min(moves.length - 1, k)];
    } else if (level === "medium") {
      const top = moves.slice(0, Math.min(6, moves.length));
      pick = top[Math.floor(rand() * top.length)];
    } else {
      let best = -1e9;
      pick = moves[0];
      for (const m of moves.slice(0, 160)) {
        const left = rack.slice();
        for (const t of m.tiles) left.splice(left.indexOf(t.b ? BLANK : t.l), 1);
        const v = m.score + (st.bag.length ? leaveValue(st.locale, left) : 0);
        if (v > best) {
          best = v;
          pick = m;
        }
      }
    }
    return { kind: "play", tiles: pick.tiles };
  }
  if (st.bag.length >= RACK) {
    // swap the worst tiles: duplicates and the heavy ones
    const pts = pointsOf(st.locale);
    const sorted = rack.slice().sort((a, b) => (pts[b] ?? 0) - (pts[a] ?? 0));
    return { kind: "swap", tiles: sorted.slice(0, Math.max(1, Math.min(4, rack.length))) };
  }
  return { kind: "pass" };
}

/** The best-scoring play (Teach me), or null. */
export function bestPlay(st: Pick<State, "board" | "locale">, rack: string[], lex: Lexicon): Found | null {
  const moves = allMoves(st, rack, lex);
  if (!moves.length) return null;
  return moves.reduce((a, m) => (m.score > a.score ? m : a));
}

export type { Cell };
export const BOARD_CELLS = CELLS;
