"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { unlockSound } from "@/games/shared/unlockSfx";
import type { Tier } from "@/lib/rewards";
import s from "./chestOpen.module.css";

/**
 * Opening a quest or weekly chest on Me (Shoaib approved 3 Dec 2026: "opening an event"): the chest shakes, the lid
 * flies open with light, the prize rises out in its tier's colour, then Collect (and Wear it for something you wear).
 * Reduced motion skips straight to the prize.
 */
export function ChestOpen({
  chest,
  prize,
  label,
  sub,
  tier,
  youGot,
  collect,
  wear,
  onClose,
}: {
  chest: (state: "ready" | "open") => ReactNode;
  prize: ReactNode;
  label: string;
  sub: string;
  tier: Tier;
  youGot: string;
  collect: string;
  wear?: { label: string; on: () => void };
  onClose: () => void;
}) {
  const [phase, setPhase] = useState<0 | 1>(0);
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => (setPhase(1), unlockSound(tier)), still ? 0 : 750);
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    return () => (clearTimeout(t), document.removeEventListener("keydown", key));
  }, [tier, onClose]);
  if (typeof document === "undefined") return null;
  return createPortal(
    <div className={s.scrim} data-tier={tier} data-phase={phase} role="dialog" aria-modal="true" aria-label={`${youGot} ${label}`} onClick={phase ? onClose : undefined}>
      <div className={s.stage} onClick={(e) => e.stopPropagation()}>
        <span className={s.rays} aria-hidden="true" />
        <span className={s.chest} aria-hidden="true">
          {chest(phase ? "open" : "ready")}
        </span>
        <span className={s.prize} aria-hidden="true">
          {prize}
        </span>
        <div className={s.text}>
          <small>{youGot}</small>
          <b>{label}</b>
          <span>{sub}</span>
        </div>
        <div className={s.acts}>
          {wear && (
            <button type="button" className={s.ghost} onClick={() => (wear.on(), onClose())}>
              {wear.label}
            </button>
          )}
          <button type="button" className={s.go} onClick={onClose} autoFocus>
            {collect}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
