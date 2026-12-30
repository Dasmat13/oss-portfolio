import * as T from 'three';
import { condensation, surface } from './surfaces';

export type Fixture = 'shower' | 'tap' | 'wipe' | 'door';
export type BathSettings = { shower: boolean; tap: boolean; door: boolean; wipe: number };

export function plumbing(suite: T.Group, walnut: T.Material, brass: T.Material) {
  const door = new T.Group();
  suite.add(door);
  const wood = new T.Mesh(new T.BoxGeometry(1.36, 2.63, 0.065), walnut);
  door.add(wood);
  for (const side of [-1, 1]) {
    const handle = new T.Mesh(new T.BoxGeometry(0.027, 0.31, 0.05), brass);
    handle.position.set(0.52, -0.1, side * 0.055);
    door.add(handle);
  }
  door.position.set(-1.38, 1.34, -0.165);

  const water = new T.MeshBasicMaterial({
    color: 0xacf0ff,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
  });
  const stream = new T.Mesh(new T.CylinderGeometry(0.018, 0.012, 0.27, 14), water);
  stream.position.set(-0.48, 1.096, -3.59);
  suite.add(stream);
  const lace = new T.Mesh(new T.RingGeometry(0.09, 0.1, 40), water);
  lace.position.set(-0.48, 0.988, -3.59);
  lace.rotation.x = -Math.PI / 2;
  suite.add(lace);

  // Emit from the brass shower head in a sunflower pattern. Each pair of
  // vertices traces one short part of a falling droplet's path.
  const data = new T.BufferAttribute(new Float32Array(420 * 6), 3);
  data.setUsage(T.DynamicDrawUsage);
  const jets = new T.LineSegments(
    new T.BufferGeometry().setAttribute('position', data),
    new T.LineBasicMaterial({ color: 0xb1eeff, transparent: true, opacity: 0.53, depthWrite: false })
  );
  jets.frustumCulled = false;
  suite.add(jets);
  const haze = surface(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, '#eefeff');
    g.addColorStop(1, '#d7f4ff00');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const mist = Array.from({ length: 9 }, () => {
    const cloud = new T.Mesh(
      new T.PlaneGeometry(1, 1),
      new T.MeshBasicMaterial({
        map: haze,
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
      })
    );
    suite.add(cloud);
    return cloud;
  });
  const fog = new T.Mesh(
    new T.CircleGeometry(0.605, 64),
    new T.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      color: 0xd0e9ef,
    })
  );
  fog.position.set(-0.48, 1.962, -3.851);
  const beads = new T.Mesh(
    fog.geometry,
    new T.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      map: condensation(),
    })
  );
  beads.position.copy(fog.position);
  beads.position.z += 0.003;
  suite.add(fog, beads);
  let humidity = 0,
    wiped = 0,
    dryUntil = 0,
    slide = 0;
  let state: BathSettings = { tap: false, shower: false, door: false, wipe: 0 };
  function update(t: number, dt: number, reduced: boolean, z: number) {
    const phase = reduced ? 0 : t;
    const shut = state.door && z > 4.02;
    slide = reduced ? Number(shut) : T.MathUtils.clamp(slide + (shut ? 1 : -1) * dt * 2.5, 0, 1);
    door.position.x = -1.38 * (1 - T.MathUtils.smoothstep(slide, 0, 1));
    const active = z > 3.6;
    stream.visible = lace.visible = active && state.tap;
    lace.scale.setScalar(0.45 + 0.85 * ((phase * 2.5) % 1));
    stream.scale.x = stream.scale.z = 1 + 0.08 * Math.sin(phase * 32);
    jets.visible = active && state.shower;
    if (jets.visible) {
      for (let i = 0; i < 420; i++) {
        const j = i % 60,
          a = j * 2.39996,
          r = 0.212 * Math.sqrt((j + 0.5) / 60);
        const age = (phase * 1.48 + i * 0.618034) % 1;
        const fall = 0.38 * age + 0.62 * age * age;
        const spread = r * (1 + fall * 0.78);
        const x = 1.38 + spread * Math.cos(a),
          y = 2.35 - 2.32 * fall,
          z0 = -3.2 + spread * Math.sin(a);
        data.setXYZ(i * 2, x, y, z0);
        data.setXYZ(
          i * 2 + 1,
          x + 0.004 * Math.cos(a),
          Math.max(0.03, y - 0.055 - 0.115 * age),
          z0 + 0.004 * Math.sin(a)
        );
      }
      data.needsUpdate = true;
    }
    if (wiped !== state.wipe) {
      humidity = 0;
      dryUntil = t + 5;
      wiped = state.wipe;
    }
    const target = jets.visible && t >= dryUntil ? 0.78 : 0;
    humidity = reduced ? target : T.MathUtils.damp(humidity, target, target ? 0.48 : 0.34, dt);
    fog.visible = beads.visible = active && humidity > 0.005;
    fog.material.opacity = humidity;
    beads.material.opacity = humidity;
    mist.forEach((cloud, i) => {
      cloud.visible = jets.visible;
      const u = (phase * 0.19 + i / 9) % 1;
      cloud.position.set(
        1.34 + 0.28 * Math.sin(i * 7 + u * 3),
        0.26 + 2.41 * u,
        -2.91 + 0.18 * Math.sin(i * 2)
      );
      cloud.material.opacity = 0.22 * Math.sin(Math.PI * u);
      cloud.scale.setScalar(0.65 + u * 0.9);
    });
  }
  return {
    update,
    closed: () => state.door,
    settings: (v: BathSettings) => {
      state = v;
    },
    blocked: () => slide > 0.03,
  };
}
