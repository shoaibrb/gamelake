"use client";

import { useEffect, useState } from "react";
import { ReportView, type ReportData } from "./Sponsors";
import s from "../admin.module.css";

type Got = ReportData & { sponsor: string; from: string; to: string };

/** Public page for a sponsor's share link: the signed token carries the sponsor and the dates. */
export function SponsorReportPage() {
  const [got, setGot] = useState<Got | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    const t = new URLSearchParams(location.search).get("t") ?? "";
    if (!t) {
      setErr("This link is missing its code.");
      return;
    }
    fetch(`/api/sponsor-report?t=${encodeURIComponent(t)}`)
      .then(async (r) => {
        if (r.status === 429) throw new Error("Too many opens in a short time. Try again in a while.");
        if (!r.ok) throw new Error("This link has expired or isn't valid.");
        setGot((await r.json()) as Got);
      })
      .catch((e: Error) => setErr(e.message));
  }, []);
  return (
    <div className={s.shell}>
      <main className={s.adminMain}>
        <div className={`${s.sectionHead} ${s.noPrint}`}>
          <span className={s.kcap}>GameLake · sponsor report</span>
          {got && (
            <button type="button" className={s.btn} onClick={() => window.print()}>
              Download PDF
            </button>
          )}
        </div>
        {err ? <p className={s.msg}>{err}</p> : <ReportView name={got?.sponsor ?? ""} from={got?.from ?? ""} to={got?.to ?? ""} d={got} />}
      </main>
    </div>
  );
}
