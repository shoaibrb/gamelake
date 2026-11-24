"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/i18n";
import { closeNotices, firstShown, type ShownNotice } from "@/lib/noticeState";
import { NOTICE_WORDS } from "@/lib/noticeStrings";
import { visitNotice } from "@/lib/visit";
import { NoticeItem } from "./NoticeItem";
import s from "./notices.module.css";

/** Banner B: the newest notification for the site-wide banner, as a card in the corner. × (or its button) closes it for good. */
export default function NoticeFloat({ it, locale }: { it: ShownNotice; locale: Locale }) {
  useEffect(() => {
    for (const id of firstShown([it.n.id])) visitNotice("nv", id);
  }, [it.n.id]);
  const close = () => {
    visitNotice("nc", it.n.id);
    closeNotices([it.n.id]);
  };
  return (
    <div
      className={s.float}
      role="region"
      aria-label={NOTICE_WORDS[locale].title}
      data-app-hide
      onClick={(e) => (e.target as HTMLElement).closest("a") && closeNotices([it.n.id])}
    >
      <NoticeItem it={it} locale={locale} onClose={close} />
    </div>
  );
}
