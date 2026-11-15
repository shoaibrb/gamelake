"use client";

import dynamic from "next/dynamic";
import p from "./playtest.module.css";

const Game = dynamic(() => import("./RooftopRush"), { ssr: false });

/** The game in its box on the hidden playtest page (the page draws the site frame around it). */
export function RooftopRushPlaytest() {
  return (
    <div className={p.stage}>
      <Game />
    </div>
  );
}
