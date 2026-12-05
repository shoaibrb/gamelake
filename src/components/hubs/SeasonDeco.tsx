import type { CSSProperties } from "react";
import d from "./seasonDeco.module.css";

/**
 * The season pages' moving backdrop on the hub layout (5 Dec 2026): Christmas keeps its snow and string lights, New Year its
 * gold sparkles and bursts over the skyline, Valentine's its floating hearts. Drawn on the server, CSS only, behind the page.
 */
const BULBS = ["#ff5a5a", "#ffd35a", "#5ad1ff", "#7dff8a", "#ff8ad1"];

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function Snow() {
  return (
    <>
      <div className={d.flakes}>
        <i />
        <i />
        <i />
      </div>
      <div className={d.lights}>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path d="M0 6 Q180 56 360 10 T720 10 T1080 10 T1440 6" fill="none" stroke="#1d3324" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
        {Array.from({ length: 34 }, (_, i) => {
          const t = (i + 0.5) / 34;
          const y = 4 + Math.abs(Math.sin(t * Math.PI * 4)) * 40;
          return <i key={i} style={{ left: `${t * 100}%`, top: `${y}px`, background: BULBS[i % 5], color: BULBS[i % 5], animationDelay: `${-((i * 7) % 11) * 0.3}s` }} />;
        })}
      </div>
    </>
  );
}

function Sparkles() {
  const r = rng(11);
  return (
    <div className={d.sparks}>
      {Array.from({ length: 40 }, (_, i) => (
        <i key={i} style={{ left: `${r() * 100}%`, top: `${r() * 92}%`, animationDelay: `${-r() * 4}s`, ["--s" as string]: `${2 + r() * 3}px` } as CSSProperties} />
      ))}
      {[
        [12, 18, "#ffd36b"],
        [82, 10, "#b9a6ff"],
        [64, 30, "#ff8ad1"],
      ].map(([x, y, c], i) => (
        <b key={i} className={d.burst} style={{ left: `${x}%`, top: `${y}%`, color: c as string, animationDelay: `${i * 1.3}s` }}>
          {Array.from({ length: 12 }, (_, k) => (
            <span key={k} style={{ transform: `rotate(${k * 30}deg)` }} />
          ))}
        </b>
      ))}
    </div>
  );
}

function Hearts() {
  const r = rng(7);
  const cols = ["#ff4f7b", "#ffd1de", "#ff8fb1", "#ffcf5a", "#c8174a", "#ffffff"];
  return (
    <div className={d.hearts}>
      {Array.from({ length: 22 }, (_, i) => {
        const size = 10 + r() * 18;
        return (
          <svg
            key={i}
            viewBox="0 0 24 22"
            width={size}
            height={size}
            style={{ left: `${r() * 100}%`, animationDuration: `${11 + r() * 10}s`, animationDelay: `${-r() * 20}s`, color: cols[i % cols.length], opacity: 0.35 + r() * 0.45 }}
          >
            <path d="M12 21s-9-6.1-9-12.2C3 4.9 5.9 2 9.2 2c1.3 0 2.2.5 2.8 1.4C12.6 2.5 13.5 2 14.8 2 18.1 2 21 4.9 21 8.8 21 14.9 12 21 12 21z" fill="currentColor" />
          </svg>
        );
      })}
    </div>
  );
}

export function SeasonDeco({ kind }: { kind: "xmas" | "ny" | "val" }) {
  return <div className={d.deco} aria-hidden="true">{kind === "xmas" ? <Snow /> : kind === "ny" ? <Sparkles /> : <Hearts />}</div>;
}
