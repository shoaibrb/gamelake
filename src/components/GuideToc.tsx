"use client";

import { useEffect, useRef, useState } from "react";
import g from "./guides.module.css";

/**
 * The guide's contents: a sticky list beside the text on wide screens, with the section you are reading lit, and a
 * row of chips under the title on narrow ones (one line that scrolls sideways with ‹ › buttons: rows never wrap).
 */
export function GuideToc({
  items,
  title,
  back,
  more,
}: {
  items: { id: string; label: string }[];
  title: string;
  back: string;
  more: string;
}) {
  const [on, setOn] = useState(items[0]?.id ?? "");
  const row = useRef<HTMLDivElement>(null);
  const [ends, setEnds] = useState({ l: false, r: false });

  useEffect(() => {
    const els = items.map((x) => document.getElementById(x.id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const pick = () => {
      // the last heading that has passed a line a third of the way down the screen
      const line = innerHeight / 3;
      let cur = els[0].id;
      for (const e of els) if (e.getBoundingClientRect().top <= line) cur = e.id;
      setOn(cur);
    };
    pick();
    addEventListener("scroll", pick, { passive: true });
    return () => removeEventListener("scroll", pick);
  }, [items]);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const check = () => setEnds({ l: el.scrollLeft > 4, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
    check();
    el.addEventListener("scroll", check, { passive: true });
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", check);
      ro.disconnect();
    };
  }, []);

  const go = (d: number) => row.current?.scrollBy({ left: d * row.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <>
      <nav className={g.toc} aria-label={title}>
        <p className={g.tocTitle}>{title}</p>
        <div className={g.tocList}>
          {items.map((x) => (
            <a key={x.id} href={`#${x.id}`} aria-current={on === x.id ? "location" : undefined}>
              {x.label}
            </a>
          ))}
        </div>
      </nav>
      <nav className={g.tocRow} aria-label={title}>
        <div ref={row} className={g.tocChips}>
          {items.map((x) => (
            <a key={x.id} href={`#${x.id}`} aria-current={on === x.id ? "location" : undefined}>
              {x.label}
            </a>
          ))}
        </div>
        {ends.l && (
          <button type="button" className={`${g.rowAr} ${g.rowArL}`} aria-label={back} onClick={() => go(-1)}>
            ‹
          </button>
        )}
        {ends.r && (
          <button type="button" className={`${g.rowAr} ${g.rowArR}`} aria-label={more} onClick={() => go(1)}>
            ›
          </button>
        )}
      </nav>
    </>
  );
}
