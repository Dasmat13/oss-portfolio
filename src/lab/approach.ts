import * as T from 'three';
import { surface } from './surfaces';
import city from './art/city.webp';

export function approach(scene: T.Scene, camera: T.PerspectiveCamera) {
  const group = new T.Group();
  scene.add(group);
  const geometry = new T.BoxGeometry();
  const facade = surface(512, 1024, (c) => {
    c.fillStyle = '#11162b';
    c.fillRect(0, 0, 512, 1024);
    for (let x = 0; x < 512; x += 32)
      for (let y = 0; y < 1024; y += 48) {
        c.fillStyle = ['#506187', '#1a2541', '#253257', '#c1815e', '#151a32', '#edd399'][
          Math.floor(Math.random() * 6)
        ];
        c.fillRect(x + 4, y + 9, 22, 28);
        c.fillStyle = '#10162c';
        c.fillRect(x + 14, y + 9, 2, 28);
      }
  });
  const wall = new T.MeshBasicMaterial({ map: facade }),
    dark = new T.MeshBasicMaterial({ color: 0x0d152c });
  function block(x: number, y: number, z: number, w: number, h: number, d: number, m = wall) {
    const mesh = new T.Mesh(geometry, m);
    mesh.scale.set(w, h, d);
    mesh.position.set(x, y, z);
    group.add(mesh);
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const height = 13 + Math.sin(i * 4 + s) * 5;
      block(s * (7 + i * 0.94), height * 0.5 - 10, -7 - i * 3.7, 4.1, height, 3.9);
      block(s * (7 + i * 0.94), height - 9.66, -7 - i * 3.7, 1.42, 0.68, 1.55, dark);
    }
    block(s * 7.61, 1.74, -3.31, 7.93, 21, 0.48);
    block(0, 1.8 + s * 7, -3.31, 7.4, 10.4, 0.48);
    block(0, 1.8 + s * 1.81, -3.55, 7.54, 0.14, 0.55, dark);
  }
  const light = new T.MeshBasicMaterial({ color: 0xffb379 });
  block(0, 3.48, -3.589, 7.42, 0.035, 0.04, light);
  const background = new T.TextureLoader().load(city);
  background.colorSpace = T.SRGBColorSpace;
  block(0, 3, 18, 145, 72, 0.15, new T.MeshBasicMaterial({ map: background }));
  const smoke = surface(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, '#dde8ffbc');
    g.addColorStop(1, '#7894c600');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const mist = new T.SpriteMaterial({ map: smoke, transparent: true, opacity: 0.6, depthWrite: false });
  for (let i = 0; i < 62; i++) {
    const cloud = new T.Sprite(mist);
    cloud.position.set(Math.sin(i * 3.85) * 13, 5 + Math.cos(i) * 4, -15 - (i % 15));
    cloud.scale.set(13, 6, 1);
    group.add(cloud);
  }
  group.visible = false;
  function pose(u: number) {
    group.visible = u < 0.59;
    const f = T.MathUtils.smoothstep(u, 0, 0.59),
      g = T.MathUtils.smoothstep(u, 0.59, 1);
    const x = 0.84 + (1 - f) * 4.5;
    camera.position.set(x * (1 - g), 2.57 + (1 - f) * 6.5 - g * 0.68, -31 + 27.88 * f + 3.73 * g);
    camera.rotation.set(-0.19 * (1 - f) - 0.205 * g, Math.PI + 0.16 * (1 - f) - Math.PI * g, 0, 'YXZ');
  }
  return { pose, group };
}
