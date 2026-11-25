import { hiss, osc } from "../shared/synth";
import { pent } from "../shared/quietNotes";

/** Word Quad "Type Case": wooden type knocking softly in its drawers. Quiet on purpose (word games, Shoaib 25 Nov 2026). */
function knock(f: number, vol = 0.035, delay = 0) {
  osc({ f, to: f * 0.7, dur: 0.07, type: "triangle", vol, lp: 1400, delay });
  hiss({ f: f * 2.2, dur: 0.02, q: 2, vol: vol * 0.5, delay });
}
export const wqSfx = {
  /** A key or a tile turning: a small wooden knock. */
  tap() {
    knock(520, 0.03);
  },
  /** A board solved, someone's emote: a brighter block, higher with n. */
  pop(n = 0) {
    knock(pent(600, n), 0.04);
    osc({ f: pent(600, n) * 2, dur: 0.3, type: "sine", vol: 0.02, lp: 2400, delay: 0.02 });
  },
  /** A choice: a drawer sliding. */
  flag() {
    hiss({ f: 900, to: 1300, dur: 0.12, q: 0.8, vol: 0.025 });
  },
  /** Backspace / not a word: a dull knock. */
  unflag() {
    knock(260, 0.035);
  },
  /** All four words: a short run of type set in place. */
  win() {
    [523, 659, 784, 1046].forEach((f, i) => {
      knock(f, 0.03, i * 0.08);
      osc({ f, dur: 0.4, type: "sine", vol: 0.03, delay: i * 0.08, lp: 2200 });
    });
  },
  /** Out of rows: two low settling notes. */
  lose() {
    osc({ f: 262, dur: 0.24, type: "sine", vol: 0.045, lp: 800 });
    osc({ f: 196, dur: 0.34, type: "sine", vol: 0.04, delay: 0.15, lp: 800 });
  },
};
