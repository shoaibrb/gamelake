"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { myNotices, NOTICE_EVENT, type ShownNotice } from "@/lib/noticeState";

const NoticeFloat = dynamic(() => import("./NoticeFloat"), { ssr: false });

/**
 * On every page: asks the site config for notifications once the page is idle, puts the orange dot on Me
 * (`html[data-notice]`) while one is new in the bell, and shows the newest site-wide one as a corner card. The card never
 * sits on a game page (a game is open there), in the app's full screen, or in full screen.
 */
export function NoticeWatch({ locale }: { locale: Locale }) {
  const path = usePathname();
  const [float, setFloat] = useState<ShownNotice | null>(null);
  useEffect(() => {
    let live = true;
    const look = () =>
      void myNotices(locale).then((list) => {
        if (!live) return;
        const html = document.documentElement;
        if (list.some((x) => x.n.inbox && x.fresh)) html.dataset.notice = "1";
        else delete html.dataset.notice;
        // not over a game, in full screen, or on Me (the bell there holds the same list)
        const onGame = !!document.querySelector("[data-player]") || html.classList.contains("gl-full") || /\/me\/?$/.test(location.pathname);
        setFloat(onGame ? null : (list.find((x) => x.n.banner) ?? null));
      });
    const idle = (window as { requestIdleCallback?: (f: () => void) => number }).requestIdleCallback;
    const t = idle ? idle(look) : window.setTimeout(look, 600);
    window.addEventListener(NOTICE_EVENT, look);
    return () => {
      live = false;
      if (!idle) window.clearTimeout(t as number);
      window.removeEventListener(NOTICE_EVENT, look);
    };
  }, [locale, path]);
  return float ? <NoticeFloat it={float} locale={locale} /> : null;
}
