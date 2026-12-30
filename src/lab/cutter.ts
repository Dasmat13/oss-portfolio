import { surface, lantern } from './patina';
import * as T from 'three';

const V = T.Vector3;
type Point = [number, number, number];

function sailcloth(red: boolean, id = 0) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 768;
  const ctx = canvas.getContext('2d')!;
  const wash = ctx.createLinearGradient(0, 0, 500, 768);
  const palette = [
    ['#ff6426', '#ed301d', '#98122a'],
    ['#74ffe1', '#00a8ac', '#004866'],
    ['#fff791', '#eda90a', '#bb5812'],
    ['#ee9fff', '#9853f0', '#49117b'],
    ['#fffdf0', '#f4e4ba', '#ae92ba'],
  ][id];
  wash.addColorStop(0, red ? palette[0] : '#ffffef');
  wash.addColorStop(0.55, red ? palette[1] : '#ffefc4');
  wash.addColorStop(1, red ? palette[2] : '#dda163');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 768, 768);
  for (let i = 0; i < 768; i += 64) {
    ctx.fillStyle = '#45131b22';
    ctx.fillRect(i, 0, 3, 768);
    ctx.fillStyle = '#fffbe83d';
    ctx.fillRect(i + 3, 0, 2, 768);
  }
  ctx.fillStyle = '#fff0bb';
  for (const y of [18, 30, 730, 744]) ctx.fillRect(0, y, 768, 5);
  if (red) {
    ctx.translate(384, 400);
    ctx.strokeStyle = '#fff0bb';
    ctx.lineWidth = 7;
    for (const r of [115, 128]) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, 2 * Math.PI);
      ctx.stroke();
    }
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.beginPath();
      ctx.moveTo(0, i % 2 ? -202 : -146);
      ctx.lineTo(36, 0);
      ctx.lineTo(-36, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#bb2b1e';
      ctx.beginPath();
      ctx.moveTo(0, i % 2 ? -173 : -122);
      ctx.lineTo(27, -28);
      ctx.lineTo(0, 0);
      ctx.fill();
      ctx.fillStyle = '#fff0bb';
    }
  }
  ctx.resetTransform();
  const cloth = ctx.getImageData(0, 0, 768, 768);
  for (let y = 0; y < 768; y++) {
    for (let x = 0; x < 768; x++) {
      const k = 4 * (y * 768 + x);
      const folds =
        Math.sin(0.098 * x + 0.48 * Math.sin(y * 0.013)) * 0.067 +
        Math.sin(0.031 * x + 0.6 * Math.sin(y * 0.007)) * 0.072;
      const weave =
        1 + folds + 0.074 * Math.sin(y * 2.5) + 0.067 * Math.cos(x * 2.1) + 0.086 * (Math.random() - 0.5);
      for (let j = 0; j < 3; j++) cloth.data[k + j] *= weave;
    }
  }
  ctx.putImageData(cloth, 0, 0);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  return new T.MeshStandardMaterial({
    map,
    side: T.DoubleSide,
    emissiveMap: map,
    emissive: 0x775343,
    roughness: 0.9,
  });
}

