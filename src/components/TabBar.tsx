"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { CrownIcon, FriendsIcon, HomeIcon } from "./header/icons";
import { HeaderMe } from "./HeaderMe";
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
      icon: <HomeIcon size={24} />,
    },
    {
      href: localePath(locale, "together/"),
      label: t.tabs.together,
      active: path.replace(/\/$/, "").endsWith("/together"),
      icon: <FriendsIcon size={24} />,
    },
    {
      href: localePath(locale, "leaderboard/"),
      label: t.tabs.leaderboard,
      active: path.replace(/\/$/, "").endsWith("/leaderboard"),
      icon: <CrownIcon size={24} />,
    },
    {
      href: localePath(locale, "me/"),
      label: t.tabs.me,
      active: path.replace(/\/$/, "").endsWith("/me"),
      icon: <HeaderMe className={s.tabMe} />,
    },
  ];

  return (
    <nav className={s.tabBar} aria-label={t.tabs.home} data-typing={typing || undefined} data-tabbar="">
      {items.map((it) => (
        <Link
          key={it.label}
          href={it.href}
          className={s.tab}
          aria-current={it.active ? "page" : undefined}
        >
          {it.icon}
          {it.href.endsWith("me/") && <span className={s.meDot} aria-hidden="true" />}
          {it.href.endsWith("together/") && <span className={s.frBadge} aria-hidden="true" />}
          {it.label}
        </Link>
      ))}
    </nav>
  );
}
