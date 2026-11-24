/*
  Distraction-free full screen (Shoaib, 24 Nov 2026): in full screen an eye in the game's own bar (`DndEye`, right before its
  full-screen button) hides that bar (`data-gl-bar`), so the game fills the whole screen; a small tab in the top-right corner
  (PlayerFrame) brings it back. Outside full screen nothing changes: the bar always shows and the eye isn't drawn. Leaving full
  screen brings the bar back (PlayerFrame clears `data-dnd`), and every new full screen starts with it showing, so nothing is stored.

  No jitter: the bar leaves the flow in ONE step (CSS on <html data-dnd>), what sat under it is moved back to where it was with
  `translate` and slides to its new place (compositor only, no layout per frame), and only then do games re-measure, once
  (`gl-relayout` + `resize`).

  Phones held sideways: Safari ignores taps in the top 30–50 px of a landscape iPhone while its address bar is hidden (it shows
  its own toolbar instead), so a tab hanging from the top could never be tapped. There the bar folds away completely and the tab
  is a side tab on the right (or left) edge, placed where it covers none of the game's buttons (`placeTab`).
*/

/** Sideways phones: the tab moves to a side edge (same query as the CSS in site.module.css and globals.css). */
export const SIDE_MEDIA = "(pointer: coarse) and (orientation: landscape) and (max-height: 540px)";
const TAB_W = 26;
const TAB_H = 56;
const TOP_ZONE = 56;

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

/** Finds a spot on the right (then left) edge, below Safari's top zone, that no visible button of the game overlaps. */
function placeTab() {
  const html = document.documentElement;
  if (html.dataset.dnd !== "1" || !matchMedia(SIDE_MEDIA).matches) {
    delete html.dataset.dndTab;
    return;
  }
  const W = innerWidth;
  const H = innerHeight;
  // the notch's safe areas, measured once per placement with a throwaway probe
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:fixed;top:0;height:0;visibility:hidden;pointer-events:none;left:env(safe-area-inset-left,0px);right:env(safe-area-inset-right,0px)";
  document.body.appendChild(probe);
  const pr = probe.getBoundingClientRect();
  const sl = pr.left;
  const sr = W - pr.right;
  probe.remove();
  const boxes = Array.from(
    document.querySelectorAll<HTMLElement>("[data-player] button, [data-player] a, [data-player] [role=button], [data-player] input"),
  )
    .filter((el) => !el.hasAttribute("data-dnd-btn"))
    .map((el) => el.getBoundingClientRect())
    .filter((b) => b.width > 0 && b.height > 0);
  const free = (x: number, y: number) =>
    !boxes.some((b) => b.left < x + TAB_W + 6 && b.right > x - 6 && b.top < y + TAB_H + 10 && b.bottom > y - 10);
  const spots: [string, number][] = [
    ["r", W - sr - TAB_W],
    ["l", sl],
  ];
  for (const [side, x] of spots) {
    for (let y = TOP_ZONE; y + TAB_H <= H - 24; y += 8) {
      if (free(x, y)) {
        html.style.setProperty("--dnd-tab-y", `${y}px`);
        html.dataset.dndTab = side;
        return;
      }
    }
  }
  html.style.setProperty("--dnd-tab-y", `${TOP_ZONE}px`);
  html.dataset.dndTab = "r";
}

let placing = 0;
function placeSoon() {
  window.clearTimeout(placing);
  placeTab();
  placing = window.setTimeout(placeTab, 450);
}
function onResize() {
  if (document.documentElement.dataset.dnd !== "1") {
    window.removeEventListener("resize", onResize);
    delete document.documentElement.dataset.dndTab;
    return;
  }
  window.clearTimeout(placing);
  placing = window.setTimeout(placeTab, 200);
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
  if (on) {
    html.dataset.dnd = "1";
    window.addEventListener("resize", onResize);
  } else {
    delete html.dataset.dnd;
    delete html.dataset.dndTab;
    window.removeEventListener("resize", onResize);
  }
  const done = () => {
    relayout();
    if (on) window.setTimeout(placeSoon, 200);
  };
  if (still || !under.length) {
    requestAnimationFrame(done);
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
    requestAnimationFrame(done);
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
      done();
    }, MS + 20),
  };
}
