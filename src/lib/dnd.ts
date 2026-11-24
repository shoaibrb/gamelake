/*
  Distraction-free full screen (Shoaib, 24 Nov 2026): in full screen an eye in the game's own bar (`DndEye`, right before its
  full-screen button) hides that bar (`data-gl-bar` folds to nothing), so the game fills the whole screen; a small see-through
  eye floating over the game (PlayerFrame, `data-dnd-btn="show"`) brings it back. Outside full screen nothing changes: the bar
  always shows and the eye isn't drawn. Leaving full screen brings the bar back (PlayerFrame clears `data-dnd`), and every new
  full screen starts with it showing, so nothing is stored.

  The floating eye takes no room, so hiding the bar is the only layout change. It sits along the screen's edges where it covers
  nothing the game draws (`placeEye`: buttons, cards, HUD panels, scoreboards, text), looks again when the game's screens change
  (DOM changes, animations and transitions ending, the screen turning),
  and is drawn above everything (portalled to <body>), so nothing can slide over it. On a sideways phone it keeps below the top
  56 px, where Safari ignores taps while its address bar is hidden.

  No jitter: the bar leaves the flow in ONE step (CSS on <html data-dnd>), what sat under it is moved back to where it was with
  `translate` and slides to its new place (compositor only, no layout per frame), and only then do games re-measure, once
  (`gl-relayout` + `resize`).
*/

/** Sideways phones: Safari's dead zone at the top. */
export const SIDE_MEDIA = "(pointer: coarse) and (orientation: landscape) and (max-height: 540px)";
const EYE = 40; // the floating eye's size
const GAP = 8; // room kept clear round it
const EDGE = 10; // its distance from the screen's edge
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

const SOLID = new Set(["BUTTON", "A", "INPUT", "SELECT", "TEXTAREA", "IMG", "svg", "CANVAS", "VIDEO"]);
const CLEAR = /^(transparent|rgba\(0, 0, 0, 0\))$/;

/** How this element draws: 2 = a box (button, picture, filled, bordered or shadowed), 1 = only its own text, 0 = nothing. */
function paints(el: Element): number {
  const cs = getComputedStyle(el);
  if (cs.visibility !== "visible" || +cs.opacity < 0.05) return 0;
  if (SOLID.has(el.tagName) || el.getAttribute("role") === "button") return 2;
  if (cs.backgroundImage !== "none" || cs.boxShadow !== "none" || !CLEAR.test(cs.backgroundColor)) return 2;
  if (parseFloat(cs.borderTopWidth) + parseFloat(cs.borderLeftWidth) > 0 && !CLEAR.test(cs.borderTopColor)) return 2;
  for (let n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim()) return 1;
  return 0;
}

/** What the eye must not sit on. `hard`: anything the game draws that is smaller than a backdrop (buttons, HUD panels,
 *  scoreboards, minimaps; text by the extent of its words, not its line box). `soft`: big cards and panels (30–90% of the
 *  screen), which it avoids when it can and otherwise sits on rather than on their contents. Layers as big as the screen (the
 *  game's canvas, backdrops) are what it floats over. Only the game (`[data-player]`) and layers portalled to <body> (cards,
 *  dialogs) are looked at, and only elements within reach of an edge: the eye only ever sits along the edges. */
function obstacles(W: number, H: number, eye: Element | null) {
  const area = W * H;
  const reach = EDGE + EYE + GAP;
  const player = document.querySelector("[data-player]");
  const roots: Element[] = player ? [player] : [];
  // portals (cards, dialogs, toasts) are fixed or absolute layers on <body>; the site's own header and page sit under the game
  for (const c of Array.from(document.body.children)) {
    if (c === eye || (player && c.contains(player))) continue;
    const pos = getComputedStyle(c).position;
    if (pos === "fixed" || pos === "absolute") roots.push(c);
  }
  const hard: DOMRect[] = [];
  const soft: DOMRect[] = [];
  const range = document.createRange();
  for (const root of roots) {
    const all = root.getElementsByTagName("*");
    for (let i = -1; i < all.length; i++) {
      const el = i < 0 ? root : all[i];
      if (el === eye) continue;
      const r = el.getBoundingClientRect();
      const a = r.width * r.height;
      if (r.width < 2 || r.height < 2 || a >= area * 0.9) continue;
      if (r.right <= 0 || r.bottom <= 0 || r.left >= W || r.top >= H) continue;
      if (r.left > reach && r.right < W - reach && r.top > TOP_ZONE + reach && r.bottom < H - reach) continue;
      const how = paints(el);
      if (!how) continue;
      if (a >= area * 0.3) {
        if (how === 2) soft.push(r);
      } else if (how === 2) hard.push(r);
      else
        for (let n = el.firstChild; n; n = n.nextSibling)
          if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim()) {
            range.selectNodeContents(n);
            for (const q of Array.from(range.getClientRects())) hard.push(q);
          }
    }
  }
  return { hard, soft };
}

