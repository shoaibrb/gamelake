import { botMove, teach, type Level, type State } from "./engine";

type Req = { id: number; state: State; hist: string[] } & ({ kind: "bot"; level: Level } | { kind: "teach" });

self.onmessage = (e: MessageEvent<Req>) => {
  const r = e.data;
  const reply = r.kind === "bot" ? { id: r.id, move: botMove(r.state, r.level, r.hist) } : { id: r.id, lesson: teach(r.state, r.hist) };
  (self as unknown as Worker).postMessage(reply);
};
