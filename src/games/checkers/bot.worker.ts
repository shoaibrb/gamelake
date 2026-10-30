import { botMove, teach, type Level, type State } from "./engine";

type Req = { id: number; state: State } & (
  { kind: "bot"; level: Level } | { kind: "teach" }
);

self.onmessage = (e: MessageEvent<Req>) => {
  const r = e.data;
  const reply =
    r.kind === "bot"
      ? { id: r.id, move: botMove(r.state, r.level) }
      : { id: r.id, lesson: teach(r.state) };
  (self as unknown as Worker).postMessage(reply);
};