export function cutter() {
  const boat = new T.Group();
  const paint = (color: number) => new T.MeshStandardMaterial({ color, side: T.DoubleSide });
  const gold = paint(0xffbd52),
    wood = paint(0x61251b),
    navy = paint(0x09283f),
    line = paint(0x321820),
    cream = paint(0xffedb7);
  const planks = surface('timber'),
    glow = lantern();
  for (const m of [wood, navy]) {
    m.map = m.bumpMap = planks;
    m.bumpScale = 0.029;
  }
  gold.metalness = 0.32;
  gold.roughness = 0.26;
  function beam(a: Point, b: Point, r: number, m = wood) {
    const v = new V(...a),
      u = new V(...b);
    const o = new T.Mesh(new T.CylinderGeometry(r * 0.82, r, v.distanceTo(u), 7), m);
    o.position.lerpVectors(v, u, 0.5);
    o.quaternion.setFromUnitVectors(new V(0, 1, 0), u.sub(v).normalize());
    boat.add(o);
  }
  function skin(nx: number, ny: number, m: T.Material, f: (u: number, v: number) => Point) {
    const geo = new T.PlaneGeometry(1, 1, nx, ny),
      p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, ...f(p.getX(i) + 0.5, p.getY(i) + 0.5));
    geo.computeVertexNormals();
    boat.add(new T.Mesh(geo, m));
    return geo;
  }
  const edge = (u: number, s: number, h: number): Point => [
    (u - 0.5) * (5.2 + h * 0.88),
    h - 0.37 + 0.54 * Math.pow(Math.abs(2 * u - 1), 3),
    s * (0.54 + h * 0.33) * Math.pow(Math.max(0, Math.sin(u * Math.PI)), 0.63),
  ];
  for (const s of [-1, 1]) {
    for (const [a, b, m] of [
      [0, 0.42, wood],
      [0.42, 0.48, cream],
      [0.48, 0.86, navy],
      [0.86, 0.91, gold],
      [0.91, 1.03, wood],
      [1.03, 1.09, gold],
    ] as const)
      skin(42, 1, m, (u, v) => edge(u, s, a + v * (b - a)));
    for (let j = 1; j < 16; j++) {
      const u = j / 16;
      beam(edge(u, s, 1.04), edge(u, s, 1.28), 0.025, wood);
      beam(edge(u, s, 1.28), edge(u + 1 / 16, s, 1.28), 0.024, gold);
      const p = edge(u, s, 0.67);
      beam(p, [p[0], p[1], p[2] + s * 0.04], 0.084, gold);
      const ring = p[2] + s * 0.044;
      beam([p[0], p[1], ring], [p[0], p[1], ring + s * 0.018], 0.054, line);
      if (j % 3 === 0) {
        const y = edge(u, s, 1.28)[1];
        beam([p[0], y, p[2]], [p[0], y + 0.22, p[2]], 0.021, gold);
        glow(boat, p[0], y + 0.22, p[2], 0.67);
      }
    }
    for (const x of [-1.6, -1.3, -1, -0.7, 0.6, 1.8])
      beam(edge((x + 3) / 6, s, 1.1), [0.24, 5.6, 0], 0.013, line);
    for (let i = 0; i < 11; i++) {
      const y = 1.45 + i * 0.245,
        f = (5.6 - y) / 4.75;
      beam([0.24 - 1.84 * f, y, s * 0.77 * f], [0.24 - 0.94 * f, y, s * 0.88 * f], 0.012, line);
    }
  }
  skin(42, 1, paint(0xc7793d), (u, v) => edge(u, 2 * v - 1, 1.04));
  beam([0.24, 0.56, 0], [0.24, 6.35, 0], 0.082);
  beam([2, 0.79, 0], [4.14, 1.72, 0], 0.068);
  beam([4.14, 1.72, 0], [0.24, 5.94, 0], 0.016, line);
  beam([-3, 1.24, 0], [0.24, 6, 0], 0.016, line);
  beam([0.24, 5.69, 0], [0.24, 5.82, 0], 0.24, gold);
  for (let j = 0; j < 6; j++) {
    const y = 1.52 + j * 0.72;
    beam([0.24, y, 0], [0.24, y + 0.07, 0], 0.102, gold);
  }
  const scarlet = sailcloth(true),
    ivory = sailcloth(false);
  beam([0.24, 5.4, 0], [-1.93, 5.08, 0], 0.044);
  beam([0.24, 1.43, 0], [-2.87, 1.15, 0.38], 0.052);
  const canvasSail = skin(96, 42, scarlet, (u, v) => [
    0.24 - (1 - u) * (3.08 - 0.92 * v) + 0.21 * (1 - u) * Math.sin(v * Math.PI),
    1.43 + v * 3.97 - 0.3 * (1 - u) + 0.13 * Math.sin(u * Math.PI) * (1 - v),
    0.38 * (1 - u) * (1 - v) +
      (0.72 + 0.012 * Math.sin(24 * Math.PI * u)) *
        Math.sin(u * Math.PI) *
        (0.6 + 0.4 * Math.sin(v * Math.PI)),
  ]);
  skin(96, 36, ivory, (u, v) => [
    0.35 + (1 - v) * (3.58 * u + 0.06),
    1.32 + 4.45 * v + 0.42 * u * (1 - v),
    ((0.64 + 0.013 * Math.cos(u * 24 * Math.PI)) * Math.sin(Math.PI * u) - 0.1) * (1 - v),
  ]);
  const flag = skin(20, 2, paint(0xf02a17), (u, v) => [
    0.24 - u * 1.58,
    6.31 - 0.39 * (1 - v) * (1 - 0.86 * u),
    0,
  ]);
  const p = flag.attributes.position;
  const sail = canvasSail.attributes.position,
    rest = sail.clone();
  function flutter(t: number) {
    const wind = 0.86 + 0.18 * Math.sin(0.91 * t);
    for (let i = 0; i < sail.count; i++)
      sail.setZ(i, rest.getZ(i) * (wind + 0.035 * Math.sin(t * 4 + rest.getX(i) * 6)));
    sail.needsUpdate = true;
    canvasSail.computeVertexNormals();
    for (let i = 0; i < p.count; i++) p.setZ(i, 0.14 * Math.sin(t * 5 + p.getX(i) * 5) * (0.24 - p.getX(i)));
    p.needsUpdate = true;
  }
  let pigment = 0;
  function dye(id: number) {
    if (id === pigment) return;
    pigment = id;
    const cloth = sailcloth(true, id);
    scarlet.map?.dispose();
    scarlet.map = scarlet.emissiveMap = cloth.map;
    cloth.dispose();
  }
  return { boat, flutter, dye };
}
