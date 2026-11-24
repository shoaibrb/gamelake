"use client";

import type { Locale } from "@/lib/i18n";
import { noticeHref } from "@/lib/noticeTypes";
import type { ShownNotice } from "@/lib/noticeState";
import { NOTICE_WORDS } from "@/lib/noticeStrings";
import { visitNotice } from "@/lib/visit";
import { CloseIcon, NoticeIcon } from "./NoticeCard";
import s from "./notices.module.css";

/** One notification: icon, kind and day, title, message, its button and ×. Used by the floating card and the bell sheet. */
export function NoticeItem({ it, locale, onClose, fresh }: { it: ShownNotice; locale: Locale; onClose: () => void; fresh?: boolean }) {
  const w = NOTICE_WORDS[locale];
  const href = noticeHref(it.n, locale);
  const day = new Date(it.n.from * 1000);
  const today = day.toDateString() === new Date().toDateString();
  const when = today ? w.today : day.toLocaleDateString(locale, { day: "numeric", month: "short" });
  return (
    <>
      <NoticeIcon kind={it.n.kind} />
      <div className={s.body} data-kind={it.n.kind}>
        <div className={s.meta}>
          <span className={s.metaKind}>{w.kind[it.n.kind]}</span>
          <span className={s.metaWhen}>· {when}</span>
          {fresh && <span className={s.dot} />}
        </div>
        <h3 className={s.title}>{it.text.t}</h3>
        <p className={s.msg}>{it.text.m}</p>
        {href && it.text.b && (
          <a href={href} className={s.go} onClick={() => visitNotice("nt", it.n.id)}>
            {it.text.b}
          </a>
        )}
      </div>
      <button type="button" className={s.close} aria-label={`${w.close}: ${it.text.t}`} onClick={onClose}>
        <CloseIcon />
      </button>
    </>
  );
}
