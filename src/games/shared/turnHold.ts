"use client";

import { useEffect, useState } from "react";

/**
 * "Back" on a turn-your-phone card (Shoaib, 24 Nov 2026: it took players all the way to the home page; it should only leave
 * full screen, show the game's page and pause the game). Games that can pause listen for HOLD_EVENT (and pause as they do
 * for a hidden tab); games that can't (online) simply stay on the page. The card stays away while the phone is held the
 * same way; turning it the right way and back again, or going full screen again, brings the card back.
 */
export const HOLD_EVENT = "gl-hold";
const CHANGE = "gl-turn-held";

let heldAs: "up" | "side" | null = null;
const shape = () => (window.innerWidth > window.innerHeight ? "side" : "up");

export function holdGame() {
  try {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
  } catch {
    /* no browser full screen (iPhones): the frame's own full screen leaves on gl-want-exit */
  }
  window.dispatchEvent(new Event("gl-want-exit"));
  heldAs = shape();
  window.dispatchEvent(new Event(HOLD_EVENT));
  window.dispatchEvent(new Event(CHANGE));
  // the game's page, from its top (the card covered it)
  requestAnimationFrame(() => document.querySelector("[data-player]")?.scrollIntoView({ block: "start" }));
}

/** True while the player has stepped back from the turn card and still holds the phone the same way. */
export function useTurnHeld(): boolean {
  const [held, setHeld] = useState(false);
  useEffect(() => {
    const check = () => {
      // turned (either way) or full screen again: the card may show again next time it's needed
      if (heldAs && (shape() !== heldAs || document.documentElement.classList.contains("gl-full"))) heldAs = null;
      setHeld(heldAs !== null);
    };
    check();
    window.addEventListener(CHANGE, check);
    window.addEventListener("resize", check);
    window.addEventListener("orientationchange", check);
    const mo = new MutationObserver(check);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      window.removeEventListener(CHANGE, check);
      window.removeEventListener("resize", check);
      window.removeEventListener("orientationchange", check);
      mo.disconnect();
    };
  }, []);
  return held;
}
