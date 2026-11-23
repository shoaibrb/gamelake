"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type ComponentProps } from "react";
import { watchVisible } from "@/lib/navWarm";

/**
 * A Link that fetches its page only when someone shows they're about to open it (pointer over it, a finger on it, or
 * keyboard focus), not as soon as it scrolls into view. Next's default fetched every game card in sight: about a dozen
 * page files on the home page's first screen, fighting the page itself in slow in-app browsers (Instagram, Pinterest).
 * On a fast connection in a real browser, a link that stays on screen for a moment is fetched too, a few per page
 * (`watchVisible` in lib/navWarm.ts), so a tap on it opens at once.
 */
export function IntentLink({ href, onPointerEnter, onTouchStart, onFocus, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const router = useRouter();
  const ref = useRef<HTMLAnchorElement>(null);
  const warm = () => router.prefetch(href);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return watchVisible(el, () => router.prefetch(href));
  }, [href, router]);
  return (
    <Link
      ref={ref}
      href={href}
      prefetch={false}
      onPointerEnter={(e) => {
        warm();
        onPointerEnter?.(e);
      }}
      onTouchStart={(e) => {
        warm();
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        warm();
        onFocus?.(e);
      }}
      {...rest}
    />
  );
}
