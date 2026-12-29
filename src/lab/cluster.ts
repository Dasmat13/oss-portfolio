import * as T from 'three';
import steel from './art/steel.webp';
import storm from './art/storm.webp';

export async function cluster(canvas: HTMLCanvasElement) {
  const sky = new Image();
  sky.src = storm;
  const [map] = await Promise.all([new T.TextureLoader().loadAsync(steel), sky.decode()]);
  map.colorSpace = T.SRGBColorSpace;
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(35, 1, 0.1, 30);
  camera.position.z = 11;
  const root = new T.Group();
  scene.add(root, new T.HemisphereLight(0xe8f7ff, 0xff9255, 1.8));
  const rim = new T.DirectionalLight(0xb2deff, 3);
  rim.position.set(4, 4, 2);
  scene.add(rim);
  const box = new T.BoxGeometry(),
    plate = new T.MeshStandardMaterial({ map, roughness: 0.64, metalness: 0.24 });
  const fire = new T.MeshBasicMaterial({ color: 0xff6716 });
  const cases = new T.InstancedMesh(box, plate, 27),
    cores = new T.InstancedMesh(box, fire, 3);
  root.add(cases, cores);
  const glow = document.createElement('canvas');
  glow.width = glow.height = 128;
  const ctx = glow.getContext('2d')!,
    g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  ['#fff9d2', '#ffab39aa', '#ff530030', '#ff440000'].forEach((c, i) =>
    g.addColorStop([0, 0.08, 0.4, 1][i], c)
  );
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const halo = new T.CanvasTexture(glow);
  const sparks = new T.PointsMaterial({
    map: halo,
    transparent: true,
    blending: T.AdditiveBlending,
    size: 1.55,
    depthWrite: false,
  });
  const dots = new T.BufferGeometry();
  const pos = [];
  for (const x of [-0.5, 0.5])
    for (const y of [-0.5, 0.5]) for (const z of [-1.47, 1.47]) pos.push(x, y, z, z, x, y, y, z, x);
  dots.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  root.add(new T.Points(dots, sparks));
  const part = new T.Object3D();
  let x = 0,
    y = 0,
    burst = -10,
    t = 0,
    last = 0,
    id = 0;
  function pointer(e: PointerEvent) {
    const b = canvas.getBoundingClientRect();
    x = T.MathUtils.clamp((e.clientX - b.left) / b.width - 0.5, -0.5, 0.5);
    y = T.MathUtils.clamp((e.clientY - b.top) / b.height - 0.5, -0.5, 0.5);
    if (e.type === 'pointerdown' && Math.hypot(x, y) < 0.35) burst = t;
  }
  function draw(now: number) {
    const dt = Math.max(0, Math.min(0.08, (now - last) / 1000));
    last = now;
    id = requestAnimationFrame(draw);
    const page = canvas.parentElement!;
    if (page.dataset.step !== '0' || page.classList.contains('still') || page.closest('[inert]')) return;
    t += dt;
    const w = canvas.clientWidth;
    if (!w) return;
    const size = Math.min(1000, Math.round(w * devicePixelRatio));
    if (canvas.width !== size) renderer.setSize(size, size, false);
    root.rotation.y = -0.59 - t * 0.23 + x * 0.49;
    root.rotation.x = -0.33 + 0.14 * Math.sin(t * 0.88) + y * 0.36;
    root.position.y = Math.sin(t * 1.55) * 0.21;
    const phase = T.MathUtils.smoothstep(t % 4.8, 1.2, 3.6);
    const lift = Math.sin(phase * Math.PI),
      pulse = Math.sin(Math.PI * Math.min(1, (t - burst) / 1.7));
    sparks.opacity = (1 - lift) * (1 - pulse);
    for (let i = 0; i < 27; i++) {
      const layer = Math.floor(i / 9) - 1;
      part.rotation.y = (layer * phase * Math.PI) / 2;
      part.position
        .set((i % 3) - 1, layer * (1 + 0.32 * lift), (Math.floor(i / 3) % 3) - 1)
        .applyEuler(part.rotation)
        .multiplyScalar(1 + 0.24 * pulse);
      part.scale.setScalar(0.937);
      part.updateMatrix();
      cases.setMatrixAt(i, part.matrix);
      if (i % 9 !== 4) continue;
      part.scale.set(2.79, layer === 0 ? 1.05 - lift * 0.14 : 0.91, 2.79);
      part.position.y *= 0.97;
      part.updateMatrix();
      cores.setMatrixAt(layer + 1, part.matrix);
    }
    cases.instanceMatrix.needsUpdate = cores.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
    canvas.dataset.ready = '';
  }
  window.addEventListener('pointermove', pointer);
  window.addEventListener('pointerdown', pointer);
  id = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(id);
    window.removeEventListener('pointermove', pointer);
    window.removeEventListener('pointerdown', pointer);
    for (const res of [map, halo, dots, sparks, cases, cores, box, plate, fire, renderer]) res.dispose();
  };
}
