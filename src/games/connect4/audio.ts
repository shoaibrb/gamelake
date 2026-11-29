import { hiss, osc } from "../shared/synth";

/**
 * 4 in a Row's own sounds, soft and warm (Shoaib, 30 Nov 2026: cozy sound effects, no sharp pop when you lose, no music).
 * A disc slides down its column and settles with a muted plastic knock; wins and losses are a few quiet notes. Synthesized,
 * through the shared output, so the Sound switch mutes them.
 */
export const c4Sfx = {
  /** A disc dropped: a short slide down the column, then it settles (deeper rows land a little later and lower). */
  drop(row: number, mine: boolean) {
    const fall = 0.12 + row * 0.045;
    hiss({ f: 2200, to: 900, dur: fall, q: 0.7, vol: 0.018, attack: 0.02 });
    const base = mine ? 250 : 220;
    hiss({ f: 650, dur: 0.05, q: 1.3, vol: 0.05, type: "bandpass", delay: fall });
    osc({ f: base - row * 6, to: base - row * 6 - 40, dur: 0.11, type: "sine", vol: 0.05, delay: fall, lp: 900 });
    osc({ f: (base - row * 6) * 1.5, dur: 0.06, type: "triangle", vol: 0.012, delay: fall + 0.06, lp: 1200 });
  },
  /** A column that is full: a muted low knock (never a buzz). */
  full() {
    osc({ f: 180, dur: 0.14, type: "sine", vol: 0.04, lp: 600 });
  },
  /** Hops' hint: a small soft bell. */
  bell() {
    osc({ f: 1046, dur: 0.45, type: "sine", vol: 0.03, lp: 2400 });
    osc({ f: 1568, dur: 0.3, type: "sine", vol: 0.012, delay: 0.04, lp: 2400 });
  },
  /** Undo: the disc slides back up. */
  undo() {
    hiss({ f: 900, to: 2000, dur: 0.14, q: 0.7, vol: 0.022, attack: 0.03 });
  },
  /** A new game: the discs let out of the board, a soft rattle. */
  clear() {
    for (let i = 0; i < 5; i++) hiss({ f: 700 + i * 90, dur: 0.04, q: 1.6, vol: 0.022, type: "bandpass", delay: i * 0.05 });
  },
  /** Their move online, or their emote: a quiet knock on the table. */
  theirs() {
    osc({ f: 330, dur: 0.12, type: "sine", vol: 0.028, lp: 1200 });
  },
  /** You won: four warm notes climbing, gently. */
  won() {
    [523, 659, 784, 1046].forEach((f, i) => osc({ f, dur: 0.55, type: "sine", vol: 0.04, delay: 0.1 + i * 0.11, lp: 2200 }));
  },
  /** You lost: two quiet notes settling down, nothing loud. */
  lost() {
    osc({ f: 392, dur: 0.4, type: "sine", vol: 0.035, delay: 0.1, lp: 1200 });
    osc({ f: 330, dur: 0.6, type: "sine", vol: 0.03, delay: 0.32, lp: 1200 });
  },
  /** A full board with no four: two even notes. */
  draw() {
    osc({ f: 440, dur: 0.4, type: "sine", vol: 0.032, delay: 0.1, lp: 1400 });
    osc({ f: 440, dur: 0.45, type: "sine", vol: 0.028, delay: 0.36, lp: 1400 });
  },
};
