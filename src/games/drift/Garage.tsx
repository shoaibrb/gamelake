"use client";
/**
 * The garage, shown over the 3D view before a race (and again after one): pick a circuit and a car, then race.
 * Circuit cards show the real track outline; car cards show the body's speed, acceleration and grip. With one car
 * for everyone (`one`, the model car playtest) the car turns in 3D and only its paint is picked.
 */
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { SPECS } from "./engine";
import { CAR_BODIES, CAR_PAINTS, lookOf, type CarPick } from "./carPick";
import type { DriftStrings } from "./strings";
import { buildTrack, CIRCUIT_IDS, CIRCUITS, type CircuitId } from "./track";
import s from "./drift.module.css";

let outlines: Record<string, { d: string; km: string }> | null = null;
function trackOutlines() {
  if (outlines) return outlines;
  outlines = {};
  for (const id of CIRCUIT_IDS) {
    const T = buildTrack(CIRCUITS[id], 4);
    const xs = T.S.map((p) => p.x);
    const zs = T.S.map((p) => p.z);
    const x0 = Math.min(...xs);
    const z0 = Math.min(...zs);
    const w = Math.max(...xs) - x0;
    const h = Math.max(...zs) - z0;
    const k = Math.min(140 / w, 84 / h);
    const ox = (160 - w * k) / 2;
    const oy = (100 - h * k) / 2;
    outlines[id] = {
      d: T.S.map((p, i) => `${i ? "L" : "M"}${(ox + (p.x - x0) * k).toFixed(1)} ${(oy + (p.z - z0) * k).toFixed(1)}`).join(" ") + "Z",
      km: (T.len / 1000).toFixed(1),
    };
  }
  return outlines;
}

/** Side silhouettes of the three bodies, 120 × 40. */
const SIL: Record<string, string> = {
  gt: "M6 30 C6 24 12 22 22 21 L40 19 C50 12 62 9 74 10 C86 11 94 16 102 21 L112 23 C116 24 116 30 114 31 Z",
  hatch: "M8 31 C7 25 11 22 20 21 L32 19 C40 10 52 8 70 8 C84 8 92 11 98 18 L110 22 C114 24 114 30 112 31 Z",
  muscle: "M5 30 C5 25 10 22 22 21 L44 19 C52 13 62 11 76 11 C86 11 92 14 98 19 L114 21 C117 22 117 30 115 31 Z",
};

/**
 * The one model car turning in 3D (playtest `cars`): the turntable's three.js code loads on mount; until the car
 * is in (or if it can't load) the body's silhouette stands in its place.
 */
function CarStage({ pick, paint, children }: { pick: CarPick; paint: number; children: ReactNode }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const tt = useRef<import("./turntable").Turntable | null>(null);
  const [ready, setReady] = useState(false);
  const first = useRef({ pick, paint });
  useEffect(() => {
    let off = false;
    void import("./turntable").then(({ Turntable }) => {
      if (off || !cv.current) return;
      tt.current = new Turntable(cv.current, { ...lookOf(first.current.pick), paint: first.current.paint }, (ok) => !off && setReady(ok));
    });
    return () => {
      off = true;
      tt.current?.dispose();
      tt.current = null;
    };
  }, []);
  useEffect(() => tt.current?.setPaint(paint), [paint]);
  return (
    <div className={`${s.gShow} ${s.g3d}`} data-in={ready || undefined}>
      <canvas ref={cv} className={s.gCanvas} aria-hidden="true" />
      {!ready && children}
      <i className={s.gFloor} />
    </div>
  );
}

const range = (v: number, a: number, b: number) => 0.35 + (0.65 * (v - a)) / (b - a);
const hex = (n: number) => `#${n.toString(16).padStart(6, "0")}`;

/**
 * The night garage ("Neon Drift", 23 Nov 2026): a neon GARAGE sign, circuits on the left as glowing outlines, the car in the middle on a
 * floor lit in its paint colour (body tabs, stats, paints), and how hard, Online and RACE on the right. Narrow frames stack it and scroll.
 */
