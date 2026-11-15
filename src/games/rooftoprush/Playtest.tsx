"use client";

import dynamic from "next/dynamic";

const Game = dynamic(() => import("./RooftopRush"), { ssr: false });

/** Hidden test page: the game alone, full screen, not listed anywhere on the site. */
export function RooftopRushPlaytest() {
  return <Game />;
}
