/**
 * Phones, game page (not full screen): the game sits under the page's header and "Back to games", so its bottom row
 * (Hangman's Z–M keys, Crossword's Check, Pool's Spin, Mahjong's Undo …) lay under the fixed tab bar until the player
 * thought to scroll (28 Nov 2026 audit: 30+ of the 45 most played games on a 390 × 844 phone). The header scrolls away on
 * phones, so a little scroll is all it takes: after a tap in the game, if the game would fit between the top of the screen
 * and the tab bar but part of it is hidden, the page scrolls just enough to show all of it. Taller games (Heartstring's
 * level list) are left alone, and it only ever scrolls the game up into view, never away from where the player is.
 */
export function keepGameInView(player: Element): () => void {
  let timers: number[] = [];
  const fit = () => {
    const bar = document.querySelector<HTMLElement>("[data-tabbar]");
    if (!bar || document.documentElement.classList.contains("gl-full")) return;
    const b = bar.getBoundingClientRect();
    if (b.height === 0 || getComputedStyle(bar).display === "none") return;
    const r = player.getBoundingClientRect();
    const room = b.top - 4;
    if (r.bottom <= room + 1) return;
    // move the game up by what is hidden, never past the top of the screen
    const by = Math.min(r.bottom - room, Math.max(0, r.top));
    if (by > 1) window.scrollBy({ top: by, behavior: "smooth" });
  };
  const onTap = () => {
    timers.forEach(clearTimeout);
    // the start card gives way to the board a moment after the tap: look again once it has
    timers = [window.setTimeout(fit, 250), window.setTimeout(fit, 900)];
  };
  player.addEventListener("pointerup", onTap, true);
  return () => {
    timers.forEach(clearTimeout);
    player.removeEventListener("pointerup", onTap, true);
  };
}
