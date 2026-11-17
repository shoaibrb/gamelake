"use client";

import { memo, type ReactNode } from "react";
import s from "./hangman.module.css";

/**
 * The scene (approved mockup "Hangman: walk the plank" → gallows version, 18 Nov 2026): a wooden gallows on a hill at
 * dusk, moon and stars, a lantern on the post and a crow on the beam. Every miss draws one more part; parts still to come
 * show as faint dashed outlines, so the guesses left can be read off the picture. The last miss finishes the figure (X eyes,
 * the crow caws); a win snaps the rope and the figure cheers on the platform.
 */
export type SceneState = "menu" | "play" | "won" | "lost";

/** What each miss adds, by how many misses the level allows. Gallows parts first on Easy, arms/legs in pairs on Hard. */
type Part = "base" | "post" | "beam" | "rope" | "head" | "body" | "la" | "ra" | "ll" | "rl";
const FIGURE: Part[][] = [["head"], ["body"], ["la"], ["ra"], ["ll"], ["rl"]];
export function stagesFor(max: number): Part[][] {
  if (max >= 10) return [["base"], ["post"], ["beam"], ["rope"], ...FIGURE];
  if (max === 9) return [["base"], ["post", "beam"], ["rope"], ...FIGURE];
  if (max === 8) return [["base", "post", "beam"], ["rope"], ...FIGURE];
  if (max === 7) return [...FIGURE, []];
  if (max === 6) return FIGURE;
  if (max === 5) return [["head"], ["body"], ["la", "ra"], ["ll", "rl"], []];
  const few: Part[][] = [["head", "body"], ["la", "ra"], ["ll", "rl"], []];
  return few.slice(0, Math.max(1, max));
}

const INK = "#2A2340";
const CHALK = "#F4E9D0";
const WD = "#9A6B3F";
const WDD = "#5E3B1F";
const WDL = "#C08A55";
const ROPE = "#D9B47A";
const ROPED = "#A88246";

const STARS: [number, number, number][] = [
  [40, 40, 1.6], [90, 90, 1.2], [150, 30, 1.4], [250, 60, 1.8], [300, 20, 1.1], [380, 110, 1.3], [420, 40, 1.5],
  [560, 60, 1.4], [530, 150, 1.2], [70, 160, 1.1], [220, 140, 1.2], [590, 20, 1.3], [340, 150, 1],
];

function Post({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const grain: ReactNode[] = [];
  if (h > w) {
    for (let yy = y + 18; yy < y + h - 10; yy += 34)
      grain.push(
        <g key={yy} stroke={WDD} fill="none">
          <path d={`M ${x + w * 0.3} ${yy} q ${w * 0.2} 10 0 22`} strokeWidth="1.4" opacity="0.55" />
          <line x1={x + w * 0.72} y1={yy + 6} x2={x + w * 0.72} y2={yy + 26} strokeWidth="1.2" opacity="0.4" />
        </g>,
      );
  } else {
    for (let xx = x + 16; xx < x + w - 10; xx += 38)
      grain.push(<path key={xx} d={`M ${xx} ${y + h * 0.35} q 10 ${h * 0.25} 22 0`} stroke={WDD} strokeWidth="1.4" fill="none" opacity="0.55" />);
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill={WD} stroke={WDD} strokeWidth="2.5" />
      <rect x={x + 2} y={y + 2} width={Math.max(w * 0.3, 3)} height={h - 4} fill={WDL} opacity="0.35" />
      {grain}
    </g>
  );
}

const Nail = ({ x, y }: { x: number; y: number }) => (
  <>
    <circle cx={x} cy={y} r="2.6" fill="#3A2412" />
    <circle cx={x - 0.8} cy={y - 0.8} r="0.9" fill="#B08A63" />
  </>
);

function Rope({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  const twists: ReactNode[] = [];
  for (let yy = y1 + 4; yy < y2 - 2; yy += 6) twists.push(<line key={yy} x1={x - 3} y1={yy} x2={x + 3} y2={yy + 4} stroke={ROPED} strokeWidth="1.6" />);
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2} stroke={ROPE} strokeWidth="6" strokeLinecap="round" />
      {twists}
    </g>
  );
}

/** One limb or the body: an ink outline under a chalk stroke, drawn in when it first appears. */
function Limb({ d, on, ghost }: { d: [number, number, number, number]; on: boolean; ghost: boolean }) {
  const [x1, y1, x2, y2] = d;
  if (on)
    return (
      <g className={s.drawIn}>
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="11" strokeLinecap="round" pathLength={1} />
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={CHALK} strokeWidth="6" strokeLinecap="round" pathLength={1} />
      </g>
    );
  if (!ghost) return null;
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={CHALK} strokeWidth="3" strokeDasharray="4 7" strokeLinecap="round" opacity="0.4" />;
}

