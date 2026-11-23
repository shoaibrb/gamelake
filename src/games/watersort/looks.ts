/**
 * Water Sort's looks (Shoaib approved the Themes board, 20 Nov 2026): the same puzzles in three moods, worn like any other reward
 * (src/lib/rewards.ts `SORT_LOOKS`): Perfume Atelier (everyone), Matcha Café (level 20) and Moonlit Apothecary (the 7-day streak).
 * Each look keeps the twelve colours in the same order (the names and symbols stay), with its own shades, vessel, backdrop,
 * music and pour sound.
 */
import { romanceTrack, type RomanceSpec } from "../shared/velvet/romance";
import type { MusicTrack } from "../shared/sfx";
import { osc, hiss } from "../shared/synth";

export type SortLook = "atelier" | "matcha" | "moonlit";
export const SORT_IDS: SortLook[] = ["atelier", "matcha", "moonlit"];
export const isLook = (v: unknown): v is SortLook => v === "atelier" || v === "matcha" || v === "moonlit";

/** One colour's shades: light (top of the layer), fill, deep (bottom) and the symbol's ink. */
export type Shade = { fill: string; light: string; deep: string; ink: string };
const sh = (light: string, fill: string, deep: string, ink: string): Shade => ({ fill, light, deep, ink });

/**
 * Colour order (never change it: names, symbols and saved games use it): red, yellow, blue, green, purple, orange,
 * pink, teal, lime, brown, sky blue, grey.
 */
export const PALETTES: Record<Exclude<SortLook, "atelier">, Shade[]> = {
  // bubble-tea café: strawberry, mango, butterfly pea, matcha, taro, Thai tea, sakura milk, mint, yuzu, brown sugar, blue soda, sesame
  matcha: [
    sh("#f8c4cb", "#e8707f", "#c44c5d", "rgba(160,52,68,.6)"),
    sh("#fde3a6", "#f6c35e", "#d99a2e", "rgba(170,112,24,.6)"),
    sh("#cbd7f6", "#6f8fe0", "#4a68bd", "rgba(52,74,150,.6)"),
    sh("#cfe3b9", "#8db580", "#5f8a55", "rgba(66,104,60,.62)"),
    sh("#e3d6f2", "#b9a0d6", "#8f73b4", "rgba(104,80,140,.6)"),
    sh("#fbd5b0", "#f0a05a", "#c97632", "rgba(150,84,32,.6)"),
    sh("#fbdde8", "#f2a7c0", "#d77d9c", "rgba(168,84,114,.6)"),
    sh("#cdeee5", "#7fcdb8", "#4ea38d", "rgba(48,118,100,.6)"),
    sh("#eef4c2", "#c8dc6a", "#9db23e", "rgba(108,124,36,.62)"),
    sh("#d9b48e", "#9a6a44", "#6e4528", "rgba(70,40,20,.62)"),
    sh("#d8eef9", "#8fcbea", "#5aa3cc", "rgba(54,112,150,.6)"),
    sh("#d6d2cd", "#8f8a86", "#605b57", "rgba(64,60,56,.6)"),
  ],
  // potions that glow on a night shelf
  moonlit: [
    sh("#ffc7d0", "#ff6b7f", "#d63a55", "rgba(255,240,244,.75)"),
    sh("#fff0c7", "#ffd27a", "#d9a43c", "rgba(255,250,232,.8)"),
    sh("#c9d8ff", "#6f9bff", "#3f66d6", "rgba(236,242,255,.8)"),
    sh("#c8f7dc", "#6fe0a0", "#36a96c", "rgba(236,255,244,.8)"),
    sh("#ecd9ff", "#c08bff", "#8a52d6", "rgba(248,240,255,.8)"),
    sh("#ffdcbc", "#ffa45c", "#d9722c", "rgba(255,244,232,.8)"),
    sh("#ffd6e3", "#ff8fb1", "#d65a83", "rgba(255,240,246,.8)"),
    sh("#c9fff0", "#7ee0c3", "#3fae93", "rgba(236,255,250,.8)"),
    sh("#effbc9", "#c8f06a", "#93b836", "rgba(250,255,236,.8)"),
    sh("#f0d4b4", "#c9945e", "#8f6033", "rgba(255,244,232,.78)"),
    sh("#d9f3ff", "#8fd8ff", "#4fa6d9", "rgba(236,250,255,.8)"),
    sh("#e6e3f3", "#b7b2cc", "#7f7a99", "rgba(248,246,255,.8)"),
  ],
};

/** Each look's own calm music, played by the shared romance band (src/games/shared/velvet/romance.ts). */
const MUSIC: Record<SortLook, RomanceSpec> = {
  // Perfume Atelier: harp and soft strings, a slow major-ninth sway
  atelier: { key: 52, prog: [[0, "maj9"], [5, "maj7"], [9, "m9"], [7, "sus"]], bpm: 62, comp: "harp", pad: true, lead: "bell", groove: "none", seed: 41 },
  // Matcha Café: electric piano and brushes, a lazy café groove
  matcha: { key: 55, prog: [[0, "maj7"], [9, "m7"], [2, "m9"], [7, "9"]], bpm: 76, comp: "ep", lead: "whistle", groove: "brush", upright: true, seed: 52 },
  // Moonlit Apothecary: music box over a dark pad, very slow, minor
  moonlit: { key: 50, prog: [[0, "m9"], [8, "maj7"], [5, "m7"], [7, "sus"]], bpm: 56, comp: "box", pad: true, lead: "none", groove: "none", minor: true, seed: 63 },
};
const tracks: Partial<Record<SortLook, MusicTrack>> = {};
export function musicFor(look: SortLook): MusicTrack {
  return (tracks[look] ??= romanceTrack(MUSIC[look]));
}

/** One layer landing in the new vessel: a glass "plink" (atelier), a soft drink "glug" (café) or a bubbling chime (apothecary). */
export function pourSound(look: SortLook, k: number) {
  if (look === "matcha") {
    osc({ f: 260 + k * 22, to: 420 + k * 26, dur: 0.12, type: "sine", vol: 0.12, lp: 1400 });
    hiss({ dur: 0.08, f: 700, to: 400, type: "lowpass", vol: 0.025, delay: 0.02 });
  } else if (look === "moonlit") {
    osc({ f: 880 + k * 60, dur: 0.5, type: "sine", vol: 0.06, attack: 0.005 });
    osc({ f: 1320 + k * 90, dur: 0.35, type: "triangle", vol: 0.025, delay: 0.03 });
    osc({ f: 300 + k * 30, to: 520 + k * 30, dur: 0.09, type: "sine", vol: 0.08, delay: 0.01 });
  } else {
    osc({ f: 520 + k * 80, to: 940 + k * 80, dur: 0.09, type: "sine", vol: 0.14 });
  }
}
