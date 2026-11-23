import { hiss, osc } from "../shared/synth";

/**
 * Shadow Tag's sound effects (the music is a gameMusic track, set by GameShell). All synthesized: a pick-up chime for motes
 * (a little higher for a run of them), a whoosh for a dash, a low wobble while someone's shadow drains you, a rising alarm
 * while a shadow holds all of you, and short tunes for a tag either way.
 */
let run = 0;
let runAt = 0;
export const tagSfx = {
  /** A mote picked up: a bright two-note chime that climbs while you keep picking them up. */
  mote() {
    const now = performance.now();
    run = now - runAt < 700 ? Math.min(8, run + 1) : 0;
    runAt = now;
    const f = 1046 * Math.pow(2, run / 12);
    osc({ f, dur: 0.07, type: "sine", vol: 0.035 });
    osc({ f: f * 1.5, dur: 0.08, type: "sine", vol: 0.022, delay: 0.04 });
  },
  dash() {
    hiss({ f: 900, to: 2600, dur: 0.22, type: "bandpass", vol: 0.05 });
  },
  /** Your glow draining away (called a few times a second while it lasts). */
  drain() {
    osc({ f: 260, to: 200, dur: 0.16, type: "triangle", vol: 0.035, lp: 800 });
  },
  /** A shadow holds all of you: a tick that rises as the tag gets close. */
  held(k: number) {
    osc({ f: 500 + k * 600, dur: 0.06, type: "square", vol: 0.025, lp: 2400 });
  },
  /** Your shadow drained someone: a soft sparkle. */
  gain() {
    osc({ f: 1568, dur: 0.05, type: "sine", vol: 0.02 });
  },
  /** You tagged someone out. */
  tagged() {
    [523, 659, 784, 1046].forEach((f, i) => osc({ f, dur: 0.3, type: "triangle", vol: 0.06, delay: i * 0.07 }));
    hiss({ f: 3000, to: 6000, dur: 0.3, type: "highpass", vol: 0.03, delay: 0.2 });
  },
  /** You were tagged out. */
  out() {
    [523, 440, 349, 262].forEach((f, i) => osc({ f, dur: 0.4, type: "triangle", vol: 0.06, delay: i * 0.1 }));
  },
  /** Sunset: night falls, everyone's safe for a moment. */
  night() {
    [784, 659, 523].forEach((f, i) => osc({ f, dur: 0.5, type: "sine", vol: 0.04, delay: i * 0.14 }));
  },
  /** Sunrise. */
  morning() {
    [523, 659, 784, 1046].forEach((f, i) => osc({ f, dur: 0.4, type: "sine", vol: 0.04, delay: i * 0.1 }));
  },
  launch() {
    [440, 587, 740].forEach((f, i) => osc({ f, dur: 0.25, type: "triangle", vol: 0.05, delay: i * 0.07 }));
  },
};
