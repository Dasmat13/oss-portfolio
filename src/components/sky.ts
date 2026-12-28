const { sin, cos, PI } = Math;
const tau = PI * 2;
const blend = (a: number, b: number, t: number) => a + (b - a) * t;

// Sample four different surfaces with the same particle indices so a scroll
// moves each point continuously between chapters, including in reverse.
function surfaces(index: number, total: number) {
  const u = index / total,
    v = (index * 0.61803398875) % 1;
  const a = tau * u,
    b = tau * v;
  const y = u * 2 - 1,
    r = Math.sqrt(1 - y * y);
  const tube = 0.72 + 0.21 * cos(b);
  const arm = ((index % 3) * tau) / 3;
  return [
    [cos(b) * 1.8, sin(b) * 1.8, y],
    [cos(b) * r, y, sin(b) * r],
    [tube * cos(2 * a), tube * sin(2 * a), 0.47 * sin(3 * a) + 0.21 * sin(b)],
    [1.2 * y, 0.45 * sin(a * 1.6 + v * 2) + 0.48 * (v - 0.5), 0.65 * cos(a * 2 + v * 3)],
    [cos(arm + a * 2) * u, sin(arm + a * 2) * u, (v - 0.5) * u]
  ];
}

export function createSky(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d', { alpha: true })!;
  let w = 0,
    h = 0;
  const total = 5400;
  const cloud = Array.from({ length: total }, (_, i) => surfaces(i, total));
  const dust = Array.from({ length: 420 }, () => [Math.random(), Math.random(), Math.random()]);
  const colors = ['#ffc5a3', '#c1a9ff', '#ffad83', '#7ee5fa', '#f6b4e5'];
  return {
    resize(width: number, height: number) {
      w = width;
      h = height;
      const ratio = Math.min(devicePixelRatio, 1.6);
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    },
    draw(p: number, time: number) {
      const portrait = w < 760 && h > w;
      const cx = w * (portrait ? 0.55 : 0.73),
        cy = h * (portrait ? 0.29 : 0.48);
      const radius = portrait ? Math.min(w * 0.34, h * 0.17) : Math.min(w * 0.19, h * 0.32);
      const scene = Math.floor(p),
        next = (scene + 1) % 5,
        f = p - scene,
        mix = f * f * (3 - 2 * f);
      const visibility = Math.min(1, p, 5 - p);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = '#ffeedc';
      for (const [x, y, z] of dust) {
        const depth = (z + time * 0.025 + p * 0.8) % 1;
        const scale = 0.55 + depth * 1.7;
        const px = cx + (x * w - cx) * scale,
          py = cy + (y * h - cy) * scale;
        ctx.globalAlpha = sin(depth * PI) * (0.45 + 0.32 * sin(time * 1.4 + z * 480));
        ctx.fillRect(px, py, depth * 1.8 + 0.4, depth * 1.8 + 0.4);
      }
      // A travelling meteor leaves a short, fading trail.
      const phase = (time % 6) / 1.6;
      if (phase < 1) {
        const x = w * (0.62 - phase * 0.3),
          y = h * (0.04 + phase * 0.24);
        const streak = ctx.createLinearGradient(x, y, x + w * 0.09, y - h * 0.072);
        streak.addColorStop(0, '#fff4ee');
        streak.addColorStop(1, 'transparent');
        ctx.globalAlpha = sin(PI * phase);
        ctx.strokeStyle = streak;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + w * 0.09, y - h * 0.072);
        ctx.stroke();
      }
      if (visibility < 1) {
        // Sparks drift up through the foreground in front of the eclipse.
        ctx.fillStyle = '#ff9c56';
        for (const [x, y, z] of dust.slice(0, 92)) {
          const age = (y + time * (0.045 + 0.04 * z)) % 1;
          const px = w * (0.44 + x * 0.6) + sin(time + x * 90) * 18;
          const py = h * (0.95 - age * 0.55);
          ctx.globalAlpha = (1 - visibility) * sin(age * PI) * 0.8;
          ctx.fillRect(px, py, 1 + z * 1.6, 1 + z * 1.6);
        }
      }
      if (visibility < 0.005) return;
      const angle = time * 0.19 + p * 1.85;
      const tilt = sin(time * 0.32 + p) * 0.38;
      const ca = cos(angle),
        sa = sin(angle),
        ct = cos(tilt),
        st = sin(tilt);
      for (const [i, weight] of [
        [scene, 1 - mix],
        [next, mix]
      ]) {
        if (!weight) continue;
        const light = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.8);
        light.addColorStop(0, colors[i]);
        light.addColorStop(1, 'transparent');
        ctx.globalAlpha = 0.23 * visibility * weight;
        ctx.fillStyle = light;
        ctx.fillRect(0, 0, w, h);
      }
      const wave = scene === 3 ? 1 - mix : next === 3 ? mix : 0;
      const spin = scene === 4 ? 1 - mix : next === 4 ? mix : 0;
      const turn = spin * angle - 0.32;
      const turnCos = cos(turn),
        turnSin = sin(turn);
      for (let i = 0; i < total; i++) {
        const from = cloud[i][scene],
          to = cloud[i][next];
        const x = blend(from[0], to[0], mix);
        const y = blend(from[1], to[1], mix) + wave * 0.23 * sin(time * 2 + x * 4 + i * 0.013);
        const z = blend(from[2], to[2], mix);
        const depth = blend(z * ca - x * sa, z, wave + spin);
        const zoom = (radius * 3.8) / (3.8 - depth);
        const dx = blend(x * ca + z * sa, x, wave + spin);
        const dy = y * ct - depth * st;

        const px = cx + (dx * turnCos - dy * turnSin) * zoom;
        const py = cy + (dy * turnCos + dx * turnSin) * zoom;
        const size = (i % 31 === 0 ? 2.75 : 1.55) * (1 + depth * 0.38);
        ctx.globalAlpha = Math.min(1, visibility * (0.76 + 0.29 * depth));
        ctx.fillStyle = i % 7 === 0 ? '#fff8ed' : colors[(i % 100) / 100 < mix ? next : scene];
        ctx.fillRect(px, py, size, size);
      }
    }
  };
}
