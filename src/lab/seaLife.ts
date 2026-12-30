import { headlands, lantern, surface } from './patina';
import * as T from 'three';
import { beacons, fleetNames } from './ledger';

// The bow faces +X. Each tail hinges at the narrowing end of the body.
function cetacean(whale: boolean) {
  const group = new T.Group(),
    tail = new T.Group();
  const back = new T.MeshStandardMaterial({ color: whale ? 0x162f48 : 0x487696 }),
    silver = new T.MeshStandardMaterial({ color: 0xc9e3de });
  const sphere = new T.SphereGeometry(1, 18, 10);
  function oval(
    parent: T.Group,
    x: number,
    y: number,
    z: number,
    l: number,
    h: number,
    w: number,
    mat: T.Material = back,
  ) {
    const part = new T.Mesh(sphere, mat);
    part.position.set(x, y, z);
    part.scale.set(l, h, w);
    parent.add(part);
    return part;
  }
  const depth = whale ? 0.38 : 0.24;
  oval(group, 0.07, 0, 0, 0.91, depth, depth);
  oval(group, 0.19, -depth * 0.46, 0, 0.76, depth * 0.61, depth * 0.85, silver);
  if (!whale) oval(group, 0.94, -0.064, 0, 0.26, 0.066, 0.082);
  oval(group, -0.75, 0.01, 0, 0.57, 0.115, 0.112).rotation.z = -0.06;
  oval(group, -0.14, depth, 0, 0.103, 0.21, 0.027).rotation.z = 0.49;
  tail.position.set(-1.18, 0.025, 0);
  group.add(tail);
  const eye = new T.MeshBasicMaterial({ color: 0x041120 });
  for (const s of [-1, 1]) {
    oval(group, 0.61, 0.008, s * depth * 0.81, 0.035, 0.029, 0.025, eye);
    const fin = oval(group, 0.12, -0.16, s * depth * 1.18, 0.107, 0.046, whale ? 0.53 : 0.28);
    fin.rotation.set(0.45 * s, -0.7 * s, 0);
    oval(tail, -0.075, 0, 0.195 * s, 0.122, 0.036, 0.25).rotation.y = -0.6 * s;
  }
  return { group, tail };
}

