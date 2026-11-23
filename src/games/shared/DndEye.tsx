import type { Locale } from "@/lib/i18n";
import { DND_WORDS } from "@/lib/dndWords";

/*
  The eye in a game's own bar, right before its full-screen button (src/lib/dnd.ts). It shows only in full screen
  (`.gl-dnd-eye` in globals.css): a tap hides the bar so the game fills the screen, and PlayerFrame's small tab in the top-right
  corner brings it back. No handler of its own: PlayerFrame catches taps on `data-dnd-btn` and loads dnd.ts on demand.
*/
export function DndEye({ locale, className }: { locale: Locale; className?: string }) {
  const label = DND_WORDS[locale][0];
  return (
    <button type="button" className={`${className ?? ""} gl-dnd-eye`} data-dnd-btn="hide" aria-label={label} title={label}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
        <path d="M16.7 16.7A8.7 8.7 0 0 1 12 18c-3.6 0-6.6-2-9-6 1.3-2.1 2.7-3.7 4.3-4.7m2.9-1.1A9 9 0 0 1 12 6c3.6 0 6.6 2 9 6-.7 1.1-1.4 2.1-2.1 2.9" />
        <path d="M3 3l18 18" />
      </svg>
    </button>
  );
}
