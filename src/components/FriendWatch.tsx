"use client";

import { useEffect } from "react";

/** Puts the friend-request count on the header, tab bar and Me (src/lib/friendCount.ts), loaded when the page is idle. */
export function FriendWatch() {
  useEffect(() => {
    let stop: (() => void) | null = null;
    let off = false;
    const go = () =>
      void import("@/lib/friendCount").then((m) => {
        if (!off) stop = m.watchFriendCount();
      });
    // a short wait keeps it off the page's first work; idle callbacks aren't in every browser
    const id = setTimeout(go, 1500);
    return () => {
      off = true;
      stop?.();
      clearTimeout(id);
    };
  }, []);
  return null;
}
