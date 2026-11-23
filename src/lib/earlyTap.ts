/**
 * Taps that land before a game has woken up. A game page shows its start card from the built HTML at once, but the
 * card only answers once the page's code has arrived and React has taken it over (hydration), up to a few seconds on
 * a slow phone; a tap on Play in that time used to be lost. `earlyTapScript` (inlined in <head> by RootHtml, so it
 * listens from the first paint) remembers a tap on a button inside the game (`[data-player]`) that React doesn't run
 * yet and dims it; `startEarlyReplay` (NavProgress, once the page runs) plays each such tap again, once, as soon as
 * React has taken that button over (within 20 s, while it is still on the page).
 */
export const earlyTapScript = `(function(){var q=window.__glEarly=[];document.addEventListener("click",function(e){var t=e.target,b=t&&t.closest&&t.closest("button");if(!b||!b.closest("[data-player]")||b.hasAttribute("data-early"))return;var k=Object.keys(b);for(var i=0;i<k.length;i++)if(k[i].indexOf("__reactProps")===0)return;b.setAttribute("data-early","");b.setAttribute("data-nav-busy","");if(window.__glEarlyHook)window.__glEarlyHook(b);else q.push(b)},true)})();`;

/**
 * Game thumbnails shimmer until their picture is in (the skeleton look, Shoaib 23 Nov 2026). A thumbnail box marked
 * `data-thumb` gets `data-in` once its picture has loaded (or failed), and its CSS stops the sweep: load events don't
 * bubble, so one capturing listener, set up in <head> before any picture loads, sees them all, client navigations too.
 */
export const thumbScript = `(function(){function m(e){var t=e.target,p=t&&t.tagName==="IMG"&&t.parentElement;if(p&&p.hasAttribute("data-thumb"))p.setAttribute("data-in","")}document.addEventListener("load",m,true);document.addEventListener("error",m,true)})();`;

type EarlyWindow = Window & { __glEarly?: HTMLElement[]; __glEarlyHook?: (b: HTMLElement) => void };

const awake = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactProps"));

function replay(b: HTMLElement) {
  const until = Date.now() + 20_000;
  const done = () => {
    b.removeAttribute("data-early");
    b.removeAttribute("data-nav-busy");
  };
  const look = () => {
    if (!b.isConnected) return;
    if (Date.now() > until) return done(); // never taken over: leave it as it was
    if (!awake(b)) return void setTimeout(look, 100);
    done();
    b.click();
  };
  look();
}

export function startEarlyReplay() {
  const w = window as EarlyWindow;
  w.__glEarlyHook = replay;
  (w.__glEarly ?? []).splice(0).forEach(replay);
}
