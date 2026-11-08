import { inCheck, legal, make, name, type Move, type State } from "./engine";

/** The position as a FEN string, which is what Stockfish reads. */
export function toFEN(s: State): string {
  const rows: string[] = [];
  for (let r = 0; r < 8; r++) {
    let row = "";
    let empty = 0;
    for (let f = 0; f < 8; f++) {
      const p = s.b[r * 8 + f];
      if (!p) empty++;
      else {
        if (empty) row += empty;
        empty = 0;
        row += p;
      }
    }
    rows.push(row + (empty || ""));
  }
  return `${rows.join("/")} ${s.turn} ${s.castle || "-"} ${s.ep >= 0 ? name(s.ep) : "-"} ${s.half} ${s.full}`;
}

/** One position as Stockfish sees it: the best move, the score in pawns (+ good for white), and the best line. */
export type SfEval = {
  move: Move | null;
  score: number;
  /** Set when the position is a forced mate: + means white mates in that many moves, − means black does. */
  mate?: number;
  /** The best line from here, as moves (a few of them). */
  pv?: Move[];
};

/** UCI move text (e2e4, e7e8q) to one of the legal moves here. */
function fromUci(s: State, uci: string): Move | null {
  const promo = uci[4]?.toLowerCase();
  return legal(s).find((m) => name(m.from) + name(m.to) === uci.slice(0, 4) && (m.promo?.toLowerCase() ?? undefined) === promo) ?? null;
}

function parsePv(s: State, tokens: string[]): Move[] {
  const out: Move[] = [];
  let cur = s;
  for (const t of tokens.slice(0, 6)) {
    const m = fromUci(cur, t);
    if (!m) break;
    out.push(m);
    cur = make(cur, m);
  }
  return out;
}

const ENGINE = "/stockfish/stockfish-19-lite-single.js";

/**
 * Looks at every position of a game with Stockfish (a WebAssembly build in a Web Worker, loaded only now).
 * Rejects if the engine can't be loaded or stops answering, so the caller can fall back to the built-in search.
 */
export function stockfishReview(
  states: State[],
  onProgress: (done: number, total: number) => void,
  cancelled: () => boolean,
): Promise<SfEval[]> {
  return new Promise((resolve, reject) => {
    let w: Worker;
    try {
      w = new Worker(ENGINE);
    } catch (e) {
      reject(e);
      return;
    }
    const out: SfEval[] = [];
    let stage: "uci" | "ready" | "go" = "uci";
    let k = 0;
    let last: { score: number; mate?: number; pv: string[] } | null = null;
    let timer = 0;
    const done = (fn: () => void) => {
      clearTimeout(timer);
      w.terminate();
      fn();
    };
    const arm = () => {
      clearTimeout(timer);
      // the first answer can take a while (the engine file downloads once); later ones are quick
      timer = window.setTimeout(() => done(() => reject(new Error("stockfish timeout"))), stage === "go" && k > 0 ? 15000 : 40000);
    };
    const next = () => {
      if (cancelled()) return done(() => reject(new Error("cancelled")));
      while (k < states.length && !legal(states[k]).length) {
        // a finished game: mate or stalemate, no search needed
        const s = states[k];
        const white = s.turn === "w";
        const mated = inCheck(s);
        out.push({ move: null, score: mated ? (white ? -15 : 15) : 0, mate: mated ? 0 : undefined, pv: [] });
        k++;
        onProgress(k, states.length);
      }
      if (k >= states.length) return done(() => resolve(out));
      stage = "go";
      last = null;
      w.postMessage(`position fen ${toFEN(states[k])}`);
      w.postMessage("go depth 13 movetime 300");
      arm();
    };
    w.onerror = () => done(() => reject(new Error("stockfish failed")));
    w.onmessage = (e: MessageEvent<string>) => {
      const line = typeof e.data === "string" ? e.data : "";
      if (stage === "uci" && line === "uciok") {
        stage = "ready";
        w.postMessage("setoption name Hash value 16");
        w.postMessage("isready");
        arm();
      } else if (stage === "ready" && line === "readyok") {
        w.postMessage("ucinewgame");
        next();
      } else if (stage === "go") {
        if (line.startsWith("info") && line.includes(" score ")) {
          const m = line.match(/ score (cp|mate) (-?\d+)/);
          const pv = line.match(/ pv (.+)$/);
          if (m && pv) {
            const v = Number(m[2]);
            const white = states[k].turn === "w" ? 1 : -1;
            last =
              m[1] === "mate"
                ? { score: (v > 0 ? 15 : -15) * white, mate: v * white, pv: pv[1].split(" ") }
                : { score: Math.max(-15, Math.min(15, (v / 100) * white)), pv: pv[1].split(" ") };
          }
        } else if (line.startsWith("bestmove")) {
          const s = states[k];
          const best = fromUci(s, line.split(" ")[1] ?? "");
          out.push({ move: best, score: last?.score ?? 0, mate: last?.mate, pv: last ? parsePv(s, last.pv) : [] });
          k++;
          onProgress(k, states.length);
          next();
        }
        arm();
      }
    };
    w.postMessage("uci");
    arm();
  });
}
