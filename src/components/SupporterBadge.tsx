"use client";

import type { Locale } from "@/lib/i18n";
import { supportMini } from "@/lib/supportMini";
import { useSupport } from "@/lib/useSupport";

/**
 * The supporter badge beside a name (leaderboards, online seats). `sup` comes from the person's flair code (parseFlair);
 * the badge shows only while Admin › Supporters has the program and its badges switched on. `icon` = just the heart
 * (online seats, where a game's own HUD has little room).
 */
export function SupporterBadge({ sup, locale, icon }: { sup: boolean; locale: Locale; icon?: boolean }) {
  const { pieces } = useSupport(sup);
  if (!sup || !pieces?.badges) return null;
  const t = supportMini[locale];
  return (
    <span
      title={t.badgeLong}
      aria-label={t.badgeLong}
      role="img"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        marginLeft: 6,
        padding: icon ? "2px 4px" : "2px 7px",
        borderRadius: 9999,
        background: "#1fd1c1",
        color: "#0f1826",
        fontSize: 10,
        lineHeight: "14px",
        fontWeight: 700,
        letterSpacing: "0.06em",
        verticalAlign: "middle",
        whiteSpace: "nowrap",
      }}
    >
      <svg width="9" height="9" viewBox="0 0 24 24" fill="#0f1826" aria-hidden="true">
        <path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1z" />
      </svg>
      {!icon && t.badge.toUpperCase()}
    </span>
  );
}
