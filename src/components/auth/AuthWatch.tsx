"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

const AuthReturn = dynamic(() => import("./AuthReturn"), { ssr: false });

/** Back from Google/Discord (`#gl-auth…`) or an email confirm link (`#gl-email=`): loads the handler only then. */
export function AuthWatch({ locale }: { locale: Locale }) {
  const [hash, setHash] = useState<string | null>(null);
  useEffect(() => {
    const h = location.hash;
    if (/^#gl-(auth|auth-err|auth-linked|email)=/.test(h)) {
      setHash(h);
      // the code is single use: never leave it in the address or the history
      history.replaceState(history.state, "", location.pathname + location.search);
    }
  }, []);
  return hash ? <AuthReturn locale={locale} hash={hash} /> : null;
}
