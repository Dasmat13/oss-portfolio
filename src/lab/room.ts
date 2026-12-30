import { ensuite, doorway } from './ensuite';
import { constellationPanel, starChart } from './celestial';
import muralUrl from './art/one-piece.webp';
import { latte, deskPrint, keyLight, padScreen } from './workbench';
import type { Action } from './Desktop';
import { studioFinish } from './studioFinish';
import { surface as grain } from './patina';
import { stack } from './stack';
import { tokens } from './studio';
import nebula from './art/nebula.webp';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { artwork } from './screens';
import { stations } from './stations';
import { badge, bookshelf, print, skylineDesktop } from './studio';
import morning from './art/morning.webp';
import { deskClock, shellPrompt, tabby } from './details';
import woodUrl from './art/walnut.webp';
import { surface, keyLabels, condensation, fanMesh, note, textile } from './surfaces';
import city from './art/city.webp';

export function room(scene: T.Scene, reduced: boolean) {
  const screens: T.Mesh[] = [],
    leds: T.MeshBasicMaterial[] = [];
  // Eye positions and points of interest, in station order.
  const poses = [
    [0, 1.61, -0.54, 0, 1.5, -2.1],
    [-0.77, 1.52, -0.58, -1.39, 1.51, -1.91],
    [-1.12, 1.61, 0.2, -3.6, 1.71, 0.2],
    [-1.97, 1.65, 1.93, -3.6, 1.85, 1.93],
    [0.48, 1.31, -0.71, 0.87, 1.06, -1.69],
    [0.93, 1.49, -0.23, 1.61, 1.43, -2],
    [1.05, 1.53, 0.56, 3.6, 1.66, 0.56],
    [0, 1.52, 0.55, 0, 1.53, 3.56],
  ];
  const basic = (color: number) => new T.MeshBasicMaterial({ color });
  const ink = 0x141527,
    metal = 0x333748,
    oak = 0x9c5337,
    cream = 0xffddad;
  const plaster = grain('slate');
  plaster.repeat.set(3, 2);
  const machining = surface(256, 256, (ctx) => {
    for (let y = 0; y < 256; y++) {
      const value = 190 + Math.round(37 * Math.sin(y * 3.13) + 24 * Math.cos(y * 1.73));
      ctx.fillStyle = 'rgb(' + [value, value, value].join(',') + ')';
      ctx.fillRect(0, y, 256, 1);
    }
  });
  machining.colorSpace = T.NoColorSpace;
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
    if (typeof m === 'number' && !mats.has(m)) {
      const finish = new T.MeshPhongMaterial({ color: m, shininess: 18, specular: 0x141322 });
      if (m === metal || m === ink) {
        finish.bumpMap = machining;
        finish.bumpScale = 0.00036;
        finish.shininess = m === metal ? 72 : 38;
        finish.specular.set(m === metal ? 0x657083 : 0x23243a);
      } else if (m === 0x24203b || m === 0x302842) {
        finish.bumpMap = plaster;
        finish.bumpScale = 0.007;
        finish.shininess = 3;
      }
      mats.set(m, finish);
    }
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
  // A dim, view-dependent coating above the display glass. Keep the
  // actual screen as the only hit target and preserve its original map.
  const coating = new T.MeshPhongMaterial({
    color: 0x101328,
    specular: 0xadbfff,
    shininess: 76,
    transparent: true,
    opacity: 0.075,
    depthWrite: false,
    blending: T.AdditiveBlending,
  });
  let phone: T.MeshBasicMaterial | undefined;
  function display(id: number, x: number, y: number, z: number, w: number, h: number, a = 0) {
    const p = group(x, y, z, a);
    if (id === 4) box(p, ink, 0, 0, 0, w + 0.02, h + 0.026, 0.063, 0.014);
    else box(p, id === 2 ? walnut : id === 3 ? trim : ink, 0, 0, 0, w + 0.065, h + 0.075, 0.064, 0.026);
    if (id === 2) {
      for (let j = -1; j <= 1; j++) {
        const x = 0.69 * j - 0.02;
        place(p, ball, 0xa13b24, x, 0.293, 0.046, 0.021, 0.021, 0.015);
        place(p, tube, metal, x, 0.293, 0.04, 0.006, 0.019, 0.006).rotation.x = Math.PI / 2;
      }
      box(p, walnut, 0, -0.656, 0.05, w + 0.1, 0.037, 0.13);
      for (let i = 0; i < 3; i++)
        place(
          p,
          tube,
          [cream, 0xaa3332, ink][i],
          -0.793 + i * 0.225,
          -0.618,
          0.07,
          0.014,
          0.197,
          0.014
        ).rotation.z = Math.PI / 2;
    }
    const map = id === 7 ? new T.TextureLoader().load(muralUrl) : artwork(id);
    if (id === 7) {
      map.colorSpace = T.SRGBColorSpace;
      map.anisotropy = 4;
      box(p, walnut, 0, 0, -0.009, w + 0.115, h + 0.125, 0.068, 0.012);
    }
    const m = new T.MeshBasicMaterial({ map });
    if (id === 4) phone = m;
    link(place(p, plane, m, 0, 0, 0.033, w, h, 1), id);
    led(p, id, 0, -h / 2 - (id === 4 ? 0.006 : 0.017), 0.034);
    if (id < 2 || id === 4) {
      place(p, plane, coating, 0, 0, 0.0346, w, h, 1);
    }
    if (id < 2) {
      box(p, metal, 0, -h / 2 - 0.032, 0.031, w + 0.024, 0.005, 0.004);
      for (let j = 0; j < 4; j++)
        box(p, metal, w / 2 - 0.041 - j * 0.032, -h / 2 - 0.039, 0.001, 0.02, 0.006, 0.014);
      box(p, metal, 0, (0.86 - y) / 2, -0.075, 0.085, y - 0.86, 0.088);
      box(p, ink, 0, 0.877 - y, 0, 0.47, 0.035, 0.32, 0.016);
    }
    return p;
  }
  const amber = basic(0xffb060),
    violet = basic(0xad77ff),
    ice = basic(0x62eeff);
  const wood = new T.TextureLoader().load(woodUrl);
  wood.colorSpace = T.SRGBColorSpace;
  wood.anisotropy = 4;
  const walnut = new T.MeshPhongMaterial({
    map: wood,
    bumpMap: wood,
    bumpScale: 0.006,
    shininess: 35,
    specular: 0x292020,
  });
  scene.background = new T.Color(0x181634);
  const ambient = new T.HemisphereLight(0xf2eaff, 0x524069, 0.66);
  scene.add(ambient);
  const reading = light(0xffab58, 3.85, -2.03, 1.62, -1.63, 3.3);
  light(0x9c46ff, 4.5, 1.53, 1.8, -2.74, 3.5);
  light(0x8cdcff, 0.86, 0, 1.3, -1.88, 1.8);
  light(0xff9970, 5, -2, 2.75, 1.12, 4.6);
  light(0x718fff, 6, 1.94, 2.76, 1.65, 4.6);
  // The window casts one static shadow map. Moving fans stay inside the case.
  const skyLight = new T.DirectionalLight(0x91b8ff, 1.52);
  skyLight.position.set(2.4, 5, -4.9);
  skyLight.castShadow = true;
  Object.assign(skyLight.shadow.camera, { left: -4, right: 4, bottom: -4, top: 4, near: 0.1, far: 14 });
  skyLight.shadow.mapSize.set(1536, 1536);
  skyLight.shadow.normalBias = 0.003;
  skyLight.shadow.bias = -0.00022;
  skyLight.shadow.autoUpdate = false;
  skyLight.shadow.needsUpdate = true;
  scene.add(skyLight);
  light(0x734fff, 1.65, 1.28, 1.27, -1.56, 1.65);
  light(0x467dff, 1.55, 0, 0.54, -2.08, 2.85);
  box(scene, ink, 0, 3.65, 0, 7.4, 0.1, 7.4);
  // Use different cuts of the same walnut so adjacent boards don't tile.
  const boards = Array.from({ length: 6 }, (_, i) => {
    const cut = wood.clone();
    cut.wrapS = T.RepeatWrapping;
    cut.repeat.set(2.45, 0.139);
    cut.offset.set((i * 0.43) % 1, i * 0.15);
    return new T.MeshPhongMaterial({
      map: cut,
      bumpMap: cut,
      bumpScale: 0.003,
      color: i % 2 ? 0x997888 : 0x856776,
      specular: 0x352d3e,
      shininess: 46,
    });
  });
  for (let i = 0; i < 24; i++)
    box(scene, boards[i % boards.length], 0, -0.04, -3.45 + i * 0.3, 7.4, 0.08, 0.295);
  const left = doorway - 0.66,
    right = doorway + 0.66;
  box(scene, 0x24203b, (-3.7 + left) / 2, 1.8, 3.7, 3.7 + left, 3.6, 0.15);
  box(scene, 0x24203b, (3.7 + right) / 2, 1.8, 3.7, 3.7 - right, 3.6, 0.15);
  box(scene, 0x24203b, doorway, 3.14, 3.7, 1.32, 0.92, 0.15);
  for (const s of [-1, 1]) {
    box(scene, 0x302842, s * 3.7, 1.8, 0, 0.15, 3.6, 7.4);
    box(scene, s < 0 ? amber : violet, s * 3.55, 3.42, 0, 0.035, 0.04, 7.3);
  }

  let daylight = false,
    sun = 0;
  const dawn = new T.TextureLoader().load(morning);
  dawn.colorSpace = T.SRGBColorSpace;
  const dawnMaterial = new T.MeshBasicMaterial({
    map: dawn,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const sunrise = place(scene, plane, dawnMaterial, 0.75, 1.37, -5.994, 13.6, 6.8, 1);
  sunrise.renderOrder = -3;
  sunrise.visible = false;
  const skyline = new T.TextureLoader().load(city);
  skyline.colorSpace = T.SRGBColorSpace;
  const nightView = place(
    scene,
    plane,
    new T.MeshBasicMaterial({ map: skyline }),
    0.75,
    1.37,
    -6,
    13.6,
    6.8,
    1
  );
  // A wide, uninterrupted central pane spans the workbench.
  for (const x of [-3.59, -1.93, 1.93, 3.59]) {
    box(scene, ink, x, 1.8, -3.52, 0.056, 3.6, 0.12);
    box(scene, metal, x + 0.026, 1.8, -3.45, 0.009, 3.6, 0.018);
  }
  box(scene, ink, 0, 0.09, -3.52, 7.4, 0.18, 0.17);
  box(scene, walnut, 0, 0.19, -3.48, 7.4, 0.044, 0.28);
  box(scene, metal, 0, 3.53, -3.52, 7.4, 0.1, 0.12);
  const glassDrops = place(
    scene,
    plane,
    new T.MeshBasicMaterial({ map: condensation(), transparent: true, opacity: 0.66, depthWrite: false }),
    0,
    1.85,
    -3.6,
    7.35,
    3.34,
    1
  );

  const drops = new Float32Array(600 * 6);
  for (let i = 0; i < drops.length; i += 6) {
    drops[i] = Math.random() * 7.3 - 3.65;
    drops[i + 3] = drops[i] + 0.009;
    drops[i + 1] = Math.random() * 4;
    drops[i + 4] = drops[i + 1] + 0.064;
    drops[i + 2] = drops[i + 5] = -3.64 - Math.random() * 0.5;
  }
  const rain = new T.BufferAttribute(drops, 3);
  const lines = new T.LineSegments(
    new T.BufferGeometry().setAttribute('position', rain),
    new T.LineBasicMaterial({ color: 0xc8dfff, transparent: true, opacity: 0.34 })
  );
  scene.add(lines);
  // Workbench
  box(scene, walnut, 0, 0.8, -2.07, 4.86, 0.12, 1.55, 0.04);
  box(scene, violet, 0, 0.896, -2.79, 4.78, 0.025, 0.02);
  for (const x of [-2.14, 2.14]) box(scene, ink, x, 0.37, -2.09, 0.43, 0.74, 1.28);
  function wire(parent: T.Object3D, points: [number, number, number][], r = 0.008, m: Finish = 0x11121a) {
    const line = new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v)));
    return place(parent, new T.TubeGeometry(line, 40, r, 7, false), m, 0, 0, 0, 1, 1, 1);
  }
  const alloy = new T.MeshPhongMaterial({ color: 0x403f49, specular: 0xabacbb, shininess: 55 });
  const trim = new T.MeshPhongMaterial({ color: 0xc18945, specular: 0xffdda0, shininess: 62 });
  wire(scene, [
    [-0.48, 0.91, -1.804],
    [-0.45, 0.889, -1.93],
    [-0.29, 0.877, -2.08],
    [-0.49, 0.878, -2.44],
    [-0.03, 1.09, -2.31],
  ]);
  wire(scene, [
    [0.49, 0.907, -1.74],
    [0.45, 0.9, -1.93],
    [0.31, 0.874, -2.11],
    [0.67, 0.878, -2.38],
    [1.4, 1.02, -2.5],
  ]);
  wire(scene, [
    [-1.31, 1.18, -2.14],
    [-1.23, 0.88, -2.28],
    [-0.83, 0.872, -2.37],
    [-0.45, 0.875, -2.83],
    [-0.36, 0.57, -2.94],
  ]);
  // Slatted walnut soffits, inset light channels and a compass above the desk.
  const cove = basic(0xffd69f);
  const downlight = basic(0xffedc5);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 15; j++) {
      const x = side * (1.54 + j * 0.139);
      box(scene, walnut, x, 3.545, 0, 0.109, 0.098, 7.04);
    }
    for (const x of [1.42, 3.31]) {
      box(scene, metal, side * x, 3.51, 0, 0.083, 0.068, 6.98);
      box(scene, cove, side * x, 3.474, 0, 0.034, 0.009, 6.94);
    }
    for (const z of [-2.82, -0.97, 0.97, 2.82]) {
      const x = side * 2.374;
      cyl(scene, ink, x, 3.48, z, 0.152, 0.052);
      cyl(scene, trim, x, 3.451, z, 0.133, 0.01);
      cyl(scene, downlight, x, 3.443, z, 0.102, 0.009);
    }
    for (const z of [-3.36, 3.36]) {
      box(scene, trim, side * 0.708, 3.549, z, 1.416, 0.015, 0.028);
    }
  }
  place(scene, plane, constellationPanel(), 0, 3.589, 1.69, 2.8, 3.32, 1).rotation.x = Math.PI / 2;
  const chartZ = -1.36;
  cyl(scene, metal, 0, 3.566, chartZ, 1.23, 0.066);
  const chart = place(scene, new T.CircleGeometry(1.16, 96), starChart(), 0, 3.529, chartZ, 1, 1, 1);
  chart.rotation.x = Math.PI / 2;
  for (const radius of [1.17, 1.21, 1.28]) {
    const ring = new T.TorusGeometry(radius, radius === 1.21 ? 0.014 : 0.009, 8, 112);
    place(scene, ring, radius === 1.21 ? cove : trim, 0, 3.522, chartZ, 1, 1, 1).rotation.x = Math.PI / 2;
  }
  cyl(scene, trim, 0, 3.511, chartZ, 0.092, 0.04);
  cyl(scene, downlight, 0, 3.488, chartZ, 0.068, 0.012);
  // Brass edging and recessed pulls along the cabinet fronts.
  box(scene, trim, 0, 0.797, -1.293, 4.763, 0.008, 0.005);
  for (const side of [-1, 1]) {
    const x = side * 2.14;
    for (let i = 0; i < 3; i++) {
      const y = 0.15 + i * 0.231;
      box(scene, walnut, x, y, -1.433, 0.406, 0.219, 0.036, 0.008);
      box(scene, ink, x, y + 0.045, -1.413, 0.194, 0.033, 0.006);
      box(scene, trim, x, y + 0.057, -1.403, 0.182, 0.009, 0.023);
    }
  }
  // Low-profile soundbar, camera, indicator and a handwritten reminder.
  box(scene, ink, 0, 0.957, -1.995, 0.98, 0.112, 0.121, 0.031);
  const grille = fanMesh();
  place(scene, plane, grille, 0, 0.957, -1.932, 0.94, 0.092, 1);
  const clock = deskClock();
  const timePanel = place(
    scene,
    plane,
    new T.MeshBasicMaterial({ map: clock.map }),
    0,
    0.956,
    -1.928,
    0.554,
    0.085,
    1
  );
  link(timePanel, -4);
  for (const sign of [-1, 1]) {
    place(scene, tube, alloy, sign * 0.398, 0.957, -1.927, 0.033, 0.019, 0.033).rotation.x = Math.PI / 2;
    place(scene, new T.TorusGeometry(0.024, 0.002, 6, 24), ice, sign * 0.398, 0.957, -1.915, 1, 1, 1);
  }
  box(scene, ink, 0, 2.109, -2.207, 0.214, 0.069, 0.077, 0.026);
  box(scene, metal, 0, 2.076, -2.225, 0.087, 0.041, 0.064, 0.007);
  for (const [r, z, m] of [
    [0.031, -2.162, alloy],
    [0.025, -2.156, ink],
    [0.015, -2.15, 0x344674],
  ] as const)
    place(scene, tube, m, 0, 2.109, z, r, 0.014, r).rotation.x = Math.PI / 2;
  box(scene, ice, 0.075, 2.109, -2.166, 0.007, 0.007, 0.004);
  const reminder = place(
    scene,
    plane,
    new T.MeshPhongMaterial({ map: note(), side: T.DoubleSide }),
    -0.721,
    1.027,
    -2.144,
    0.193,
    0.186,
    1
  );
  reminder.rotation.set(-0.13, 0, 0.102);
  display(0, 0, 1.56, -2.22, 1.73, 0.98);
  const terminal = display(1, -1.417, 1.51, -1.98, 1.02, 1.03, 0.48);
  const prompt = shellPrompt();
  place(terminal, plane, new T.MeshBasicMaterial({ map: prompt.texture }), 0, -0.44, 0.034, 0.966, 0.132, 1);

  display(4, 0.84, 1.068, -1.68, 0.166, 0.32, -0.28).rotation.x = -0.25;
  box(scene, ink, 0.84, 0.884, -1.7, 0.21, 0.048, 0.21);
  box(scene, textile('#191925'), 0, 0.87, -1.658, 1.43, 0.016, 0.615, 0.008);
  box(scene, ink, -0.15, 0.897, -1.646, 0.912, 0.05, 0.348, 0.018);
  const backlight = keyLight();
  place(scene, plane, backlight, -0.15, 0.923, -1.646, 0.893, 0.324, 1).rotation.x = -Math.PI / 2;
  place(
    scene,
    plane,
    new T.MeshBasicMaterial({ map: deskPrint(), transparent: true, depthWrite: false }),
    0,
    0.8782,
    -1.658,
    1.42,
    0.608,
    1
  ).rotation.x = -Math.PI / 2;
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
  place(
    scene,
    plane,
    new T.MeshBasicMaterial({ map: keyLabels(), transparent: true, depthWrite: false }),
    -0.14875,
    0.9485,
    -1.648,
    0.888,
    0.305,
    1
  ).rotation.x = -Math.PI / 2;
  box(scene, alloy, -0.15, 0.884, -1.646, 0.92, 0.019, 0.353, 0.009);
  box(scene, backlight, -0.15, 0.896, -1.469, 0.859, 0.004, 0.002);
  for (const side of [-1, 1]) box(scene, 0x595669, 0, 0.879, -1.658 + side * 0.295, 1.382, 0.001, 0.002);
  place(scene, ball, ink, 0.484, 0.89, -1.637, 0.089, 0.036, 0.139);
  place(scene, ball, 0xc8d2f2, 0.484, 0.9, -1.637, 0.086, 0.053, 0.136);
  box(scene, ink, 0.484, 0.948, -1.69, 0.012, 0.016, 0.056);
  wire(
    scene,
    [
      [0.484, 0.92, -1.76],
      [0.484, 0.95, -1.69],
      [0.484, 0.953, -1.635],
    ],
    0.002
  );
  for (let i = 0; i < 8; i++) box(scene, alloy, 0.484, 0.956, -1.713 + i * 0.006, 0.013, 0.002, 0.002);
  for (let i = 0; i < 2; i++) box(scene, ink, 0.4, 0.907, -1.68 + i * 0.052, 0.008, 0.012, 0.046, 0.003);
  wire(
    scene,
    [
      [0.484, 0.903, -1.764],
      [0.442, 0.885, -1.846],
      [0.34, 0.89, -1.98],
      [0.38, 0.88, -2.37],
    ],
    0.005
  );
  // Closed engineering notebook, bound pages, elastic and a brass pen.
  const journal = group(-1.56, 0.863, -1.545, -0.16);
  box(journal, 0x142625, 0, 0.028, 0, 0.444, 0.055, 0.332, 0.012);
  box(journal, cream, 0, 0.027, 0, 0.439, 0.034, 0.331, 0.008);
  box(journal, 0x10141a, 0.158, 0.057, 0, 0.022, 0.004, 0.332);
  const cover = surface(512, 384, (c) => {
    c.strokeStyle = c.fillStyle = '#e6bc76';
    c.lineWidth = 3;
    c.strokeRect(33, 37, 297, 156);
    c.font = 'bold 40px monospace';
    c.fillText('FIELD NOTES', 51, 110);
    c.font = '22px monospace';
    c.fillText('DH  /  K8S', 54, 161);
  });
  place(
    journal,
    plane,
    new T.MeshBasicMaterial({ map: cover, transparent: true }),
    0,
    0.056,
    0,
    0.44,
    0.33,
    1
  ).rotation.x = -Math.PI / 2;
  wire(
    journal,
    [
      [-0.185, 0.071, 0.047],
      [0.116, 0.071, 0.136],
    ],
    0.011,
    trim
  );
  wire(
    journal,
    [
      [0.061, 0.081, 0.121],
      [0.112, 0.081, 0.136],
    ],
    0.004,
    ink
  );
  // PC with three independently driven rotors
  const pc = group(1.58, 1.455, -2.17, -0.076);
  const environment = new T.TextureLoader().load(city);
  environment.colorSpace = T.SRGBColorSpace;
  environment.mapping = T.EquirectangularReflectionMapping;
  const glass = new T.MeshPhongMaterial({
    envMap: environment,
    reflectivity: 0.31,
    color: 0x8facf9,
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
    specular: 0xb7dcff,
    shininess: 72,
  });
  link(box(pc, glass, 0, 0, 0, 0.646, 1.14, 0.925, 0.018), 5);
  box(pc, ink, 0, 0, 0.425, 0.635, 1.114, 0.066, 0.021);
  box(pc, ink, 0.279, 0, 0, 0.075, 1.1, 0.87);
  box(pc, ink, 0, -0.44, 0, 0.632, 0.254, 0.9, 0.014);
  for (const s of [-1, 1]) {
    box(pc, metal, 0, 0.552 * s, 0, 0.651, 0.041, 0.927, 0.011);
    box(pc, ink, -0.31, 0, 0.438 * s, 0.032, 1.117, 0.04);
    for (const k of [-1, 1]) {
      cyl(pc, ink, 0.259 * s, -0.58, 0.348 * k, 0.04, 0.03);
      place(pc, tube, alloy, 0.268 * s, 0.501 * k, 0.466, 0.013, 0.02, 0.013).rotation.x = Math.PI / 2;
    }
  }
  // A model ship sits on two brass cradles above the PC.
  box(pc, walnut, 0, 0.592, 0.07, 0.584, 0.038, 0.244, 0.009);
  box(pc, trim, 0, 0.613, 0.07, 0.568, 0.005, 0.233);
  for (const x of [-0.15, 0.11]) {
    box(pc, trim, x, 0.636, 0.07, 0.026, 0.043, 0.099, 0.004);
  }
  // GPU, heatsink fins, paired memory, light pipes and braided cooling hoses
  box(pc, alloy, -0.024, -0.128, -0.057, 0.528, 0.16, 0.737, 0.015);
  for (let j = 0; j < 36; j++) box(pc, ink, -0.291, -0.138, 0.264 - j * 0.018, 0.009, 0.087, 0.01);
  box(pc, ice, -0.293, -0.078, -0.056, 0.011, 0.009, 0.65);
  for (const s of [-1, 1]) {
    box(pc, ink, 0.134, 0.25, 0.217 + 0.044 * s, 0.17, 0.379, 0.034);
    box(pc, violet, 0.045, 0.25, 0.217 + 0.044 * s, 0.01, 0.334, 0.024);
    wire(
      pc,
      [
        [0.02, 0.27, -0.16],
        [-0.138, 0.22, -0.08 + s * 0.045],
        [-0.167, 0.325, 0.092 + s * 0.055],
        [-0.081, 0.513, 0.165 + s * 0.061],
      ],
      0.019,
      ink
    );
  }
  box(pc, metal, 0.068, 0.236, -0.171, 0.231, 0.268, 0.269, 0.022);
  place(pc, new T.TorusGeometry(0.097, 0.009, 8, 48), ice, -0.055, 0.238, -0.168, 1, 1, 1).rotation.y =
    Math.PI / 2;
  for (let j = 0; j < 6; j++)
    wire(
      pc,
      [
        [-0.16, -0.127, 0.139 + j * 0.016],
        [-0.313, -0.205, 0.115 + j * 0.016],
        [-0.273, -0.347, 0.092 + j * 0.016],
      ],
      0.007,
      j % 2 ? metal : ink
    );
  place(pc, plane, grille, 0, 0, 0.519, 0.602, 1.083, 1);
  for (let i = 0; i < 16; i++) box(pc, ink, 0.023, 0.575, -0.391 + i * 0.033, 0.515, 0.005, 0.016);
  const fans: T.Group[] = [];
  for (let i = -1; i <= 1; i++) {
    const hub = new T.Group();
    pc.add(hub);
    hub.position.set(0, i * 0.353, 0.477);
    fans.push(hub);
    for (let j = 0; j < 9; j++) {
      const a = (j * Math.PI * 2) / 9;
      place(hub, ball, 0x414571, 0.085 * Math.cos(a), 0.085 * Math.sin(a), 0, 0.07, 0.03, 0.012).rotation.z =
        a + 0.46;
    }
    place(hub, new T.TorusGeometry(0.155, 0.009, 8, 50), [ice, violet, ice][i + 1], 0, 0, 0.008, 1, 1, 1);
    place(hub, new T.TorusGeometry(0.125, 0.002, 6, 48), i === 0 ? ice : violet, 0, 0, 0.013, 1, 1, 1);
    place(hub, tube, metal, 0, 0, 0.015, 0.052, 0.032, 0.052).rotation.x = Math.PI / 2;
  }
  led(pc, 5, 0.19, 0.514, 0.47);
  box(pc, ink, 0, 0, -0.441, 0.62, 1.101, 0.026);
  for (let j = 0; j < 12; j++) box(pc, metal, -0.067, 0.073 + j * 0.028, -0.418, 0.354, 0.008, 0.011);
  box(pc, violet, -0.316, 0.52, 0, 0.009, 0.006, 0.793);
  for (let i = 0; i < 3; i++) box(pc, ink, -0.15 + i * 0.097, 0.578, 0.288, 0.061, 0.01, 0.024);
  const leaves: T.PlaneGeometry[] = [];
  function plant(x: number, y: number, z: number, s: number) {
    const p = group(x, y, z);
    p.scale.setScalar(s);
    place(p, new T.CylinderGeometry(0.14, 0.11, 0.23, 28), 0xaaa19a, 0, 0.115, 0, 1, 1, 1);
    cyl(p, 0x241a18, 0, 0.229, 0, 0.136, 0.006);
    for (let i = 0; i < 21; i++) {
      const a = i * 2.4,
        h = 0.28 + 0.28 * (1 - i / 21),
        r = 0.095 + (0.196 * i) / 21;
      if (!leaves[i]) {
        const leaf = new T.PlaneGeometry(1, 1, 4, 12);
        const v = leaf.attributes.position;
        for (let j = 0; j < v.count; j++) {
          const u = v.getY(j) + 0.5,
            x = v.getX(j) * Math.pow(Math.max(0, Math.sin(u * Math.PI)), 0.7);
          v.setXYZ(j, x * 0.103, 0.22 + h * u - (0.28 * u ** 3 * i) / 21 + 0.04 * Math.abs(x), r * u);
        }
        leaf.computeVertexNormals();
        leaves.push(leaf);
      }
      const leaf = leaves[i];
      const m = leafColors[i % 3];
      place(p, leaf, m, 0, 0, 0, 1, 1, 1).rotation.y = a;
    }
  }
  const leafColors = [0x277155, 0x559048, 0x254641].map(
    (color) => new T.MeshPhongMaterial({ color, side: T.DoubleSide, specular: 0x284932 })
  );
  plant(2.16, 0.86, -1.96, 1.22);
  plant(-2.1, 0.86, -2.35, 1.6);
  // Reading light and a cup of coffee
  cyl(scene, ink, -2.13, 0.89, -1.82, 0.18, 0.054);
  cyl(scene, metal, -2.13, 1.28, -1.82, 0.023, 0.8);
  const shade = surface(512, 256, (c) => {
    const grad = c.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#b96831');
    grad.addColorStop(0.65, '#ffcd79');
    grad.addColorStop(1, '#ffecd0');
    c.fillStyle = grad;
    c.fillRect(0, 0, 512, 256);
    c.fillStyle = '#58270542';
    for (let i = 0; i < 512; i += 6) c.fillRect(i, 0, 2, 256);
  });
  const shadeMaterial = new T.MeshBasicMaterial({ map: shade });
  const shadeMesh = place(
    scene,
    new T.CylinderGeometry(0.112, 0.223, 0.312, 64),
    shadeMaterial,
    -2.13,
    1.705,
    -1.82,
    1,
    1,
    1
  );
  cyl(scene, trim, -2.13, 1.548, -1.82, 0.224, 0.01);
  cyl(scene, trim, -2.13, 1.86, -1.82, 0.115, 0.008);
  const mug = new T.MeshPhongMaterial({ color: 0xffebca, specular: 0xfff1d2, shininess: 79 });
  cyl(scene, 0x352421, -0.94, 0.868, -1.65, 0.148, 0.015);
  const silhouette = [
    [0, 0],
    [0.082, 0],
    [0.103, 0.009],
    [0.112, 0.037],
    [0.115, 0.219],
    [0.112, 0.226],
    [0.105, 0.225],
    [0.101, 0.216],
    [0.099, 0.04],
    [0, 0.04],
  ];
  place(
    scene,
    new T.LatheGeometry(
      silhouette.map(([x, y]) => new T.Vector2(x, y)),
      56
    ),
    mug,
    -0.94,
    0.876,
    -1.65,
    1,
    1,
    1
  );
  cyl(scene, 0x35130c, -0.94, 1.08, -1.65, 0.103, 0.005);
  place(scene, new T.TorusGeometry(0.064, 0.016, 14, 36), mug, -1.055, 0.992, -1.65, 1, 1, 1);
  place(
    scene,
    new T.CircleGeometry(0.1, 64),
    new T.MeshBasicMaterial({ map: latte() }),
    -0.94,
    1.083,
    -1.65,
    1,
    1,
    1
  ).rotation.x = -Math.PI / 2;
  const mark = surface(256, 128, (c) => {
    c.fillStyle = '#242945';
    c.font = 'bold 83px monospace';
    c.fillText('</>', 54, 92);
  });
  place(
    scene,
    new T.CylinderGeometry(0.114, 0.113, 0.097, 32, 1, true, -0.42, 1.7),
    new T.MeshBasicMaterial({ map: mark, transparent: true }),
    -0.94,
    0.994,
    -1.65,
    1,
    1,
    1
  );
  display(2, -3.55, 1.8, 0.2, 2.18, 1.24, Math.PI / 2);
  display(3, -3.55, 1.85, 1.93, 1.06, 0.61, Math.PI / 2);
  display(6, 3.55, 1.8, 0.56, 2.35, 1.33, -Math.PI / 2);
  display(7, 0, 1.95, 3.54, 2.25, 1.266, Math.PI);
  for (const s of [-1, 1]) {
    for (const y of [0.75, 2.74]) {
      box(scene, walnut, s * 3.38, y, 0.6, 0.45, 0.072, 4.3);
      box(scene, s < 0 ? amber : ice, s * 3.21, y - 0.04, 0.6, 0.022, 0.025, 4.2);
      for (let i = 0; i < (y > 1 ? 18 : 4); i++) {
        const h = 0.21 + 0.12 * Math.sin(i * 7) ** 2;
        box(
          scene,
          [oak, cream, metal, 0x437882, 0xae5443][i % 5],
          s * 3.39,
          y + 0.037 + h / 2,
          (y > 1 ? -0.97 : -1.436) + i * 0.063,
          0.21,
          h,
          0.058
        );
        for (const offset of [0.03, h - 0.025]) {
          box(
            scene,
            i % 2 ? trim : cream,
            s * 3.283,
            y + 0.037 + offset,
            (y > 1 ? -0.97 : -1.436) + i * 0.063,
            0.005,
            0.006,
            0.053
          );
        }
      }
      plant(s * 3.33, y + 0.036, 1.72, 1.05);
    }
  }
  box(scene, textile('#432e42'), 0, 0.017, 0.91, 4.7, 0.03, 3.14);
  for (const s of [-1, 1]) box(scene, 0xbc7761, 0, 0.034, 0.91 + s * 1.47, 4.51, 0.004, 0.027);
  const upholstery = textile('#524963');
  box(scene, upholstery, 0, 0.28, 3.09, 3.18, 0.47, 0.95, 0.1);
  box(scene, upholstery, 0, 0.74, 3.43, 3.18, 0.78, 0.29, 0.12);
  for (let i = -1; i <= 1; i++) box(scene, upholstery, i, 0.526, 2.98, 0.988, 0.206, 0.71, 0.076);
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
    [1.58, -2.17, 1.55, 1.43],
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
  // Low-voltage lights draped between the window mullions.
  const bulbGlow = haze(0xff9d43, 0.63),
    filament = basic(0xffebaf);
  for (let section = -2; section < 2; section++) {
    const cord: [number, number, number][] = [];
    for (let i = 0; i <= 10; i++) {
      const x = 1.82 * (section + i / 10),
        y = 3.405 - 0.28 * Math.sin((Math.PI * i) / 10);
      cord.push([x, y, -3.375]);
      if (i % 2 === 0) continue;
      cyl(scene, ink, x, y - 0.024, -3.375, 0.019, 0.047);
      place(scene, ball, filament, x, y - 0.074, -3.375, 0.028, 0.041, 0.028);
      place(scene, plane, bulbGlow, x, y - 0.072, -3.334, 0.297, 0.297, 1);
    }
    wire(scene, cord, 0.006);
  }
  // Desktop companion. Its display switches the monitor between two desktops.
  const bot = group(0.594, 1.074, -1.989, -0.23);
  const porcelain = new T.MeshPhongMaterial({ color: 0xe6ddcf, specular: 0xeeeaff, shininess: 83 });
  const eyes = basic(0x57ffff);
  const face = box(bot, porcelain, 0, 0.041, 0, 0.252, 0.171, 0.16, 0.049);
  box(bot, ink, 0, 0.04, 0.054, 0.221, 0.126, 0.076, 0.036);
  wire(
    bot,
    [
      [-0.016, 0.028, 0.094],
      [0, 0.019, 0.094],
      [0.016, 0.028, 0.094],
    ],
    0.003,
    eyes
  );
  for (const side of [-1, 1])
    for (let j = 0; j < 3; j++)
      box(bot, amber, side * (0.068 + 0.007 * j), 0.021, 0.093, 0.003, 0.009, 0.002);
  const pupils: T.Mesh[] = [];
  for (const side of [-1, 1]) {
    pupils.push(box(bot, eyes, side * 0.048, 0.045, 0.094, 0.022, 0.052, 0.009, 0.004));
    place(bot, tube, trim, side * 0.13, 0.037, 0, 0.043, 0.018, 0.043).rotation.z = Math.PI / 2;
    place(bot, ball, porcelain, side * 0.055, -0.106, 0.026, 0.043, 0.024, 0.049);
  }
  cyl(bot, alloy, 0, -0.065, 0, 0.043, 0.055);
  cyl(bot, alloy, 0.072, 0.153, 0, 0.005, 0.063);
  place(bot, ball, eyes, 0.072, 0.19, 0, 0.014, 0.014, 0.014);
  cyl(scene, alloy, 0.594, 0.877, -1.989, 0.127, 0.032);
  cyl(scene, ice, 0.594, 0.895, -1.989, 0.114, 0.004);
  const desktop = screens.find((s) => s.userData.index === 0)!.material as T.MeshBasicMaterial;
  const wallpaper = desktop.map!,
    cityArt = skylineDesktop();
  let alternate = false,
    wet = true,
    lit = true;
  const nightSky = new T.Color(0x91b8ff),
    morningSky = new T.Color(0xffd191);
  const nightBulb = new T.Color(0xffebaf),
    offBulb = new T.Color(0xb49a7e);
  const nightAmbient = new T.Color(0xf2eaff),
    dayAmbient = new T.Color(0xfff4dd);
  function setLight(v: number) {
    sun = v;
    cove.color.set(0xffd69f).multiplyScalar(1 - v * 0.47);
    downlight.color.set(0xffedc5).multiplyScalar(1 - v * 0.32);
    dawnMaterial.opacity = v;
    sunrise.visible = v > 0;
    ambient.intensity = 0.66 + v * 1.43;
    ambient.color.lerpColors(nightAmbient, dayAmbient, v);
    skyLight.color.lerpColors(nightSky, morningSky, v);
    skyLight.intensity = 1.52 + v * 3.45;
    bulbGlow.opacity = 0.63 * (1 - v);
    filament.color.lerpColors(nightBulb, offBulb, v);
    reading.intensity = lit ? 3.85 * (1 - v * 0.89) : 0;
    lamp.opacity = lit ? 0.45 * (1 - v) : 0;
  }
  const switches = [
    {
      label: 'Desk lamp · L',
      toggle() {
        lit = !lit;
        setLight(sun);
        shadeMaterial.color.set(lit ? 0xffffff : 0x392d2d);
      },
    },
    {
      label: 'Rain · R',
      toggle() {
        storm = false;
        wet = !wet;
        lines.visible = wet;
        glassDrops.visible = wet;
      },
    },
    {
      label: 'Switch desktop · B',
      toggle() {
        alternate = !alternate;
        desktop.map = alternate ? cityArt : wallpaper;
        eyes.color.set(alternate ? 0xffab4e : 0x57ffff);
      },
    },
    {
      label: 'Sunrise / night · T',
      toggle() {
        automatic = false;
        storm = false;
        daylight = !daylight;
        wet = !daylight;
        lines.visible = wet;
        glassDrops.visible = wet;
        if (reduced) setLight(Number(daylight));
      },
    },
  ];
  link(shadeMesh, -1);
  link(glassDrops, -2);
  link(face, -3);
  link(journal.children[0] as T.Mesh, 2);
  // A clipped contributor badge and a loop of fabric lanyard.
  const pass = group(-1.253, 0.871, -1.477, -0.32);
  box(pass, ink, 0, 0, 0, 0.136, 0.009, 0.196, 0.004);
  place(pass, plane, badge(), 0, 0.006, 0, 0.128, 0.183, 1).rotation.x = -Math.PI / 2;
  box(pass, alloy, 0, 0.01, -0.101, 0.047, 0.016, 0.026);
  wire(
    pass,
    [
      [0, 0.006, -0.115],
      [-0.027, 0.004, -0.224],
      [-0.09, 0.004, -0.235],
      [-0.081, 0.004, -0.164],
      [0, 0.007, -0.115],
    ],
    0.007,
    0x324291
  );
  link(pass.children[0] as T.Mesh, 7);
  // Art prints and acoustic panels around the reading nook.
  for (const side of [-1, 1]) {
    const frame = group(side * 1.48, 1.946, 3.438, Math.PI);
    box(frame, ink, 0, 0, 0, 0.608, 1.121, 0.068, 0.018);
    place(
      frame,
      plane,
      side < 0 ? print('ROURKELA', '01    /    ODISHA', 1) : print('PUNJAB', '02    /    UNIVERSITY', 2),
      0,
      0,
      0.036,
      0.56,
      1.056,
      1
    );
    box(scene, walnut, side * 1.54, 1.31, 3.404, 0.47, 0.05, 0.225);
    box(scene, amber, side * 1.54, 1.278, 3.374, 0.43, 0.01, 0.011);
    const arm = box(scene, upholstery, side * 1.53, 0.587, 3.061, 0.232, 0.469, 0.943, 0.073);
    arm.rotation.z = side * 0.035;
    for (let i = side < 0 ? 7 : 0; i < 8; i++) {
      box(scene, walnut, side * (2.44 + i * 0.135), 1.804, 3.547, 0.067, 3.57, 0.103);
    }
  }
  for (const side of [-1, 1]) {
    const wash = place(scene, plane, haze(0xff8844, 0.54), side * 1.71, 1.223, 3.595, 1.53, 0.68, 1);
    wash.rotation.y = Math.PI;
    box(scene, trim, side * 1.48, 2.604, 3.371, 0.516, 0.04, 0.093, 0.012);
    box(scene, filament, side * 1.48, 2.581, 3.373, 0.462, 0.009, 0.062);
    place(scene, plane, haze(0xffb055, 0.3), side * 1.48, 2.6, 3.303, 1.069, 0.32, 1).rotation.y = Math.PI;
  }
  place(scene, plane, haze(0x687bff, 0.74), 0, 1.8, 3.601, 4.01, 2.77, 1).rotation.y = Math.PI;
  place(scene, plane, haze(0x26bbff, 0.73), 3.61, 1.614, 0.55, 4.03, 2.59, 1).rotation.y = -Math.PI / 2;
  const bookLabel = bookshelf();
  for (const side of [-1, 1])
    for (const y of [0.75, 2.74]) {
      if (y > 1)
        place(scene, plane, bookLabel, side * 3.279, y + 0.137, -0.435, 1.134, 0.155, 1).rotation.y =
          (-side * Math.PI) / 2;
      for (const z of [-1.19, 0.22]) {
        box(scene, alloy, side * 3.402, y + 0.145, z, 0.233, 0.217, 0.021);
      }
    }
  // A miniature home lab on the pull-request shelf.
  const rack = group(3.377, 0.793, 0.853, -Math.PI / 2);
  box(rack, ink, 0, 0.216, 0, 0.759, 0.432, 0.348, 0.019);
  const signals = [basic(0x3dffb3), basic(0xff9f47), basic(0x73c6ff)];
  for (let i = 0; i < 4; i++) {
    const y = 0.063 + i * 0.102;
    box(rack, metal, 0, y, 0.176, 0.706, 0.092, 0.024);
    for (let j = 0; j < 9; j++) {
      const x = -0.297 + j * 0.054;
      box(rack, ink, x, y, 0.19, 0.043, 0.039, 0.006);
      box(rack, signals[(i + j) % 3], x - 0.011, y + 0.031, 0.19, 0.012, 0.007, 0.005);
    }
    place(rack, plane, grille, 0.231, y, 0.192, 0.187, 0.068, 1);
  }
  for (let i = 0; i < 4; i++) {
    const x = -0.297 + i * 0.108;
    wire(
      rack,
      [
        [x, 0.063, 0.192],
        [x + 0.012, 0.054, 0.278],
        [x + 0.143, 0.197, 0.255],
        [x + 0.054, 0.267, 0.192],
      ],
      0.006,
      [0xff9944, 0x469ad8, 0xd07ad7, 0x47d8a2][i]
    );
  }
  link(rack.children[0] as T.Mesh, 5);
  // A brass reading light and headphones beside the couch.
  cyl(scene, ink, -3.19, 0.042, 2.791, 0.305, 0.084);
  cyl(scene, trim, -3.19, 1.181, 2.791, 0.027, 2.29);
  place(
    scene,
    new T.CylinderGeometry(0.282, 0.396, 0.471, 48),
    new T.MeshBasicMaterial({ map: shade }),
    -3.19,
    2.196,
    2.791,
    1,
    1,
    1
  );
  light(0xffa44f, 2.75, -2.81, 1.86, 2.625, 2.83);
  const phones = group(-3.389, 0.798, 0.789, Math.PI / 2);
  cyl(phones, alloy, 0, 0.021, 0, 0.16, 0.041);
  cyl(phones, trim, 0, 0.228, 0, 0.013, 0.432);
  box(phones, alloy, 0, 0.44, 0, 0.111, 0.025, 0.166, 0.011);
  wire(
    phones,
    [
      [-0.172, 0.218, 0],
      [-0.153, 0.382, 0],
      [0, 0.474, 0],
      [0.153, 0.382, 0],
      [0.172, 0.218, 0],
    ],
    0.026,
    ink
  );
  for (const side of [-1, 1]) {
    place(phones, tube, ink, side * 0.13, 0.196, 0, 0.096, 0.068, 0.096).rotation.z = Math.PI / 2;
    place(phones, tube, trim, side * 0.171, 0.196, 0, 0.083, 0.018, 0.083).rotation.z = Math.PI / 2;
  }
  const poster = group(3.54, 1.861, -1.246, -Math.PI / 2);
  box(poster, ink, 0, 0, 0, 0.757, 1.02, 0.049);
  place(poster, plane, print('NETWORKS', '03    /    KUBESPRAY', 0), 0, 0, 0.026, 0.701, 0.964, 1);
  // Keep moving parts in their own coordinate space.
  const pet = tabby();
  scene.add(pet.cat);
  let affection = 0;
  const heartMap = surface(128, 128, (c) => {
    c.fillStyle = '#ff785e';
    c.beginPath();
    c.moveTo(64, 112);
    c.bezierCurveTo(-57, 29, 42, -9, 64, 39);
    c.bezierCurveTo(86, -9, 185, 29, 64, 112);
    c.fill();
  });
  const heartMaterial = new T.MeshBasicMaterial({
    map: heartMap,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
  });
  const heart = place(scene, plane, heartMaterial, -0.25, 1.19, 2.69, 0.157, 0.157, 1);
  heart.visible = false;
  switches.push({
    label: 'Pet the cat',
    toggle() {
      affection = 1;
    },
  });
  pet.cat.traverse((obj) => {
    if (obj instanceof T.Mesh) link(obj, -5);
  });

  const petShadow = place(scene, plane, shadow, 0.075, 0.633, 2.91, 1.14, 0.69, 1);
  petShadow.rotation.x = -Math.PI / 2;
  // A distant passenger jet banks across the skyline.
  const jet = group(-3.75, 2.92, -4.92);
  const aircraft = basic(0x282b3e);
  place(jet, ball, aircraft, 0, 0, 0, 0.153, 0.014, 0.017);
  const wing = box(jet, aircraft, -0.013, 0, 0, 0.046, 0.007, 0.25);
  wing.rotation.x = 0.38;
  box(jet, aircraft, -0.119, 0.018, 0, 0.034, 0.052, 0.007).rotation.z = 0.38;
  box(jet, aircraft, -0.103, 0, 0, 0.024, 0.005, 0.082).rotation.x = 0.38;
  const beacon = basic(0xff5133);
  place(jet, ball, beacon, -0.121, 0.043, 0, 0.008, 0.008, 0.008);
  place(jet, ball, filament, 0.124, -0.004, 0, 0.009, 0.008, 0.009);
  const trail = place(jet, plane, haze(0xff643a, 0.75), -0.119, 0.045, 0.022, 0.131, 0.131, 1);
  jet.rotation.z = 0.046;
  const motes = new Float32Array(165 * 3);
  for (let i = 0; i < motes.length; i += 3) {
    motes[i] = Math.random() * 4.83 - 2.415;
    motes[i + 1] = Math.random() * 2.4 + 0.68;
    motes[i + 2] = Math.random() * 1.45 - 2.88;
  }
  const dust = new T.Points(
    new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(motes, 3)),
    new T.PointsMaterial({
      map: soft,
      size: 0.017,
      color: 0xffdfa2,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      opacity: 0,
    })
  );
  scene.add(dust);
  // Instant prints hanging from the outside strands.
  for (const side of [-1, 1]) {
    const photo = group(side * 2.81, 2.946, -3.339, side * -0.07);
    photo.rotation.z = side * 0.103;
    box(photo, cream, 0, 0, 0, 0.319, 0.349, 0.008);
    const image = side < 0 ? print('ROURKELA', 'ODISHA', 1) : print('PUNJAB', 'LPU', 2);
    place(photo, plane, image, 0, 0.012, 0.006, 0.295, 0.292, 1);
    box(photo, oak, 0, 0.184, 0.009, 0.035, 0.118, 0.026, 0.004);
    link(photo.children[0] as T.Mesh, side < 0 ? 0 : 3);
  }
  // Objects in the room also work as shortcuts to the desktop applications.
  const interactive: T.Mesh[] = [];
  function object(mesh: T.Mesh, label: string, action: Action) {
    mesh.userData = { ...mesh.userData, label, action };
    interactive.push(mesh);
  }
  object(
    screens.find((m) => m.userData.index === 0)!,
    'DasmatOS',
    'Welcome'
  );
  object(
    screens.find((m) => m.userData.index === 1)!,
    'Terminal',
    'Terminal'
  );
  // A six-key macro pad tilted toward the chair.
  const pad = group(1.36, 0.985, -1.49, -0.17);
  pad.rotation.order = 'YXZ';
  pad.rotation.x = -0.99;
  for (const side of [-1, 1])
    cyl(scene, ink, 1.38 + side * 0.195, 0.932, -1.564 + side * 0.033, 0.022, 0.144);
  box(pad, alloy, 0, 0, 0, 0.53, 0.334, 0.078, 0.024);
  box(pad, ink, 0, 0, 0.032, 0.52, 0.323, 0.03, 0.014);
  for (const x of [-0.237, 0.237])
    for (const y of [-0.137, 0.137]) {
      place(pad, tube, metal, x, y, 0.049, 0.009, 0.006, 0.009).rotation.x = Math.PI / 2;
      box(pad, ink, x, y, 0.053, 0.013, 0.002, 0.001).rotation.z = 0.66;
    }
  for (const [i, [icon, title, color, action]] of (
    [
      ['>_', 'SHELL', '#6ef6cb', 'Terminal'],
      ['K8s', 'CLUSTER', '#74baff', 'Cluster'],
      ['PR', 'GITHUB', '#d69bff', 'GitHub'],
      ['{ }', 'CODE', '#ffb377', 'Projects'],
      ['♫', 'LO-FI', '#ff82ab', 'Record'],
      ['+', 'ARCADE', '#7af4ff', 'Arcade'],
    ] as const
  ).entries()) {
    const x = ((i % 3) - 1) * 0.145,
      y = i < 3 ? 0.072 : -0.072;
    const key = box(pad, metal, x, y, 0.057, 0.136, 0.136, 0.036, 0.012);
    place(
      pad,
      plane,
      new T.MeshBasicMaterial({ map: padScreen(icon, title, color) }),
      x,
      y,
      0.076,
      0.12,
      0.12,
      1
    );
    object(key, action === 'Record' ? 'Play / stop lo-fi' : action, action);
  }
  wire(
    scene,
    [
      [1.26, 1.046, -1.636],
      [1.18, 0.991, -1.707],
      [1.122, 0.873, -1.86],
      [1.13, 0.88, -2.24],
    ],
    0.008
  );
  object(
    screens.find((m) => m.userData.index === 7)!,
    'Set sail · Open source voyage',
    'Voyage'
  );
  object(rack.children[0] as T.Mesh, 'Kubernetes playground', 'Cluster');
  object(pass.children[0] as T.Mesh, 'Passport', 'Passport');
  object(journal.children[0] as T.Mesh, 'Project explorer', 'Projects');
  object(phones.children[0] as T.Mesh, 'Learning shelf', 'Learning');
  const laptop = group(3.345, 0.796, -0.525, -Math.PI / 2);
  const laptopBase = box(laptop, alloy, 0, 0.021, 0, 0.731, 0.038, 0.419, 0.018);
  object(laptopBase, 'Project explorer', 'Projects');
  box(laptop, ink, 0, 0.046, -0.066, 0.624, 0.015, 0.212);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 13; j++)
      box(laptop, metal, -0.28 + j * 0.046, 0.058, -0.14 + i * 0.047, 0.04, 0.009, 0.039);
  box(laptop, metal, 0, 0.043, 0.132, 0.229, 0.008, 0.112);
  box(laptop, ink, 0, 0.254, -0.2, 0.73, 0.443, 0.033, 0.015);
  const laptopMap = skylineDesktop();
  object(
    place(laptop, plane, new T.MeshBasicMaterial({ map: laptopMap }), 0, 0.254, -0.181, 0.701, 0.4, 1),
    'Project explorer',
    'Projects'
  );
  // Polaroid-style instant camera and a stamped travel booklet.
  const cameraProp = group(-3.34, 0.797, -0.81, Math.PI / 2);
  object(box(cameraProp, cream, 0, 0.14, 0, 0.374, 0.275, 0.203, 0.039), 'Save room photo', 'Snapshot');
  for (const [i, r] of [0.105, 0.082, 0.065, 0.038].entries())
    place(
      cameraProp,
      tube,
      [ink, metal, ink, 0x244774][i],
      0,
      0.116,
      0.102 + i * 0.019,
      r,
      0.037,
      r
    ).rotation.x = Math.PI / 2;
  box(cameraProp, ink, -0.112, 0.225, 0.106, 0.084, 0.045, 0.022);
  box(cameraProp, amber, 0.114, 0.209, 0.105, 0.045, 0.045, 0.019);
  cyl(cameraProp, 0xd24a26, 0.115, 0.284, 0, 0.028, 0.02);
  const book = group(-3.33, 0.95, 1.263, Math.PI / 2);
  object(box(book, 0x142349, 0, 0, 0, 0.21, 0.322, 0.063, 0.013), 'Travel log', 'Passport');
  place(
    book,
    plane,
    new T.MeshBasicMaterial({
      map: surface(256, 380, (c) => {
        c.fillStyle = c.strokeStyle = '#fac579';
        c.lineWidth = 4;
        c.font = 'bold 36px Georgia';
        c.fillText('PASSPORT', 23, 80);
        c.beginPath();
        c.arc(128, 191, 56, 0, Math.PI * 2);
        c.stroke();
        c.fillText('DH', 97, 205);
        c.font = '21px monospace';
        c.fillText('ODISHA  /  IN', 44, 332);
      }),
    }),
    0,
    0,
    0.033,
    0.2,
    0.3,
    1
  );
  for (let i = 0; i < 3; i++) {
    const award = group(-3.36, 0.789, 2.087 + i * 0.209, Math.PI / 2);
    for (const item of [
      box(award, ink, 0, 0.04, 0, 0.167, 0.08, 0.168),
      cyl(award, trim, 0, 0.131, 0, 0.023, 0.15),
      place(award, new T.CylinderGeometry(0.086, 0.028, 0.138, 22), trim, 0, 0.253, 0, 1, 1, 1),
    ]) {
      object(item, 'Awards & credentials', 'Badges');
    }
    for (const side of [-1, 1])
      place(award, new T.TorusGeometry(0.039, 0.007, 7, 24), trim, side * 0.066, 0.265, 0, 1, 1, 1);
  }
  // Record player with a rotating spindle and asymmetric label.
  const deck = group(-2.82, 0.763, 1.52, 0.92);
  box(deck, walnut, 0, -0.38, 0, 0.812, 0.752, 0.597, 0.03);
  object(box(deck, alloy, 0, 0.046, 0, 0.799, 0.094, 0.582, 0.018), 'Play / stop lo-fi', 'Record');
  const disc = cyl(deck, ink, -0.06, 0.111, 0, 0.262, 0.028);
  object(disc, 'Play / stop lo-fi', 'Record');
  cyl(deck, 0xd34e34, -0.06, 0.128, 0, 0.097, 0.008);
  const label = place(deck, ball, cream, -0.013, 0.135, 0, 0.014, 0.004, 0.014);
  cyl(deck, trim, -0.06, 0.14, 0, 0.013, 0.032);
  wire(
    deck,
    [
      [0.278, 0.119, -0.211],
      [0.278, 0.173, -0.21],
      [0.231, 0.181, -0.044],
      [0.137, 0.143, 0.048],
    ],
    0.013,
    trim
  );
  for (const r of [0.138, 0.179, 0.221, 0.244])
    place(deck, new T.TorusGeometry(r, 0.002, 4, 48), metal, -0.06, 0.126, 0, 1, 1, 1).rotation.x =
      Math.PI / 2;
  const cabinet = group(2.708, 0, 2.021, -0.96);
  const body = box(cabinet, 0x242144, 0, 0.928, 0, 0.937, 1.852, 0.679, 0.05);
  object(body, 'Packet Catch', 'Arcade');
  box(cabinet, ink, 0, 1.343, 0.35, 0.83, 0.666, 0.048);
  const arcadeMap = surface(512, 384, (c) => {
    c.fillStyle = '#131332';
    c.fillRect(0, 0, 512, 384);
    c.fillStyle = '#5bfafa';
    c.font = 'bold 56px monospace';
    c.fillText('PACKET CATCH', 48, 87);
    for (let j = 0; j < 4; j++) {
      c.fillStyle = j === 2 ? '#ff9054' : '#a65eff';
      c.fillRect(84 + j * 102, 138 + (j % 2) * 45, 40, 40);
    }
    c.fillStyle = 'white';
    c.font = '32px monospace';
    c.fillText('▶ PRESS START', 132, 319);
  });
  object(
    place(cabinet, plane, new T.MeshBasicMaterial({ map: arcadeMap }), 0, 1.346, 0.38, 0.786, 0.589, 1),
    'Packet Catch',
    'Arcade'
  );
  box(cabinet, violet, 0, 1.793, 0.34, 0.864, 0.053, 0.047);
  box(cabinet, ink, 0, 0.958, 0.411, 0.958, 0.083, 0.314);
  cyl(cabinet, metal, -0.22, 1.057, 0.459, 0.017, 0.14);
  place(cabinet, ball, 0xec495f, -0.22, 1.14, 0.459, 0.056, 0.056, 0.056);
  for (let i = 0; i < 3; i++)
    cyl(cabinet, [ice, amber, violet][i], 0.096 + i * 0.109, 1.014, 0.462, 0.038, 0.03);
  for (const side of [-1, 1]) {
    const shelf = box(
      scene,
      new T.MeshBasicMaterial({ visible: false }),
      side * 3.291,
      2.92,
      -0.532,
      0.047,
      0.322,
      1.148
    );
    object(shelf, 'Bookshelf · learning', 'Learning');
  }
  const marks = [
    [-1.056, 2.2, -2.07],
    [-3.302, 2.45, 1.429],
    [3.206, 2.46, -0.712],
    [1.193, 1.022, 3.17],
    [2.62, 2.18, 2.13],
  ].map(([x, y, z], i) => {
    const logo = new Image();
    const tex = surface(192, 192, () => {});
    logo.onload = () => {
      tex.image.getContext('2d')!.drawImage(logo, 0, 0, 192, 192);
      tex.needsUpdate = true;
    };
    logo.src = stack[tokens[i]].src;
    const coin = group(x, y, z);
    place(coin, tube, trim, 0, 0, 0, 0.107, 0.031, 0.107).rotation.x = Math.PI / 2;
    place(coin, tube, cream, 0, 0, 0.018, 0.095, 0.01, 0.095).rotation.x = Math.PI / 2;
    place(
      coin,
      plane,
      new T.MeshBasicMaterial({ map: tex, transparent: true }),
      0,
      0,
      0.032,
      0.149,
      0.149,
      1
    );
    coin.children.forEach((item) => {
      item.userData = { label: 'Collect ' + stack[tokens[i]].name, token: i };
      interactive.push(item as T.Mesh);
    });
    return { coin, y };
  });
  // Window treatment, traffic on a distant overpass and a travelling lightning flash.
  let closed = false,
    slide = 0,
    shadeLevel = 0,
    lights = true;
  const drapes = [-1, 1].map((s) => {
    const geo = new T.PlaneGeometry(0.46, 3.6, 98, 16);
    const curtain = place(scene, geo, textile('#3f3655'), 3.415 * s, 1.794, -3.203, 1, 1, 1);
    return { v: geo.attributes.position, curtain, s };
  });
  const road = box(scene, 0x292e3a, 0, 1.857, -5.12, 12, 0.064, 0.21);
  road.rotation.z = 0.014;
  const traffic = [0, 1].map((i) => {
    const cars = group(0, 0, 0);
    for (let j = 0; j < 14; j++) {
      const x = j * 0.73 + Math.sin(j * 9) * 0.24;
      const car = box(
        cars,
        i ? filament : basic(0xfc5a36),
        x,
        1.904 + i * 0.024 + x * 0.014,
        -5.04,
        0.066,
        0.013,
        0.014
      );
      car.rotation.z = 0.014;
    }
    return cars;
  });
  const lightning = light(0x98d8ff, 0, 0, 2.8, -2.97, 6);
  const bolt = wire(
    scene,
    [
      [2.13, 4, -4.76],
      [2.28, 3.36, -4.76],
      [2.06, 3.12, -4.76],
      [2.21, 3.15, -4.76],
      [1.916, 2.698, -4.76],
      [2.02, 2.71, -4.76],
      [1.83, 2.376, -4.76],
    ],
    0.012,
    basic(0xe2fcff)
  );
  bolt.visible = false;
  let storm = false,
    automatic = true,
    playing = false,
    theme = 0;
  const aurora = new T.TextureLoader().load(nebula);
  aurora.colorSpace = T.SRGBColorSpace;
  const cityMaterial = nightView.material as T.MeshBasicMaterial;
  function cycle() {
    const hour = (Date.now() / 3600000 + 5.5) % 24;
    daylight = hour >= 6 && hour < 18;
    return T.MathUtils.smoothstep(hour, 5.5, 7) * (1 - T.MathUtils.smoothstep(hour, 17.5, 19));
  }
  setLight(cycle());
  wet = !daylight;
  lines.visible = wet;
  glassDrops.visible = wet;
  let stormStart = 0;
  function weather() {
    stormStart = last;
    storm = !storm;
    if (storm) {
      wet = true;
      lines.visible = true;
      glassDrops.visible = true;
      automatic = false;
      daylight = false;
      if (reduced) setLight(0);
    } else {
      bolt.visible = false;
      lightning.intensity = 0;
    }
    return storm;
  }
  // A separate four-legged pose walks on the floor while the sofa pose rests.
  const walker = group(0, 0.245, 1.897);
  const fur = 0xdd8945;
  place(walker, ball, fur, 0, 0, 0, 0.311, 0.142, 0.131);
  place(walker, ball, fur, 0.277, 0.122, 0, 0.138, 0.138, 0.131);
  for (const s of [-1, 1]) {
    place(walker, new T.ConeGeometry(0.057, 0.126, 5), fur, 0.284, 0.244, s * 0.076, 1, 1, 1);
    place(walker, ball, ink, 0.368, 0.146, 0.089 * s, 0.016, 0.022, 0.013);
    place(walker, ball, cream, 0.389, 0.087, 0.044 * s, 0.04, 0.031, 0.04);
  }
  wire(
    walker,
    [
      [-0.226, 0, 0],
      [-0.429, 0.142, 0],
      [-0.457, 0.352, 0.03],
      [-0.4, 0.465, 0.014],
    ],
    0.034,
    fur
  );
  const legs = [0, 1, 2, 3].map((i) => {
    const leg = new T.Group();
    walker.add(leg);
    leg.position.set(i < 2 ? -0.171 : 0.163, 0, i % 2 ? 0.066 : -0.066);
    cyl(leg, fur, 0, -0.105, 0, 0.039, 0.194);
    place(leg, ball, cream, 0.012, -0.195, 0, 0.059, 0.031, 0.042);
    return leg;
  });
  walker.traverse((o) => {
    if (o instanceof T.Mesh) link(o, -5);
  });
  walker.visible = false;
  const dock = bot.position.clone(),
    ahead = new T.Vector3();
  const previewLight = new T.Color(0x78ffd3);
  function surroundings(t: number, camera: T.PerspectiveCamera) {
    for (const { coin, y } of marks) {
      coin.lookAt(camera.position);
      if (!reduced) coin.position.y = y + 0.044 * Math.sin(t * 2.16 + y);
    }
    const distance = Math.min(0.1, Math.max(0, t - last)) / 0.56;
    slide = reduced ? Number(closed) : T.MathUtils.clamp(slide + (closed ? distance : -distance), 0, 1);
    shadeLevel = T.MathUtils.smoothstep(slide, 0, 1);
    const daylightGain = 1 - shadeLevel * 0.95;
    skyLight.intensity = (1.52 + sun * 3.45) * daylightGain;
    ambient.intensity = (lights ? 0.66 : 0.13) + sun * 1.43 * daylightGain;
    for (const { v, curtain, s } of drapes) {
      const width = 0.46 + shadeLevel * 3.21;
      curtain.scale.x = width / 0.46;
      curtain.position.x = s * (3.645 - width / 2);
      curtain.position.z = -3.203 + s * 0.015 * shadeLevel;
      const sway = reduced ? 0 : t;
      for (let i = 0; i < v.count; i++) {
        const x = v.getX(i),
          dy = 1.77 - v.getY(i);
        v.setZ(
          i,
          0.073 * Math.cos(64 * x + 0.43 * dy * Math.sin(sway * 1.4)) +
            0.052 * dy * Math.sin(sway * 1.24 + x + dy)
        );
      }
      v.needsUpdate = true;
      curtain.geometry.computeVertexNormals();
    }
    if (reduced) return;
    traffic.forEach((cars, i) => {
      cars.position.x = -5.1 + (i ? 1 : -1) * (((t * 0.54) % 1.46) - 0.73);
      cars.position.y = 0.014 * cars.position.x;
    });
    const flash = storm && (t - stormStart) % 11.8 < 0.21;
    lightning.intensity = flash ? 7 : 0;
    bolt.visible = flash;
    if (playing) {
      label.position.set(-0.06 + 0.057 * Math.cos(3.49 * t), 0.135, 0.057 * Math.sin(3.49 * t));
      disc.rotation.y = 3.49 * t;
    }
    const phase = t % 38;
    const walking = phase > 13 && phase < 30;
    walker.visible = walking;
    pet.cat.visible = !walking;
    petShadow.visible = !walking;
    if (walking) {
      // Jump down from the sofa, trace a loop and jump back.
      const u = (phase - 13) / 17;
      const stride = T.MathUtils.clamp((u - 0.045) / 0.91, 0, 1) * Math.PI * 2;
      const jump = Math.min(1, Math.min(u, 1 - u) / 0.045);
      walker.position.set(
        0.07 + 1.94 * Math.sin(stride),
        0.25 + 0.61 * (1 - jump) + 1.22 * jump * (1 - jump) + 0.006 * Math.cos(10 * t),
        2.91 - 0.985 * jump - 0.92 * (1 - Math.cos(stride))
      );
      const heading = Math.atan2(0.92 * Math.sin(stride), 1.94 * Math.cos(stride));
      walker.rotation.y = heading + ((1 - jump) * (u < 0.5 ? 1 : -1) * Math.PI) / 2;
      legs.forEach(
        (leg, i) => (leg.rotation.z = 0.36 * Math.sin(t * 5 + (i === 0 || i === 3 ? 0 : Math.PI)))
      );
      heart.position.x = walker.position.x;
      heart.position.z = walker.position.z - 0.06;
      heart.position.y = 0.872 - 0.13 * affection;
    } else {
      heart.position.x = -0.25;
      heart.position.z = 2.69;
    }
    const travel =
      camera.position.z > 1.18 || Math.abs(camera.position.x) > 1.25 || Math.cos(camera.rotation.y) < 0.63;
    if (travel) {
      ahead.set(0.59, -0.32, -1.16).applyQuaternion(camera.quaternion).add(camera.position);
      ahead.x = T.MathUtils.clamp(ahead.x, -2.91, 2.91);
      ahead.z = T.MathUtils.clamp(ahead.z, -1.35, 2.64);
      ahead.y = T.MathUtils.clamp(ahead.y, 0.97, 2.61);
    } else ahead.copy(dock);
    bot.position.lerp(ahead, 0.081);
    bot.position.y += Math.sin(t * 2.34) * 0.0019;
    bot.rotation.y =
      Math.atan2(camera.position.x - bot.position.x, camera.position.z - bot.position.z) +
      0.12 * Math.sin(t * 1.46);
    if (theme === 2) eyes.color.copy(previewLight);
  }

  const greetMap = surface(640, 148, (c) => {
    c.fillStyle = '#0b1929';
    c.beginPath();
    c.roundRect(2, 2, 636, 127, 28);
    c.fill();
    c.strokeStyle = '#68f9ee';
    c.lineWidth = 4;
    c.stroke();
    c.fillStyle = '#e2ffff';
    c.font = 'bold 41px monospace';
    c.fillText('Welcome to DasmatOS!', 54, 80);
  });
  const greeting = place(
    bot,
    plane,
    new T.MeshBasicMaterial({ map: greetMap, transparent: true, depthTest: false }),
    0,
    0.308,
    0,
    0.803,
    0.185,
    1
  );
  greeting.renderOrder = 10;
  greeting.visible = false;
  let greeted = -10;
  const moving: T.Object3D[] = [
    ...fans,
    bot,
    jet,
    ...pet.cat.children,
    pet.cat,
    ...traffic,
    walker,
    ...legs,
    ...marks.map((m) => m.coin),
  ];

  // Batch repeated geometry while keeping clickable and animated meshes separate.
  const batches = new Map<string, T.Mesh[]>();
  scene.updateMatrixWorld();
  scene.traverse((o) => {
    if (
      !(o instanceof T.Mesh) ||
      o.userData.index !== undefined ||
      o.userData.label ||
      o === label ||
      o === petShadow ||
      moving.some((f) => f === o.parent)
    )
      return;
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
  scene.traverse((o) => {
    if (o instanceof T.Mesh && o.material instanceof T.MeshPhongMaterial && !o.material.transparent) {
      o.castShadow =
        o.position.y < 3.4 && o.position.z > -3.4 && !(o.parent && moving.some((f) => f === o.parent));
      o.receiveShadow = true;
    }
  });
  // Add the glass droplets and model after the static room batching pass.
  const finishStudio = studioFinish(scene, skyline, dawn);
  const overhead = scene.children
    .filter((o): o is T.PointLight => o instanceof T.PointLight && o !== reading && o !== lightning)
    .map((light) => ({ light, power: light.intensity }));
  const suite = ensuite(scene, walnut, trim);
  interactive.push(...suite.targets);
  function roomPower(on: boolean) {
    lights = on;
    for (const { light, power } of overhead) light.intensity = on ? power : 0;
    for (const m of [cove, downlight, bulbGlow, filament, amber, violet]) m.visible = on;
    scene.traverse((o) => {
      if (o instanceof T.Mesh && o.material.map === shade && o.material !== shadeMaterial)
        o.material.color.set(on ? 0xffffff : 0x392d2d);
    });
  }
  let minute = Math.floor(Date.now() / 60000);
  let last = 0;
  return {
    screens: [...new Set([...screens, ...interactive])],
    switches,
    roomPower,
    water: suite.water,
    curtains(value: boolean) {
      closed = value;
    },
    weather,
    clockMode() {
      theme = 0;
      cityMaterial.map = skyline;
      ambient.color.set(0xf2eaff);
      eyes.color.set(0x57ffff);
      automatic = true;
      storm = false;
      setLight(cycle());
      wet = !daylight;
      lines.visible = wet;
      glassDrops.visible = wet;
    },
    theme(i: number) {
      theme = i;
      automatic = false;
      storm = false;
      daylight = i === 1;
      cityMaterial.map = i === 2 ? aurora : skyline;
      wet = i === 0;
      lines.visible = wet;
      glassDrops.visible = wet;
      setLight(Number(daylight));
      ambient.color.set(i === 2 ? 0xce82ff : daylight ? 0xfff4dd : 0xf2eaff);
      eyes.color.set(i === 2 ? 0x78ffd3 : 0x57ffff);
    },
    record(on: boolean) {
      playing = on;
    },
    collect(i: number) {
      marks[i].coin.visible = false;
    },
    greet() {
      greeted = last;
      bot.position.copy(dock);
      eyes.color.set(0x57ffff);
    },
    boot(v: number) {
      desktop.color.setScalar(v);
      eyes.color.setScalar(v);
      (screens.find((m) => m.userData.index === 1)!.material as T.MeshBasicMaterial).color.setScalar(v);
    },
    poses,
    mark(visited: Set<string>) {
      leds.forEach((m, i) => m.color.set(visited.has(stations[i].id) ? 0x52ffbb : 0xff9851));
    },
    update(t: number, camera: T.PerspectiveCamera) {
      const goal = automatic ? cycle() : Number(daylight);
      if (reduced && goal !== sun) setLight(goal);
      bot.visible = camera.position.z < 3.5;
      suite.water.update(t, Math.min(0.1, t - last), reduced, camera.position.z);
      suite.mirror.visible = camera.position.z > 3.25;
      finishStudio(reduced ? 0 : t, sun, wet, cityMaterial.map ?? skyline, shadeLevel);
      clock.paint();
      greeting.visible = t - greeted < 2.85;
      heart.visible = affection > 0;
      if (heart.visible) {
        heartMaterial.opacity = reduced ? 1 : Math.min(1, affection * 3);
        heart.position.y = 1.193 + (reduced ? 0 : 0.3 * (1 - affection));
        affection = Math.max(0, affection - Math.min(0.1, Math.max(0, t - last)) * 0.59);
      }
      if (!reduced) {
        const dt = Math.min(0.1, Math.max(0, t - last));
        if (sun !== goal) setLight(sun + T.MathUtils.clamp(goal - sun, -dt * 0.89, dt * 0.89));
        backlight.map!.offset.x = t * 0.095;
        prompt.paint(t);
        pet.update(t, affection);
        jet.position.x = ((t * 0.68 + 2.1) % 15) - 7;
        jet.position.y = 2.887 + jet.position.x * 0.036;
        const blink = t % 1.47 < 0.14;
        beacon.color.set(blink ? 0xff6047 : 0x78342e);
        trail.visible = blink;
        dust.material.opacity = sun * 0.52;
        dust.position.set(0.13 * Math.sin(0.46 * t), 0.065 * Math.cos(0.71 * t), 0.094 * Math.sin(t * 0.3));
      }
      const now = Math.floor(Date.now() / 60000);
      if (phone && now !== minute) {
        minute = now;
        phone.map?.dispose();
        phone.map = artwork(4);
      }
      if (reduced) {
        surroundings(t, camera);
        return;
      }
      wisps.forEach((w, i) => {
        const u = (t * 0.57 + i / 3) % 1;
        w.position.set(-0.94 + 0.038 * Math.sin(5 * u + i), 1.155 + u * 0.29, -1.65);
        w.material.opacity = 0.23 * Math.sin(u * Math.PI);
        w.rotation.z = 0.24 * Math.cos(6 * u + i);
      });
      surroundings(t, camera);
      bot.rotation.z = 0.088 * Math.sin(t * 1.71);
      pupils.forEach((p) => (p.scale.y = 0.12 + 0.88 * Math.min(1, Math.abs((t % 4.33) - 2) * 13)));
      signals.forEach((m, i) =>
        m.color.set([0x3dffb3, 0xff9f47, 0x73c6ff][i]).multiplyScalar(0.23 + Math.sin(t * (3 + i) + i) ** 8)
      );
      fans.forEach((fan, i) => (fan.rotation.z = t * (4 + i)));
      for (let i = 1; i < drops.length; i += 6) {
        drops[i] = (drops[i] + 4 - (t - last) * (1.8 + (i % 7) * 0.22)) % 4;
        drops[i + 3] = drops[i] + 0.064;
      }
      rain.needsUpdate = true;
      last = t;
    },
    dispose() {
      suite.mirror.dispose();
      plaster.dispose();
      machining.dispose();
      aurora.dispose();
      environment.dispose();
      skyline.dispose();
      dust.geometry.dispose();
      dust.material.dispose();
      skyLight.shadow.dispose();
      wallpaper.dispose();
      cityArt.dispose();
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
