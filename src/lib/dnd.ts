/*
  Distraction-free game pages (Shoaib, 23–24 Nov 2026): on phones and small tablets an eye button in the site header hides the
  game's own toolbar (`data-gl-bar`: Menu, title, sound, full screen), so the game gets that room; the eye-open button in the
  same place brings it back. The site header and the "Back to games" pill always stay. The choice is kept for every game
  (localStorage `gl-dnd`) and applied before the first paint (`dndScript`), so the toolbar never flashes on a return visit.

  No jitter: the toolbar leaves the flow in ONE step (CSS on <html data-dnd>), what sat under it is moved back to where it was
  with `translate` and slides to its new place (compositor only, no layout per frame), and only then do games re-measure, once
  (`gl-relayout` + `resize`). Everything is CSS-scoped to touch screens of phone/tablet size (`DND_MEDIA`), so desktops never change.
*/

export const DND_KEY = "gl-dnd";
/** Same query as the CSS in site.module.css (`@media` blocks marked "distraction-free"). */
export const DND_MEDIA = "(pointer: coarse) and (max-width: 940px), (pointer: coarse) and (max-height: 520px)";

/** Inline <head> script: marks <html data-dnd> before anything paints. */
export const dndScript = `try{localStorage.getItem("${DND_KEY}")==="1"&&(document.documentElement.dataset.dnd="1")}catch(e){}`;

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
  try {
    if (on) localStorage.setItem(DND_KEY, "1");
    else localStorage.removeItem(DND_KEY);
  } catch {
    /* private mode: it still works for this page */
  }
  const still = !matchMedia(DND_MEDIA).matches || matchMedia("(prefers-reduced-motion: reduce)").matches;
  // what sits right under the game's own toolbar slides into (or out of) the room the toolbar leaves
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
