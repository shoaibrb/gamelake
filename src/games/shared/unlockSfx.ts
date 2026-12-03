import { hiss, osc } from "./synth";
import type { Tier } from "@/lib/rewards";

/**
 * The unlock moments' sounds and taps (Shoaib approved the Moments board, 3 Dec 2026): a soft chime for a common
 * reward, two notes for rare, a rising three-note sting for epic, and for legendary a swell, an impact and a
 * golden run. Synthesized, through the shared output, so the Sound switch mutes them; a tap of vibration where
 * the phone has it (it never fires without a recent tap on the page).
 */
const NOTE = (n: number) => 440 * 2 ** (n / 12);

function buzz(p: number | number[]) {
  try {
    navigator.vibrate?.(p);
  } catch {
    /* not allowed here */
  }
}

export function unlockSound(tier: Tier | "legend") {
  if (tier === "c") {
    osc({ f: NOTE(15), dur: 0.5, type: "sine", vol: 0.06 });
    osc({ f: NOTE(27), dur: 0.35, type: "sine", vol: 0.02, delay: 0.01 });
    buzz(12);
  } else if (tier === "r") {
    osc({ f: NOTE(12), dur: 0.45, type: "triangle", vol: 0.06, lp: 3000 });
    osc({ f: NOTE(19), dur: 0.7, type: "triangle", vol: 0.065, lp: 3200, delay: 0.12 });
    buzz([14, 70, 14]);
  } else if (tier === "e") {
    [7, 12, 16].forEach((n, i) => osc({ f: NOTE(n), dur: 0.55 + i * 0.25, type: "triangle", vol: 0.07, lp: 3400, delay: 0.08 + i * 0.14 }));
    osc({ f: NOTE(-5), dur: 1.4, type: "sine", vol: 0.05, delay: 0.08 });
    hiss({ dur: 1.1, f: 2500, to: 7000, vol: 0.02, delay: 0.05, attack: 0.4 });
    buzz(60);
  } else if (tier === "l") {
    // a legendary reward on a day its full moment already played: a bright, shorter sting
    [7, 12, 16, 19].forEach((n, i) => osc({ f: NOTE(n), dur: 0.6 + i * 0.2, type: "triangle", vol: 0.07, lp: 3600, delay: 0.05 + i * 0.12 }));
    buzz([40, 60, 40]);
  } else {
    // the full legendary moment, timed with its picture: swell, the beam lands (impact), the item rises, a golden run
    hiss({ dur: 1.0, f: 300, to: 3500, type: "lowpass", vol: 0.05, delay: 0.1, attack: 0.9 });
    osc({ f: NOTE(-17), dur: 1.0, type: "sine", vol: 0.05, delay: 0.1, attack: 0.8 });
    osc({ f: 70, to: 38, dur: 0.9, type: "sine", vol: 0.16, delay: 1.0 });
    hiss({ dur: 0.6, f: 900, to: 160, type: "lowpass", vol: 0.08, delay: 1.0 });
    [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => osc({ f: NOTE(n + 3), dur: 0.5, type: "triangle", vol: 0.055, lp: 4200, delay: 1.25 + i * 0.075 }));
    [15, 19, 22, 27].forEach((n) => osc({ f: NOTE(n), dur: 2.2, type: "sine", vol: 0.025, delay: 1.85, attack: 0.25 }));
    hiss({ dur: 2.4, f: 6000, to: 9000, vol: 0.015, delay: 1.8, attack: 0.5 });
    setTimeout(() => buzz([80, 40, 140]), 1000);
  }
}
