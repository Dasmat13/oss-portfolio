import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { artwork } from './screens';
import { stations } from './stations';
import city from './art/city.webp';

export function room(scene: T.Scene) {
  const screens: T.Mesh[] = [],
    leds: T.MeshBasicMaterial[] = [];
  // Eye positions and points of interest, in station order.
  const poses = [
    [0, 1.61, -0.54, 0, 1.5, -2.1],
    [-0.77, 1.52, -0.58, -1.39, 1.51, -1.91],
    [-1.52, 1.62, 0.2, -3.6, 1.8, 0.2],
    [-1.97, 1.65, 1.93, -3.6, 1.85, 1.93],
    [0.48, 1.31, -0.71, 0.87, 1.06, -1.69],
    [0.93, 1.49, -0.23, 1.61, 1.43, -2],
    [1.42, 1.68, 0.56, 3.6, 1.8, 0.56],
    [0, 1.72, 1.29, 0, 1.95, 3.56],
  ];
  const basic = (color: number) => new T.MeshBasicMaterial({ color });
  const ink = 0x141527,
    metal = 0x333748,
    oak = 0x9c5337,
    cream = 0xffddad;
  const mats = new Map<number, T.MeshPhongMaterial>();
  const cube = new T.BoxGeometry(),
    ball = new T.SphereGeometry(1, 20, 12),
    tube = new T.CylinderGeometry(1, 1, 1, 36),
    plane = new T.PlaneGeometry();
  type Finish = number | T.Material;
  function place(
    parent: T.Object3D,
    geo: T.BufferGeometry,
    m: Finish,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number
  ) {
    if (typeof m === 'number' && !mats.has(m))
      mats.set(m, new T.MeshPhongMaterial({ color: m, shininess: 18, specular: 0x141322 }));
    const mesh = new T.Mesh(geo, typeof m === 'number' ? mats.get(m)! : m);
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    parent.add(mesh);
    return mesh;
  }
  function box(
    p: T.Object3D,
    m: Finish,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0
  ) {
    return r
      ? place(p, new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z, 1, 1, 1)
      : place(p, cube, m, x, y, z, w, h, d);
  }
  function cyl(p: T.Object3D, m: Finish, x: number, y: number, z: number, r: number, h: number) {
    return place(p, tube, m, x, y, z, r, h, r);
  }
  function group(x: number, y: number, z: number, a = 0) {
    const p = new T.Group();
    p.position.set(x, y, z);
    p.rotation.y = a;
    scene.add(p);
    return p;
  }
  function light(color: number, i: number, x: number, y: number, z: number, d: number) {
    const l = new T.PointLight(color, i, d, 1.7);
    l.position.set(x, y, z);
    scene.add(l);
    return l;
  }
  function link(mesh: T.Mesh, id: number) {
    mesh.userData.index = id;
    screens.push(mesh);
  }
  function led(p: T.Object3D, id: number, x: number, y: number, z: number) {
    const m = basic(0xff9851);
    leds[id] = m;
    box(p, m, x, y, z, 0.057, 0.009, 0.007);
  }
  function display(id: number, x: number, y: number, z: number, w: number, h: number, a = 0) {
    const p = group(x, y, z, a);
    box(p, ink, 0, 0, 0, w + 0.065, h + 0.075, 0.064, 0.026);
    const m = new T.MeshBasicMaterial({ map: artwork(id) });
    link(place(p, plane, m, 0, 0, 0.033, w, h, 1), id);
    led(p, id, 0, -h / 2 - 0.017, 0.034);
    if (id < 2) {
      box(p, metal, 0, (0.86 - y) / 2, -0.075, 0.085, y - 0.86, 0.088);
      box(p, ink, 0, 0.877 - y, 0, 0.47, 0.035, 0.32, 0.016);
    }
    return p;
  }
  const amber = basic(0xffb060),
    violet = basic(0xad77ff),
    ice = basic(0x62eeff);
  const grain = document.createElement('canvas');
  grain.width = 1024;
  grain.height = 512;
  const ctx = grain.getContext('2d')!;
  ctx.fillStyle = '#9b5436';
  ctx.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 8000; i++) {
    ctx.fillStyle = i % 2 ? '#ffd08513' : '#300c1719';
    ctx.fillRect(Math.random() * 1200 - 200, Math.random() * 512, Math.random() * 340, Math.random() * 2);
  }
  const wood = new T.CanvasTexture(grain);
  wood.colorSpace = T.SRGBColorSpace;
  wood.anisotropy = 4;
  const walnut = new T.MeshPhongMaterial({ map: wood });
  scene.background = new T.Color(0x181634);
  scene.add(new T.HemisphereLight(0xffebff, 0x685192, 1.12));
  light(0xff9847, 3.4, -2.03, 1.62, -1.63, 3.3);
  light(0x9c46ff, 4.5, 1.53, 1.8, -2.74, 3.5);
  light(0x66caff, 0.65, 0, 1.3, -1.88, 1.8);
  light(0xff9970, 5, -2, 2.75, 1.12, 4.6);
  light(0x718fff, 6, 1.94, 2.76, 1.65, 4.6);
  box(scene, ink, 0, 3.65, 0, 7.4, 0.1, 7.4);
  for (let i = 0; i < 24; i++)
    box(scene, i % 2 ? 0x4b3340 : 0x402b39, 0, -0.04, -3.45 + i * 0.3, 7.4, 0.08, 0.295);
  box(scene, 0x24203b, 0, 1.8, 3.7, 7.4, 3.6, 0.15);
  for (const s of [-1, 1]) {
    box(scene, 0x302842, s * 3.7, 1.8, 0, 0.15, 3.6, 7.4);
    box(scene, s < 0 ? amber : violet, s * 3.55, 3.42, 0, 0.035, 0.04, 7.3);
  }
  for (let i = 0; i < 21; i++) box(scene, oak, 3.5 - i * 0.115, 1.8, 3.56, 0.06, 3.6, 0.08);
  const skyline = new T.TextureLoader().load(city);
  skyline.colorSpace = T.SRGBColorSpace;
  place(scene, plane, new T.MeshBasicMaterial({ map: skyline }), 0, 1.52, -6, 12.6, 6.3, 1);
  for (let i = -2; i <= 2; i++) box(scene, ink, i * 1.82, 1.81, -3.52, 0.083, 3.7, 0.12);
  box(scene, ink, 0, 0.4, -3.52, 7.4, 0.8, 0.17);
  box(scene, metal, 0, 0.8, -3.48, 7.4, 0.08, 0.28);
  box(scene, ink, 0, 3.12, -3.52, 7.4, 0.065, 0.12);
  const drops = new Float32Array(600 * 6);
  for (let i = 0; i < drops.length; i += 6) {
    drops[i] = Math.random() * 7.3 - 3.65;
    drops[i + 3] = drops[i] + 0.009;
    drops[i + 1] = Math.random() * 4;
    drops[i + 4] = drops[i + 1] + 0.064;
    drops[i + 2] = drops[i + 5] = -3.64 - Math.random() * 0.5;
  }
  const rain = new T.BufferAttribute(drops, 3);
  scene.add(
    new T.LineSegments(
      new T.BufferGeometry().setAttribute('position', rain),
      new T.LineBasicMaterial({ color: 0xc8dfff, transparent: true, opacity: 0.34 })
    )
  );
  // Workbench
  box(scene, walnut, 0, 0.8, -2.07, 4.86, 0.12, 1.55, 0.04);
  box(scene, violet, 0, 0.896, -2.79, 4.78, 0.025, 0.02);
  for (const x of [-2.14, 2.14]) box(scene, ink, x, 0.37, -2.09, 0.43, 0.74, 1.28);
  display(0, 0, 1.56, -2.22, 1.73, 0.98);
  display(1, -1.417, 1.51, -1.98, 1.02, 1.03, 0.48);
  display(4, 0.84, 1.068, -1.68, 0.166, 0.32, -0.28).rotation.x = -0.25;
  box(scene, ink, 0.84, 0.884, -1.7, 0.21, 0.048, 0.21);
  box(scene, 0x272442, 0, 0.87, -1.658, 1.43, 0.016, 0.615, 0.008);
  box(scene, ink, -0.15, 0.897, -1.646, 0.912, 0.05, 0.348, 0.018);
  const cap = new RoundedBoxGeometry(0.053, 0.036, 0.052, 1, 0.007);
  for (let i = 0; i < 80; i++) {
    if (i >= 69 && i <= 74) continue;
    const space = i === 68;
    place(
      scene,
      cap,
      i === 0 || i === 47 || space ? 0xff6837 : i % 16 < 2 || i % 16 > 13 ? 0x656387 : 0xd5d7eb,
      -0.565 + ((i % 16) + (space ? 3 : 0)) * 0.0555,
      0.93,
      -1.77 + Math.floor(i / 16) * 0.061,
      space ? 7.18 : 1,
      1,
      1
    );
  }
  place(scene, ball, 0xc8d2f2, 0.484, 0.9, -1.637, 0.086, 0.053, 0.136);
  box(scene, ink, 0.484, 0.948, -1.69, 0.012, 0.016, 0.056);
  // PC with three independently driven rotors
  const pc = group(1.59, 1.43, -2.045, -0.44);
  link(box(pc, ink, 0, 0, 0, 0.646, 1.14, 0.925, 0.04), 5);
  const fans: T.Group[] = [];
  for (let i = -1; i <= 1; i++) {
    const hub = new T.Group();
    pc.add(hub);
    hub.position.set(0, i * 0.353, 0.477);
    fans.push(hub);
    for (let j = 0; j < 9; j++) {
      const a = (j * Math.PI * 2) / 9;
      place(hub, ball, 0x644a92, 0.085 * Math.cos(a), 0.085 * Math.sin(a), 0, 0.07, 0.03, 0.012).rotation.z =
        a + 0.46;
    }
    place(hub, new T.TorusGeometry(0.155, 0.009, 8, 50), [ice, violet, ice][i + 1], 0, 0, 0.008, 1, 1, 1);
    place(hub, tube, metal, 0, 0, 0.015, 0.052, 0.032, 0.052).rotation.x = Math.PI / 2;
  }
  led(pc, 5, 0.25, 0.514, 0.47);
  box(pc, violet, -0.325, 0, 0, 0.008, 1.03, 0.014);
  function plant(x: number, y: number, z: number, s: number) {
    const p = group(x, y, z);
    p.scale.setScalar(s);
    cyl(p, cream, 0, 0.115, 0, 0.139, 0.23);
    cyl(p, ink, 0, 0.231, 0, 0.127, 0.005);
    for (let i = 0; i < 17; i++) {
      const a = i * 2.4,
        r = 0.06 + i * 0.008;
      place(
        p,
        ball,
        i % 2 ? 0x29805d : 0x60ae63,
        r * Math.sin(a),
        0.51 - i * 0.009,
        r * Math.cos(a),
        0.054,
        0.245,
        0.04
      ).rotation.set(0.7 * Math.cos(a), 0, -0.78 * Math.sin(a));
    }
  }
  plant(2.16, 0.86, -1.96, 1.22);
  plant(-2.1, 0.86, -2.35, 1.6);
  // Reading light and a cup of coffee
  cyl(scene, ink, -2.13, 0.89, -1.82, 0.18, 0.054);
  cyl(scene, metal, -2.13, 1.28, -1.82, 0.023, 0.8);
  place(scene, new T.CylinderGeometry(0.105, 0.246, 0.314, 32), amber, -2.13, 1.705, -1.82, 1, 1, 1);
  cyl(scene, cream, -0.94, 0.977, -1.65, 0.114, 0.234);
  cyl(scene, 0x35130c, -0.94, 1.095, -1.65, 0.102, 0.005);
  place(scene, new T.TorusGeometry(0.068, 0.019, 10, 24), cream, -1.064, 0.99, -1.65, 1, 1, 1);
  display(2, -3.55, 1.8, 0.2, 2.18, 1.24, Math.PI / 2);
  display(3, -3.55, 1.85, 1.93, 1.06, 0.61, Math.PI / 2);
  display(6, 3.55, 1.8, 0.56, 2.35, 1.33, -Math.PI / 2);
  display(7, 0, 1.95, 3.54, 2.25, 1.275, Math.PI);
  for (const s of [-1, 1]) {
    for (const y of [0.75, 2.74]) {
      box(scene, walnut, s * 3.38, y, 0.6, 0.45, 0.072, 4.3);
      box(scene, s < 0 ? amber : ice, s * 3.21, y - 0.04, 0.6, 0.022, 0.025, 4.2);
      for (let i = 0; i < 18; i++) {
        const h = 0.21 + 0.12 * Math.sin(i * 7) ** 2;
        box(
          scene,
          [oak, cream, metal, 0x437882, 0xae5443][i % 5],
          s * 3.39,
          y + 0.037 + h / 2,
          -0.97 + i * 0.063,
          0.21,
          h,
          0.058
        );
      }
      plant(s * 3.33, y + 0.036, 1.72, 1.05);
    }
  }
  box(scene, 0x513966, 0, 0.017, 0.91, 4.7, 0.03, 3.14);
  for (const s of [-1, 1]) box(scene, 0xbc7761, 0, 0.034, 0.91 + s * 1.47, 4.51, 0.004, 0.027);
  box(scene, 0x403251, 0, 0.28, 3.09, 3.18, 0.47, 0.95, 0.1);
  box(scene, 0x665075, 0, 0.74, 3.43, 3.18, 0.78, 0.29, 0.12);
  for (let i = -1; i <= 1; i++) box(scene, 0x76618c, i, 0.526, 2.98, 0.988, 0.206, 0.71, 0.076);
  for (const s of [-1, 1]) {
    box(scene, s === 1 ? oak : 0x34746e, s * 1.12, 0.83, 3.065, 0.58, 0.54, 0.22, 0.088).rotation.z =
      0.22 * s;
    plant(s * 2.36, 0, 3, 2.65);
  }
  // Contact shadows and diffusion on the glass and polished desk.
  const mask = document.createElement('canvas');
  mask.width = mask.height = 128;
  const brush = mask.getContext('2d')!,
    gradient = brush.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'white');
  gradient.addColorStop(0.46, '#ffffff88');
  gradient.addColorStop(1, '#ffffff00');
  brush.fillStyle = gradient;
  brush.fillRect(0, 0, 128, 128);
  const soft = new T.CanvasTexture(mask);
  const shadow = new T.MeshBasicMaterial({
    map: soft,
    color: 0x080311,
    transparent: true,
    depthWrite: false,
    opacity: 0.92,
  });
  for (const [x, z, w, d] of [
    [0, -2.22, 1.9, 0.96],
    [1.57, -2, 1.55, 1.43],
    [-1.42, -1.98, 1.3, 1],
    [-2.12, -1.82, 0.62, 0.55],
    [-0.94, -1.65, 0.48, 0.39],
    [0.84, -1.68, 0.39, 0.42],
    [2.16, -1.96, 0.54, 0.56],
  ]) {
    place(scene, plane, shadow, x, 0.862, z, w, d, 1).rotation.x = -Math.PI / 2;
  }
  place(scene, plane, shadow, 0, 0.009, -2.18, 6.49, 3.28, 1).rotation.x = -Math.PI / 2;
  const haze = (color: number, opacity: number) =>
    new T.MeshBasicMaterial({
      map: soft,
      color,
      transparent: true,
      depthWrite: false,
      opacity,
      blending: T.AdditiveBlending,
    });
  const lamp = haze(0xff8935, 0.45);
  place(scene, plane, lamp, -2.13, 1.71, -1.5, 1.55, 1.6, 1);
  for (let i = -1; i <= 1; i++)
    place(pc, plane, haze(i === 0 ? 0x9a53ff : 0x35caff, 0.39), 0, i * 0.353, 0.52, 0.57, 0.58, 1);
  const wisps = [] as T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>[];
  for (let i = 0; i < 3; i++) {
    const material = haze(0xfff8e7, 0.15);
    wisps.push(
      place(scene, plane, material, -0.94, 1.25, -1.65, 0.051, 0.234, 1) as T.Mesh<
        T.BufferGeometry,
        T.MeshBasicMaterial
      >
    );
  }
  // Batch repeated geometry while keeping clickable and animated meshes separate.
  const batches = new Map<string, T.Mesh[]>();
  scene.updateMatrixWorld();
  scene.traverse((o) => {
    if (!(o instanceof T.Mesh) || o.userData.index !== undefined || fans.some((f) => f === o.parent)) return;
    const key = o.geometry.uuid + o.material.uuid;
    if (!batches.has(key)) batches.set(key, []);
    batches.get(key)!.push(o);
  });
  for (const list of batches.values()) {
    if (list.length < 2) continue;
    const batch = new T.InstancedMesh(list[0].geometry, list[0].material, list.length);
    list.forEach((o, i) => {
      batch.setMatrixAt(i, o.matrixWorld);
      o.removeFromParent();
    });
    scene.add(batch);
  }
  let last = 0;
  return {
    screens,
    poses,
    mark(visited: Set<string>) {
      leds.forEach((m, i) => m.color.set(visited.has(stations[i].id) ? 0x52ffbb : 0xff9851));
    },
    update(t: number) {
      wisps.forEach((w, i) => {
        const u = (t * 0.57 + i / 3) % 1;
        w.position.set(-0.94 + 0.038 * Math.sin(5 * u + i), 1.155 + u * 0.29, -1.65);
        w.material.opacity = 0.23 * Math.sin(u * Math.PI);
        w.rotation.z = 0.24 * Math.cos(6 * u + i);
      });
      fans.forEach((fan, i) => (fan.rotation.z = t * (4 + i)));
      for (let i = 1; i < drops.length; i += 6) {
        drops[i] = (drops[i] + 4 - (t - last) * (1.8 + (i % 7) * 0.22)) % 4;
        drops[i + 3] = drops[i] + 0.064;
      }
      rain.needsUpdate = true;
      last = t;
    },
    dispose() {
      scene.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.LineSegments) {
          if (o instanceof T.InstancedMesh) o.dispose();
          o.geometry.dispose();
          o.material.map?.dispose();
          o.material.dispose();
        }
      });
    },
  };
}
