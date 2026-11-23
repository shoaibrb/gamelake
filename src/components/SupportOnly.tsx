"use client";

import type { ReactNode } from "react";
import { useSupport } from "@/lib/useSupport";

/** Children only while the supporter program is on (Admin › Supporters) or the team is previewing it. */
export function SupportOnly({ children }: { children: ReactNode }) {
  const { pieces } = useSupport();
  return pieces ? <>{children}</> : null;
}
