"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import c from "./contribute.module.css";

/** The event the end card's "Report a problem" link sends; the host below opens the sheet. */
const REPORT_EVENT = "gl:report";

const ReportSheet = dynamic(() => import("./ReportSheet"), { ssr: false });

/**
 * Mounted once on a game page: opens the report sheet when the strip under the guide, or the link on the end
 * card inside the game, asks for it. The game, language, device and browser go with the report automatically.
 * Wrong-translation and wrong-rule reports arrive as corrections (with the game and the page) so staff can fix
 * the guide or the locale file. The sheet (ReportSheet.tsx) loads on the first open.
 */
export function ReportProblemHost({ locale, game }: { locale: Locale; game: { id: string; name: string } }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener(REPORT_EVENT, on);
    return () => window.removeEventListener(REPORT_EVENT, on);
  }, []);
  return open ? <ReportSheet locale={locale} game={game} onClose={() => setOpen(false)} /> : null;
}

/** "Something not working in this game? Report a problem": the quiet line after the page's guide (words from the page). */
export function ReportProblemStrip({ strip, button }: { strip: string; button: string }) {
  return (
    <div className={c.reportStrip}>
      <span>{strip}</span>
      <button type="button" className={c.reportLink} onClick={() => window.dispatchEvent(new Event(REPORT_EVENT))}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
        </svg>
        {button}
      </button>
    </div>
  );
}
