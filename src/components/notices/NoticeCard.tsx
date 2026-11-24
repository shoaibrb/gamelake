"use client";

import type { NoticeKind } from "@/lib/noticeTypes";
import s from "./notices.module.css";

/** Each kind's icon (inline stroke SVG) and colour, shared by the floating card and the bell sheet. */
export function NoticeIcon({ kind, size = 20 }: { kind: NoticeKind; size?: number }) {
  const p = {
    news: <path d="M4 10v4h3l6 4V6L7 10zM16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11" />,
    game: (
      <>
        <rect x="3" y="7" width="18" height="11" rx="4" />
        <path d="M8 11v3M6.5 12.5h3M15 11.5h.01M17.5 13.5h.01" />
      </>
    ),
    event: <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />,
    fix: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z" />,
  }[kind];
  return (
    <span className={s.icon} data-kind={kind} aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {p}
      </svg>
    </span>
  );
}

export function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
