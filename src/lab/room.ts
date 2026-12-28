import { planet } from './planet';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { stations } from './stations';
import { screenTexture } from './screens';

const tau = Math.PI * 2;

export function room(scene: T.Scene, mobile: boolean) {
  const screens: T.Mesh[] = [];
  const materials = new Map<string, T.Material>();
  const metal = (color: string) => {
    if (!materials.has(color))
      materials.set(color, new T.MeshStandardMaterial({ color, metalness: 0.38, roughness: 0.46 }));
    return materials.get(color)!;
  };
  const lit = (color: string) => {
    if (!materials.has('l' + color)) materials.set('l' + color, new T.MeshBasicMaterial({ color }));
    return materials.get('l' + color)!;
  };
  const iron = metal('#1c2936'),
    dark = metal('#0c131c'),
    silver = metal('#566473'),
    cyan = lit('#67ddef'),
    white = lit('#e0f7ff');
  const batches = new Map<T.Material, T.BufferGeometry[]>();
  // Bake stationary walls, pipes and console parts into a draw call per finish.
  function solid(
    parent: T.Object3D,
    geo: T.BufferGeometry,
    material: T.Material,
    x: number,
    y: number,
    z: number,
    rx = 0,
    ry = 0,
    rz = 0
  ) {
    const matrix = new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz)).setPosition(x, y, z);
    parent.updateWorldMatrix(true, false);
    geo.applyMatrix4(matrix.premultiply(parent.matrixWorld));
    if (!batches.has(material)) batches.set(material, []);
    batches.get(material)!.push(geo);
  }
  function box(
    parent: T.Object3D,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    rx = 0,
    ry = 0,
    rz = 0
  ) {
    solid(parent, new T.BoxGeometry(w, h, d), m, x, y, z, rx, ry, rz);
  }
  function disc(m: T.Material, r: number, y: number, h: number, sides = 64) {
    solid(scene, new T.CylinderGeometry(r, r, h, sides), m, 0, y, 0);
  }
  function ring(m: T.Material, r: number, y: number, t: number) {
    solid(scene, new T.TorusGeometry(r, t, 6, 96), m, 0, y, 0, Math.PI / 2);
  }
  scene.add(new T.HemisphereLight('#c5dfff', '#4a6888', 1.28));
  const key = new T.DirectionalLight('#ffe1c0', 2.05);
  key.position.set(2, 7, 4);
  scene.add(key);
  const blue = new T.PointLight('#15cfff', 44, 10);
  blue.position.set(0, 2, 0);
  scene.add(blue);
  const vista = new T.TextureLoader().load(import.meta.env.BASE_URL + 'orbit.webp');
  vista.colorSpace = T.SRGBColorSpace;
  vista.wrapS = T.MirroredRepeatWrapping;
  vista.repeat.x = 2;
  const stars = new T.Mesh(
    new T.CylinderGeometry(60, 60, 73, 96, 1, true),
    new T.MeshBasicMaterial({ map: vista, side: T.BackSide })
  );
  stars.rotation.y = -Math.PI / 2;
  stars.position.y = 6;
  scene.add(stars);
  const floor = new Reflector(new T.CircleGeometry(9.5, 64), {
    color: 0x151b2a,
    textureWidth: mobile ? 384 : 768,
    textureHeight: mobile ? 256 : 512,
    multisample: 0
  });
  const mirror = floor.material as T.ShaderMaterial;
  mirror.fragmentShader = mirror.fragmentShader.replace(
    'blendOverlay( base.rgb, color )',
    'vec3(0.005,0.011,0.025) + base.rgb * 0.135'
  );
  floor.rotateX(-Math.PI / 2);
  scene.add(floor);
  // Soft local glow on the light strips, without a full-screen postprocessing pass.
  const lightMap = document.createElement('canvas');
  lightMap.width = lightMap.height = 128;
  const c = lightMap.getContext('2d')!;
  const gradient = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, '#ffffff');
  gradient.addColorStop(0.36, '#ffffff65');
  gradient.addColorStop(1, '#ffffff00');
  c.fillStyle = gradient;
  c.fillRect(0, 0, 128, 128);
  const glowMap = new T.CanvasTexture(lightMap);
  function glow(
    parent: T.Object3D,
    color: string,
    x: number,
    y: number,
    z: number,
    width: number,
    height: number,
    opacity: number
  ) {
    const mesh = new T.Sprite(
      new T.SpriteMaterial({
        color,
        map: glowMap,
        blending: T.AdditiveBlending,
        opacity,
        transparent: true,
        depthWrite: false
      })
    );
    mesh.position.set(x, y, z);
    mesh.scale.set(width, height, 1);
    parent.add(mesh);
  }
  glow(scene, '#00bbff', 0, 1.45, 0.14, 3.7, 3.6, 0.34);
  glow(scene, '#00ffff', 0, 0.63, 0.84, 3.2, 0.76, 0.55);
  // Radial deck markings and recessed light strips.
  for (let i = 0; i < 64; i++) {
    const a = (i * tau) / 64;
    const radial = new T.Group();
    radial.rotation.y = a;
    box(radial, dark, 0, 0.003, 4.8, 0.019, 0.004, 7.4);
    box(radial, i % 4 === 0 ? white : iron, 0, 0.015, 2.04, 0.036, 0.01, i % 4 === 0 ? 0.27 : 0.1);
    if (i % 8 === 4) {
      for (const side of [-1, 1]) box(radial, cyan, side * 0.08, 0.01, 5, 0.021, 0.012, 4.8);
    }
  }
  for (const r of [1.6, 2.25, 3.75, 5.4, 6.7, 7.75]) ring(iron, r, 0, 0.025);
  ring(cyan, 1.68, 0.012, 0.015);
  disc(dark, 9.5, 6.52, 0.25);
  for (const r of [2.5, 4.5, 6.8, 8]) {
    ring(iron, r, 6.18, 0.24);
    ring(r === 4.5 ? white : cyan, r, 5.95, 0.048);
  }
  for (let i = 0; i < 8; i++) {
    const bay = new T.Group();
    bay.rotation.y = (-i * tau) / 8;
    scene.add(bay);
    const accent = lit(stations[i].color);
    glow(bay, stations[i].color, 0, 0.8, -5.55, 5.4, 0.65, 0.38);
    glow(bay, '#3898ff', 0, 5.08, -7.93, 8, 1.8, 0.23);
    for (const sign of [-1, 1]) glow(bay, stations[i].color, sign * 1.54, 0.41, -5.85, 1, 1.45, 0.25);
    // Faceted observation windows with reinforced mullions and a perimeter rail.
    box(bay, iron, 0, 0.38, -8.6, 7.2, 0.76, 0.55);
    box(bay, dark, 0, 5.86, -8.5, 7.15, 1.2, 0.65);
    box(bay, silver, 0, 5.28, -8.1, 7.1, 0.12, 0.36);
    box(bay, white, 0, 5.2, -8.08, 5.9, 0.055, 0.12);
    box(bay, accent, 0, 0.72, -8.25, 6.7, 0.04, 0.04);
    box(bay, iron, 0, 1.04, -8.06, 6.8, 0.065, 0.08);
    box(bay, dark, 0, 6.16, -4.6, 0.65, 0.39, 7.6);
    for (const s of [-1, 1]) {
      box(bay, iron, s * 3.38, 3, -8.4, 0.32, 6, 0.66);
      box(bay, cyan, s * 3.34, 3, -8.04, 0.038, 4.2, 0.02);
      box(bay, silver, s * 3.06, 4.98, -8.1, 0.24, 1.75, 0.48, 0, 0, s * 0.7);
      box(bay, iron, s * 3.05, 0.94, -8.05, 0.37, 2.4, 0.59, 0, 0, -s * 0.47);
      for (let j = 0; j < 10; j++)
        box(bay, silver, s * (1.65 + j * 0.1), 5.85, -8.12, 0.046, 0.34, 0.08, 0, 0, 0.3);
    }
    for (const side of [-1, 1]) {
      const x = side * 2.91;
      box(bay, dark, x, 2.1, -7.09, 0.58, 4.2, 0.65);
      box(bay, iron, x, 2.12, -6.75, 0.49, 4.02, 0.06);
      for (let k = 0; k < 14; k++) {
        box(bay, dark, x, 0.34 + k * 0.265, -6.69, 0.41, 0.19, 0.08);
        box(
          bay,
          k % 3 === 0 ? accent : lit('#ffae61'),
          x + 0.12,
          0.36 + k * 0.265,
          -6.635,
          0.045,
          0.024,
          0.02
        );
        box(bay, silver, x - 0.056, 0.36 + k * 0.265, -6.635, 0.17, 0.02, 0.02);
      }
      box(bay, accent, x, 4.23, -7.04, 0.49, 0.064, 0.58);
      box(bay, dark, side * 1.2, 5.85, -5.5, 0.54, 0.45, 3);
      box(bay, lit('#ffb77b'), side * 1.2, 5.61, -5.5, 0.08, 0.02, 2.3);
    }
    const z = -6.78;
    const w = i === 0 ? 5.45 : 4.18,
      h = w / 2,
      y = i === 0 ? 3.24 : 2.41;
    glow(bay, stations[i].color, 0, y + h / 2, z + 0.2, w * 1.3, 0.58, 0.2);
    box(bay, dark, 0, y, z, w + 0.28, h + 0.27, 0.24);
    box(bay, iron, 0, y, z + 0.115, w + 0.17, h + 0.16, 0.07);
    const screen = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: screenTexture(i) }));
    screen.position.set(0, y, z + 0.16);
    screen.userData.index = i;
    screens.push(screen);
    bay.add(screen);
    for (const s of [-1, 1]) {
      box(bay, accent, s * (w / 2 + 0.11), y, z + 0.14, 0.04, h * 0.7, 0.04);
      box(bay, iron, s * 1.08, y / 2, z - 0.1, 0.22, y, 0.22);
      box(bay, silver, s * 1.08, y / 2, z + 0.025, 0.08, y, 0.02);
      box(bay, dark, s * 1.54, 0.45, z + 0.3, 0.34, 0.94, 1);
      box(bay, accent, s * 1.54, 0.45, z + 0.81, 0.09, 0.56, 0.01);
    }
    box(bay, iron, 0, 0.87, z + 0.48, 4.26, 0.23, 1.24);
    box(bay, accent, 0, 0.81, z + 1.11, 4, 0.035, 0.03);
    box(bay, dark, 0, 1.03, z + 0.57, 3.88, 0.14, 0.83, 0.22);
    for (let row = 0; row < 4; row++)
      for (let j = 0; j < 22; j++) {
        box(
          bay,
          (j + row) % 7 === 0 ? accent : iron,
          (j - 10.5) * 0.15,
          1.2 - row * 0.033,
          z + 0.32 + row * 0.15,
          0.124,
          0.03,
          0.11,
          0.22
        );
      }
    for (let j = 0; j < 12; j++)
      box(
        bay,
        j % 4 === 0 ? accent : silver,
        -1.8 + j * 0.12,
        y - h / 2 - 0.08,
        z + 0.17,
        0.086,
        0.035,
        0.02
      );
  }
  // A rotating wireframe hologram above the raised central projector.
  disc(dark, 1.49, 0.13, 0.26, 16);
  disc(iron, 1.34, 0.31, 0.17, 16);
  disc(dark, 1.19, 0.43, 0.14);
  disc(iron, 0.96, 0.52, 0.07);
  for (const [r, y] of [
    [1.41, 0.25],
    [1.13, 0.51],
    [0.87, 0.57],
    [0.67, 0.58]
  ])
    ring(cyan, r, y, 0.022);
  const globe = new T.Group();
  globe.position.y = 1.54;
  scene.add(globe);
  const core = planet(0.68, true);
  globe.add(core.body);
  const beam = new T.Mesh(
    new T.CylinderGeometry(0.9, 0.5, 1.04, 48, 1, true),
    new T.MeshBasicMaterial({
      color: 0x25dfff,
      transparent: true,
      opacity: 0.065,
      depthWrite: false,
      blending: T.AdditiveBlending
    })
  );
  beam.position.y = 1.07;
  scene.add(beam);
  const beaconLights: T.Mesh<T.TorusGeometry, T.MeshBasicMaterial>[] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * tau) / 8;
    const arc = new T.Mesh(
      new T.TorusGeometry(1.31, 0.036, 6, 36, 0.67),
      new T.MeshBasicMaterial({ color: 0x264662 })
    );
    arc.rotation.set(-Math.PI / 2, 0, a + 0.06);
    arc.position.y = 0.42;
    scene.add(arc);
    beaconLights.push(arc);
  }
  // Service panels and copper conduits around the projection plinth.
  for (let i = 0; i < 32; i++) {
    const arm = new T.Group();
    arm.rotation.y = (i * tau) / 32;
    box(arm, iron, 0, 0.145, 1.47, 0.22, 0.18, 0.12);
    box(arm, i % 4 === 0 ? lit('#ff863d') : silver, 0, 0.145, 1.54, 0.12, 0.035, 0.013);
    box(arm, iron, 0, 0.49, 0.99, 0.14, 0.065, 0.32);
    box(arm, white, 0, 0.535, 1.03, 0.028, 0.01, 0.08);
  }
  const dust = new T.BufferGeometry();
  const coords = [];
  for (let i = 0; i < 180; i++) {
    const angle = i * 2.39996,
      radius = 0.65 + 0.52 * Math.random();
    coords.push(radius * Math.cos(angle), Math.random() * 1.9 - 0.95, radius * Math.sin(angle));
  }
  dust.setAttribute('position', new T.Float32BufferAttribute(coords, 3));
  globe.add(
    new T.Points(
      dust,
      new T.PointsMaterial({ color: 0x80ffff, size: 0.014, transparent: true, opacity: 0.75 })
    )
  );
  for (const [material, parts] of batches) {
    const merged = mergeGeometries(parts);
    scene.add(new T.Mesh(merged, material));
    parts.forEach((g) => g.dispose());
  }
  return {
    screens,
    globe,
    update(t: number) {
      core.sphere.rotation.y = t * 0.26;
      globe.rotation.z = 0.12 * Math.sin(t * 0.45);
      globe.position.y = 1.52 + Math.sin(t * 1.15) * 0.045;
    },
    mark(visited: Set<string>) {
      beaconLights.forEach((mesh, i) =>
        mesh.material.color.set(visited.has(stations[i].id) ? 0xff954e : 0x264662)
      );
    },
    dispose() {
      floor.dispose();
      glowMap.dispose();
      materials.forEach((m) => m.dispose());
      scene.traverse((obj) => {
        if (obj instanceof T.Mesh || obj instanceof T.Points || obj instanceof T.Sprite) {
          obj.geometry.dispose();
          obj.material.map?.dispose();
          obj.material.dispose();
        }
      });
    }
  };
}