export function Garage({
  t,
  names,
  circuit,
  onCircuit,
  pick,
  onPick,
  diffLabel,
  diffs,
  diff,
  onDiff,
  online,
  onRace,
  loading = null,
  hint,
  close,
  one = false,
}: {
  t: DriftStrings["garage"];
  names: Record<string, string>;
  circuit: CircuitId;
  onCircuit: (id: CircuitId) => void;
  pick: CarPick;
  onPick: (p: Partial<CarPick>) => void;
  diffLabel: string;
  diffs: { id: string; label: string }[];
  diff: string;
  onDiff: (id: string) => void;
  online: { label: string; onClick: () => void } | null;
  onRace: () => void;
  /** 0–1 while the 3D scene is still loading (the Race button fills), null once it's in */
  loading?: number | null;
  hint: string;
  /** the ✕ back to a race (the garage opened from Menu) */
  close?: ReactNode;
  /** one car for everyone (the model car playtest): a 3D turntable and paints only, no bodies or stats */
  one?: boolean;
}) {
  const tracks = useMemo(trackOutlines, []);
  const specs = CAR_BODIES.map((b) => SPECS[b]);
  const tops = specs.map((x) => x.top);
  const accs = specs.map((x) => x.accel);
  const grips = specs.map((x) => x.grip);
  const bar = (v: number, list: number[]) => `${Math.round(range(v, Math.min(...list), Math.max(...list)) * 100)}%`;
  const paint = hex(CAR_PAINTS[pick.p]);
  const sp = specs[pick.b];
  const sil = (
    <svg viewBox="0 0 120 40" aria-hidden="true" className={s.gSil}>
      <path d={SIL[CAR_BODIES[pick.b]]} fill={paint} />
      <circle cx="30" cy="30" r="6.5" fill="#15171c" />
      <circle cx="92" cy="30" r="6.5" fill="#15171c" />
      <circle cx="30" cy="30" r="3" fill="#9aa3ad" />
      <circle cx="92" cy="30" r="3" fill="#9aa3ad" />
    </svg>
  );
  return (
    <div className={s.garage} onPointerDown={(e) => e.stopPropagation()} style={{ "--paint": paint } as CSSProperties}>
      {close}
      <h2 className={s.gSign}>{t.title}</h2>
      <div className={s.gGrid}>
        <section className={s.gCircuits} role="radiogroup" aria-label={t.circuit}>
          <h3 className={s.gHead}>{t.circuit}</h3>
          {CIRCUIT_IDS.map((id) => (
            <button key={id} type="button" role="radio" aria-checked={id === circuit} className={s.gCircuit} onClick={() => id !== circuit && onCircuit(id)}>
              <svg viewBox="0 0 160 100" aria-hidden="true">
                <path d={tracks[id].d} />
              </svg>
              <span>
                <b>{names[id] ?? id}</b>
                <small>
                  {t.tags[id]} · {tracks[id].km} km
                </small>
              </span>
            </button>
          ))}
        </section>
        <section className={s.gCarCol}>
          {!one && (
            <div className={s.gTabs} role="radiogroup" aria-label={t.car}>
              {CAR_BODIES.map((b, i) => (
                <button key={b} type="button" role="radio" aria-checked={pick.b === i} onClick={() => onPick({ b: i })}>
                  {t.bodies[i]}
                </button>
              ))}
            </div>
          )}
          {one ? (
            <CarStage pick={pick} paint={CAR_PAINTS[pick.p]}>
              {sil}
            </CarStage>
          ) : (
            <div className={s.gShow}>
              {sil}
              <i className={s.gFloor} />
            </div>
          )}
          {!one && <div className={s.gStats}>
            {(
              [
                [t.speed, bar(sp.top, tops)],
                [t.accel, bar(sp.accel, accs)],
                [t.grip, bar(sp.grip, grips)],
              ] as const
            ).map(([l, w]) => (
              <span key={l}>
                <em>{l}</em>
                <span>
                  <u style={{ width: w }} />
                </span>
              </span>
            ))}
          </div>}
          <div className={s.gPaints} role="radiogroup" aria-label={t.paint}>
            {CAR_PAINTS.map((c, i) => (
              <button key={c} type="button" role="radio" aria-checked={pick.p === i} aria-label={`${t.paint} ${i + 1}`} style={{ background: hex(c) }} onClick={() => onPick({ p: i })} />
            ))}
          </div>
        </section>
        <section className={s.gGo}>
          <h3 className={s.gHead}>{diffLabel}</h3>
          <div className={s.gDiffs} role="radiogroup" aria-label={diffLabel}>
            {diffs.map((m) => (
              <button key={m.id} type="button" role="radio" aria-checked={m.id === diff} onClick={() => m.id !== diff && onDiff(m.id)}>
                {m.label}
              </button>
            ))}
          </div>
          {online && (
            <button type="button" className={s.gOnline} onClick={online.onClick}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
              {online.label}
            </button>
          )}
          <button
            type="button"
            className={`${s.gRace} ${loading == null ? "" : "gl-fill"}`}
            style={loading == null ? undefined : ({ "--p": loading } as CSSProperties)}
            aria-busy={loading != null || undefined}
            onClick={onRace}
          >
            {loading == null ? t.race : `${t.race} ${Math.round(loading * 100)}%`}
          </button>
          {hint && <small className={s.gHint}>{hint}</small>}
        </section>
      </div>
    </div>
  );
}
