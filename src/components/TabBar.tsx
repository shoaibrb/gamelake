"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { dailyHubPath, dailySegment } from "@/lib/dailyRoute";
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
      href: dailyHubPath(locale),
      label: t.tabs.daily,
      active: path.replace(/\/$/, "").endsWith(`/${dailySegment[locale]}`),
      icon: (
        <>
          <rect x="4" y="5" width="16" height="15" rx="3" />
          <path d="M8 3 V7 M16 3 V7 M4 10 H20" />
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
    <nav className={s.tabBar} aria-label={t.tabs.home} data-typing={typing || undefined}>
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
          {it.label}
        </Link>
      ))}
    </nav>
  );
}
