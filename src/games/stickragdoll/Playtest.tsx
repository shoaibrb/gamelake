"use client";

import dynamic from "next/dynamic";

const Game = dynamic(() => import("./StickRagdoll"), { ssr: false });

/** Hidden test page: the game alone, full screen, not listed anywhere on the site. */
export function StickRagdollPlaytest() {
  return <Game />;
}
