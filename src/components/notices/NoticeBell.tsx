"use client";

import { useCallback, useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { closeNotices, firstShown, markSeen, myNotices, NOTICE_EVENT, type ShownNotice } from "@/lib/noticeState";
import { NOTICE_WORDS } from "@/lib/noticeStrings";
import { visitNotice } from "@/lib/visit";
import { meLookStrings } from "@/lib/meLookStrings";
import { dailyHubPath } from "@/lib/dailyRoute";
import { Sheet } from "../Sheet";
import { NoticeItem } from "./NoticeItem";
import s from "./notices.module.css";

/** Me B: a bell beside the settings gear, with how many are new; it opens the list as a sheet. */
export function NoticeBell({ locale, className, ring }: { locale: Locale; className: string; ring?: boolean }) {
  const w = NOTICE_WORDS[locale];
  const [list, setList] = useState<ShownNotice[]>([]);
  const [open, setOpen] = useState(false);
  // the ones new when the sheet opened stay tinted while it's open
  const [freshAtOpen, setFreshAtOpen] = useState<Set<number>>(new Set());
  const load = useCallback(() => void myNotices(locale).then((l) => setList(l.filter((x) => x.n.inbox))), [locale]);
  useEffect(() => {
    load();
    window.addEventListener(NOTICE_EVENT, load);
    return () => window.removeEventListener(NOTICE_EVENT, load);
  }, [load]);
  const fresh = list.filter((x) => x.fresh).length;
  const show = () => {
    setFreshAtOpen(new Set(list.filter((x) => x.fresh).map((x) => x.n.id)));
    setOpen(true);
    for (const id of firstShown(list.map((x) => x.n.id))) visitNotice("nv", id);
    markSeen(list.map((x) => x.n.id));
  };
  const close = (ids: number[]) => {
    for (const id of ids) visitNotice("nc", id);
    closeNotices(ids);
  };
  return (
    <>
      <button type="button" className={`${className ?? ""} ${ring && fresh > 0 ? s.ring : ""}`} style={{ position: "relative" }} onClick={show} aria-label={fresh ? `${w.title}, ${w.fresh.replace("{n}", String(fresh))}` : w.title} title={w.title}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
          <path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" />
        </svg>
        {fresh > 0 && <span className={s.count}>{fresh}</span>}
      </button>
      <Sheet look="abyss" open={open} onClose={() => setOpen(false)} title={w.title} closeLabel={w.close} aside={list.length > 1 ? <button type="button" className={s.closeAll} onClick={() => close(list.map((x) => x.n.id))}>{w.closeAll}</button> : undefined}>
        {list.length ? (
          <div className={s.list}>
            {list.map((it) => (
              <article key={it.n.id} className={s.item} data-fresh={freshAtOpen.has(it.n.id) || undefined} data-read={!freshAtOpen.has(it.n.id) || undefined} onClick={(e) => (e.target as HTMLElement).closest("a") && closeNotices([it.n.id])}>
                <NoticeItem it={it} locale={locale} fresh={freshAtOpen.has(it.n.id)} onClose={() => close([it.n.id])} />
              </article>
            ))}
          </div>
        ) : (
          <div className={s.caught}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export; the logo */}
            <img src="/icon.svg" alt="" width={56} height={56} />
            <b>{meLookStrings[locale].caught}</b>
            <p className={s.empty}>{w.empty}</p>
            <a className={s.go} href={dailyHubPath(locale)}>
              {meLookStrings[locale].nextDaily}
            </a>
          </div>
        )}
      </Sheet>
    </>
  );
}
