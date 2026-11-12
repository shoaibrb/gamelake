/**
 * Drift Racing's own sounds and music, synthesized (nothing to download).
 * Effects: a running engine whose pitch follows the revs through the gears, tyre squeal that grows with
 * the slide angle, a metal crunch off walls, a thump between cars, the nitro whoosh, a chime that climbs
 * with the combo multiplier when a drift is banked, countdown beeps and a lap chime.
 * Music: a night-drive synthwave track (A minor, 126–138 BPM): four-on-the-floor kick, snare on 2 and 4,
 * sixteenth hats, a pumping offbeat bass, a rolling arpeggio, and a lead that comes in while you drift or
 * boost (`setMusicIntensity`).
 * Mute and the music switch are the shared ones (../shared/sfx).
 */
import { sfxOut, type MusicTrack } from "../shared/sfx";
import { hiss, noiseBuffer, osc } from "../shared/synth";

/* ---------------- one-shot effects ---------------- */

export const driftSfx = {
  /** Countdown: three short beeps, then a higher long one for GO. */
  count(go: boolean) {
    osc({ f: go ? 1318.5 : 659.25, dur: go ? 0.5 : 0.16, type: "square", vol: 0.05, lp: 3200 });
    osc({ f: go ? 659.25 : 329.6, dur: go ? 0.5 : 0.16, type: "sine", vol: 0.06 });
  },
  /** Into a wall: a metal crunch, heavier the harder the hit (power in m/s). */
  wall(power: number) {
    const p = Math.max(0, Math.min(1, power / 25));
    osc({ f: 120, to: 45, dur: 0.25, type: "sine", vol: 0.25 + p * 0.25 });
    hiss({ dur: 0.18 + p * 0.25, f: 1800, q: 0.8, vol: 0.14 + p * 0.2 });
    hiss({ dur: 0.35 + p * 0.3, f: 4200, to: 2400, q: 3, vol: 0.05 + p * 0.07, delay: 0.03 });
    osc({ f: 830, to: 610, dur: 0.3, type: "triangle", vol: 0.03 + p * 0.04, delay: 0.02 });
  },
  /** Car against car: a body-panel thump. */
  bump(power: number) {
    const p = Math.max(0, Math.min(1, power / 20));
    osc({ f: 150, to: 70, dur: 0.16, type: "sine", vol: 0.16 + p * 0.2 });
    hiss({ dur: 0.1 + p * 0.1, f: 1200, q: 1, vol: 0.08 + p * 0.12 });
  },
  /** Nitro fires: a rising whoosh with a pop. */
  boost() {
    hiss({ dur: 0.7, f: 400, to: 3800, q: 0.8, vol: 0.14, attack: 0.05 });
    osc({ f: 90, to: 180, dur: 0.4, type: "sawtooth", vol: 0.06, lp: 900 });
  },
  /** A drift banked: a bright chime, higher with the multiplier. */
  bank(mult: number) {
    const base = [523.25, 587.33, 659.25, 783.99, 880][Math.max(0, Math.min(4, mult - 1))];
    [1, 1.25, 1.5, 2].forEach((r, k) => osc({ f: base * r, dur: 0.22, type: "triangle", vol: 0.05, delay: k * 0.045 }));
  },
  /** The combo was lost (hit something mid-drift). */
  lost() {
    osc({ f: 392, to: 196, dur: 0.35, type: "sawtooth", vol: 0.05, lp: 1400 });
  },
  /** Put back on the road after being stuck. */
  reset() {
    hiss({ dur: 0.4, f: 3000, to: 800, q: 0.7, vol: 0.07 });
    osc({ f: 880, to: 1320, dur: 0.2, type: "sine", vol: 0.05, delay: 0.1 });
  },
  /** A combo hot enough to set the trail alight: a whoomph and crackle. */
  fire() {
    hiss({ dur: 0.5, f: 300, to: 1400, q: 0.7, vol: 0.16, attack: 0.02 });
    osc({ f: 70, to: 40, dur: 0.35, type: "sine", vol: 0.18 });
    for (let k = 0; k < 6; k++) hiss({ dur: 0.03, f: 3000 + Math.random() * 3000, q: 2, vol: 0.05, delay: 0.15 + k * 0.07 + Math.random() * 0.04 });
  },
  lap() {
    [783.99, 1046.5].forEach((f, k) => osc({ f, dur: 0.25, type: "square", vol: 0.035, lp: 3000, delay: k * 0.12 }));
  },
  end(won: boolean) {
    if (won)
      [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, k) => {
        osc({ f, dur: 0.24, type: "sawtooth", vol: 0.06, lp: 2600, delay: k * 0.1 });
        osc({ f: f / 2, dur: 0.24, type: "square", vol: 0.025, lp: 1200, delay: k * 0.1 });
      });
    else [523.25, 415.3, 329.63].forEach((f, k) => osc({ f, dur: 0.45, type: "triangle", vol: 0.1, delay: k * 0.26 }));
  },
};

