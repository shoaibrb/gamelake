"use client";

import { useEffect } from "react";
import { installErrorLog } from "@/lib/errorLog";

/** Starts the error log for admin › Health (src/lib/errorLog.ts). Renders nothing. */
export function ErrorLogger() {
  useEffect(() => installErrorLog(), []);
  return null;
}
