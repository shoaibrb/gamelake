"use client";
/**
 * Full screen: the line with Hops, Teach me and the level folds away for more room. A small button at the end of
 * that line hides it; a Hops button in the top bar brings it back. The choice is remembered (`gl-hop-off`); on a
 * phone on its side it starts folded. Mark the frame's root with `data-hop-off={off || undefined}` and Hops' line
 * with `data-hop-row`; outside full screen nothing changes.
 */
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { HopsBadge } from "@/components/HopsBadge";
import s from "./hopfold.module.css";

const LABELS: Record<Locale, [string, string]> = {
  en: ["Hide Hops and Teach me", "Show Hops and Teach me"],
  es: ["Ocultar a Hops y Enséñame", "Mostrar a Hops y Enséñame"],
  pt: ["Esconder Hops e Me ensina", "Mostrar Hops e Me ensina"],
  tr: ["Hops'u ve Öğret'i gizle", "Hops'u ve Öğret'i göster"],
  fr: ["Masquer Hops et Apprends-moi", "Afficher Hops et Apprends-moi"],
  de: ["Hops und Zeig's mir ausblenden", "Hops und Zeig's mir einblenden"],
  it: ["Nascondi Hops e Insegnami", "Mostra Hops e Insegnami"],
  pl: ["Ukryj Hopsa i Naucz mnie", "Pokaż Hopsa i Naucz mnie"],
  nl: ["Verberg Hops en Leer het me", "Toon Hops en Leer het me"],
  sv: ["Dölj Hops och Lär mig", "Visa Hops och Lär mig"],
  ja: ["Hopsと「教えて」を隠す", "Hopsと「教えて」を表示"],
  ko: ["홉스와 알려 줘 숨기기", "홉스와 알려 줘 보이기"],
};

export function useHopFold(): [boolean, () => void] {
  const [off, setOff] = useState(false);
  useEffect(() => {
    try {
      const v = localStorage.getItem("gl-hop-off");
      setOff(v !== null ? v === "1" : window.matchMedia("(orientation: landscape) and (max-height: 500px)").matches);
    } catch {
      /* private mode */
    }
  }, []);
  const toggle = () => {
    setOff((cur) => {
      const next = !cur;
      try {
        localStorage.setItem("gl-hop-off", next ? "1" : "0");
      } catch {
        /* private mode */
      }
      return next;
    });
    // games that size their own board measure again once the line is gone (or back)
    requestAnimationFrame(() => requestAnimationFrame(() => window.dispatchEvent(new Event("gl-relayout"))));
  };
  return [off, toggle];
}

/** In the top bar: brings Hops' line back (only shown in full screen while it is folded). */
export function HopShow({ locale, onClick }: { locale: Locale; onClick: () => void }) {
  return (
    <button type="button" className={s.show} onClick={onClick} aria-label={LABELS[locale][1]} title={LABELS[locale][1]}>
      <HopsBadge size={22} />
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </button>
  );
}

/** At the end of Hops' line: folds it away (only shown in full screen). */
export function HopHide({ locale, onClick }: { locale: Locale; onClick: () => void }) {
  return (
    <button type="button" className={s.hide} onClick={onClick} aria-label={LABELS[locale][0]} title={LABELS[locale][0]}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 15l6-6 6 6" />
      </svg>
    </button>
  );
}
