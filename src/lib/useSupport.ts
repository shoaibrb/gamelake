"use client";

import { useEffect, useState } from "react";
import { useSupportConfig } from "./siteConfig";
import type { SupportPieces, SupportState } from "./supportSettings";

/** Set by Admin › Supporters › Open preview: the team sees every piece on the site while the program is still off. */
export const PREVIEW_KEY = "gl-support-preview";
const ALL: SupportPieces = { page: true, footer: true, me: true, adLine: true, badges: true, wall: true };

/** The stored account (src/lib/account.ts keeps it under "gl-account"), read here directly so pages that only need the
 *  footer link or a badge don't load the account code. */
const ACCOUNT_KEY = "gl-account";
const ACCOUNT_EVENT = "gl-account";
function stored(): { staff?: string; support?: SupportState | null } | null {
  try {
    return (JSON.parse(localStorage.getItem(ACCOUNT_KEY) ?? "null") as { user?: { staff?: string; support?: SupportState | null } } | null)?.user ?? null;
  } catch {
    return null;
  }
}
function readPreview(): boolean {
  try {
    return localStorage.getItem(PREVIEW_KEY) === "1" && !!stored()?.staff;
  } catch {
    return false;
  }
}

/**
 * The supporter program on this page: which pieces show (null = none, the program is off or not loaded yet) and this
 * person's own supporter state. Nothing about the program renders anywhere unless `pieces` says so.
 */
export function useSupport(on = true): { pieces: SupportPieces | null; me: SupportState | null; preview: boolean } {
  const live = useSupportConfig(on);
  const [preview, setPreview] = useState(false);
  const [me, setMe] = useState<SupportState | null>(null);
  useEffect(() => {
    const read = () => {
      setPreview(readPreview());
      setMe(stored()?.support ?? null);
    };
    read();
    window.addEventListener(ACCOUNT_EVENT, read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener(ACCOUNT_EVENT, read);
      window.removeEventListener("storage", read);
    };
  }, []);
  return { pieces: preview ? ALL : live, me, preview };
}

/** True while this person is an active supporter AND the program is on: their perks (ad-free) apply. */
export function useSupporterPerks(on = true): boolean {
  const { pieces, me } = useSupport(on);
  return !!pieces && !!me?.active;
}
