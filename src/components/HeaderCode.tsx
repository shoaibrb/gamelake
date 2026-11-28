"use client";

import { useCallback, useState, type ComponentType } from "react";
import type { Locale } from "@/lib/i18n";
import s from "./headerCode.module.css";

type PopProps = { locale: Locale; label: string; close: () => void };
// the pop-up and its join form load on the first press (a plain import(): next/dynamic's loader would ride in every page)
let Pop: ComponentType<PopProps> | null = null;

/** "Have a code?" in the header (29 Nov 2026): a pop-up under the button on computers, a bottom sheet on phones. */
export function HeaderCode({ locale, label }: { locale: Locale; /** "Have a code?" in the page's language (headerCodeWords) */ label: string }) {
  const t = { code: label };
  const [open, setOpen] = useState(false);
  const [, setReady] = useState(0);
  const toggle = () => {
    if (open || Pop) return setOpen(!open);
    import("./HeaderCodePop").then((m) => {
      Pop = m.default;
      setReady(1);
      setOpen(true);
    });
  };
  const close = useCallback(() => setOpen(false), []);
  return (
    <div className={s.wrap}>
      <button type="button" className={s.btn} aria-expanded={open} aria-haspopup="dialog" onClick={toggle} title={t.code}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z" />
          <path d="M14 6v12" strokeDasharray="2 2" />
        </svg>
        <span className={s.label}>{t.code}</span>
      </button>
      {open && Pop && <Pop locale={locale} label={t.code} close={close} />}
    </div>
  );
}
