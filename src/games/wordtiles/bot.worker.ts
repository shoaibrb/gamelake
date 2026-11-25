import type { State } from "./engine";
import { bestPlay, hopsMove, makeLexicon, type Level, type Lexicon } from "./movegen";

/**
 * Hops thinks here, so the page never freezes while he searches the board. The page sends the language's word list once
 * (`words`), then asks for a move (`move`: Hops' move at a level) or Teach me (`best`: the best play for a rack).
 */
type Req =
  | { k: "words"; l: string; words: string[]; common: number }
  | { k: "move"; id: number; s: State; seat: number; level: Level; seed: number }
  | { k: "best"; id: number; s: State; rack: string[] };

let lex: Lexicon | null = null;
let lang = "";

function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

self.onmessage = (e: MessageEvent<Req>) => {
  const r = e.data;
  const post = (x: unknown) => (self as unknown as Worker).postMessage(x);
  if (r.k === "words") {
    if (lang !== r.l) {
      lex = makeLexicon(r.words, r.common);
      lang = r.l;
    }
    post({ k: "ready", l: r.l });
    return;
  }
  if (!lex) return post({ id: r.id, move: null });
  if (r.k === "move") post({ id: r.id, move: hopsMove(r.s, r.seat, lex, r.level, seeded(r.seed)) });
  else post({ id: r.id, best: bestPlay(r.s, r.rack, lex) });
};
