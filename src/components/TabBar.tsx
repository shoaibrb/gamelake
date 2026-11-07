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
      href: `${home}#new`,
      label: t.tabs.browse,
      active: false,
      icon: (
        <>
          <rect x="4" y="4" width="7" height="7" rx="2" />
          <rect x="13" y="4" width="7" height="7" rx="2" />
          <rect x="4" y="13" width="7" height="7" rx="2" />
          <rect x="13" y="13" width="7" height="7" rx="2" />
        </>
      ),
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
      href: localePath(locale, "me/"),
      label: t.tabs.myGames,
      active: path.replace(/\/$/, "").endsWith("/me"),
      // the profile page is private (robots.txt keeps crawlers out): don't send them there
      nofollow: true,
      icon: (
        <path d="M12 20 C5 15 3 12 3 8.5 C3 6 5 4 7.5 4 C9.5 4 11 5 12 6.5 C13 5 14.5 4 16.5 4 C19 4 21 6 21 8.5 C21 12 19 15 12 20 Z" />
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
