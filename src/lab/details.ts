import * as T from 'three';
import { surface } from './surfaces';
import { METRICS } from '../data/portfolioData';

export function deskClock() {
  const map = surface(768, 104, () => {});
  const ctx = map.image.getContext('2d') as CanvasRenderingContext2D;
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  let previous = -1;
  function paint() {
    const now = Date.now(),
      second = Math.floor(now / 1000);
    if (second === previous) return;
    previous = second;
    ctx.fillStyle = '#080e14';
    ctx.fillRect(0, 0, 768, 104);
    ctx.font = 'bold 94px monospace';
    ctx.fillStyle = '#a8faff';
    ctx.shadowColor = '#12c3ff';
    ctx.shadowBlur = 10;
    ctx.textAlign = 'center';
    ctx.fillText(formatter.format(now), 384, 85);
    ctx.shadowBlur = 0;
    for (const side of [-1, 1])
      for (let i = 0; i < 8; i++) {
        const h = 15 + Math.abs(Math.sin(second * 0.55 + i * 0.6)) * 43;
        ctx.fillStyle = i % 3 ? '#58b8d0' : '#ff9a55';
        ctx.fillRect(380 + side * (252 + 15 * i), 52 - h / 2, 8, h);
      }
    map.needsUpdate = true;
  }
  paint();
  return { map, paint };
}

// Only the last two lines change, leaving the examples on screen for readers.
export function shellPrompt() {
  const texture = surface(1120, 138, () => {});
  const ctx = texture.image.getContext('2d') as CanvasRenderingContext2D;
  const steps = [
    ['echo $USER', 'Dasmat13'],
    ['kubectl krew list', 'whystuck   wiretrim'],
    ['echo $MERGED_PRS', String(METRICS.mergedPrs)],
    ['go test ./...', ''],
  ];
  // Commands are examples. No shell or network requests run in the browser.
  let previous = '';
  function paint(t: number) {
    const [command, output] = steps[Math.floor(t / 5) % steps.length];
    const phase = t % 5;
    const value = command.slice(0, Math.floor(phase * 11));
    const cursor = phase < 2.35 && phase % 0.85 < 0.56 ? '▊' : '';
    const result = phase > 2.35 ? output : '';
    const key = value + cursor + result;
    if (previous === key) return;
    previous = key;
    ctx.fillStyle = '#101328';
    ctx.fillRect(0, 0, 1120, 138);
    ctx.font = 'bold 49px monospace';
    ctx.fillStyle = '#63f4cf';
    ctx.fillText('❯ ' + value + cursor, 10, 49);
    ctx.fillStyle = '#ffd19a';
    ctx.fillText(result, 59, 113);
    texture.needsUpdate = true;
  }
  paint(3);
  return { texture, paint };
}

// A sleeping tabby. The head and the end of the tail have separate pivots.
export function tabby() {
  const cat = new T.Group(),
    head = new T.Group(),
    tail = new T.Group();
  const gold = 0xe79849,
    white = 0xffe7c3,
    brown = 0x874321;
  const sphere = new T.SphereGeometry(1, 20, 14);
  const materials = new Map<number, T.MeshPhongMaterial>();
  function part(
    parent: T.Object3D,
    color: number,
    x: number,
    y: number,
    z: number,
    a: number,
    b: number,
    c: number,
    shape: T.BufferGeometry = sphere
  ) {
    if (!materials.has(color)) materials.set(color, new T.MeshPhongMaterial({ color, shininess: 3 }));
    const obj = new T.Mesh(shape, materials.get(color));
    obj.position.set(x, y, z);
    obj.scale.set(a, b, c);
    parent.add(obj);
    return obj;
  }
  function curve(p: T.Object3D, color: number, r: number, points: number[][]) {
    const path = new T.CatmullRomCurve3(points.map(([x, y, z]) => new T.Vector3(x, y, z)));
    return part(p, color, 0, 0, 0, 1, 1, 1, new T.TubeGeometry(path, 18, r, 8, false));
  }
  const body = part(cat, gold, -0.053, 0.153, 0, 0.396, 0.203, 0.223);
  for (let i = 0; i < 4; i++) {
    const x = -0.26 + i * 0.091;
    const height = 0.2 * Math.sqrt(1 - ((x + 0.05) / 0.396) ** 2);
    curve(cat, brown, 0.012, [
      [x, 0.145 + height, -0.049],
      [x + 0.027, 0.158 + height, 0.019],
      [x + 0.049, 0.126 + height, 0.114],
    ]);
  }
  cat.add(head, tail);
  head.position.set(0.241, 0.196, 0.096);
  part(head, gold, 0, 0, 0, 0.172, 0.15, 0.145);
  for (const s of [-1, 1]) {
    const ear = new T.ConeGeometry(1, 1, 4);
    part(head, gold, 0.111 * s, 0.126, 0, 0.083, 0.155, 0.078, ear).rotation.z = -s * 0.32;
    part(head, 0xf19a86, 0.113 * s, 0.126, 0.039, 0.05, 0.093, 0.039, ear).rotation.z = -s * 0.32;
    part(head, white, s * 0.036, -0.041, 0.116, 0.056, 0.041, 0.035);
    curve(head, 0x341f1c, 0.007, [
      [0.028 * s, 0.013, 0.144],
      [0.064 * s, -0.001, 0.138],
      [0.103 * s, 0.018, 0.117],
    ]);
    part(cat, white, 0.216 + 0.069 * s, 0.052, 0.211, 0.077, 0.046, 0.07);
    for (let i = 0; i < 3; i++)
      curve(head, white, 0.002, [
        [0.063 * s, -0.04, 0.144],
        [0.128 * s, -0.03 + i * 0.01, 0.151],
        [0.21 * s, -0.044 + i * 0.026, 0.135],
      ]);
  }
  part(head, 0x703d38, 0, -0.023, 0.157, 0.021, 0.012, 0.014);
  for (let i = -1; i < 2; i++)
    part(head, brown, i * 0.041, 0.102, 0.094, 0.013, 0.046, 0.01).rotation.x = -0.67;
  curve(cat, gold, 0.047, [
    [-0.32, 0.129, 0.01],
    [-0.432, 0.096, 0.127],
    [-0.33, 0.063, 0.23],
    [-0.16, 0.055, 0.255],
  ]);
  tail.position.set(-0.16, 0.055, 0.255);
  part(tail, brown, 0.078, 0, 0, 0.109, 0.047, 0.047);
  part(tail, white, 0.155, 0, 0, 0.065, 0.045, 0.044);
  cat.position.set(0.071, 0.635, 2.909);
  cat.rotation.y = Math.PI;
  return {
    cat,
    update(t: number, affection: number) {
      body.scale.y = 0.203 + Math.sin(t * 2.32) * 0.006;
      head.rotation.x = -0.42 * Math.sin(Math.PI * affection);
      head.rotation.z = -0.12 + 0.017 * Math.sin(t * 2.32);
      tail.rotation.y = 0.33 * Math.sin(6 * t) * Math.max(0, Math.cos(t * 0.875)) ** 8;
    },
  };
}
