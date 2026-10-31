import { botMove, teach, type State } from "./engine";

type Req = { id: number; state: State } & ({ kind?: "bot"; level: "easy" | "medium" | "hard" } | { kind: "teach" });

self.onmessage = (e: MessageEvent<Req>) => {
  const r = e.data;
  const reply = r.kind === "teach" ? { id: r.id, lesson: teach(r.state) } : { id: r.id, move: botMove(r.state, r.level) };
  (self as unknown as Worker).postMessage(reply);
};
