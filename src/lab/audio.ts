// Generate the ambient pad and interface sounds on demand, entirely locally.
let context: AudioContext | undefined;
let master: GainNode;
let enabled = false;
export function sound(on: boolean) {
  if (on && !context) {
    context = new AudioContext();
    master = context.createGain();
    master.gain.value = 0;
    master.connect(context.destination);
    shore(context, master);
    for (const frequency of [55, 82.41, 110, 164.81, 220.25, 329.63]) {
      const osc = context.createOscillator(),
        level = context.createGain();
      osc.frequency.value = frequency;
      level.gain.value = 3 / frequency;
      const lfo = context.createOscillator(),
        depth = context.createGain();
      lfo.frequency.value = frequency / 3000;
      depth.gain.value = 2 / frequency;
      lfo.connect(depth).connect(level.gain);
      osc.connect(level).connect(master);
      lfo.start();
      osc.start();
    }
  }
  enabled = on;
  if (context) {
    if (on) void context.resume();
    master.gain.setTargetAtTime(on ? 0.74 : 0, context.currentTime, 0.08);
    if (on) chime(0);
  }
}
export function chime(index: number, launch = false) {
  if (!context || !enabled) return;
  const ctx = context;
  const root = [220, 247, 277, 330, 370, 440, 494, 554][index % 8];
  (launch ? [1, 1.5, 2, 3, 4] : [1, 2]).forEach((n, i) => {
    const start = ctx.currentTime + i * (launch ? 0.12 : 0.046);
    const osc = ctx.createOscillator(),
      envelope = ctx.createGain();
    osc.frequency.value = root * n;
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(0.052, start + 0.014);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + (launch ? 1.65 : 0.38));
    osc.connect(envelope).connect(master);
    osc.start(start);
    osc.stop(start + 2);
  });
}

// Swells wash across the stereo field. The hull resonates briefly on the backslope.
function shore(ctx: AudioContext, out: GainNode) {
  const duration = 16;
  for (const side of [-1, 1]) {
    const clip = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate),
      samples = clip.getChannelData(0);
    let low = 0;
    for (let i = 0; i < samples.length; i++) {
      const t = i / ctx.sampleRate,
        swell = 0.5 + 0.5 * Math.sin((t * Math.PI) / 2 + side * 0.84);
      low += 0.078 * (Math.random() * 2 - 1 - low);
      const s = t - (side < 0 ? 2 : 11);
      const creak =
        s > 0 && s < 1
          ? Math.sin(Math.PI * s) ** 3 *
            Math.sin(2 * Math.PI * (152 * s - 40 * s * s) + 2 * Math.sin(42 * s)) *
            0.022
          : 0;
      samples[i] = (low * (0.07 + 0.21 * swell * swell) + creak) * Math.min(1, t * 6, (duration - t) * 6);
    }
    const src = ctx.createBufferSource(),
      pan = ctx.createStereoPanner();
    src.buffer = clip;
    src.loop = true;
    pan.pan.value = side * 0.74;
    src.connect(pan).connect(out);
    src.start();
  }
}
