"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useRef, useState } from "react";
import { localePath, type Locale } from "@/lib/i18n";
import { supportMini } from "@/lib/supportMini";
import { useSupport } from "@/lib/useSupport";

/**
 * "Support GameLake" in the footer, only while the supporter program, its page and its footer link are switched on
 * (Admin › Supporters). Like the Advertise link, the settings are read only once the footer comes near the screen.
 */
export function SupportLink({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el || typeof IntersectionObserver === "undefined") return setNear(true);
    const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && (setNear(true), io.disconnect()), { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const { pieces } = useSupport(near);
  const on = !!pieces?.page && !!pieces.footer;
  return (
    // No <a> at all while off (crawlers follow hidden links: /support/ showed as a 404 linked from every page).
    <span ref={ref} style={{ display: on ? undefined : "none" }}>
      {on && (
        <Link href={localePath(locale, "support/")} prefetch={false} data-app-hide="" style={{ color: "var(--splash-text)", fontWeight: 700 }}>
          {supportMini[locale].link}
        </Link>
      )}
    </span>
  );
}
