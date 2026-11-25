import { hiss, osc } from "../shared/synth";

/**
 * Word Tiles' own sounds: wooden tiles on a board, quiet and soft (Shoaib, 25 Nov 2026: word games get subtle sounds of
 * their own, never the shared sharp ones). Synthesized, through the shared output, so the Sound switch mutes them.
 */
export const wtSfx = {
  /** A tile picked up or chosen. */
  pick() {
    osc({ f: 420, to: 380, dur: 0.05, type: "triangle", vol: 0.035, lp: 1600 });
  },
  /** A tile set down on a square: a soft wooden knock. */
  place() {
    hiss({ f: 700, dur: 0.05, q: 1.4, vol: 0.06, type: "bandpass" });
    osc({ f: 220, to: 180, dur: 0.07, type: "sine", vol: 0.04 });
  },
  /** Tiles drawn back to the rack or shuffled: a short slide. */
  slide() {
    hiss({ f: 1800, to: 900, dur: 0.12, q: 0.6, vol: 0.03, attack: 0.02 });
  },
  /** A word that can't be played: a muted low knock (never a pop). */
  nope() {
    osc({ f: 196, dur: 0.16, type: "sine", vol: 0.05, lp: 700 });
  },
  /** Your word played: soft notes, one for each tile up to five. */
  played(n: number) {
    const notes = [523, 587, 659, 784, 880];
    for (let i = 0; i < Math.max(2, Math.min(5, n)); i++) osc({ f: notes[i], dur: 0.25, type: "sine", vol: 0.04, delay: i * 0.05, lp: 2200 });
  },
  /** The other player's move, or their emote: a quiet knock on the table. */
  theirs() {
    hiss({ f: 500, dur: 0.06, q: 1.2, vol: 0.05 });
    osc({ f: 330, dur: 0.12, type: "sine", vol: 0.03, delay: 0.02 });
  },
  /** Hops' hint: a small soft bell. */
  bell() {
    osc({ f: 1175, dur: 0.4, type: "sine", vol: 0.035 });
  },
  won() {
    [523, 659, 784, 1046].forEach((f, i) => osc({ f, dur: 0.5, type: "sine", vol: 0.045, delay: i * 0.09, lp: 2400 }));
  },
  /** A loss: two quiet notes settling down, nothing loud. */
  lost() {
    osc({ f: 392, dur: 0.35, type: "sine", vol: 0.04, lp: 1200 });
    osc({ f: 330, dur: 0.5, type: "sine", vol: 0.035, delay: 0.18, lp: 1200 });
  },
};
