import { analyse, botMove, teach, type Move, type State } from "./engine";

type Req = { id: number; state: State } & (
  | { kind?: "bot"; level: "easy" | "medium" | "hard" }
  | { kind: "teach" }
  | { kind: "review"; states: State[] }
);

self.onmessage = (e: MessageEvent<Req>) => {
  const r = e.data;
  const post = (m: unknown) => (self as unknown as Worker).postMessage(m);
  if (r.kind === "review") {
    // one position at a time, so the page can show progress; a slow position drops the rest to a shallower search
    let depth = 3;
    const out: { move: Move | null; score: number }[] = [];
    r.states.forEach((s, k) => {
      const t = Date.now();
      out.push(analyse(s, depth));
      if (Date.now() - t > 700) depth = 2;
      post({ id: r.id, k, of: r.states.length });
    });
    post({ id: r.id, review: out });
    return;
  }
  post(r.kind === "teach" ? { id: r.id, lesson: teach(r.state) } : { id: r.id, move: botMove(r.state, r.level) });
};
