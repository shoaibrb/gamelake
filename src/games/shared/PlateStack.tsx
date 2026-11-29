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
    // layers squared off where the plates meet them: the board and any full-width layer inside it that touches its top or
    // bottom edge (Backgammon's leather case, a rim drawn inside). Outer shadows go too: a ring or lip drawn outside the box
    // would stick out past the plates or paint over the bottom one (Shoaib, 29 Nov 2026).
    let maxR = 0;
    let ring = 0;
    let b0: Element | null = null;
    let sqW = 0;
    let raf = 0;
    const touched = new Map<HTMLElement | SVGElement, string>();
    const restore = () => {
      for (const [e, css] of touched) e.style.cssText = css;
      touched.clear();
    };
    const square = (e: HTMLElement | SVGElement, topEdge: boolean, botEdge: boolean) => {
      if (!touched.has(e)) touched.set(e, e.style.cssText);
      const cs = getComputedStyle(e);
      const rr = parseFloat(cs.borderTopLeftRadius) || parseFloat(cs.borderBottomLeftRadius) || 0;
      if (rr > maxR) maxR = rr;
      if (topEdge) {
        e.style.borderTopLeftRadius = "0";
        e.style.borderTopRightRadius = "0";
      }
      if (botEdge) {
        e.style.borderBottomLeftRadius = "0";
        e.style.borderBottomRightRadius = "0";
      }
      if (/drop-shadow/.test(cs.filter)) e.style.filter = "none";
      const sh = cs.boxShadow;
      if (sh && sh !== "none") {
        // keep inset shadows and plain rims (0 0 0 Npx: a ring round the board, which the plates then cover too)
        const kept: string[] = [];
        for (const part of sh.split(/,(?![^(]*\))/)) {
          if (/inset/.test(part)) kept.push(part);
          else {
            const m = part.replace(/rgba?\([^)]*\)|#[0-9a-f]+/gi, "").trim().match(/^(-?[\d.]+)px (-?[\d.]+)px (-?[\d.]+)px(?: (-?[\d.]+)px)?/);
            if (m && +m[1] === 0 && +m[2] === 0 && +m[3] === 0 && (+m[4] || 0) > 0) {
              kept.push(part);
              if (e === b0) ring = Math.max(ring, +m[4]);
            }
          }
        }
        e.style.boxShadow = kept.join(",") || "none";
      }
    };
    const squareAll = (b: HTMLElement) => {
      restore();
      maxR = 0;
      ring = 0;
      b0 = b;
      square(b, true, true);
      const r = b.getBoundingClientRect();
      const walk = (n: Element, depth: number) => {
        if (depth > 3) return;
        for (const c of n.children) {
          if (!(c instanceof HTMLElement || c instanceof SVGSVGElement)) continue;
          const cr = c.getBoundingClientRect();
          if (cr.width < r.width * 0.85) continue;
          const t = Math.abs(cr.top - r.top) < 14;
          const bt = Math.abs(cr.bottom - r.bottom) < 14;
          if (t || bt) square(c, t, bt);
          walk(c, depth + 1);
        }
      };
      walk(b, 1);
      st.style.setProperty("--plate-r", `${Math.min(maxR, 24)}px`);
    };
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
        restore();
        if (el) unpin(el);
        el = b;
        radius = "";
      }
      if (!el) return;
      if (!radius) {
        radius = getComputedStyle(el).borderTopLeftRadius || "0px";
        st.style.setProperty("--plate-r", radius);
      }
      const sr = st.getBoundingClientRect();
      const br = el.getBoundingClientRect();
      if (br.width < 10) return;
      if (flatten && Math.abs(br.width - sqW) > 2) {
        sqW = br.width;
        squareAll(el);
      }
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
        st.style.setProperty("--pw", `${Math.round(b2.width + 2 * (extra + ring))}px`);
        st.style.setProperty("--px", `${Math.round(b2.left - s2.left - extra - ring)}px`);
        st.dataset.fit = "1";
        return;
      }
      st.style.setProperty("--pw", `${Math.round(br.width + 2 * (extra + ring))}px`);
      st.style.setProperty("--px", `${Math.round(br.left - sr.left - extra - ring)}px`);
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
      } else if (flatten && el && !raf) {
        // layers drawn later (a round dealt, the case filled in)
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (el) squareAll(el);
        });
      }
    });
    mo.observe(m, { childList: true, subtree: true });
    window.addEventListener("gl-relayout", fit);
    return () => {
      ro.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("gl-relayout", fit);
      restore();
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