/** Puts the floating eye where it covers nothing the game draws: down the right edge from its middle, then the left edge,
 *  then along the bottom and the top. Keeps its spot while that stays clear, so it never wanders. */
function placeEye() {
  const html = document.documentElement;
  if (html.dataset.dnd !== "1" || html.dataset.dndAnim) return;
  const eye = document.querySelector("[data-dnd-btn=show]");
  const W = innerWidth;
  const H = innerHeight;
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:fixed;visibility:hidden;pointer-events:none;top:env(safe-area-inset-top,0px);bottom:env(safe-area-inset-bottom,0px);left:env(safe-area-inset-left,0px);right:env(safe-area-inset-right,0px)";
  document.body.appendChild(probe);
  const sa = probe.getBoundingClientRect();
  probe.remove();
  const L = sa.left + EDGE;
  const R = sa.right - EDGE - EYE;
  const T = Math.max(sa.top + EDGE, matchMedia(SIDE_MEDIA).matches ? TOP_ZONE : 0);
  const B = sa.bottom - EDGE - EYE;
  const { hard, soft } = obstacles(W, H, eye);
  const over = (boxes: DOMRect[], x: number, y: number) => {
    let n = 0;
    for (const b of boxes) {
      const w = Math.min(b.right, x + EYE + GAP) - Math.max(b.left, x - GAP);
      const h = Math.min(b.bottom, y + EYE + GAP) - Math.max(b.top, y - GAP);
      if (w > 0 && h > 0) n += w * h;
    }
    return n;
  };
  // covering anything the game draws costs far more than sitting on a big card
  const cover = (x: number, y: number) => over(hard, x, y) * 1000 + over(soft, x, y);
  if (html.dataset.dndAt) {
    const x = parseFloat(html.style.getPropertyValue("--dnd-x"));
    const y = parseFloat(html.style.getPropertyValue("--dnd-y"));
    if (x >= L - 1 && x <= R + 1 && y >= T - 1 && y <= B + 1 && !cover(x, y)) return;
  }
  const spots: [number, number][] = [];
  const fan = (lo: number, hi: number, put: (v: number) => void) => {
    const mid = (lo + hi) / 2;
    for (let d = 0; mid - d >= lo || mid + d <= hi; d += 12) {
      if (mid + d <= hi) put(mid + d);
      if (d && mid - d >= lo) put(mid - d);
    }
  };
  fan(T, B, (y) => spots.push([R, y]));
  fan(T, B, (y) => spots.push([L, y]));
  fan(L, R, (x) => spots.push([x, B]));
  fan(L, R, (x) => spots.push([x, T]));
  let best: [number, number] = [R, (T + B) / 2];
  let least = Infinity;
  for (const p of spots) {
    const n = cover(p[0], p[1]);
    if (n < least) {
      least = n;
      best = p;
      if (!n) break;
    }
  }
  html.style.setProperty("--dnd-x", `${Math.round(best[0])}px`);
  html.style.setProperty("--dnd-y", `${Math.round(best[1])}px`);
  html.dataset.dndAt = "1";
}

/** Look again when the game's screens change (a card, a dialog, the HUD appearing) or the screen turns: at most every half
 *  second, and only while the bar is hidden. */
let placing = 0;
let lastPlace = 0;
let watch: MutationObserver | null = null;
function placeSoon() {
  if (placing) return;
  placing = window.setTimeout(
    () => {
      placing = 0;
      lastPlace = performance.now();
      placeEye();
    },
    Math.max(60, 500 - (performance.now() - lastPlace)),
  );
}
/** A card that rises or slides in moves without changing the DOM: look again when an animation or transition ends. */
function onMotionEnd(e: Event) {
  if (!(e.target as Element | null)?.closest?.("[data-dnd-btn]")) placeSoon();
}
function startWatch() {
  window.addEventListener("resize", placeSoon);
  document.addEventListener("animationend", onMotionEnd, true);
  document.addEventListener("transitionend", onMotionEnd, true);
  watch?.disconnect();
  watch = new MutationObserver(placeSoon);
  watch.observe(document.body, { childList: true, subtree: true });
}
function stopWatch() {
  window.removeEventListener("resize", placeSoon);
  document.removeEventListener("animationend", onMotionEnd, true);
  document.removeEventListener("transitionend", onMotionEnd, true);
  watch?.disconnect();
  watch = null;
  window.clearTimeout(placing);
  placing = 0;
  delete document.documentElement.dataset.dndAt;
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
  } else {
    delete html.dataset.dnd;
    stopWatch();
  }
  const done = () => {
    relayout();
    if (on) {
      placeEye();
      startWatch();
    }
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
