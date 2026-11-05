import { advise, botLine, type Level, type State } from "./engine";

type Req = { id: number; state: State } & ({ kind: "bot"; level: Level } | { kind: "teach" });

self.onmessage = (e: MessageEvent<Req>) => {
  const r = e.data;
  const reply = r.kind === "bot" ? { id: r.id, line: botLine(r.state, r.level) } : { id: r.id, advice: advise(r.state) };
  (self as unknown as Worker).postMessage(reply);
};
