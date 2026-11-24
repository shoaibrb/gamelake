"use client";

/**
 * Dirt Flip's own menus (Shoaib picked A "Race plate" of the canvas "Dirt Flip menus", 24 Nov 2026): over the live trail, where
 * Hops rides the picked level, a yellow motocross number plate carries the logo and the level's number, the world's ten
 * levels are flags along a little dirt trail with your stars, and a red RIDE button starts. Menu during a ride drops the same
 * plate into the middle of the frozen ride as the pause card.
 */
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { useBlockGameKeys, useEscapeClose } from "../shared/MenuClose";
import type { DfStrings } from "./strings";
import { PER_WORLD, WORLDS } from "./levels";
import m from "./menu.module.css";

type Btn = { label: string; sub?: string; icon: ReactNode; onClick?: () => void; off?: boolean };

/** Where each level's flag stands on the trail (viewBox 600 × 110): a rolling line of hills. */
const SPOT = Array.from({ length: PER_WORLD }, (_, i) => [34 + i * 59, 66 - (i % 3) * 13 + (i % 2 ? 7 : 0)] as const);
const TRAIL = (() => {
  let d = "M0 80";
  for (const [x, y] of SPOT) d += ` Q${x - 30} ${y + 24} ${x} ${y}`;
  return `${d} Q585 92 600 80`;
})();

const PLAY = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor" /></svg>;

export function PlateMenu({
  t,
  level,
  tab,
  setTab,
  pick,
  stars,
  open,
  best,
  total,
  loading,
  onRide,
  extras,
}: {
  locale: Locale;
  t: DfStrings;
  level: number;
  tab: number;
  setTab: (w: number) => void;
  pick: (i: number) => void;
  /** Stars of each level by index (0 = not finished). */
  stars: (i: number) => number;
  open: (i: number) => boolean;
  best: string | null;
  total: string;
  loading: number | null;
  onRide: () => void;
  extras: Btn[];
}) {
  const world = Math.floor(level / PER_WORLD);
  return (
    <div className={m.menu}>
      <div className={m.shade} aria-hidden="true" />
      <div className={m.plate}>
        <span className={m.total}>{total}</span>
        <div className={m.num}>#{level + 1}</div>
        <h2 className={m.name}>{t.title}</h2>
        <p className={m.sub}>
          {t.worlds[world]} · {t.level(level + 1)}
          {best ? ` · ${t.best} ${best}` : ""}
        </p>
      </div>

      <div className={m.trailBox}>
        <div className={m.worlds} role="tablist" aria-label={t.map}>
          {Array.from({ length: WORLDS }, (_, w) => (
            <button key={w} type="button" role="tab" aria-selected={tab === w} data-on={tab === w || undefined} onClick={() => setTab(w)}>
              {t.worlds[w]}
            </button>
          ))}
        </div>
        <div className={m.trail} role="radiogroup" aria-label={t.worlds[tab]}>
          <svg viewBox="0 0 600 110" preserveAspectRatio="none" aria-hidden="true">
            <path d={`${TRAIL} L600 110 L0 110Z`} fill="#6e4322" opacity=".9" />
            <path d={TRAIL} fill="none" stroke="#c98b4f" strokeWidth="5" vectorEffect="non-scaling-stroke" />
          </svg>
          {SPOT.map(([x, y], k) => {
            const i = tab * PER_WORLD + k;
            const ok = open(i);
            const n = stars(i);
            const on = level === i;
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={on}
                aria-disabled={!ok || undefined}
                aria-label={ok ? `${t.level(i + 1)} · ${n}/3` : `${t.level(i + 1)} · ${t.locked}`}
                title={ok ? undefined : t.locked}
                className={m.flag}
                data-on={on || undefined}
                data-lock={!ok || undefined}
                data-done={n > 0 || undefined}
                style={{ left: `${(x / 600) * 100}%`, top: `${27 + (y / 110) * 73}%` } as CSSProperties}
                onClick={() => ok && pick(i)}
              >
                <span className={m.pole} aria-hidden="true" />
                <b>{ok ? i + 1 : "·"}</b>
                {ok && (
                  <i aria-hidden="true">
                    {[1, 2, 3].map((q) => (
                      <span key={q} data-on={q <= n || undefined}>★</span>
                    ))}
                  </i>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className={m.go}>
        <button
          type="button"
          className={loading != null ? `${m.ride} gl-fill` : m.ride}
          style={loading != null ? ({ "--p": loading } as CSSProperties) : undefined}
          data-gl-play=""
          aria-label={t.play(level + 1)}
          onClick={onRide}
        >
          {PLAY}
          {t.ride}
        </button>
        <div className={m.minis}>
          {extras.map((b) => (
            <button key={b.label} type="button" className={m.mini} onClick={b.onClick} disabled={b.off} title={b.sub}>
              {b.icon}
              <span>
                {b.label}
                {b.sub && <small>{b.sub}</small>}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Menu during a ride: the plate drops into the middle of the frozen ride. Escape resumes. */
export function PausePlate({
  t,
  line,
  onResume,
  actions,
}: {
  t: DfStrings;
  /** Level, time and flips. */
  line: string[];
  onResume: () => void;
  actions: { label: string; onClick: () => void }[];
}) {
  const card = useRef<HTMLDivElement>(null);
  useEscapeClose(onResume);
  useBlockGameKeys(true, card);
  useEffect(() => {
    card.current?.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
  }, []);
  return (
    <div className={m.pause} role="dialog" aria-modal="true" aria-label={t.paused}>
      <div ref={card} className={m.pplate}>
        <h2 className={m.pnum}>{t.paused}</h2>
        <p className={m.pline}>
          {line.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </p>
        <div className={m.pgrid}>
          <button type="button" className={m.ride} onClick={onResume}>
            {PLAY}
            {t.resume}
          </button>
          {actions.map((a) => (
            <button key={a.label} type="button" className={m.pbtn} onClick={a.onClick}>
              {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
