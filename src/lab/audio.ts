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