function Face({ cx, hy, face }: { cx: number; hy: number; face: "worry" | "x" | "happy" | "calm" }) {
  if (face === "x")
    return (
      <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" fill="none">
        {[cx - 7, cx + 7].map((ex) => (
          <g key={ex}>
            <line x1={ex - 3.5} y1={hy - 5} x2={ex + 3.5} y2={hy + 2} />
            <line x1={ex + 3.5} y1={hy - 5} x2={ex - 3.5} y2={hy + 2} />
          </g>
        ))}
        <path d={`M ${cx - 6} ${hy + 10} q 6 -5 12 0`} />
      </g>
    );
  if (face === "happy")
    return (
      <g>
        <path d={`M ${cx - 10} ${hy - 3} q 3 -4 6 0 M ${cx + 4} ${hy - 3} q 3 -4 6 0`} stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d={`M ${cx - 8} ${hy + 5} q 8 9 16 0`} stroke={INK} strokeWidth="2.4" fill="#C2504A" strokeLinecap="round" />
        <circle cx={cx - 12} cy={hy + 4} r="3" fill="#F2A0A0" opacity="0.7" />
        <circle cx={cx + 12} cy={hy + 4} r="3" fill="#F2A0A0" opacity="0.7" />
      </g>
    );
  return (
    <g>
      <circle cx={cx - 7} cy={hy - 2} r="2.6" fill={INK} />
      <circle cx={cx + 7} cy={hy - 2} r="2.6" fill={INK} />
      {face === "worry" && <path d={`M ${cx - 10} ${hy - 7} l 5 -2.5 M ${cx + 10} ${hy - 7} l -5 -2.5`} stroke={INK} strokeWidth="2" strokeLinecap="round" />}
      <path d={face === "worry" ? `M ${cx - 5} ${hy + 9} q 5 -4 10 0` : `M ${cx - 5} ${hy + 7} q 5 3 10 0`} stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {face === "worry" && <path className={s.sweat} d={`M ${cx + 17} ${hy - 14} q 3 6 0 9 q -3 -3 0 -9 z`} fill="#9FD3F0" opacity="0.9" />}
    </g>
  );
}

function Lantern({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <g className={s.glow}>
        <circle cx={x} cy={y + 16} r="46" fill="#FFC966" opacity="0.08" />
        <circle cx={x} cy={y + 16} r="32" fill="#FFC966" opacity="0.12" />
        <circle cx={x} cy={y + 16} r="20" fill="#FFC966" opacity="0.2" />
      </g>
      <path d={`M ${x} ${y - 10} v 8`} stroke="#3A2412" strokeWidth="2" />
      <path d={`M ${x - 9} ${y} h 18 l -3 -4 h -12 z`} fill="#3A2412" />
      <rect x={x - 8} y={y} width="16" height="24" rx="3" fill="#FFD27A" stroke="#3A2412" strokeWidth="2.5" />
      <line x1={x} y1={y} x2={x} y2={y + 24} stroke="#3A2412" strokeWidth="1.5" />
      <path className={s.flame} d={`M ${x} ${y + 8} q 3 4 0 9 q -3 -5 0 -9 z`} fill="#F2853D" />
      <rect x={x - 10} y={y + 23} width="20" height="4" rx="1.5" fill="#3A2412" />
    </g>
  );
}

function Crow({ x, y, caw }: { x: number; y: number; caw: boolean }) {
  return (
    <g className={caw ? s.cawing : undefined}>
      <g fill="#12142A">
        <ellipse cx={x} cy={y} rx="13" ry="9" />
        <circle cx={x + 11} cy={y - 7} r="6.5" />
        <path d={`M ${x + 16} ${y - 8} l 8 2 l -8 2 z`} fill="#D9A33A" />
        <path d={`M ${x - 12} ${y - 2} l -10 6 l 10 1 z`} />
        <line x1={x - 3} y1={y + 8} x2={x - 4} y2={y + 14} stroke="#12142A" strokeWidth="2" />
        <line x1={x + 3} y1={y + 8} x2={x + 4} y2={y + 14} stroke="#12142A" strokeWidth="2" />
      </g>
      <circle cx={x + 13} cy={y - 8} r="1.6" fill={CHALK} />
      {caw && (
        <g stroke={CHALK} strokeWidth="2" strokeLinecap="round" opacity="0.85">
          <line x1={x + 28} y1={y - 14} x2={x + 36} y2={y - 20} />
          <line x1={x + 30} y1={y - 6} x2={x + 40} y2={y - 6} />
        </g>
      )}
    </g>
  );
}

const CONFETTI: [number, number, string][] = [
  [250, 160, "#FFC966"], [360, 150, "#9BD3AE"], [280, 120, "#F2A0A0"], [340, 200, "#FFC966"], [230, 230, "#9BD3AE"], [380, 240, "#F2A0A0"], [300, 110, "#9BD3AE"],
];

