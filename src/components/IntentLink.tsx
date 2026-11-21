"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

/**
 * A Link that fetches its page only when someone shows they're about to open it (pointer over it, a finger on it, or
 * keyboard focus), not as soon as it scrolls into view. Next's default fetched every game card in sight: about a dozen
 * page files on the home page's first screen, fighting the page itself in slow in-app browsers (Instagram, Pinterest).
 * Used for game cards; a tap still opens the page at once, and a hover or touch usually gives it a head start.
 */
export function IntentLink({ href, onPointerEnter, onTouchStart, onFocus, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const router = useRouter();
  const warm = () => router.prefetch(href);
  return (
    <Link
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
