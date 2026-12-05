"use client";

import { useCallback, useRef, useState, type ComponentType, type RefObject } from "react";
import type { Locale } from "@/lib/i18n";
import { KeyCardIcon } from "./header/icons";
import s from "./headerCode.module.css";

type PopProps = { locale: Locale; label: string; close: () => void; anchor: RefObject<HTMLDivElement | null> };
// the pop-up and its join form load on the first press (a plain import(): next/dynamic's loader would ride in every page)
let Pop: ComponentType<PopProps> | null = null;

/** "Have a code?" in the header (29 Nov 2026): a pop-up under the button on computers, a bottom sheet on phones. */
export function HeaderCode({ locale, label, short }: { locale: Locale; /** "Have a code?" in the page's language (headerCodeWords) */ label: string; /** the phone's word ("Code") */ short?: string }) {
  const t = { code: label };
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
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
    <div className={s.wrap} ref={wrap}>
      <button type="button" className={s.btn} aria-expanded={open} aria-haspopup="dialog" onClick={toggle} aria-label={t.code}>
        <KeyCardIcon size={20} />
        <span className={s.label}>{t.code}</span>
        {short && <span className={s.short}>{short}</span>}
      </button>
      {open && Pop && <Pop locale={locale} label={t.code} close={close} anchor={wrap} />}
    </div>
  );
}
