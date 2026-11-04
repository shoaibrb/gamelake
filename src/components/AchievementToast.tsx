"use client";

import { lazy, Suspense, useEffect, useState, type ComponentType } from "react";
import type { Locale } from "@/lib/i18n";
import s from "./retention.module.css";

/** Same name as ACH_EVENT in games/shared/achievements (kept here so every page stays light). */
const ACH_EVENT = "gl-achievement";
// offline with the chunk not cached yet: skip the toast rather than break the page
type ViewProps = { locale: Locale; current: string; onClose: () => void };
const View = lazy<ComponentType<ViewProps>>(() =>
  import("./AchievementToastView").catch(() => ({ default: () => null })),
);

/**
 * "Achievement unlocked!" with Hops cheering. Fixed-position (no layout shift),
 * one at a time, announced politely to screen readers. Only a tiny listener
 * ships with every page; the toast itself loads when something unlocks.
 */
export function AchievementToast({ locale }: { locale: Locale }) {
  const [queue, setQueue] = useState<string[]>([]);

  useEffect(() => {
    const on = (e: Event) => {
      const ids = (e as CustomEvent<string[]>).detail ?? [];
      setQueue((q) => [...q, ...ids.filter((id) => !q.includes(id))]);
    };
    window.addEventListener(ACH_EVENT, on);
    return () => window.removeEventListener(ACH_EVENT, on);
  }, []);

  const current = queue[0];
  useEffect(() => {
    if (!current) return;
    const id = setTimeout(() => setQueue((q) => q.slice(1)), 5200);
    return () => clearTimeout(id);
  }, [current]);

  return (
    <div className={s.toastRegion} role="status" aria-live="polite">
      {current && (
        <Suspense fallback={null}>
          <View key={current} locale={locale} current={current} onClose={() => setQueue((q) => q.slice(1))} />
        </Suspense>
      )}
    </div>
  );
}
