"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import s from "./site.module.css";

/** Phone-only bottom navigation, like a native app's tab bar. */
export function TabBar({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const path = usePathname() || "/";
  const home = localePath(locale);
  const isHome = path === home || path === home.replace(/\/$/, "");
  // While the keyboard is open (a text field has focus), the bar would float on top of it: hide it.
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement &&
      (el.isContentEditable ||
        el.tagName === "TEXTAREA" ||
        (el.tagName === "INPUT" && !/^(button|checkbox|radio|range|submit|reset|file|color|image)$/i.test((el as HTMLInputElement).type)));
    const onIn = (e: FocusEvent) => setTyping(isField(e.target));
    const onOut = () => setTimeout(() => setTyping(isField(document.activeElement)), 0);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  const items = [
    {
      href: home,
      label: t.tabs.home,
      active: isHome,
      icon: <path d="M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4 Z" />,
    },
    {
      href: localePath(locale, "together/"),
      label: t.tabs.together,
      active: path.replace(/\/$/, "").endsWith("/together"),
      icon: (
        <>
          <circle cx="9" cy="8.5" r="3.2" />
          <path d="M3 19.5c.8-3.2 3.1-5 6-5s5.2 1.8 6 5" />
          <circle cx="16.5" cy="9" r="2.6" />
          <path d="M15.6 14.6c2.6-.3 4.6 1.3 5.4 4.4" />
        </>
      ),
    },
    {
      href: localePath(locale, "leaderboard/"),
      label: t.tabs.leaderboard,
      active: path.replace(/\/$/, "").endsWith("/leaderboard"),
      nofollow: true,
      icon: <path d="M7 4h10v5a5 5 0 0 1-10 0z M7 6H4v1a3 3 0 0 0 3 3 M17 6h3v1a3 3 0 0 1-3 3 M12 14v3 M8 20h8 M9.5 17h5v3h-5z" />,
    },
    {
      href: localePath(locale, "me/"),
      label: t.tabs.me,
      active: path.replace(/\/$/, "").endsWith("/me"),
      // the profile page is private (robots.txt keeps crawlers out): don't send them there
      nofollow: true,
      icon: (
        <>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="10" r="3" />
          <path d="M6.5 18.2c1.3-2.1 3.2-3.2 5.5-3.2s4.2 1.1 5.5 3.2" />
        </>
      ),
    },
  ];

  return (
    <nav className={s.tabBar} aria-label={t.tabs.home} data-typing={typing || undefined} data-tabbar="">
      {items.map((it) => (
        <Link
          key={it.label}
          href={it.href}
          className={s.tab}
          rel={"nofollow" in it && it.nofollow ? "nofollow" : undefined}
          aria-current={it.active ? "page" : undefined}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {it.icon}
          </svg>
          {it.href.endsWith("me/") && <span className={s.meDot} aria-hidden="true" />}
          {it.href.endsWith("together/") && <span className={s.frBadge} aria-hidden="true" />}
          {it.label}
        </Link>
      ))}
    </nav>
  );
}
