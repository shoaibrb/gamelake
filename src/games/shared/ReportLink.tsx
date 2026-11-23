"use client";

import type { Locale } from "@/lib/i18n";
import { useEmbed } from "./EmbedContext";
import s from "./reportLink.module.css";

// Kept here (not imported from the contribute strings) so a game's own file stays small.
const LABEL: Record<Locale, string> = {
  en: "Report a problem",
  es: "Avisar de un problema",
  pt: "Avisar de um problema",
  tr: "Sorun bildir",
  fr: "Signaler un problème",
  de: "Problem melden",
  pl: "Zgłoś problem",
  it: "Segnala un problema",
  nl: "Meld een probleem",
  sv: "Rapportera ett problem",
  ja: "問題を報告",
  ko: "문제 신고",
};

/**
 * A small link on the end card. It asks the game page (ReportProblemHost) to open the report sheet.
 * Nothing on other sites: embeds have no report sheet.
 */
export function EndReportLink({ locale }: { locale: Locale }) {
  const embed = useEmbed();
  if (embed) return null;
  return (
    <button type="button" className={s.link} onClick={() => window.dispatchEvent(new Event("gl:report"))}>
      {LABEL[locale]}
    </button>
  );
}
