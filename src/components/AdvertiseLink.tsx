"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useRef, useState } from "react";
import { useAdvertiseOn } from "@/lib/siteConfig";

/**
 * Footer link to /advertise/, shown only while the page is switched on (Admin › Sponsors). The settings are fetched only
 * once the footer comes near the screen, so pages that never scroll down make no extra request. English page, English label.
 */
export function AdvertiseLink() {
  const ref = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    // the link itself is hidden until we know, so watch the footer row it sits in
    const el = ref.current?.parentElement;
    if (!el || typeof IntersectionObserver === "undefined") return setNear(true);
    const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && (setNear(true), io.disconnect()), { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const on = useAdvertiseOn(near);
  return (
    // No <a> at all while off: a hidden link is still a link to crawlers, and they reported /advertise/ as a 404.
    <span ref={ref} style={{ display: on ? undefined : "none" }}>
      {on && (
        <Link href="/advertise/" prefetch={false} data-app-hide="">
          Advertise
        </Link>
      )}
    </span>
  );
}