export const Gallows = memo(function Gallows({
  misses,
  max,
  state,
  label,
  slice = true,
}: {
  misses: number;
  max: number;
  state: SceneState;
  label: string;
  /** Fill the box (cut the edges) rather than fit inside it. */
  slice?: boolean;
}) {
  const stages = stagesFor(max);
  const lost = state === "lost";
  const shownStages = lost ? stages.length : state === "menu" ? 0 : Math.min(misses, stages.length);
  const drawn = new Set<Part>(stages.slice(0, shownStages).flat());
  const all = new Set<Part>(stages.flat());
  // parts the level never draws (Normal and Hard) are there from the start
  const has = (p: Part) => !all.has(p) || drawn.has(p) || lost;
  const ghostGallows = (p: Part) => all.has(p) && !has(p);
  const fig = (p: Part) => drawn.has(p) || lost;
  const cx = 330;
  const top = 134;
  const hy = top + 20;
  const neck = top + 40;
  const hip = top + 100;
  const ghost = state !== "lost" && state !== "won";
  const worried = state === "play" && max - misses <= 1;
  const face = lost ? "x" : worried || misses > 0 ? "worry" : "calm";

  return (
    <svg className={s.scene} viewBox="0 0 600 440" preserveAspectRatio={slice ? "xMidYMid slice" : "xMidYMid meet"} role="img" aria-label={label}>
      <rect width="600" height="440" fill="#1B2147" />
      <rect y="170" width="600" height="80" fill="#262A5A" />
      <rect y="230" width="600" height="60" fill="#3A3466" />
      <rect y="270" width="600" height="40" fill="#5A3F6E" />
      <g className={s.stars}>
        {STARS.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={CHALK} opacity="0.8" style={{ animationDelay: `${(i % 5) * 0.7}s` }} />
        ))}
      </g>
      <circle cx="490" cy="92" r="40" fill="#FFF1C8" opacity="0.1" />
      <circle cx="490" cy="92" r="30" fill="#F4E6C1" />
      <circle cx="480" cy="84" r="6" fill="#E3D2A8" />
      <circle cx="498" cy="102" r="4" fill="#E3D2A8" />
      <circle cx="500" cy="80" r="2.5" fill="#E3D2A8" />
      <path d="M 0 300 Q 90 250 190 280 T 400 270 T 600 285 V 440 H 0 Z" fill="#2A2C58" />
      <path d="M 0 330 Q 120 290 260 312 T 600 300 V 440 H 0 Z" fill="#1F3A40" />
      <g fill="#18222E">
        <rect x="470" y="268" width="4" height="34" />
        <path d="M 456 280 q 16 -30 32 0 z" />
        <rect x="520" y="276" width="3" height="28" />
        <path d="M 508 286 q 13 -24 26 0 z" />
      </g>
      <path d="M 0 372 Q 160 342 320 356 T 600 362 V 440 H 0 Z" fill="#2C4A3B" />
      <g stroke="#457055" strokeWidth="2" fill="none" strokeLinecap="round">
        {Array.from({ length: 13 }, (_, i) => {
          const gx = 14 + i * 46;
          const gy = 378 + (gx % 3) * 8;
          return <path key={i} d={`M ${gx} ${gy} l 3 -10 l 2 10 l 3 -7 l 1 7`} />;
        })}
      </g>
      <g stroke="#4A3221" strokeWidth="5" strokeLinecap="round">
        <line x1="470" y1="350" x2="470" y2="388" />
        <line x1="520" y1="352" x2="520" y2="390" />
        <line x1="570" y1="354" x2="570" y2="392" />
        <line x1="462" y1="362" x2="590" y2="366" />
        <line x1="462" y1="378" x2="590" y2="382" />
      </g>

      {/* platform and steps */}
      {has("base") ? (
        <g className={all.has("base") ? s.popIn : undefined}>
          <Post x={170} y={344} w={12} h={34} />
          <Post x={400} y={344} w={12} h={34} />
          <rect x="150" y="328" width="290" height="18" rx="3" fill={WD} stroke={WDD} strokeWidth="2.5" />
          {[186, 222, 258, 294, 330, 366, 402].map((px) => (
            <line key={px} x1={px} y1="329" x2={px} y2="345" stroke={WDD} strokeWidth="1.6" />
          ))}
          <rect x="150" y="328" width="290" height="4" fill={WDL} opacity="0.5" />
          <Post x={110} y={352} w={46} h={10} />
          <Post x={126} y={340} w={30} h={10} />
        </g>
      ) : (
        ghostGallows("base") && <rect x="150" y="328" width="290" height="18" rx="3" className={s.ghostWood} />
      )}

      {/* post, beam, brace, lantern */}
      {has("post") ? (
        <g className={all.has("post") ? s.popIn : undefined}>
          <Post x={196} y={78} w={20} h={252} />
          <Nail x={206} y={320} />
          <Lantern x={232} y={196} />
          <path d="M 216 186 h 16" stroke="#3A2412" strokeWidth="3" strokeLinecap="round" />
        </g>
      ) : (
        ghostGallows("post") && <rect x="196" y="78" width="20" height="252" rx="3" className={s.ghostWood} />
      )}
      {has("beam") ? (
        <g className={all.has("beam") ? s.popIn : undefined}>
          <Post x={186} y={70} w={200} h={18} />
          <line x1="214" y1="160" x2="272" y2="90" stroke={WDD} strokeWidth="15" strokeLinecap="round" />
          <line x1="214" y1="160" x2="272" y2="90" stroke={WD} strokeWidth="10" strokeLinecap="round" />
          <Nail x={206} y={79} />
          <Nail x={376} y={79} />
          <Nail x={220} y={156} />
          <Nail x={266} y={94} />
          <Crow x={362} y={58} caw={lost} />
        </g>
      ) : (
        ghostGallows("beam") && <rect x="186" y="70" width="200" height="18" rx="3" className={s.ghostWood} />
      )}

      {state === "won" ? (
        <g>
          <rect x={cx - 9} y="84" width="18" height="10" rx="3" fill={ROPED} />
          <g className={s.swing}>
            <Rope x={cx} y1={92} y2={138} />
            <g stroke={ROPE} strokeWidth="2" strokeLinecap="round">
              <line x1={cx} y1="138" x2={cx - 5} y2="146" />
              <line x1={cx} y1="138" x2={cx + 1} y2="148" />
              <line x1={cx} y1="138" x2={cx + 6} y2="145" />
            </g>
          </g>
          <g className={s.cheer}>
            {(() => {
              const fx = 300;
              const t = 178;
              const lines: [number, number, number, number][] = [
                [fx, t + 40, fx, t + 100],
                [fx, t + 54, fx - 28, t + 18],
                [fx, t + 54, fx + 28, t + 18],
                [fx, t + 100, fx - 20, t + 150],
                [fx, t + 100, fx + 20, t + 150],
              ];
              return (
                <>
                  {lines.map((l, i) => (
                    <g key={i}>
                      <line x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke={INK} strokeWidth="11" strokeLinecap="round" />
                      <line x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke={CHALK} strokeWidth="6" strokeLinecap="round" />
                    </g>
                  ))}
                  <circle cx={fx} cy={t + 20} r="20" fill={CHALK} stroke={INK} strokeWidth="3" />
                  <Face cx={fx} hy={t + 20} face="happy" />
                </>
              );
            })()}
          </g>
          <g className={s.confetti}>
            {CONFETTI.map(([x, y, c], i) => (
              <rect key={i} x={x} y={y} width="7" height="11" rx="1.5" fill={c} transform={`rotate(25 ${x} ${y})`} style={{ animationDelay: `${i * 0.08}s` }} />
            ))}
          </g>
        </g>
      ) : has("rope") ? (
        <g className={lost ? s.sway : undefined}>
          <g className={all.has("rope") && state !== "menu" ? s.popIn : undefined}>
            <rect x={cx - 9} y="84" width="18" height="10" rx="3" fill={ROPED} />
            <Rope x={cx} y1={92} y2={154} />
          </g>
          {fig("head") ? (
            <g className={s.drawIn}>
              <circle cx={cx} cy={hy} r="20" fill={CHALK} stroke={INK} strokeWidth="3" pathLength={1} />
            </g>
          ) : (
            ghost && <circle cx={cx} cy={hy} r="20" fill="none" stroke={CHALK} strokeWidth="2.5" strokeDasharray="4 6" opacity="0.4" />
          )}
          <Limb d={[cx, neck, cx, hip]} on={fig("body")} ghost={ghost} />
          <Limb d={[cx, neck + 14, cx - 26, neck + 50]} on={fig("la")} ghost={ghost} />
          <Limb d={[cx, neck + 14, cx + 26, neck + 50]} on={fig("ra")} ghost={ghost} />
          <Limb d={[cx, hip, cx - 20, hip + 50]} on={fig("ll")} ghost={ghost} />
          <Limb d={[cx, hip, cx + 20, hip + 50]} on={fig("rl")} ghost={ghost} />
          {fig("head") && (
            <>
              <Face cx={cx} hy={hy} face={face} />
              <ellipse cx={cx} cy={hy + 23} rx="9" ry="3.5" fill="none" stroke={ROPE} strokeWidth="4" />
            </>
          )}
        </g>
      ) : (
        ghostGallows("rope") && <line x1={cx} y1="92" x2={cx} y2="154" stroke={CHALK} strokeWidth="3" strokeDasharray="4 6" opacity="0.4" />
      )}
    </svg>
  );
});
