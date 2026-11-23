"use client";

import { useContext, useEffect, useState, type CSSProperties } from "react";
import { GameIdContext } from "./SponsorContext";
import type { Prim, Scene } from "./scenes";
import { pickScene } from "./sceneId";
import { loadScenes, scenesNow, useScenePack, warnMissing } from "./scenePack";
import s from "./scenes.module.css";

/**
 * The calm backdrop behind a board: the game's own colours with light from above and one faint motif at the edges.
 * Fills an absolutely positioned box (the stage's `inset: 0` layer). Each game gets its own scene by its id (from
 * the page); `scene` is the fallback for a game without one.
 */
export function SceneBackdrop({ scene, game }: { scene: string; game?: string }) {
  const pageGame = useContext(GameIdContext);
  const pack = useScenePack();
  const full = scenesNow();
  // the scenes this page was handed (scenePack.tsx); the full table only if it wasn't given what it needs
  const id = pack ? pickScene((k) => pack.keys.includes(k), game ?? pageGame, scene) : full ? full.sceneId(game ?? pageGame, scene) : null;
  const sc = (id && pack?.scenes[id]) || (id && full?.SCENES[id]) || null;
  const [, redraw] = useState(0);
  useEffect(() => {
    if (sc) return;
    if (pack && id) warnMissing("scene", id);
    let live = true;
    void loadScenes().then(() => live && redraw((n) => n + 1));
    return () => {
      live = false;
    };
  }, [sc, pack, id]);
  if (!sc) return <div className={s.root} aria-hidden="true" />;
  const art = (k: string): Prim[] =>
    k.startsWith("ltr:") ? [{ t: k.slice(4), x: 50, y: 52, fs: 72 }] : pack?.art[k] ?? full?.artFor(k) ?? [];
  return <SceneArt sc={sc} id={id ?? undefined} art={art} />;
}

/** Light from above, the soft glows, a gentle vignette and the base gradient, as one background. */
function background(sc: Scene): string {
  const blobs = (sc.blobs ?? []).map(([x, y, r, c, oval]) => {
    const size = oval
      ? `calc(var(--k) * ${r}px) calc(var(--k) * ${Math.round(r * oval)}px)`
      : `circle calc(var(--k) * ${r}px)`;
    return `radial-gradient(${size} at ${x}% ${y}%, ${c}, transparent)`;
  });
  return [
    "radial-gradient(120% 70% at 50% -10%, rgba(255, 255, 255, 0.07), transparent 70%)",
    ...blobs,
    "radial-gradient(140% 110% at 50% 35%, transparent 55%, rgba(0, 0, 0, 0.22) 100%)",
    `linear-gradient(180deg, ${sc.c[0]} 0%, ${sc.c[1]} 55%, ${sc.c[2]} 100%)`,
  ].join(", ");
}

/** The drawing itself (no hooks), so it can also be shown outside a game page. */
export function SceneArt({ sc, id, art }: { sc: Scene; id?: string; art: (key: string) => Prim[] }) {
  const ink = sc.ink ?? "#ffffff";
  return (
    <div className={s.root} style={{ background: background(sc) }} data-scene={id} aria-hidden="true">
      {sc.tex && <div className={`${s.tex} ${s[sc.tex]}`} />}
      {sc.marks?.map(([a, x, y, size, rot = 0, alpha], i) => (
        <svg
          key={i}
          className={s.mark}
          viewBox="0 0 100 100"
          style={
            {
              left: `${x}%`,
              top: `${y}%`,
              "--tx": `${-x}%`,
              "--ty": `${-y}%`,
              "--s": `${size}px`,
              "--r": `${rot}deg`,
              opacity: alpha ?? sc.a ?? 0.06,
            } as CSSProperties
          }
        >
          {art(a).map((p, j) =>
            p.t ? (
              <text
                key={j}
                x={p.x ?? 50}
                y={p.y ?? 50}
                fontSize={p.fs ?? 16}
                fill={ink}
                opacity={p.o}
                textAnchor="middle"
                dominantBaseline="central"
                className={s.glyph}
              >
                {p.t}
              </text>
            ) : (
              <path
                key={j}
                d={p.d}
                opacity={p.o}
                fill={p.f ? ink : "none"}
                stroke={p.f ? undefined : ink}
                strokeWidth={p.f ? undefined : p.w ?? 1.4}
                strokeDasharray={p.dash}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ),
          )}
        </svg>
      ))}
      {sc.strip && (
        <div
          className={s.strip}
          style={{ "--sh": `${sc.strip[1]}px`, "--sc": sc.strip[0] } as CSSProperties}
        />
      )}
      {sc.rim && (
        <div
          className={`${s.rim} ${sc.stitch ? s.stitch : ""}`}
          style={{ "--rw": `${sc.rim[1]}px`, "--rc": sc.rim[0] } as CSSProperties}
        />
      )}
    </div>
  );
}