/* ---------------- engine and tyres (continuous) ---------------- */

/** Gear ratios as speed bands (m/s): the revs climb through each band, then drop on the shift. */
const GEARS = [0, 11, 20, 29, 38, 48, 70];

/** A running engine and tyre squeal for the player's car. Call `update` every frame, `stop` on unmount. */
export class EngineSound {
  private a: AudioContext | null = null;
  private nodes: AudioNode[] = [];
  private o1!: OscillatorNode;
  private o2!: OscillatorNode;
  private sub!: OscillatorNode;
  private lp!: BiquadFilterNode;
  private eng!: GainNode;
  private sq!: BiquadFilterNode;
  private sqGain!: GainNode;
  private scGain!: GainNode;
  private rpm = 0;

  private build(a: AudioContext, out: AudioNode) {
    this.a = a;
    const o1 = a.createOscillator();
    o1.type = "sawtooth";
    const o2 = a.createOscillator();
    o2.type = "sawtooth";
    o2.detune.value = 9;
    const sub = a.createOscillator();
    sub.type = "square";
    const lp = a.createBiquadFilter();
    lp.type = "lowpass";
    lp.Q.value = 2.2;
    const eng = a.createGain();
    eng.gain.value = 0;
    const subG = a.createGain();
    subG.gain.value = 0.35;
    o1.connect(lp);
    o2.connect(lp);
    sub.connect(subG).connect(lp);
    lp.connect(eng).connect(out);
    // tyre squeal: band-passed noise with a slow wobble
    const n = a.createBufferSource();
    n.buffer = noiseBuffer(a);
    n.loop = true;
    const sq = a.createBiquadFilter();
    sq.type = "bandpass";
    sq.frequency.value = 1500;
    sq.Q.value = 9;
    const sq2 = a.createBiquadFilter();
    sq2.type = "bandpass";
    sq2.frequency.value = 2650;
    sq2.Q.value = 12;
    const sqGain = a.createGain();
    sqGain.gain.value = 0;
    n.connect(sq).connect(sqGain);
    n.connect(sq2).connect(sqGain);
    sqGain.connect(out);
    // metal-on-metal scrape when rubbing another car
    const sc = a.createBiquadFilter();
    sc.type = "bandpass";
    sc.frequency.value = 3800;
    sc.Q.value = 2.5;
    const scGain = a.createGain();
    scGain.gain.value = 0;
    n.connect(sc).connect(scGain).connect(out);
    for (const o of [o1, o2, sub]) o.start();
    n.start();
    Object.assign(this, { o1, o2, sub, lp, eng, sq, sqGain, scGain });
    this.nodes = [o1, o2, sub, lp, eng, subG, n, sq, sq2, sqGain, sc, scGain];
  }

