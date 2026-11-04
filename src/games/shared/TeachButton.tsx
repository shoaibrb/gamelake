"use client";

import s from "./shell.module.css";

export type TeachControl = {
  onClick: () => void;
  disabled?: boolean;
  /** Real-time games: Teach me stays on (Hops keeps coaching) until tapped again. */
  on?: boolean;
  /** Hops is still working out the move. */
  busy?: boolean;
};

/** The one "Teach me" button every game uses: same icon, same label, same spot (next to Hops). */
export function TeachButton({ label, teach }: { label: string; teach: TeachControl }) {
  return (
    <button
      type="button"
      className={s.teachBtn}
      onClick={teach.onClick}
      disabled={teach.disabled}
      aria-pressed={teach.on === undefined ? undefined : teach.on}
      aria-busy={teach.busy || undefined}
      data-on={teach.on || undefined}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 9.5 L12 5 L22 9.5 L12 14 Z" />
        <path d="M6.5 11.6 V16 C6.5 17.6 9 19 12 19 C15 19 17.5 17.6 17.5 16 V11.6" />
        <path d="M22 9.5 V14.5" />
      </svg>
      <span>{label}</span>
    </button>
  );
}
