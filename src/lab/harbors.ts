import { forest, lantern, surface } from './patina';
import * as T from 'three';
import { templeIsland } from './seaLife';

export function harbors(scene: T.Scene) {
  const ports = Array.from({ length: 6 }, () => new T.Group());
  const light = 0xffd690,
    stone = 0x435572,
    red = 0xc52d22,
    iron = 0x162738,
    ivory = 0xffecd1,
    teal = 0x0da5ae;
  const materials = new Map<number, T.Material>();
  const stoneMap = surface('slate'),
    brick = surface('masonry'),
    tiles = surface('shingle'),
    glow = lantern();
  const rockMat = new T.MeshStandardMaterial({
    map: stoneMap,
    bumpMap: stoneMap,
    bumpScale: 0.18,
    vertexColors: true,
    roughness: 0.77,
  });
  const cliffShape = new T.IcosahedronGeometry(1, 2);
  const pos = cliffShape.attributes.position;
  const colors = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i);
    const ridge =
      0.15 * Math.sin(13 * x + 3 * y) +
      0.11 * Math.cos(17 * z + 2 * y) +
      0.08 * Math.sin(32 * x - 4 * y + 11 * z);
    pos.setXYZ(i, x * (1 + ridge) - 0.24 * y, y + ridge * 0.37, z * (1 + ridge));
    const shade = new T.Color(y + ridge > 0.62 ? 0x80804c : 0x637387).multiplyScalar(0.68 + ridge + 0.44 * y);
    colors.push(shade.r, shade.g, shade.b);
  }
  cliffShape.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  cliffShape.computeVertexNormals();
  const cube = new T.BoxGeometry(),
    ball = new T.SphereGeometry(1, 16, 12);
  function part(parent: T.Object3D, g: T.BufferGeometry, c: number, x: number, y: number, z: number) {
    if (!materials.has(c))
      materials.set(
        c,
        c === light || c === 0x70ffff
          ? new T.MeshBasicMaterial({ color: c })
          : new T.MeshStandardMaterial({
              color: c,
              roughness: c === iron ? 0.38 : 0.84,
              map: stoneMap,
              bumpMap: stoneMap,
              bumpScale: 0.045,
            }),
      );
    const m = new T.Mesh(g, materials.get(c)!);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  function box(p: T.Object3D, c: number, x: number, y: number, z: number, w: number, h: number, d: number) {
    const o = part(p, cube, c, x, y, z);
    o.scale.set(w, h, d);
    return o;
  }
  function round(
    p: T.Object3D,
    c: number,
    x: number,
    y: number,
    z: number,
    r: number,
    b: number,
    h: number,
    n = 24,
  ) {
    const mesh = part(p, new T.CylinderGeometry(r, b, h, n), c, x, y, z);
    if (h > 1 && b > 0.8 && c !== light) {
      const m = (mesh.material as T.MeshStandardMaterial).clone();
      m.map = m.bumpMap = r < 0.2 ? tiles : brick;
      m.bumpScale = 0.055;
      const uv = mesh.geometry.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * h * 0.4);
      mesh.material = m;
    }
    return mesh;
  }
  const beam = new T.Group(),
    rotors: T.Group[] = [];
  const seed = (i: number) => Math.abs(Math.sin(i * 463.51 + 0.357));
  for (const [id, p] of ports.entries()) {
    scene.add(p);
    if (id === 4) {
      const temple = templeIsland();
      temple.scale.setScalar(6);
      p.add(temple);
      continue;
    }
    const cool = id === 3 || id === 5;
    round(p, stone, 0, 0.4, 0, 5, 6, 2, 16);
    round(p, cool ? 0xa8d5ed : 0x37735a, 0, 1.53, 0, 5, 5.15, 0.3, 16);
    const crags = new T.InstancedMesh(cliffShape, rockMat, 112);
    const transform = new T.Object3D();
    for (let i = 0; i < crags.count; i++) {
      const a = i * 2.4 + id,
        s = seed(i + id * 17),
        large = i < 40;
      const r = large ? 4.95 + s * 0.7 : 5.65 + s * 1.4;
      const height = large ? 1.45 + 0.95 * s + 0.4 * Math.cos(5 * a) : 0.26 + 0.59 * s;
      transform.position.set(Math.cos(a) * r, large ? 0.18 : -0.16, Math.sin(a) * r);
      transform.scale.set(large ? 1.1 : 0.65, height, large ? 1.14 : 0.61);
      transform.rotation.set(0.19 * Math.sin(i), i * 0.77, 0.32 * Math.cos(i));
      transform.updateMatrix();
      crags.setMatrixAt(i, transform.matrix);
      crags.setColorAt(i, new T.Color(cool ? 0xdafaff : 0xffffff).multiplyScalar(0.55 + 0.72 * seed(i * 3)));
    }
    p.add(crags);
    if (id !== 5) forest(p, cool, id);
    for (let i = 0; i < 10 && id !== 5; i++) {
      const a = 2.4 * i,
        x = Math.cos(a) * 3.2,
        z = Math.sin(a) * 3.2,
        y = 2.62 + seed(i) * 0.48;
      box(p, i % 2 ? 0xe8b085 : 0xded2af, x, y - 0.44, z, 0.88, 1, 0.78);
      round(p, i % 3 ? 0x863934 : 0x214564, x, y + 0.29, z, 0, 0.8, 0.73, 4).rotation.y = Math.PI / 4;
      box(p, iron, x + 0.26, y + 0.28, z, 0.12, 0.79, 0.13);
      for (const dx of [-0.21, 0.21]) {
        box(p, light, x + dx, y - 0.28, z + 0.4, 0.14, 0.26, 0.02);
        glow(p, x + dx, y - 0.28, z + 0.43, 1.16);
      }
    }
    if (id === 0) {
      for (let j = 0; j < 6; j++)
        round(p, j % 2 ? red : ivory, 0, 2.2 + j * 1.14, 0, 1.31 - j * 0.095, 1.405 - j * 0.095, 1.15);
      for (const y of [1.76, 8.45, 8.74, 10.15]) round(p, iron, 0, y, 0, 1.28, 1.25, 0.15);
      round(p, light, 0, 9.44, 0, 0.79, 0.79, 1.34);
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        round(p, iron, Math.sin(a) * 0.86, 9.34, Math.cos(a) * 0.86, 0.042, 0.042, 1.72, 6);
        round(p, iron, Math.sin(a) * 1.22, 8.78, Math.cos(a) * 1.22, 0.035, 0.035, 0.74, 6);
      }
      part(p, new T.TorusGeometry(1.23, 0.045, 6, 36), iron, 0, 9.14, 0).rotation.x = Math.PI / 2;
      round(p, red, 0, 10.59, 0, 0.12, 1.27, 0.85);
      round(p, iron, 0, 11.41, 0, 0.04, 0.09, 1);
      for (let i = 0; i < 4; i++) box(p, light, 0, 3.2 + i * 1.31, 1.3 - i * 0.1, 0.27, 0.51, 0.11);
      for (let i = 0; i < 4; i++) {
        const y = 3.2 + i * 1.31,
          z = 1.3 - i * 0.1;
        box(p, iron, 0, y, z - 0.04, 0.44, 0.69, 0.14);
        box(p, iron, 0, y, z + 0.066, 0.035, 0.55, 0.03);
        box(p, iron, 0, y, z + 0.066, 0.31, 0.04, 0.03);
        glow(p, 0, y, z + 0.13, 1.32);
      }
      for (const y of [1.9, 2.05, 8.23, 8.33, 8.96, 10.28]) {
        round(p, iron, 0, y, 0, y < 3 ? 1.53 : 1.16, y < 3 ? 1.55 : 1.1, 0.065);
      }
      round(p, iron, 0, 11.08, 0, 0.18, 0.3, 0.25);
      glow(p, 0, 9.44, 1.23, 6.3);
      glow(p, 0, 11.92, 0, 0.64);
      for (let j = 0; j < 10; j++) {
        const a = j * 0.628;
        box(p, iron, Math.sin(a) * 1.13, 8.18, Math.cos(a) * 1.13, 0.1, 0.54, 0.11).rotation.set(0, a, 0);
      }
      beam.position.y = 9.4;
      p.add(beam);
      const cone = new T.Mesh(
        new T.ConeGeometry(3, 22, 36, 1, true),
        new T.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          side: T.DoubleSide,
          blending: T.AdditiveBlending,
          vertexShader: `varying vec2 v;varying vec3 n,eye;void main(){v=uv;n=normalMatrix*normal;vec4 mv=modelViewMatrix*vec4(position,1.);eye=-mv.xyz;gl_Position=projectionMatrix*mv;}`,
          fragmentShader: `varying vec2 v;varying vec3 n,eye;void main(){float fade=pow(abs(dot(normalize(n),normalize(eye))),3.);gl_FragColor=vec4(1.,.61,.24,.57*v.y*v.y*fade);}`,
        }),
      );
      cone.rotation.z = Math.PI / 2 - 0.17;
      cone.position.set(10.8, -1.86, 0);
      beam.add(cone);
    } else if (id === 1 || id === 3) {
      for (const x of [-2, 0, 2]) {
        const h = x ? 5 : 7;
        round(p, cool ? 0xa3b7d5 : 0xcda076, x, h / 2 + 1.5, 0, 0.98, 1.13, h, 10);
        round(p, iron, x, h + 1.45, 0, 1.18, 1.1, 0.36);
        round(p, cool ? teal : 0x922d35, x, h + 2.72, 0, 0.05, 1.22, 2.34, 10);
        box(p, light, x, h + 0.36, 1, 0.27, 0.74, 0.09);
        for (const level of [h - 0.98, h + 1.22, h + 1.65]) round(p, iron, x, level, 0, 1.1, 1.09, 0.09);
        for (const side of [-1, 1]) {
          box(p, light, x + side * 0.47, h - 1.65, 0.94, 0.14, 0.55, 0.08);
          glow(p, x + side * 0.47, h - 1.65, 1.04, 1.22);
        }
        glow(p, x, h + 0.36, 1.09, 1.6);
        round(p, iron, x, h + 3.9, 0, 0.028, 0.049, 1.18);
        box(p, 0xff5027, x + 0.44, h + 4.15, 0, 0.8, 0.36, 0.07);
        for (let j = 0; j < 8; j++)
          box(
            p,
            ivory,
            x + Math.sin(j * 0.785) * 1.05,
            h + 1.77,
            Math.cos(j * 0.785) * 1.05,
            0.32,
            0.45,
            0.3,
          );
      }
      box(p, stone, 0, 2.68, 1.22, 4, 2.2, 0.86);
      box(p, iron, 0, 2.34, 1.67, 1.18, 1.7, 0.08);
      if (cool) {
        const dome = part(p, ball, 0x235ea1, 0, 6.7, 1.33);
        dome.scale.setScalar(1.16);
        const ring = part(p, new T.TorusGeometry(1.62, 0.066, 8, 52), 0x70ffff, 0, 6.7, 1.33);
        ring.rotation.x = 1.28;
      }
    } else {
      for (let j = 0; j < 7; j++) {
        const x = Math.cos(j * 2.4) * ((j % 3) + 0.33),
          z = Math.sin(j * 2.4) * 2,
          h = 4 + seed(j) * 3.5;
        box(p, id === 5 ? 0x1b3752 : 0x38688a, x, h / 2 + 1.5, z, 1.24, h, 1.24);
        for (let i = 0; i < 6; i++) box(p, 0x70ffff, x, 2 + (i * h) / 6, z, 0.99, 0.1, 1.27);
        for (const dx of [-0.54, -0.18, 0.18, 0.54])
          box(p, iron, x + dx, h / 2 + 1.5, z + 0.64, 0.048, h, 0.06);
        for (let k = 0; k < 5; k++)
          box(p, light, x + ((k % 3) - 1) * 0.35, 2.32 + (k * h) / 6, z + 0.636, 0.2, 0.18, 0.04);
        if (id === 2) part(p, ball, 0xe7a541, x, h + 1.6, z).scale.setScalar(0.79);
      }
      const rotor = new T.Group();
      p.add(rotor);
      rotor.position.y = 8;
      rotors.push(rotor);
      for (let i = 0; i < 2; i++) {
        const ring = part(rotor, new T.TorusGeometry(3 + i, 0.052, 8, 54), i ? light : 0x70ffff, 0, 0, 0);
        ring.rotation.x = 1.08 + i * 0.84;
      }
    }
  }
  for (const p of ports)
    p.traverse((o) => {
      if (o instanceof T.Mesh && !o.material.transparent) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
  const monster = new T.Group(),
    pirate = new T.Group();
  scene.add(monster, pirate);
  for (let i = 0; i < 15; i++) {
    const o = part(monster, ball, 0x14887f, -i * 0.37, 0, 0);
    o.scale.setScalar(0.49 - i * 0.017);
    if (!i) {
      for (const side of [-1, 1]) part(o, ball, light, 0.56, 0.32, 0.71 * side).scale.setScalar(0.19);
    }
  }
  box(pirate, 0x4c2926, 0, 0.16, 0, 3, 0.62, 0.8);
  box(pirate, iron, 0, 1.53, 0, 0.1, 3.7, 0.1);
  box(pirate, 0x262131, 0, 1.81, 0, 2.35, 2, 0.1);
  box(pirate, red, 0.48, 3.3, 0, 1, 0.46, 0.12);
  for (const s of [-1, 1]) box(pirate, ivory, 0, 1.81, 0.08, 0.12, 1.25, 0.05).rotation.z = s * 0.84;
  let last = -1,
    since = 0;
  return (id: number, t: number, zoom: number, spots: T.Vector3[], unit: number, phone: boolean) => {
    if (id !== last) {
      last = id;
      since = t;
    }
    const chart = zoom > 0.86;
    for (const [i, p] of ports.entries()) {
      p.visible = chart ? i < 5 : id === i + 1;
      if (!p.visible) continue;
      if (chart) {
        p.scale.setScalar((Math.min(0.32, unit * (phone ? 0.22 : 0.14)) * (zoom - 0.86)) / 0.14);
        p.position.copy(spots[i]);
        continue;
      }
      const rise = Math.min(1, (t - since) / 2.7);
      p.scale.setScalar(phone ? 0.79 : 1);
      p.position.set(phone ? 0 : 1.8, i === 5 ? -12 * (1 - rise) ** 3 : 0, -12 + Math.sin(t * 0.19) * 0.8);
      p.rotation.y = 0.18 * Math.sin(t * 0.22);
    }
    beam.rotation.y = t * 0.76 + 2.46;
    for (const r of rotors) r.rotation.y = t * 0.58;
    monster.visible = pirate.visible = !chart && id > 0 && id !== 6;
    monster.position.set(9 - ((t * 0.94) % 20), -0.16, -3);
    monster.children.forEach(
      (part, i) => (part.position.y = 0.65 * Math.sin(t * 2 - i * 0.7) + (i === 0 ? 0.49 : 0)),
    );
    pirate.position.set(((t * 0.68) % 27) - 16, 0.05 * Math.cos(t * 2), -6);
    pirate.rotation.z = Math.sin(t * 2) * 0.1;
  };
}
