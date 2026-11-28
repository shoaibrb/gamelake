'use strict';
// Scribble Scuffle: synthesised sound effects. By Shoaib.

const SFX = (() => {
  let ctx = null, on = true, nb = null; const last = {};
  function c() {
    if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; try { ctx = new A(); } catch (e) { return null; } }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function env(gn, t, dur, vol) { gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(vol, t + 0.01); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur); }
  function tone(f0, f1, dur, type, vol) {
    const a = on && c(); if (!a) return; const t = a.currentTime;
    const o = a.createOscillator(), gn = a.createGain(); o.type = type;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    env(gn, t, dur, vol); o.connect(gn).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, vol, f) {
    const a = on && c(); if (!a) return; const t = a.currentTime;
    if (!nb) { nb = a.createBuffer(1, a.sampleRate * 0.5 | 0, a.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = a.createBufferSource(); s.buffer = nb;
    const fl = a.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = f;
    const gn = a.createGain(); env(gn, t, dur, vol);
    s.connect(fl).connect(gn).connect(a.destination); s.start(t); s.stop(t + dur);
  }
  const ok = (k, ms) => { const n = performance.now(); if (last[k] && n - last[k] < ms) return false; last[k] = n; return true; };
  return {
    unlock: c,
    get on() { return on; }, set on(v) { on = v; },
    bonk(p) { if (!ok('b', 60)) return; tone(clamp(420 - p * 6, 120, 420), 70, 0.2, 'sine', 0.4); noise(0.08, 0.25, 900); },
    boing() { if (ok('j', 80)) tone(170, 640, 0.22, 'triangle', 0.22); },
    flap() { if (ok('f', 60)) noise(0.13, 0.35, 450); },
    whoosh() { if (ok('w', 80)) noise(0.18, 0.2, 1900); },
    ko() { tone(640, 55, 0.9, 'sawtooth', 0.16); noise(0.4, 0.25, 300); },
    win() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, f * 1.01, 0.16, 'triangle', 0.2), i * 110)); },
    pop() { if (ok('p', 40)) tone(600, 900, 0.06, 'sine', 0.12); },
  };
})();