  /** speed m/s, throttle 0–1, slide 0–1 (how hard the tyres are sliding), boosting, racing (engine on). */
  update(speed: number, throttle: number, slide: number, boosting: boolean, on: boolean, rub = false) {
    const s = sfxOut();
    if (!s) {
      if (this.a) this.stop();
      return;
    }
    if (this.a !== s.a) {
      this.stop();
      this.build(s.a, s.out);
    }
    const a = this.a!;
    const t = a.currentTime;
    // revs: position inside the current gear band, plus a little flare under throttle or while sliding
    let g = 1;
    while (g < GEARS.length - 1 && speed > GEARS[g]) g++;
    const lo = GEARS[g - 1];
    const hi = GEARS[g];
    const inBand = Math.max(0, Math.min(1, (speed - lo) / (hi - lo)));
    const want = on ? 0.18 + inBand * 0.72 + throttle * 0.06 + slide * 0.12 : 0.12;
    this.rpm += (want - this.rpm) * 0.18;
    const f = 38 + this.rpm * 120;
    this.o1.frequency.setTargetAtTime(f, t, 0.03);
    this.o2.frequency.setTargetAtTime(f * 1.5, t, 0.03);
    this.sub.frequency.setTargetAtTime(f / 2, t, 0.03);
    this.lp.frequency.setTargetAtTime(380 + this.rpm * 1500 + throttle * 500 + (boosting ? 900 : 0), t, 0.05);
    this.eng.gain.setTargetAtTime(on ? 0.035 + throttle * 0.03 + (boosting ? 0.02 : 0) : 0.02, t, 0.08);
    // squeal louder and a bit higher the harder the slide
    const sl = Math.max(0, Math.min(1, slide));
    this.sqGain.gain.setTargetAtTime(sl > 0.08 ? 0.05 + sl * 0.11 : 0, t, 0.06);
    this.scGain.gain.setTargetAtTime(rub ? 0.07 : 0, t, rub ? 0.02 : 0.08);
    this.sq.frequency.setTargetAtTime(1300 + sl * 500 + Math.sin(t * 7) * 60, t, 0.05);
  }

  stop() {
    for (const n of this.nodes) {
      try {
        if (n instanceof AudioScheduledSourceNode) n.stop();
        n.disconnect();
      } catch {
        /* already stopped */
      }
    }
    this.nodes = [];
    this.a = null;
  }
}

/* ---------------- the music ---------------- */

// A minor night drive: Am, F, C, G (one chord a bar), arpeggio over the chord.
const PROG = [
  [55, [220, 261.63, 329.63]],
  [43.65, [174.61, 220, 261.63]],
  [65.41, [196, 261.63, 329.63]],
  [49, [196, 246.94, 293.66]],
] as const;
const LEAD = [659.25, 0, 587.33, 523.25, 0, 493.88, 523.25, 587.33, 659.25, 0, 783.99, 659.25, 0, 587.33, 523.25, 0];

