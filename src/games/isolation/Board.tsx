"use client";

/**
 * The stone tray of the "Stone & sunflower" look (approved 1 Dec 2026): raised white tiles, a blocked tile is a dark pit; your
 * piece is a glossy sunflower dome, the other side's a teal one. Tiles are real buttons; the pieces sit on a layer above and slide.
 */

import type { CSSProperties, ReactNode } from "react";
import { CELLS, N } from "./engine";
import s from "./isolation.module.css";

export type Mark = "go" | "block" | "teachGo" | "teachBlock";

export function Board({
  cells,
  pos,
  flip = false,
  marks,
  lastBlock = -1,
  active = null,
  trapped = null,
  labelOf,
  onTap,
  label,
  boardRef,
  children,
  dim,
  you = 0,
}: {
  cells: number[];
  pos: [number, number] | null;
  flip?: boolean;
  marks?: Map<number, Mark>;
  lastBlock?: number;
  /** The side to play: its piece glows. */
  active?: 0 | 1 | null;
  /** The side boxed in at the end: its glaze cracks. */
  trapped?: 0 | 1 | null;
  labelOf?: (i: number) => string;
  onTap?: (i: number) => void;
  label: string;
  boardRef?: React.Ref<HTMLDivElement>;
  children?: ReactNode;
  dim?: boolean;
  /** Your side: its piece is the sunflower one, the other side's teal. */
  you?: 0 | 1;
}) {
  const at = (i: number) => (flip ? CELLS - 1 - i : i);
  return (
    <div ref={boardRef} className={s.board} data-dim={dim || undefined} role={onTap ? "grid" : undefined} aria-label={label} aria-hidden={onTap ? undefined : true}>
      <div className={s.tiles}>
        {Array.from({ length: CELLS }, (_, d) => {
          const i = at(d);
          const m = marks?.get(i);
          const blocked = cells[i] === 1;
          return onTap ? (
            <button
              key={i}
              type="button"
              role="gridcell"
              className={s.tile}
              data-mark={m}
              aria-label={labelOf?.(i)}
              aria-disabled={!(m === "go" || m === "block" || m === "teachGo" || m === "teachBlock")}
              onClick={() => onTap(i)}
            >
              {blocked && <span className={s.plug} data-last={lastBlock === i || undefined} />}
            </button>
          ) : (
            <span key={i} className={s.tile} data-mark={m}>
              {blocked && <span className={s.plug} data-last={lastBlock === i || undefined} />}
            </span>
          );
        })}
      </div>
      {pos && (
        <div className={s.pieces} aria-hidden="true">
          {([0, 1] as const).map((side) => {
            const p = at(pos[side]);
            return (
              <span
                key={side}
                className={s.piece}
                data-side={side}
                data-you={side === you || undefined}
                data-on={active === side || undefined}
                data-trapped={trapped === side || undefined}
                style={{ "--c": p % N, "--r": Math.floor(p / N) } as CSSProperties}
              >
                {trapped === side && (
                  <svg viewBox="0 0 40 40" className={s.crack}>
                    <path d="M6 19l7 4 5-7 6 8 5-3 5 4M18 16l-2-7M24 24l1 8" />
                  </svg>
                )}
              </span>
            );
          })}
        </div>
      )}
      {children}
    </div>
  );
}
