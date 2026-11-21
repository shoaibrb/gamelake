import type { CSSProperties } from "react";
import { pct } from "./loadProgress";
import s from "./loadRing.module.css";

/**
 * A ring that fills with how much of a 3D game has arrived (useLoadProgress), the share under it; a plain spinner
 * while the share isn't known yet. Colour from `--ring` on a parent (default lime).
 */
export function LoadRing({ frac, label, className }: { frac: number | null; label: string; className?: string }) {
  return (
    <div
      className={`${s.wrap} ${className ?? ""}`}
      role="progressbar"
      aria-label={label}
      aria-busy="true"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={frac == null ? undefined : Math.round(frac * 100)}
    >
      <i className={frac == null ? s.spin : s.ring} style={{ "--p": frac ?? 0 } as CSSProperties} />
      {frac != null && <b className={s.num}>{pct(frac)}</b>}
    </div>
  );
}