export function seaLife(scene: T.Scene) {
  const ocean = new T.Group();
  scene.add(ocean);
  const pod = [cetacean(false), cetacean(false), cetacean(true)];
  pod.forEach(({ group }) => ocean.add(group));
  const drops = new T.InstancedMesh(
    new T.SphereGeometry(0.034, 4, 4),
    new T.MeshBasicMaterial({ color: 0xe5ffff }),
    96,
  );
  drops.frustumCulled = false;
  ocean.add(drops);
  const dummy = new T.Object3D();
  const fleet = new T.Group();
  ocean.add(fleet);
  const sails = new T.InstancedMesh(
    new T.ConeGeometry(0.86, 2.6, 3),
    new T.MeshBasicMaterial({ color: 0xffedcc }),
    fleetNames.length,
  );
  const hulls = new T.InstancedMesh(
    new T.BoxGeometry(2.8, 0.51, 0.65),
    new T.MeshBasicMaterial({ color: 0x324255 }),
    fleetNames.length,
  );
  fleet.add(sails, hulls);
  fleetNames.forEach((name, i) => {
    const scale = 0.28 + (i % 4) * 0.07;
    dummy.scale.setScalar(scale);
    dummy.position.set(((i * 31) % 97) - 66, scale * 1.58, -28 - ((i * 19.63) % 36));
    dummy.updateMatrix();
    sails.setMatrixAt(i, dummy.matrix);
    dummy.position.y = 0.22;
    dummy.updateMatrix();
    hulls.setMatrixAt(i, dummy.matrix);
    sails.setColorAt(i, new T.Color().setHSL((name.length * 0.17) % 1, 0.54, 0.82));
  });
  const ridges = headlands(ocean);
  const glow = lantern();
  const stone = new T.MeshStandardMaterial({ color: 0x526277, map: surface('masonry') });
  const terracotta = new T.MeshStandardMaterial({ color: 0x703934 });
  const lamp = new T.MeshBasicMaterial({ color: 0xffcf68 });
  const coast = new T.Group();
  ocean.add(coast);
  beacons.forEach(([count], i) => {
    const land = new T.Group();
    land.name = 'Milestone ' + count;
    land.position.set(6 + 3.8 * i, 0, -40 - 5 * (i % 2));
    coast.add(land);
    function block(g: T.BufferGeometry, m: T.Material, x: number, y: number) {
      const mesh = new T.Mesh(g, m);
      mesh.position.set(x, y, 0);
      land.add(mesh);
      return mesh;
    }
    block(new T.DodecahedronGeometry(2.5), stone, 0, -0.36).scale.y = 0.53;
    const h = 1.4 + Math.sin(i * 2) * 0.43;
    glow(land, 0, h + 0.85, 0.54, 3.3);
    for (const y of [0.84, h + 0.58, h + 1.09])
      block(new T.CylinderGeometry(0.78, 0.79, 0.14, 16), stone, 0, y);
    for (const dx of [-0.28, 0.28])
      block(new T.BoxGeometry(0.09, 0.47, 0.13), lamp, dx, 1.27).position.z = 0.67;
    block(new T.CylinderGeometry(0.5, 0.78, h, 8), stone, 0, 0.64 + h * 0.5);
    block(new T.CylinderGeometry(0.43, 0.43, 0.48, 8), lamp, 0, h + 0.85);
    block(
      i === 4 ? new T.SphereGeometry(0.72, 10, 7) : new T.ConeGeometry(0.85, 1.07, 7),
      terracotta,
      0,
      h + 1.57,
    );
    if (i >= 3) for (const s of [-1, 1]) block(new T.BoxGeometry(0.65, 1.68, 0.8), stone, s, 1.37);
  });
  return (t: number, zoom: number, phone: boolean, port = 0) => {
    ocean.visible = zoom < 0.39;
    if (!ocean.visible) return;
    fleet.position.x = 5 * Math.sin(t * 0.08);
    coast.position.x = phone ? -6 : 0;
    coast.visible = port < 0.4;
    ridges.position.x = Math.sin(0.08 * t) * 0.8;
    pod.forEach(({ group, tail }, i) => {
      const big = i === 2,
        period = big ? 16 : 5.6;
      const f = ((t + i * 0.67) % period) / period;
      const jump = f / (big ? 0.29 : 0.58);
      const arc = Math.min(1, jump);
      const size = big ? 1.85 : 0.74 + port * 0.1;
      group.scale.setScalar(size);
      const x = big ? -12 + arc * 10 : -6.3 + arc * 10;
      const z = big ? -13 : 3 + i * 0.96 - port * 2;
      group.position.set(x, 4 * arc * (1 - arc) * (big ? 4.22 : 2.1 + port * 0.68) - (big ? 1.69 : 0.54), z);
      group.rotation.z = Math.atan2((1 - 2 * arc) * (big ? 20 : 8.4 + port * 2.72), 10);
      group.visible = jump < 1;
      tail.rotation.z = Math.sin(t * (big ? 3 : 8)) * 0.42;
      for (let j = 0; j < 32; j++) {
        const age = jump - (jump > 0.55 ? 0.85 : 0.08) - (j % 5) * 0.012;
        const a = j * 2.4;
        dummy.scale.setScalar(age > 0 && age < 0.32 ? size * (1 - age * 3) * 2 : 0);
        dummy.position.set(
          x + (Math.cos(a) * size * 3 - 10) * age,
          Math.max(0, age * (0.32 - age) * size * (18 + (j % 13))),
          z + Math.sin(a) * age * size * 3,
        );
        dummy.updateMatrix();
        drops.setMatrixAt(i * 32 + j, dummy.matrix);
      }
    });
    drops.instanceMatrix.needsUpdate = true;
  };
}

export function templeIsland() {
  const island = new T.Group();
  const sandstone = new T.MeshStandardMaterial({ color: 0xe6843e, flatShading: true });
  const grass = new T.MeshStandardMaterial({ color: 0x56ad60 });
  const terrace = new T.MeshStandardMaterial({ color: 0xffc476 });
  function piece(g: T.BufferGeometry, m: T.Material, x: number, y: number, z: number) {
    const o = new T.Mesh(g, m);
    o.position.set(x, y, z);
    island.add(o);
    return o;
  }
  piece(new T.DodecahedronGeometry(1.12), terrace, 0, 0.06, 0).scale.y = 0.36;
  piece(new T.CylinderGeometry(0.82, 0.94, 0.16, 12), grass, 0, 0.32, 0);
  for (let i = 0; i < 7; i++) {
    const r = 0.44 - i * 0.04;
    piece(
      new T.CylinderGeometry(r - 0.02, r + 0.04, 0.14, 8),
      i % 2 === 0 ? sandstone : terrace,
      0,
      0.48 + i * 0.11,
      0,
    );
  }
  piece(new T.SphereGeometry(0.125, 10, 6), terrace, 0, 1.28, 0);
  for (const s of [-1, 1]) {
    piece(new T.BoxGeometry(0.36, 0.35, 0.4), sandstone, s * 0.53, 0.55, 0);
    piece(new T.ConeGeometry(0.3, 0.4, 4), terrace, s * 0.53, 0.92, 0);
    piece(new T.DodecahedronGeometry(0.21), grass, s * 0.64, 0.49, 0.38);
  }
  return island;
}