export const driftMusic: MusicTrack = {
  gain: 0.55,
  play(a, t, out, bar, intensity) {
    const bpm = 126 + intensity * 12;
    const beat = 60 / bpm;
    const len = beat * 4;
    const [root, chord] = PROG[bar % PROG.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    const intro = bar < 2;
    for (let k = 0; k < 4; k++) {
      // kick on every beat; snare (noise + body) on 2 and 4
      osc({ f: 150, to: 40, dur: 0.22, type: "sine", vol: 0.34, delay: at(k) }, d);
      if (!intro && k % 2 === 1) {
        hiss({ dur: 0.16, f: 1900, q: 0.6, vol: 0.12, delay: at(k) }, d);
        osc({ f: 210, to: 160, dur: 0.08, type: "triangle", vol: 0.07, delay: at(k) }, d);
      }
    }
    // sixteenth hats, the offbeat one a little open
    for (let k = 0; k < 16; k++) {
      const open = k % 4 === 2;
      hiss({ dur: open ? 0.09 : 0.03, f: 9000, q: 1, type: "highpass", vol: (open ? 0.04 : 0.02) + intensity * 0.012, delay: at(k / 4) }, d);
    }
    // pumping bass on the offbeat eighths (ducks under the kick like sidechain)
    for (let k = 0; k < 8; k++) {
      if (k % 2 === 0 && !intro) {
        osc({ f: root, dur: beat * 0.18, type: "sawtooth", vol: 0.04, lp: 300, delay: at(k / 2) }, d);
        continue;
      }
      osc({ f: root * (k === 7 ? 2 : 1), dur: beat * 0.44, type: "sawtooth", vol: 0.1, lp: 420 + intensity * 380, delay: at(k / 2), attack: 0.02 }, d);
    }
    // the arpeggio: sixteenths up and down the chord, an octave up in the second half of a phrase
    const oct = bar % 8 >= 4 ? 2 : 1;
    const arp = [0, 1, 2, 1];
    for (let k = 0; k < 16; k++) {
      const f = chord[arp[k % 4]] * oct;
      osc({ f, dur: beat * 0.22, type: "square", vol: 0.018 + intensity * 0.008, lp: 1800 + intensity * 1400, delay: at(k / 4) }, d);
    }
    // a wide pad
    for (const f of chord) {
      osc({ f: f / 2, dur: len, type: "sawtooth", vol: 0.012, lp: 900, delay: at(0), attack: 0.3 }, d);
      osc({ f: (f / 2) * 1.004, dur: len, type: "sawtooth", vol: 0.012, lp: 900, delay: at(0), attack: 0.3 }, d);
    }
    // the lead: in while you're drifting or boosting, and every other phrase
    if (intensity > 0.45 || bar % 16 >= 12)
      for (let k = 0; k < 16; k++) {
        const f = LEAD[(bar * 16 + k) % LEAD.length];
        if (!f) continue;
        osc({ f, dur: beat * 0.24, type: "sawtooth", vol: 0.03, lp: 3200, delay: at(k / 4) }, d);
        osc({ f: f * 1.005, dur: beat * 0.24, type: "sawtooth", vol: 0.02, lp: 3200, delay: at(k / 4) }, d);
      }
    // a riser into every fourth bar
    if (bar % 4 === 3) hiss({ dur: len * 0.9, f: 600, to: 6000, q: 0.8, vol: 0.03 + intensity * 0.03, delay: at(0.3), attack: len * 0.7 }, d);
    return len;
  },
};

/* ---------------- Sakura City: a sunny city-pop track ---------------- */

// D major, the J-pop "royal road": Gmaj7 – A7 – F#m7 – Bm7, one chord a bar.
const SAKURA_PROG = [
  [98, [196, 246.94, 293.66, 369.99]],
  [110, [220, 277.18, 329.63, 392]],
  [92.5, [185, 220, 277.18, 329.63]],
  [123.47, [246.94, 293.66, 369.99, 440]],
] as const;
// a pentatonic melody (D E F# A B), two bars a phrase; 0 = rest
const SAKURA_LEAD = [
  [880, 0, 739.99, 659.25, 739.99, 0, 587.33, 0, 659.25, 739.99, 0, 880, 987.77, 0, 880, 0],
  [739.99, 0, 659.25, 587.33, 493.88, 0, 587.33, 0, 659.25, 0, 587.33, 493.88, 440, 0, 0, 0],
  [987.77, 0, 880, 739.99, 880, 0, 739.99, 659.25, 739.99, 0, 880, 0, 1174.66, 0, 987.77, 0],
  [880, 739.99, 659.25, 0, 587.33, 0, 659.25, 0, 587.33, 493.88, 0, 440, 587.33, 0, 0, 0],
];
// koto-like plucks: up the scale and back, in sixteenths
const KOTO = [587.33, 659.25, 739.99, 880, 987.77, 880, 739.99, 659.25];

export const sakuraMusic: MusicTrack = {
  gain: 0.62,
  play(a, t, out, bar, intensity) {
    const bpm = 118 + intensity * 8;
    const beat = 60 / bpm;
    const len = beat * 4;
    const [root, chord] = SAKURA_PROG[bar % SAKURA_PROG.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    const intro = bar < 2;
    // drums: a light four-on-the-floor, clap + snare on 2 and 4, a shaker in sixteenths
    for (let k = 0; k < 4; k++) {
      osc({ f: 120, to: 48, dur: 0.18, type: "sine", vol: 0.24, delay: at(k) }, d);
      if (!intro && k % 2 === 1) {
        hiss({ dur: 0.12, f: 2200, q: 0.8, vol: 0.09, delay: at(k) }, d);
        hiss({ dur: 0.05, f: 1400, q: 1.5, vol: 0.06, delay: at(k + 0.02) }, d);
      }
    }
    for (let k = 0; k < 16; k++) hiss({ dur: 0.035, f: 7000, q: 1.2, type: "highpass", vol: k % 2 ? 0.014 : 0.024, delay: at(k / 4) }, d);
    // funky bass: root and octave, syncopated, short and plucky
    const bassPat = [0, 0.75, 1.5, 2, 2.5, 3.25, 3.5];
    bassPat.forEach((p, k) => {
      const f = k === 2 || k === 5 ? root * 2 : root;
      osc({ f, dur: beat * 0.32, type: "sawtooth", vol: 0.09, lp: 700 + intensity * 300, delay: at(p), attack: 0.005 }, d);
    });
    // electric-piano chord stabs on the offbeats (soft triangle stacks)
    for (const p of intro ? [0] : [0.5, 1.5, 2.5, 3.5]) for (const f of chord) osc({ f, dur: beat * (intro ? 3.5 : 0.45), type: "triangle", vol: 0.018, delay: at(p), attack: 0.01 }, d);
    // a warm pad under it all
    for (const f of chord) osc({ f: f / 2, dur: len, type: "sine", vol: 0.016, delay: at(0), attack: 0.25 }, d);
    // koto-like plucks: a bright attack that dies fast, with a tiny upward bend
    if (!intro && (bar % 4 < 2 || intensity < 0.45))
      for (let k = 0; k < 16; k++) {
        if (k % 4 === 3) continue;
        const f = KOTO[(k + bar * 3) % KOTO.length];
        osc({ f: f * 0.985, to: f, dur: beat * 0.5, type: "triangle", vol: 0.03, delay: at(k / 4), attack: 0.002 }, d);
        osc({ f: f * 2, dur: beat * 0.12, type: "sine", vol: 0.008, delay: at(k / 4) }, d);
      }
    // the lead: in while you drift, and in the second half of every eight-bar section
    if (intensity > 0.45 || bar % 8 >= 4) {
      const line = SAKURA_LEAD[bar % SAKURA_LEAD.length];
      for (let k = 0; k < 16; k++) {
        const f = line[k];
        if (!f) continue;
        osc({ f, dur: beat * 0.3, type: "square", vol: 0.02, lp: 3000, delay: at(k / 4), attack: 0.004 }, d);
        osc({ f: f * 1.004, dur: beat * 0.3, type: "triangle", vol: 0.02, delay: at(k / 4) }, d);
      }
    }
    // a chime at the top of each four-bar phrase
    if (bar % 4 === 0 && !intro) [1174.66, 1479.98, 1760].forEach((f, k) => osc({ f, dur: 0.6, type: "sine", vol: 0.012, delay: at(k * 0.12) }, d));
    return len;
  },
};

// ---- Dune Canyon: a dusty desert-rock groove in E minor, half-time drums, twangy slide lead ----
const N = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
const DUNE_PROG: [number, number[]][] = [
  [N(40), [N(52), N(55), N(59)]], // Em
  [N(40), [N(52), N(55), N(59)]],
  [N(36), [N(48), N(52), N(55)]], // C
  [N(38), [N(50), N(54), N(57)]], // D
];
const DUNE_RIFF = [64, 0, 67, 69, 0, 71, 69, 67, 64, 0, 62, 64, 0, 0, 59, 0];
export const duneMusic: MusicTrack = {
  gain: 0.6,
  play(a, t, out, bar, intensity) {
    const bpm = 96 + intensity * 10;
    const beat = 60 / bpm;
    const len = beat * 4;
    const [root, chord] = DUNE_PROG[bar % DUNE_PROG.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    const intro = bar < 2;
    // drums: kick on 1 and the "and" of 2, a big snare on 3, tom fills at the end of each phrase
    for (const k of [0, 1.5, 2.75]) osc({ f: 110, to: 42, dur: 0.22, type: "sine", vol: 0.26, delay: at(k) }, d);
    if (!intro) {
      hiss({ dur: 0.2, f: 1800, q: 0.7, vol: 0.11, delay: at(2) }, d);
      osc({ f: 200, to: 140, dur: 0.12, type: "triangle", vol: 0.06, delay: at(2) }, d);
    }
    for (let k = 0; k < 8; k++) hiss({ dur: 0.04, f: 6500, q: 1, type: "highpass", vol: k % 2 ? 0.012 : 0.022, delay: at(k / 2) }, d);
    if (bar % 4 === 3) [3, 3.25, 3.5, 3.75].forEach((p, k) => osc({ f: 180 - k * 25, to: 90 - k * 10, dur: 0.18, type: "sine", vol: 0.12, delay: at(p) }, d));
    // bass: root in eighths, with a walk up into the next chord
    for (let k = 0; k < 8; k++) osc({ f: k === 7 ? root * 1.122 : root, dur: beat * 0.42, type: "sawtooth", vol: 0.075, lp: 520 + intensity * 260, delay: at(k / 2), attack: 0.006 }, d);
    // strummed chord on 1, palm-muted chugs on the offbeats
    chord.forEach((f, k) => osc({ f, dur: beat * 1.8, type: "sawtooth", vol: 0.016, lp: 1600, delay: at(k * 0.03), attack: 0.004 }, d));
    if (!intro) for (const p of [1, 2.5, 3.5]) for (const f of chord) osc({ f, dur: beat * 0.2, type: "sawtooth", vol: 0.012, lp: 900, delay: at(p) }, d);
    // warm pad
    for (const f of chord) osc({ f: f / 2, dur: len, type: "sine", vol: 0.014, delay: at(0), attack: 0.3 }, d);
    // the slide lead: notes bend up into place, in when you drift and in the back half of each eight bars
    if (!intro && (intensity > 0.45 || bar % 8 >= 4))
      DUNE_RIFF.forEach((m, k) => {
        if (!m) return;
        const f = N(m + (bar % 8 >= 6 ? 12 : 0));
        osc({ f: f * 0.94, to: f, dur: beat * 0.42, type: "sawtooth", vol: 0.022, lp: 2400, delay: at(k / 4), attack: 0.01 }, d);
        osc({ f: f * 1.003, dur: beat * 0.42, type: "triangle", vol: 0.016, delay: at(k / 4) }, d);
      });
    return len;
  },
};

// ---- Frost Pass: a calm, glassy chill track in A major with bell arpeggios and a soft beat ----
const FROST_PROG: [number, number[]][] = [
  [N(45), [N(57), N(61), N(64), N(68)]], // Amaj7
  [N(42), [N(54), N(57), N(61), N(64)]], // F#m7
  [N(38), [N(50), N(54), N(57), N(61)]], // Dmaj7
  [N(40), [N(52), N(56), N(59), N(62)]], // E7
];
export const frostMusic: MusicTrack = {
  gain: 0.62,
  play(a, t, out, bar, intensity) {
    const bpm = 104 + intensity * 10;
    const beat = 60 / bpm;
    const len = beat * 4;
    const [root, chord] = FROST_PROG[bar % FROST_PROG.length];
    const d = { a, out };
    const at = (k: number) => t + k * beat - a.currentTime;
    const intro = bar < 2;
    // soft kick, rim on 2 and 4, airy hats
    for (const k of [0, 2, 2.5]) osc({ f: 95, to: 45, dur: 0.2, type: "sine", vol: intro ? 0.12 : 0.22, delay: at(k) }, d);
    if (!intro) for (const k of [1, 3]) hiss({ dur: 0.06, f: 3200, q: 2, vol: 0.06, delay: at(k) }, d);
    for (let k = 0; k < 8; k++) hiss({ dur: 0.03, f: 9000, q: 1, type: "highpass", vol: 0.012, delay: at(k / 2 + 0.25) }, d);
    // sub bass
    osc({ f: root, dur: beat * 1.6, type: "sine", vol: 0.12, delay: at(0), attack: 0.02 }, d);
    osc({ f: root, dur: beat * 1.2, type: "sine", vol: 0.09, delay: at(2.5), attack: 0.02 }, d);
    // a wide, slow pad
    for (const f of chord) {
      osc({ f, dur: len, type: "triangle", vol: 0.012, delay: at(0), attack: 0.6 }, d);
      osc({ f: f * 1.005, dur: len, type: "sine", vol: 0.01, delay: at(0), attack: 0.6 }, d);
    }
    // bells: the chord broken up in sixteenths, two octaves up, ringing out
    if (!intro)
      for (let k = 0; k < 16; k++) {
        if (k % 4 === 3 && intensity < 0.5) continue;
        const f = chord[(k * 3 + bar) % chord.length] * (k % 8 < 4 ? 2 : 4);
        osc({ f, dur: beat * 1.1, type: "sine", vol: 0.016, delay: at(k / 4), attack: 0.002 }, d);
        osc({ f: f * 2.76, dur: beat * 0.3, type: "sine", vol: 0.004, delay: at(k / 4) }, d);
      }
    // a soft lead in while you drift
    if (intensity > 0.45) [0, 1.5, 2, 3].forEach((p, k) => osc({ f: chord[(k + bar) % chord.length] * 2, dur: beat * 0.9, type: "triangle", vol: 0.02, delay: at(p), attack: 0.02 }, d));
    return len;
  },
};
