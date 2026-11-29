"use client";

import { useState } from "react";
import { IntentLink as Link } from "@/components/IntentLink";
import f from "./football.module.css";

export type WallTile = { id: string; href: string; img: string | null; alt: string; name: string; meta: string; big: boolean; tag: string; kinds: string[] };

/**
 * The football hub's cover wall with its chips (All / On the pitch / Trivia / Daily; the quiz hub passes its own keys). Every tile is in the server's HTML; a chip
 * only hides the others. The grid is 3, 4 or 6 columns wide and the page picks how many covers are big so the rows end full
 * (bigFor in footballHub.ts).
 */
export function FootballWall({
  tiles,
  chips,
  show,
  keys = ["all", "pitch", "trivia", "daily"],
}: {
  tiles: WallTile[];
  chips: readonly string[];
  show: string;
  /** the chips' filter keys, in the same order as their names (the quiz hub has its own) */
  keys?: string[];
}) {
  const [on, setOn] = useState("all");
  return (
    <>
      <div className={f.chips} role="group" aria-label={show}>
        <span className={f.cap} aria-hidden="true">
          {show}
        </span>
        {keys.map((k, i) => (
          <button key={k} type="button" className={f.chip} aria-pressed={on === k} onClick={() => setOn(k)}>
            {chips[i]}
          </button>
        ))}
      </div>
      <div className={f.wall} data-filtered={on === "all" ? undefined : ""}>
        {tiles.map((t) => {
          const shown = on === "all" || t.kinds.includes(on);
          return (
            <Link
              key={t.id}
              href={t.href}
              data-game={t.id}
              className={`${f.tile} ${t.big && on === "all" ? f.big : ""}`}
              hidden={!shown}
            >
              {t.img ? (
                // eslint-disable-next-line @next/next/no-img-element -- static export
                <img src={t.img} alt={t.alt} width={720} height={720} loading={t.big ? undefined : "lazy"} decoding="async" data-thumb="" />
              ) : null}
              {t.tag && <span className={f.tag}>{t.tag}</span>}
              <span className={f.name}>
                {t.name}
                <span>{t.meta}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
