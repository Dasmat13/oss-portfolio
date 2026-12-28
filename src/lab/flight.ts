import * as T from 'three';
import { planet } from './planet';
import { chime } from './audio';
import nebula from './art/nebula.webp';

export type Report = { passed: number; hits: number; total: number; complete: boolean };
export function flight(hard: boolean, report: (result: Report) => void) {
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(60, 1, 0.1, 420);
  camera.position.z = 9;
  const backdrop = new T.TextureLoader().load(nebula);
  backdrop.colorSpace = T.SRGBColorSpace;
  scene.background = backdrop;
  const sun = new T.DirectionalLight(0xffdfaf, 3);
  sun.position.set(5, 8, 2);
  scene.add(sun, new T.HemisphereLight(0xc7edff, 0x44508e, 1.6));
  const { body, sphere } = planet(31, hard);
  body.position.set(-45, 22, -106);
  body.rotation.z = 0.27;
  scene.add(body);
  const ship = new T.Group();
  scene.add(ship);
  const light = new T.MeshStandardMaterial({ color: 0xe1e3dc, roughness: 0.48, metalness: 0.32 });
  const orange = new T.MeshStandardMaterial({ color: 0xff650f });
  const dark = new T.MeshStandardMaterial({ color: 0x232f40, metalness: 0.4 });
  const glass = new T.MeshStandardMaterial({ color: 0x0c3451, roughness: 0.14, metalness: 0.58 });
  const plasma = new T.MeshBasicMaterial({ color: hard ? 0xff9933 : 0x67ebff });
  function part(g: T.BufferGeometry, m: T.Material, x: number, y: number, z: number) {
    const mesh = new T.Mesh(g, m);
    mesh.position.set(x, y, z);
    ship.add(mesh);
    return mesh;
  }
  part(new T.SphereGeometry(0.54, 20, 16), light, 0, 0, 0).scale.set(0.87, 0.59, 3);
  part(new T.SphereGeometry(0.32, 16, 12), glass, 0, 0.22, -0.42).scale.set(1, 0.8, 2.35);
  for (const s of [-1, 1]) {
    const wing = new T.Shape();
    wing.moveTo(0, -1.1);
    wing.lineTo(1.72, 0.83);
    wing.lineTo(1.75, 1.18);
    wing.lineTo(0, 0.75);
    wing.closePath();
    const fin = part(
      new T.ExtrudeGeometry(wing, {
        depth: 0.065,
        bevelThickness: 0.025,
        bevelSize: 0.025,
        bevelSegments: 1
      }),
      light,
      0,
      0,
      0
    );
    fin.scale.x = s;
    fin.rotation.x = Math.PI / 2;
    part(new T.BoxGeometry(0.13, 0.15, 0.66), orange, 1.65 * s, 0, 0.88);
    const rudder = part(new T.BoxGeometry(0.07, 0.68, 0.58), orange, 0.64 * s, 0.33, 0.68);
    rudder.rotation.z = -s * 0.4;
    rudder.rotation.x = 0.4;
    for (const [z, r, len, finish] of [
      [0.08, 0.225, 1.84, dark],
      [0.4, 0.235, 0.21, orange],
      [0.9, 0.2, 0.36, light],
      [1.12, 0.19, 0.21, dark],
      [1.24, 0.154, 0.08, plasma]
    ] as const) {
      part(new T.CylinderGeometry(r, r, len, 12), finish, s * 0.57, 0, z).rotation.x = Math.PI / 2;
    }
    const exhaust = part(
      new T.ConeGeometry(0.13, 1.32, 12),
      new T.MeshBasicMaterial({
        color: plasma.color,
        transparent: true,
        opacity: 0.67,
        blending: T.AdditiveBlending
      }),
      s * 0.57,
      0,
      1.94
    );
    exhaust.rotation.x = Math.PI / 2;
  }
  ship.scale.setScalar(0.64);
  // A targeting guide shows where the approaching gate will cross the ship's plane.
  const marker = new T.Group();
  const markerMat = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.86 });
  for (let i = 0; i < 4; i++) {
    const arc = new T.Mesh(new T.TorusGeometry(0.56, 0.018, 4, 18, 0.94), markerMat);
    arc.rotation.z = (i * Math.PI) / 2 + 0.31;
    marker.add(arc);
  }
  scene.add(marker);
  const total = hard ? 12 : 8,
    spacing = hard ? 21 : 26,
    speed = hard ? 10.3 : 8.6;
  const path = Array.from({ length: total }, (_, i) => {
    const gate = new T.Group();
    const radius = hard ? 1.4 : 1.88;
    gate.add(new T.Mesh(new T.TorusGeometry(radius, 0.13, 10, 72), dark));
    gate.add(new T.Mesh(new T.TorusGeometry(radius + 0.2, 0.031, 6, 72), plasma));
    gate.add(new T.Mesh(new T.TorusGeometry(radius - 0.035, 0.105, 8, 72), plasma));
    for (let j = 0; j < 12; j++) {
      const node = new T.Mesh(new T.BoxGeometry(0.2, 0.36, 0.24), j % 3 === 0 ? orange : light);
      const a = (j * Math.PI) / 6;
      node.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
      node.rotation.z = a;
      gate.add(node);
    }
    scene.add(gate);
    return {
      gate,
      radius,
      x: i === 0 ? 0 : Math.sin(i * 2.36) * 0.79,
      y: i === 0 ? 0 : Math.cos(i * 1.37) * 0.69
    };
  });
  const rocks = new T.InstancedMesh(
    new T.DodecahedronGeometry(1, 1),
    new T.MeshStandardMaterial({ color: 0x463f42, flatShading: true }),
    145
  );
  scene.add(rocks);
  const debris = Array.from({ length: 145 }, () => [
    Math.random() * Math.PI * 2,
    10 + Math.random() * 36,
    Math.random() * 145,
    0.18 + Math.random() * 1.8
  ]);
  const helper = new T.Object3D();
  const sparks = new T.BufferGeometry();
  const positions = new Float32Array(1100 * 3);
  for (let i = 0; i < positions.length; i++) positions[i] = (Math.random() - 0.5) * 115;
  sparks.setAttribute('position', new T.BufferAttribute(positions, 3));
  const stars = new T.Points(sparks, new T.PointsMaterial({ size: 0.068, color: 0xd9faff }));
  scene.add(stars);
  let passed = 0,
    hits = 0,
    time = 0;
  const target = new T.Vector2(),
    current = new T.Vector2();
  function steer(x: number, y: number) {
    target.set(T.MathUtils.clamp(x, -1, 1), T.MathUtils.clamp(y, -1, 1));
  }
  function draw(renderer: T.WebGLRenderer, dt: number, dx: number, dy: number) {
    if (passed === total) return;
    time += dt;
    const aspect = renderer.domElement.clientWidth / renderer.domElement.clientHeight;
    if (camera.aspect !== aspect) {
      camera.aspect = aspect;
      camera.fov = aspect < 1 ? 78 : 60;
      camera.updateProjectionMatrix();
      backdrop.repeat.set(Math.min(1, aspect / 3), Math.min(1, 3 / aspect));
      backdrop.offset.set((1 - backdrop.repeat.x) / 2, (1 - backdrop.repeat.y) / 2);
      body.position.x = -Math.min(45, aspect * 65);
    }
    const rangeX = Math.min(7, aspect * 5),
      rangeY = 3.45;
    if (dx || dy) steer(target.x + dx * dt * 1.58, target.y + dy * dt * 1.7);
    current.lerp(target, 1 - Math.exp(-dt * 8));
    ship.scale.setScalar(Math.min(0.64, aspect * 0.92));
    ship.position.set(current.x * rangeX, current.y * rangeY, 0);
    ship.rotation.z = T.MathUtils.clamp((current.x - target.x) * 1.65, -0.75, 0.75);
    ship.rotation.x = (target.y - current.y) * 0.47 + 0.37;
    sphere.rotation.y = time * 0.026;
    const distance = time * speed;
    for (let j = 0; j < debris.length; j++) {
      const [angle, r, z, size] = debris[j];
      helper.position.set(Math.cos(angle) * r, Math.sin(angle) * r, ((z + distance) % 145) - 136);
      helper.rotation.set(j + time * 0.08, j * 0.73, time * 0.04);
      helper.scale.set(size, size * 0.7, size * 0.93);
      helper.updateMatrix();
      rocks.setMatrixAt(j, helper.matrix);
    }
    rocks.instanceMatrix.needsUpdate = true;
    for (let i = 2; i < positions.length; i += 3) {
      positions[i] += dt * speed;
      if (positions[i] > 8) positions[i] -= 115;
    }
    sparks.attributes.position.needsUpdate = true;
    const aim = path[passed];
    marker.position.set(aim.x * rangeX, aim.y * rangeY, 0);
    marker.rotation.z = time * 0.52;
    markerMat.color.set(
      Math.hypot(ship.position.x - marker.position.x, ship.position.y - marker.position.y) < aim.radius
        ? 0x42ffd4
        : 0xffc780
    );
    path.forEach(({ gate, x, y, radius }, i) => {
      const z = distance - (i + 1) * spacing;
      gate.position.set(x * rangeX, y * rangeY, z);
      gate.visible = z < 3 && z > -95;
      gate.rotation.z = time * 0.37;
      if (i === passed && z >= 0) {
        if (Math.hypot(ship.position.x - gate.position.x, ship.position.y - gate.position.y) < radius) {
          hits++;
          chime(i);
        }
        passed++;
        report({ passed, hits, total, complete: passed === total });
      }
    });
    renderer.render(scene, camera);
  }
  return {
    steer,
    draw,
    dispose() {
      backdrop.dispose();
      rocks.dispose();
      scene.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.Points) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
    }
  };
}
