import { think, type BrainReq } from "./brain";

self.onmessage = (e: MessageEvent<{ id: number; req: BrainReq }>) => {
  (self as unknown as Worker).postMessage({ id: e.data.id, out: think(e.data.req) });
};
