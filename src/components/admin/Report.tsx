"use client";

/**
 * Export a page of the admin as a report to share with sponsors (Shoaib, 17 Nov 2026: "export data buttons that neatly
 * create reports … choose what to add/remove"). The page stays as it is on screen; the report is the browser's print
 * (Save as PDF) with a cover line and only the sections ticked here, or a CSV of the same sections' numbers.
 * Nothing is stored: the choices last while the page is open. Only for admins with the "export" permission.
 */
import { useEffect, useState, type ReactNode } from "react";
import { useCanExport } from "./exportAccess";
import s from "./insights.module.css";
import { DrawerBack } from "./DrawerBack";

export type Section = {
  id: string;
  label: string;
  on?: boolean;
  hint?: string;
};
export type CsvRow = [section: string, label: string, value: string | number];

const day = (d: Date) =>
  d.toLocaleDateString("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export function useReport({ title, sections, range, csv, file }: { title: string; sections: Section[]; range: number; csv: () => CsvRow[]; file: string }) {
  const canExport = useCanExport();
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState<Record<string, boolean>>(() => Object.fromEntries(sections.map((x) => [x.id, x.on !== false])));
  const [name, setName] = useState(title);
  const [forWho, setForWho] = useState("");
  const [note, setNote] = useState("");
  useEffect(() => setName(title), [title]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const on = (id: string) => pick[id] ?? true;
  const to = new Date();
  const from = new Date(to.getTime() - (range - 1) * 864e5);
  const period = `${day(from)} – ${day(to)}`;

  const print = () => {
    setOpen(false);
    // let the sheet close before the print dialog takes its picture of the page
    setTimeout(() => window.print(), 120);
  };
  const download = () => {
    const ids = new Set(sections.filter((x) => on(x.id)).map((x) => x.label));
    const rows: CsvRow[] = [
      ["Report", "Title", name],
      ["Report", "Period", period],
      ...(forWho ? [["Report", "Prepared for", forWho] as CsvRow] : []),
      ...csv().filter((r) => ids.has(r[0])),
    ];
    const cell = (v: string | number) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
    const text = ["section,item,value", ...rows.map((r) => r.map(cell).join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([`﻿${text}`], { type: "text/csv;charset=utf-8" }));
    a.download = `gamelake-${file}-${to.toISOString().slice(0, 10)}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  // no "export" permission: no button and no sheet (the page itself still shows)
  const button = canExport && (
    <button type="button" className={s.outline} onClick={() => setOpen(true)}>
      Export report
    </button>
  );

  const head = (
    <header className={s.printHead}>
      <div className={s.printBrand}>
        <b>GameLake</b>
        <span>gamelake.com</span>
      </div>
      <h1>{name}</h1>
      <p>
        {period}
        {forWho ? ` · Prepared for ${forWho}` : ""} · {day(to)}
      </p>
      {note && <p className={s.printNote}>{note}</p>}
    </header>
  );
  const foot = (
    <p className={s.printFoot}>
      Real people only: bots, data-centre traffic and GameLake staff are left out. Numbers from GameLake&apos;s own first-party analytics.
    </p>
  );

  const sheet: ReactNode = canExport && open && (
    <div className={s.scrim} onClick={() => setOpen(false)}>
      <aside className={`${s.drawer} ${s.exportSheet}`} onClick={(e) => e.stopPropagation()} aria-label="Export report" role="dialog" aria-modal="true">
        <DrawerBack onClose={() => setOpen(false)} title="Export report" />
        <button type="button" className={s.close} onClick={() => setOpen(false)} aria-label="Close">
          ✕
        </button>
        <h2>Export report</h2>
        <p className={s.muted}>Pick what goes in. The report covers {period}; change the period on the page first if you need another one.</p>
        <label className={s.field}>
          <span>Title</span>
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={90} />
        </label>
        <label className={s.field}>
          <span>Prepared for (optional)</span>
          <input value={forWho} onChange={(e) => setForWho(e.target.value)} maxLength={80} placeholder="e.g. a brand you're pitching" />
        </label>
        <label className={s.field}>
          <span>Note on the first page (optional)</span>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={400}
            rows={3}
            placeholder="A line about the offer or why these numbers matter"
          />
        </label>
        <div className={s.top} style={{ marginTop: 18 }}>
          <h3 style={{ margin: 0 }}>Sections</h3>
          <span className={s.pickAll}>
            <button type="button" className={s.link} onClick={() => setPick(Object.fromEntries(sections.map((x) => [x.id, true])))}>
              All
            </button>
            <button type="button" className={s.link} onClick={() => setPick(Object.fromEntries(sections.map((x) => [x.id, false])))}>
              None
            </button>
          </span>
        </div>
        <div className={s.checks}>
          {sections.map((x) => (
            <label key={x.id}>
              <input type="checkbox" checked={on(x.id)} onChange={(e) => setPick({ ...pick, [x.id]: e.target.checked })} />
              <span>
                {x.label}
                {x.hint && <small>{x.hint}</small>}
              </span>
            </label>
          ))}
        </div>
        <div className={s.actions} style={{ marginTop: 20 }}>
          <button type="button" className={s.primary} onClick={print} disabled={!sections.some((x) => on(x.id))}>
            Download PDF
          </button>
          <button type="button" className={s.outline} onClick={download} disabled={!sections.some((x) => on(x.id))}>
            Download CSV
          </button>
        </div>
        <p className={s.muted13}>PDF: your browser&apos;s print window opens; pick &quot;Save as PDF&quot;.</p>
      </aside>
    </div>
  );

  /** Class for a section: left out of the report when it isn't ticked (the screen doesn't change). */
  const sec = (id: string) => (on(id) ? "" : s.skip);
  return { button, sheet, head, foot, sec };
}
