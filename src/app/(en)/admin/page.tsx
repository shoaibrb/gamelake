import type { Metadata } from "next";
import { AdminPortal } from "@/components/AdminPortal";

export const metadata: Metadata = { title: "GameLake admin", robots: { index: false, follow: false } };

/** The admin is its own full-screen app (no site header or footer), as in the approved design. */
export default function AdminPage() {
  return <AdminPortal />;
}
