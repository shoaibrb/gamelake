"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { TableNote } from "@/games/shared/useTable";
import { withSlices } from "@/lib/localeSlices";

// the online strings come in the page's language only (withSlices, src/lib/localeSlices.ts)
const TableNoticeCards = dynamic(() => withSlices(import("./TableNoticeCards")).then((m) => m.TableNoticeCards), { ssr: false });

/**
 * "Uh oh, Sam has left the table" (and "Sam is back!") over whatever game is open: `useTable` fires `gl-table-note`,
 * so every game gets it without drawing its own. The cards (and the online strings) load only when a note arrives.
 */
export function TableNotices({ locale }: { locale: Locale }) {
  const [notes, setNotes] = useState<(TableNote & { at: number })[]>([]);
  useEffect(() => {
    const on = (e: Event) => {
      const n = (e as CustomEvent<TableNote>).detail;
      if (!n || typeof n.name !== "string") return;
      // someone back: their "left" card goes, a short "back" card shows
      setNotes((x) => [...x.filter((y) => y.name !== n.name), { ...n, at: Date.now() }].slice(-3));
    };
    window.addEventListener("gl-table-note", on);
    return () => window.removeEventListener("gl-table-note", on);
  }, []);
  const done = useCallback((at: number) => setNotes((x) => x.filter((y) => y.at !== at)), []);
  if (!notes.length) return null;
  return <TableNoticeCards locale={locale} notes={notes} onDone={done} />;
}
