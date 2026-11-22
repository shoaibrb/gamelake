// Stadium sound, synthesized (no files): crowd bed that swells on the run-up, the strike, the net, a roar or a groan. Off until switched on.
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let crowd: GainNode | null = null;
let on = false;

function noise(c: AudioContext, sec: number, brown = false) {
  const b = c.createBuffer(1, Math.floor(c.sampleRate * sec), c.sampleRate);
  const d = b.getChannelData(0);
  let last = 0;
  for (let i = 0; i < d.length; i++) {
    const w = Math.random() * 2 - 1;
    if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w;
  }
  return b;
}

function start() {
  if (ctx) return;
  ctx = new AudioContext();
  master = ctx.createGain();
  master.gain.value = 0.8;
  master.connect(ctx.destination);
  const src = ctx.createBufferSource();
  src.buffer = noise(ctx, 4, true);
  src.loop = true;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 520;
  bp.Q.value = 0.6;
  crowd = ctx.createGain();
  crowd.gain.value = 0.12;
  src.connect(bp).connect(crowd).connect(master);
  src.start();
}

export const sound = {
  get on() { return on; },
  toggle() {
    on = !on;
    if (on) start();
    if (master && ctx) master.gain.setTargetAtTime(on ? 0.8 : 0, ctx.currentTime, 0.05);
    return on;
  },
  /** 0 = murmur, 1 = everyone on their feet. */
  crowd(level: number) {
    if (!on || !ctx || !crowd) return;
    crowd.gain.setTargetAtTime(0.1 + level * 0.32, ctx.currentTime, 0.35);
  },
  kick(power: number) {
    if (!on || !ctx || !master) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(48, t + 0.12);
    g.gain.setValueAtTime(0.5 + power * 0.4, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + 0.2);
    burst(0.05, 2500, 0.25);
  },
  net() { burst(0.35, 1800, 0.35, "highpass"); },
  post() {
    if (!on || !ctx || !master) return;
    const t = ctx.currentTime;
    for (const f of [910, 1370, 2210]) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f;
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
      o.connect(g).connect(master);
      o.start(t);
      o.stop(t + 1);
    }
  },
  glove() { burst(0.08, 900, 0.5); },
  roar() { swell(1.6, 700, 0.7); },
  groan() { swell(1.2, 260, 0.45); },
};

function burst(sec: number, freq: number, vol: number, type: BiquadFilterType = "bandpass") {
  if (!on || !ctx || !master) return;
  const t = ctx.currentTime;
  const s = ctx.createBufferSource();
  s.buffer = noise(ctx, sec);
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + sec);
  s.connect(f).connect(g).connect(master);
  s.start(t);
}
function swell(sec: number, freq: number, vol: number) {
  if (!on || !ctx || !master) return;
  const t = ctx.currentTime;
  const s = ctx.createBufferSource();
  s.buffer = noise(ctx, sec + 0.5, true);
  const f = ctx.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.value = freq;
  f.Q.value = 0.5;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.25);
  g.gain.exponentialRampToValueAtTime(0.001, t + sec);
  s.connect(f).connect(g).connect(master);
  s.start(t);
}
