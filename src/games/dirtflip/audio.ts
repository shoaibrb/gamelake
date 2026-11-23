// Dirt Flip sounds, synthesized (no files), through the shared sound output so they follow the one Sound switch.
import { sfxOut } from "../shared/sfx";
import { hiss, osc } from "../shared/synth";

/** The engine: two detuned saws through a low-pass, pitched by speed and throttle. Silent while sound is off. */
type Engine = { a: AudioContext; o1: OscillatorNode; o2: OscillatorNode; g: GainNode; f: BiquadFilterNode };
let eng: Engine | null = null;

function makeEngine(): Engine | null {
  const out = sfxOut();
  if (!out) return null;
  const { a } = out;
  const o1 = a.createOscillator();
  const o2 = a.createOscillator();
  o1.type = "sawtooth";
  o2.type = "square";
  const f = a.createBiquadFilter();
  f.type = "lowpass";
  f.frequency.value = 600;
  f.Q.value = 2;
  const g = a.createGain();
  g.gain.value = 0;
  o1.connect(f);
  o2.connect(f);
  f.connect(g);
  g.connect(out.out);
  o1.start();
  o2.start();
  return { a, o1, o2, g, f };
}

export const dfSound = {
  /** Every frame while riding: speed m/s, throttle 0/1, in the air. */
  engine(speed: number, gas: boolean, air: boolean) {
    const out = sfxOut();
    if (!out) {
      this.stop();
      return;
    }
    if (!eng || eng.a !== out.a) eng = makeEngine();
    if (!eng) return;
    const t = eng.a.currentTime;
    const rev = Math.min(1, Math.abs(speed) / 20) * 0.7 + (gas ? 0.3 : 0) + (air && gas ? 0.15 : 0);
    const base = 48 + rev * 110;
    eng.o1.frequency.setTargetAtTime(base, t, 0.06);
    eng.o2.frequency.setTargetAtTime(base * 0.503, t, 0.06);
    eng.f.frequency.setTargetAtTime(380 + rev * 1500, t, 0.08);
    eng.g.gain.setTargetAtTime(gas ? 0.07 : 0.04, t, 0.08);
  },
  idle() {
    if (eng) eng.g.gain.setTargetAtTime(0.0, eng.a.currentTime, 0.1);
  },
  stop() {
    if (!eng) return;
    try {
      eng.g.gain.setValueAtTime(0, eng.a.currentTime);
      eng.o1.stop();
      eng.o2.stop();
    } catch {
      /* already stopped */
    }
    eng = null;
  },
  land(hard: number) {
    hiss({ dur: 0.14, f: 900, to: 200, vol: 0.05 + hard * 0.05 });
    osc({ f: 90, to: 55, dur: 0.12, type: "triangle", vol: 0.06 + hard * 0.05 });
  },
  flip(n: number) {
    [659, 784, 988, 1319].slice(0, 2 + Math.min(2, n)).forEach((f, i) => osc({ f, dur: 0.16, type: "triangle", vol: 0.07, delay: i * 0.07 }));
  },
  crash() {
    hiss({ dur: 0.45, f: 700, to: 120, q: 0.6, type: "lowpass", vol: 0.16 });
    osc({ f: 110, to: 45, dur: 0.35, type: "square", vol: 0.06, lp: 700 });
  },
  flag() {
    osc({ f: 880, dur: 0.1, type: "triangle", vol: 0.06 });
    osc({ f: 1175, dur: 0.16, type: "triangle", vol: 0.06, delay: 0.08 });
  },
  finish() {
    [523, 659, 784, 1047].forEach((f, i) => osc({ f, dur: 0.22, type: "triangle", vol: 0.08, delay: i * 0.09 }));
  },
  count(go: boolean) {
    osc({ f: go ? 1047 : 523, dur: go ? 0.3 : 0.12, type: "square", vol: 0.05, lp: 2400 });
  },
};
