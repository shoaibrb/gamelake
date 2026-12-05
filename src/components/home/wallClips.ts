/**
 * Moving covers on the home wall and the hub walls (5 Dec 2026, Shoaib: big covers play by themselves, the rest on hover).
 * - Covers marked `data-auto` (the big ones that have a clip) play while they are on screen, on every device.
 * - The others play on hover on computers, and on phones the one nearest the screen's middle plays once scrolling stops.
 * Nothing plays on data saver or a 2G/3G connection. `slot` says where a tile's <video> goes.
 */
export function wallClips(root: HTMLElement, slot: (tile: HTMLElement) => { parent: Element; before?: Element | null }): () => void {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn && (conn.saveData || /2g|3g/.test(conn.effectiveType ?? ""))) return () => {};
  const videos = new Map<HTMLElement, HTMLVideoElement>();
  const start = (tile: HTMLElement) => {
    if (videos.has(tile) || !tile.dataset.clip) return;
    const v = document.createElement("video");
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.preload = "auto";
    v.setAttribute("muted", "");
    v.setAttribute("aria-hidden", "true");
    v.src = tile.dataset.clip;
    v.addEventListener("playing", () => tile.setAttribute("data-playing", ""), { once: true });
    const { parent, before } = slot(tile);
    parent.insertBefore(v, before ?? null);
    videos.set(tile, v);
    v.play().catch(() => {});
  };
  const stop = (tile: HTMLElement | null) => {
    if (!tile) return;
    videos.get(tile)?.remove();
    videos.delete(tile);
    tile.removeAttribute("data-playing");
  };
  const offs: (() => void)[] = [];

  // the big covers: on screen = playing
  const autoIo = new IntersectionObserver(
    (es) => es.forEach((e) => (e.isIntersecting ? start(e.target as HTMLElement) : stop(e.target as HTMLElement))),
    { threshold: 0.35 },
  );
  root.querySelectorAll<HTMLElement>("[data-clip][data-auto]").forEach((el) => autoIo.observe(el));
  offs.push(() => autoIo.disconnect());

  let one: HTMLElement | null = null;
  const playOne = (tile: HTMLElement | null) => {
    if (one === tile) return;
    stop(one);
    one = tile;
    if (tile) start(tile);
  };
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let timer = 0;
    const over = (e: PointerEvent) => {
      const tile = (e.target as Element).closest<HTMLElement>("[data-clip]:not([data-auto])");
      if (!tile || tile === one || !root.contains(tile)) return;
      clearTimeout(timer);
      timer = window.setTimeout(() => playOne(tile), 250);
    };
    const out = (e: PointerEvent) => {
      const tile = (e.target as Element).closest<HTMLElement>("[data-clip]:not([data-auto])");
      if (!tile || tile.contains(e.relatedTarget as Node)) return;
      clearTimeout(timer);
      if (tile === one) playOne(null);
    };
    root.addEventListener("pointerover", over);
    root.addEventListener("pointerout", out);
    offs.push(() => {
      clearTimeout(timer);
      root.removeEventListener("pointerover", over);
      root.removeEventListener("pointerout", out);
    });
  } else {
    const seen = new Set<HTMLElement>();
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? seen.add(e.target as HTMLElement) : seen.delete(e.target as HTMLElement))), { threshold: 0.7 });
    root.querySelectorAll<HTMLElement>("[data-clip]:not([data-auto])").forEach((el) => io.observe(el));
    let timer = 0;
    const settle = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        const mid = innerHeight / 2;
        let best: HTMLElement | null = null;
        let gap = Infinity;
        for (const el of seen) {
          if (!el.offsetParent) continue;
          const r = el.getBoundingClientRect();
          const d = Math.abs(r.top + r.height / 2 - mid);
          if (d < gap) {
            gap = d;
            best = el;
          }
        }
        playOne(best);
      }, 350);
    };
    addEventListener("scroll", settle, { passive: true });
    settle();
    offs.push(() => {
      clearTimeout(timer);
      removeEventListener("scroll", settle);
      io.disconnect();
    });
  }
  return () => {
    offs.forEach((f) => f());
    [...videos.keys()].forEach(stop);
  };
}
