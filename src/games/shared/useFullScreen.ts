"use client";

import { useEffect, useState, type RefObject } from "react";

/** Whether the shell is in full screen (`gl-full` on <html>) and where the table starts, so a card game can grow its table
 *  into the height that is left. Used by Briscola, Scopa, Tressette and Map Quiz. */
export function useFullScreen(wrap: RefObject<HTMLElement | null>) {
  const [full, setFull] = useState<{ on: boolean; top: number }>({ on: false, top: 0 });
  useEffect(() => {
    const html = document.documentElement;
    const check = () => {
      const on = html.classList.contains("gl-full");
      const top = wrap.current ? Math.max(0, wrap.current.getBoundingClientRect().top) : 0;
      setFull((f) => (f.on === on && Math.abs(f.top - top) < 4 ? f : { on, top }));
    };
    check();
    const mo = new MutationObserver(() => requestAnimationFrame(check));
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("gl-relayout", check);
    return () => {
      mo.disconnect();
      window.removeEventListener("gl-relayout", check);
    };
  }, [wrap]);
  return full;
}
