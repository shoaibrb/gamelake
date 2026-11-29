"use client";

import { useState } from "react";
import s from "../admin.module.css";
import { RowsPanel, WallPanel } from "./Wall";

/**
 * Admin › Home spotlight: the home page's wall of covers and its rows (which game sits in which spot, src/lib/homeWall.ts).
 * A kind's row also holds the featured game of its category page (src/lib/featured.ts). The old big-game spotlight was
 * replaced by the wall on 29 Nov 2026; the rows took the old Category pages tab the same day.
 */

export function HomePanel() {
  const [tab, setTab] = useState<"wall" | "rows">("wall");
  return (
    <div className={s.homePanel}>
      <div role="tablist" aria-label="Home spotlight parts" className={s.homeTabs}>
        <button type="button" role="tab" aria-selected={tab === "wall"} onClick={() => setTab("wall")}>
          Game wall
        </button>
        <button type="button" role="tab" aria-selected={tab === "rows"} onClick={() => setTab("rows")}>
          Home rows
        </button>
      </div>
      {tab === "wall" ? <WallPanel /> : <RowsPanel />}
    </div>
  );
}
