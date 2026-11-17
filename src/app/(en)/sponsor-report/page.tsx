import type { Metadata } from "next";
import { SponsorReportPage } from "@/components/admin/SponsorReportPage";

export const metadata: Metadata = { title: "Sponsor report · GameLake", robots: { index: false, follow: false } };

/** A sponsor's own numbers, opened from the share link made in Admin › Sponsors › Report. */
export default function Page() {
  return <SponsorReportPage />;
}
