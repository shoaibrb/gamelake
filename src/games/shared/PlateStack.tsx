"use client";

/**
 * The players' plates and the board as one piece (Shoaib, 29 Nov 2026: "attach them edge to edge with the game's board in
 * the center"): the other players' plate sits on the board's top edge and yours on its bottom edge, exactly as wide as the
 * board and lined up with it, square where they touch it and with the board's own corner radius outside. The board is
 * measured (a ResizeObserver), so it works whatever size or shape each game gives its board.
 *
 * `board`: a selector for the board inside `children` when the first element isn't it.
 * `extra`: px the plates may reach past the board on each side (a board drawn with a shadow or rim outside its box).
 */

import { useLayoutEffect, useRef, type ReactNode } from "react";
import s from "./seatPlates.module.css";

export function PlateStack({
  top,
  bottom,
  children,
  board,
  className,
  flatten = true,
  on = true,
  extra = 0,
  pin = false,
  room = true,
}: {
  /** Px the plates reach past the board on each side (a rim drawn as a box shadow outside the board's box). */
  extra?: number;
  /** Pin the plates to the board's edges wherever it sits in `children` (the board makes room for them with its margins), for
   *  games with other parts right above or below the board (Ludo's die, 4 in a Row's drop row). */
  pin?: boolean;
  /** With `pin`: false when the game leaves the plates' room round the board itself (Gomoku's paper, sized from its box). */
  room?: boolean;
  /** Off (offline play): just the board, no stack. */
  on?: boolean;
  top: ReactNode;
  bottom: ReactNode;
  children: ReactNode;
  board?: string;
  className?: string;
  /** Square off the board's corners where the plates meet it (off for boards whose frame is drawn inside). */
  flatten?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mid = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!on) return;
    const st = ref.current;
    const m = mid.current;
    if (!st || !m) return;
    let el: HTMLElement | null = null;
    let radius = "";
    const pick = (): HTMLElement | null => {
      if (board) return m.querySelector<HTMLElement>(board);
      // the first child that takes room (skips display: contents wrappers)
      let n: Element | null = m.firstElementChild;
      while (n && getComputedStyle(n).display === "contents") n = n.firstElementChild;
      return n as HTMLElement | null;
    };
    const unpin = (e: HTMLElement) => {
      if (e.dataset.plateMt === undefined) return;
      e.style.removeProperty("margin-top");
      e.style.removeProperty("margin-bottom");
      delete e.dataset.plateMt;
      delete e.dataset.plateMb;
    };
    const fit = () => {
      const b = pick();
      if (b !== el) {
        if (el && flatten) el.style.removeProperty("border-radius");
        if (el) unpin(el);
        el = b;
        radius = "";
      }
      if (!el) return;
      if (!radius) {
        radius = getComputedStyle(el).borderTopLeftRadius || "0px";
        st.style.setProperty("--plate-r", radius);
        if (flatten) el.style.setProperty("border-radius", "0");
      }
      const sr = st.getBoundingClientRect();
      const br = el.getBoundingClientRect();
      if (br.width < 10) return;
      if (pin) {
        const rows = [...st.children].filter((c): c is HTMLElement => c instanceof HTMLElement && c !== m);
        const top = rows.find((r) => r.dataset.who === "them");
        const bot = rows.find((r) => r.dataset.who === "me");
        const th = top?.offsetHeight ?? 0;
        const bh = bot?.offsetHeight ?? 0;
        if (room && el.dataset.plateMt === undefined) {
          const cs = getComputedStyle(el);
          el.dataset.plateMt = cs.marginTop;
          el.dataset.plateMb = cs.marginBottom;
        }
        if (room) {
          const mt = `calc(${el.dataset.plateMt} + ${th}px)`;
          const mb = `calc(${el.dataset.plateMb} + ${bh}px)`;
          if (el.style.marginTop !== mt) el.style.marginTop = mt;
          if (el.style.marginBottom !== mb) el.style.marginBottom = mb;
        }
        const b2 = el.getBoundingClientRect();
        const s2 = st.getBoundingClientRect();
        st.style.setProperty("--ty", `${Math.round(b2.top - s2.top - th)}px`);
        st.style.setProperty("--by", `${Math.round(b2.bottom - s2.top)}px`);
        st.style.setProperty("--pw", `${Math.round(b2.width + 2 * extra)}px`);
        st.style.setProperty("--px", `${Math.round(b2.left - s2.left - extra)}px`);
        st.dataset.fit = "1";
        return;
      }
      st.style.setProperty("--pw", `${Math.round(br.width + 2 * extra)}px`);
      st.style.setProperty("--px", `${Math.round(br.left - sr.left - extra)}px`);
      st.dataset.fit = "1";
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(st);
    ro.observe(m);
    const b = pick();
    if (b) ro.observe(b);
    // a board that appears or changes later (Ludo's yards, a new round)
    const mo = new MutationObserver(() => {
      const n = pick();
      if (n && n !== el) {
        ro.observe(n);
        fit();
      }
    });
    mo.observe(m, { childList: true, subtree: true });
    window.addEventListener("gl-relayout", fit);
    return () => {
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("gl-relayout", fit);
      if (el && flatten) el.style.removeProperty("border-radius");
      if (el) unpin(el);
    };
  }, [board, flatten, on, extra, pin, room]);

  if (!on) return <>{children}</>;
  return (
    <div ref={ref} className={`${s.stack} ${className ?? ""}`} data-pin={pin || undefined}>
      {top}
      <div ref={mid} className={s.mid}>
        {children}
      </div>
      {bottom}
    </div>
  );
}
