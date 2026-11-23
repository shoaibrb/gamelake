/*
  Distraction-free full screen (Shoaib, 24 Nov 2026): in full screen an eye in the game's own bar (`DndEye`, right before its
  full-screen button) hides that bar (`data-gl-bar`), so the game fills the whole screen; a small tab in the top-right corner
  (PlayerFrame) brings it back. Outside full screen nothing changes: the bar always shows and the eye isn't drawn. Leaving full
  screen brings the bar back (PlayerFrame clears `data-dnd`), and every new full screen starts with it showing, so nothing is stored.

  No jitter: the bar leaves the flow in ONE step (CSS on <html data-dnd>), what sat under it is moved back to where it was with
  `translate` and slides to its new place (compositor only, no layout per frame), and only then do games re-measure, once
  (`gl-relayout` + `resize`).
*/

const MS = 280;

/** Games re-measure on these. A second pass a moment later lets games whose first measure changes their own layout (Ping
 *  Pong's hall: the table's size moves the scoreboard) settle on the right size; settled games ignore it. */
function relayout() {
  const fire = () => {
    window.dispatchEvent(new Event("gl-relayout"));
    window.dispatchEvent(new Event("resize"));
  };
  fire();
  window.setTimeout(() => requestAnimationFrame(fire), 160);
}

/** A slide still running: a new tap finishes it first, so nothing is measured while it is offset. */
let running: { els: HTMLElement[]; timer: number } | null = null;

function finish() {
  if (!running) return;
  window.clearTimeout(running.timer);
  for (const el of running.els) {
    el.style.transition = "";
    el.style.translate = "";
  }
  delete document.documentElement.dataset.dndAnim;
  running = null;
}

export function setDnd(on: boolean) {
  const html = document.documentElement;
  if ((html.dataset.dnd === "1") === on) return;
  finish();
  if (on && !html.classList.contains("gl-full")) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // what sits right under the game's own bar slides into (or out of) the room the toolbar leaves
  const under = Array.from(document.querySelectorAll<HTMLElement>("[data-player] [data-gl-bar]"))
    .map((bar) => bar.nextElementSibling as HTMLElement | null)
    .filter((el): el is HTMLElement => !!el);
  const before = still ? [] : under.map((el) => el.getBoundingClientRect().top);
  if (on) html.dataset.dnd = "1";
  else delete html.dataset.dnd;
  if (still || !under.length) {
    requestAnimationFrame(relayout);
    return;
  }
  // FLIP with `translate` (its own property, so a game's own `transform` is never touched). A data attribute, not a class:
  // many games re-measure when <html>'s classes change (the gl-full watchers) and would measure mid-slide.
  const moves: [HTMLElement, number][] = [];
  under.forEach((el, i) => {
    const d = before[i] - el.getBoundingClientRect().top;
    if (Math.abs(d) > 0.5) moves.push([el, d]);
  });
  if (!moves.length) {
    requestAnimationFrame(relayout);
    return;
  }
  html.dataset.dndAnim = on ? "out" : "in";
  for (const [el, d] of moves) {
    el.style.transition = "none";
    el.style.translate = `0 ${d}px`;
  }
  void moves[0][0].offsetHeight;
  for (const [el] of moves) {
    el.style.transition = `translate ${MS}ms cubic-bezier(.2,.8,.2,1)`;
    el.style.translate = "";
  }
  running = {
    els: moves.map(([el]) => el),
    timer: window.setTimeout(() => {
      finish();
      relayout();
    }, MS + 20),
  };
}
