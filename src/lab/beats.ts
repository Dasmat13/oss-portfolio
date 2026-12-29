// A short, original eight-bar loop. Schedule ahead to avoid UI-induced jitter.
export function playRecord() {
  const ctx = new AudioContext();
  const bus = ctx.createGain();
  bus.gain.value = 0.16;
  bus.connect(ctx.destination);
  function note(at: number, hz: number, length: number, volume: number, kick = false) {
    const oscillator = ctx.createOscillator(),
      gain = ctx.createGain();
    oscillator.type = kick ? 'sine' : 'triangle';
    oscillator.frequency.setValueAtTime(hz, at);
    if (kick) oscillator.frequency.exponentialRampToValueAtTime(44, at + 0.13);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(volume, at + (kick ? 0.004 : 0.036));
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    oscillator.connect(gain).connect(bus);
    oscillator.start(at);
    oscillator.stop(at + length);
  }
  let step = 0,
    next = ctx.currentTime + 0.04;
  const chords = [
    [48, 55, 59, 64],
    [45, 52, 55, 60],
    [41, 48, 52, 57],
    [43, 50, 53, 59],
  ];
  const hz = (n: number) => 440 * 2 ** ((n - 69) / 12);
  function schedule() {
    next = Math.max(next, ctx.currentTime);
    while (next < ctx.currentTime + 0.35) {
      const chord = chords[Math.floor(step / 8) % 4],
        i = step % 8;
      if (i === 0 || i === 5) {
        chord.forEach((n, j) => note(next + j * 0.016, hz(n + 12), 1.75, 0.13));
        note(next, hz(chord[0] - 12), 1.55, 0.34);
      }
      if (i === 0 || i === 4 || i === 7) note(next, 128, 0.31, 0.6, true);
      if (i === 3 || i === 6) note(next + 0.045, hz(chord[(Math.floor(step / 8) + i) % 4] + 24), 0.81, 0.11);
      next += 0.375;
      step = (step + 1) % 64;
    }
  }
  schedule();
  const timer = setInterval(schedule, 120);
  return () => {
    clearInterval(timer);
    bus.gain.setTargetAtTime(0, ctx.currentTime, 0.025);
    setTimeout(() => void ctx.close(), 140);
  };
}
