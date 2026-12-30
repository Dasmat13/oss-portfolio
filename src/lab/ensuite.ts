import { plumbing } from './water';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { surface, textile } from './surfaces';

export const doorway = -2.48;

// Local +Z faces the studio. The same threshold is used by the walking bounds.
export function ensuite(scene: T.Scene, walnut: T.Material, brass: T.Material) {
  const suite = new T.Group();
  suite.position.set(doorway, 0, 3.7);
  suite.rotation.y = Math.PI;
  scene.add(suite);
  const porcelain = new T.MeshPhongMaterial({ color: 0xf7f4ed, shininess: 85, specular: 0xd7ebff });
  const dark = new T.MeshPhongMaterial({ color: 0x162939 });
  const warm = new T.MeshBasicMaterial({ color: 0xffe2af });
  const jade = new T.MeshPhongMaterial({ color: 0x126866, shininess: 72 });
  const glass = new T.MeshPhongMaterial({
    color: 0x94f5ff,
    transparent: true,
    opacity: 0.13,
    side: T.DoubleSide,
    depthWrite: false,
  });
  function tiles(green: boolean) {
    const map = surface(512, 512, (c) => {
      c.fillStyle = green ? '#162a32' : '#817d72';
      c.fillRect(0, 0, 512, 512);
      const w = green ? 32 : 128,
        h = 128;
      for (let x = 0; x < 512; x += w)
        for (let y = 0; y < 512; y += h) {
          const g = c.createLinearGradient(x, y, x + w, y + h);
          g.addColorStop(0, green ? '#579193' : '#e4dfcc');
          g.addColorStop(1, green ? '#154951' : '#b9b7af');
          c.fillStyle = g;
          c.fillRect(x + 1, y + 1, w - 2, h - 2);
          c.fillStyle = 'rgba(4,20,31,' + (0.08 + 0.075 * Math.sin(x * 7 + y)) + ')';
          c.fillRect(x + 1, y + 1, w - 2, h - 2);
        }
    });
    map.wrapS = map.wrapT = T.RepeatWrapping;
    map.repeat.set(2, 2);
    return new T.MeshPhongMaterial({ map, bumpMap: map, bumpScale: 0.009, shininess: 42 });
  }
  const sea = tiles(true),
    stone = tiles(false);
  const cube = new T.BoxGeometry();
  function block(m: T.Material, x: number, y: number, z: number, w: number, h: number, d: number, r = 0) {
    const mesh = new T.Mesh(r ? new RoundedBoxGeometry(w, h, d, 2, r) : cube, m);
    if (!r) mesh.scale.set(w, h, d);
    mesh.position.set(x, y, z);
    suite.add(mesh);
    return mesh;
  }
  function pipe(m: T.Material, x: number, y: number, z: number, r: number, h: number) {
    const o = new T.Mesh(new T.CylinderGeometry(r, r, h, 36), m);
    o.position.set(x, y, z);
    suite.add(o);
    return o;
  }
  block(stone, 0, -0.054, -2, 4.6, 0.1, 4.18);
  block(dark, 0, 3.06, -2, 4.6, 0.12, 4.12);
  block(sea, 0, 1.5, -4, 4.6, 3, 0.1);
  for (const s of [-1, 1]) {
    block(stone, s * 2.26, 1.5, -2, 0.1, 3, 4);
    block(stone, s * 1.46, 1.5, -0.045, 1.6, 3, 0.08);
    block(walnut, s * 0.676, 1.36, 0, 0.082, 2.72, 0.24);
    block(brass, s * 0.628, 1.34, 0.125, 0.016, 2.68, 0.024);
    block(warm, s * 1.99, 2.983, -2, 0.045, 0.03, 3.92);
  }
  block(stone, 0, 2.85, -0.045, 1.36, 0.3, 0.08);
  block(walnut, 0, 2.68, 0, 1.43, 0.13, 0.24);
  block(brass, 0, 0.005, 0, 1.28, 0.016, 0.25);
  const sign = surface(512, 96, (c) => {
    c.fillStyle = '#0d212b';
    c.fillRect(0, 0, 512, 96);
    c.fillStyle = '#ffe1a4';
    c.font = 'bold 44px monospace';
    c.textAlign = 'center';
    c.fillText('B A T H', 256, 64);
  });
  block(new T.MeshBasicMaterial({ map: sign }), 0, 2.69, 0.13, 0.64, 0.12, 0.02);
  const entrance = block(
    new T.MeshBasicMaterial({ visible: false, side: T.DoubleSide }),
    0,
    1.34,
    0.12,
    1.26,
    2.68,
    0.02
  );
  entrance.userData = { bath: true, label: 'Bathroom ↔ Studio' };
  // Floating vanity, vessel sink, tap and illuminated porthole.
  block(walnut, -0.48, 0.59, -3.58, 1.66, 0.56, 0.69, 0.035);
  block(porcelain, -0.48, 0.89, -3.57, 1.73, 0.084, 0.76, 0.025);
  block(warm, -0.48, 0.308, -3.32, 1.54, 0.018, 0.028);
  for (const y of [0.45, 0.71]) block(brass, -0.48, y, -3.22, 0.51, 0.018, 0.035);
  const basin = new T.Mesh(
    new T.LatheGeometry(
      [
        [0, 0],
        [0.23, 0],
        [0.3, 0.16],
        [0.28, 0.165],
        [0.21, 0.035],
        [0, 0.035],
      ].map(([x, y]) => new T.Vector2(x, y)),
      48
    ),
    porcelain
  );
  basin.position.set(-0.48, 0.932, -3.51);
  suite.add(basin);
  pipe(brass, -0.48, 1.084, -3.808, 0.023, 0.33);
  pipe(brass, -0.48, 1.23, -3.7, 0.024, 0.24).rotation.x = Math.PI / 2;
  for (const [r, z, m] of [
    [0.693, -3.91, warm],
    [0.646, -3.89, brass],
  ] as const)
    pipe(m, -0.48, 1.962, z, r, 0.035).rotation.x = Math.PI / 2;
  const mirror = new Reflector(new T.CircleGeometry(0.61, 64), {
    textureWidth: 384,
    textureHeight: 384,
    color: 0xc4d3dd,
    clipBias: 0.003,
  });
  mirror.position.set(-0.48, 1.962, -3.86);
  suite.add(mirror);
  // Glass rain shower, brass fittings and a drain.
  block(glass, 0.58, 1.28, -3.07, 0.023, 2.54, 1.71);
  block(glass, 1.78, 1.28, -2.22, 0.86, 2.54, 0.025);
  for (const x of [0.58, 1.35, 2.18]) block(brass, x, 1.28, -2.22, 0.027, 2.56, 0.028);
  block(brass, 1.39, 2.56, -2.22, 1.65, 0.032, 0.032);
  pipe(brass, 1.38, 1.49, -3.84, 0.022, 1.92);
  pipe(brass, 1.38, 2.44, -3.53, 0.022, 0.66).rotation.x = Math.PI / 2;
  pipe(brass, 1.38, 2.39, -3.2, 0.26, 0.058);
  pipe(dark, 1.38, 2.36, -3.2, 0.232, 0.01);
  pipe(brass, 1.38, 1.13, -3.79, 0.088, 0.12).rotation.x = Math.PI / 2;
  block(dark, 1.38, 0.006, -3.2, 0.75, 0.014, 0.09);
  // Folded towels and a pair of bath products on the shower shelf.
  block(brass, 1.91, 1.55, -3.77, 0.53, 0.026, 0.31);
  for (const x of [1.8, 2.02]) {
    pipe(x < 1.9 ? porcelain : jade, x, 1.72, -3.77, 0.074, 0.31);
    pipe(brass, x, 1.9, -3.77, 0.042, 0.052);
  }
  const linen = textile('#f2ede3');
  for (let i = 0; i < 3; i++) block(linen, -1.82, 1.47 + i * 0.1, -3.68, 0.62, 0.095, 0.41, 0.043);
  block(walnut, -1.82, 1.38, -3.69, 0.69, 0.078, 0.51);
  // Wall-mounted WC and towel rail opposite.
  block(porcelain, -2.02, 0.6, -2.14, 0.34, 0.8, 0.54, 0.07);
  block(porcelain, -1.68, 0.307, -2.14, 0.79, 0.45, 0.51, 0.19);
  block(porcelain, -1.61, 0.545, -2.14, 0.7, 0.065, 0.53, 0.032);
  pipe(brass, -2, 1.015, -2.14, 0.05, 0.019);
  pipe(brass, 2.09, 1.66, -1.28, 0.025, 1.02).rotation.x = Math.PI / 2;
  block(textile('#ede4ce'), 2.06, 1.26, -1.28, 0.086, 0.84, 0.62, 0.035);
  block(textile('#25565c'), -0.45, 0.011, -2.56, 1.54, 0.025, 0.83, 0.012);
  for (const [x, h] of [
    [0.08, 0.22],
    [0.24, 0.159],
    [-1.09, 0.18],
  ]) {
    pipe(jade, x, 0.93 + h / 2, -3.59, 0.065, h);
    pipe(brass, x, 0.95 + h, -3.59, 0.035, 0.047);
  }
  const fill = new T.PointLight(0xffe4bb, 6.4, 4.35, 1.6);
  fill.position.set(-0.35, 2.46, -2.72);
  suite.add(fill);
  const accent = new T.PointLight(0x73e4ff, 2.6, 3, 1.6);
  accent.position.set(1.55, 2.2, -2.65);
  suite.add(accent);
  const targets = [entrance];
  for (const [fixture, label, x, y, z, w, h] of [
    ['tap', 'Toggle tap', -0.48, 1.135, -3.505, 0.55, 0.37],
    ['shower', 'Toggle shower', 1.38, 1.28, -3.13, 0.83, 2.44],
    ['wipe', 'Wipe mirror', -0.48, 1.96, -3.84, 1.15, 1.15],
  ] as const) {
    const target = block(entrance.material, x, y, z, w, h, 0.05);
    target.userData = { fixture, label };
    targets.push(target);
  }
  return { targets, mirror, water: plumbing(suite, walnut, brass) };
}
