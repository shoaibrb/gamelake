"use client";

/*
 * The mode row at the top of every game. Difficulty levels (Easy / Medium / Hard, and any "x-easy" style ids)
 * fold into one small dropdown so the row stays short; Daily, Online, 2 players and other real modes stay
 * as their own buttons. The menu is fixed-positioned in
 * a portal (the full-screen element when there is one), so the phone row's sideways scroll never clips it.
 */
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import ms from "../minesweeper/minesweeper.module.css";
import d from "./modeseg.module.css";

export type ModeItem = {
  id: string;
  label: string;
  daily?: boolean;
  done?: boolean;
};

const LEVEL = /^(?:[a-z0-9]+-)?(beginner|easy|medium|normal|hard|expert)$/;
export const isLevel = (id: string) => LEVEL.test(id);

function DailyIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <rect x="4" y="5" width="16" height="15" rx="3" />
      <path d="M8 3 V7 M16 3 V7 M4 10 H20" />
    </svg>
  );
}

export function ModeSeg({
  modes,
  mode,
  onMode,
  label,
  segRef,
}: {
  modes: ModeItem[];
  mode: string;
  onMode: (id: string) => void;
  label: string;
  segRef?: React.Ref<HTMLDivElement>;
}) {
  const levels = modes.filter((m) => isLevel(m.id));
  const fold = levels.length >= 2;
  // the level shown while another mode (Daily, Online) is on: the last one played, else Medium
  const last = useRef<string | null>(null);
  if (fold && levels.some((m) => m.id === mode)) last.current = mode;
  const shown =
    levels.find((m) => m.id === mode) ??
    levels.find((m) => m.id === last.current) ??
    levels.find((m) => /medium$/.test(m.id)) ??
    levels[0];
  const levelOn = fold && levels.some((m) => m.id === mode);

  const [open, setOpen] = useState(false);
  const [at, setAt] = useState<{ x: number; y: number; w: number } | null>(
    null,
  );
  const btn = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!open || !btn.current) return;
    const r = btn.current.getBoundingClientRect();
    setAt({ x: r.left, y: r.bottom + 6, w: r.width });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const down = (e: PointerEvent) => {
      const t = e.target as Node;
      if (menu.current?.contains(t) || btn.current?.contains(t)) return;
      setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("pointerdown", down, true);
    document.addEventListener("keydown", key);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close, true);
    menu.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
    return () => {
      document.removeEventListener("pointerdown", down, true);
      document.removeEventListener("keydown", key);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [open]);

  const moveFocus = (e: React.KeyboardEvent, i: number) => {
    const items = menu.current?.querySelectorAll<HTMLElement>(
      "[role=menuitemradio]",
    );
    if (!items?.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      items[
        (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length
      ].focus();
    }
  };

  const pill = (m: ModeItem) => (
    <button
      key={m.id}
      type="button"
      aria-pressed={mode === m.id}
      className={`${ms.segBtn} ${m.daily ? ms.segDaily : ""}`}
      onClick={() => onMode(m.id)}
    >
      {m.daily && <DailyIcon />}
      {m.label}
      {m.done && <span className={ms.dot} aria-hidden="true" />}
    </button>
  );

  const firstLevel = modes.findIndex((m) => isLevel(m.id));
  return (
    <div ref={segRef} className={ms.seg} role="group" aria-label={label}>
      {modes.map((m, i) => {
        if (!fold || !isLevel(m.id)) return pill(m);
        if (i !== firstLevel) return null;
        return (
          <button
            key="levels"
            ref={btn}
            type="button"
            aria-pressed={levelOn}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-label={`${label}: ${shown.label}`}
            className={`${ms.segBtn} ${d.pick}`}
            onClick={() => setOpen((o) => !o)}
          >
            {shown.label}
            <svg
              className={d.chev}
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 9 L12 15 L18 9" />
            </svg>
          </button>
        );
      })}
      {open &&
        at &&
        createPortal(
          <div
            ref={menu}
            role="menu"
            aria-label={label}
            className={d.menu}
            style={
              {
                left: at.x,
                top: at.y,
                minWidth: Math.max(at.w, 140),
              } as CSSProperties
            }
          >
            {levels.map((m, i) => {
              const on = levelOn ? m.id === mode : m.id === shown.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={on}
                  className={`${d.item} ${on ? d.itemOn : ""}`}
                  onKeyDown={(e) => moveFocus(e, i)}
                  onClick={() => {
                    setOpen(false);
                    onMode(m.id);
                  }}
                >
                  <span>{m.label}</span>
                  {m.done && <span className={ms.dot} aria-hidden="true" />}
                  {on && (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12.5 L10 17 L19 7" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>,
          document.fullscreenElement &&
            document.fullscreenElement !== document.documentElement
            ? document.fullscreenElement
            : document.body,
        )}
    </div>
  );
}
