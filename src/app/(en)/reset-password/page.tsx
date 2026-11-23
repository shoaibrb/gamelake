import type { Metadata } from "next";
import { ResetPassword } from "@/components/ResetPassword";

/** The one-time "choose a new password" link an owner makes in Admin › Accounts. Never indexed, not in the sitemap. */
export const metadata: Metadata = { title: "New password · GameLake", robots: { index: false, follow: false } };

export default function Page() {
  return <ResetPassword />;
}
