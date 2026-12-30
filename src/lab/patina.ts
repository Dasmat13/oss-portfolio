import * as T from 'three';

// Seamless, seeded detail at several scales. Shared by each scene's materials.
export function surface(kind: 'slate' | 'masonry' | 'timber' | 'shingle') {
  const size = 512,
    canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  let seed = 79;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  ctx.fillStyle = '#ddd';
  ctx.fillRect(0, 0, size, size);
  for (let n = 4; n <= size; n *= 2) {
    const field = document.createElement('canvas');
    field.width = n;
    field.height = kind === 'timber' ? n * 4 : n;
    const f = field.getContext('2d')!;
    const img = f.createImageData(n, field.height);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = rand() * 255;
      img.data.set([v, v, v, 255], i);
    }
    f.putImageData(img, 0, 0);
    ctx.globalAlpha = kind === 'slate' ? 0.34 : 0.16;
    ctx.drawImage(field, 0, 0, size, size);
  }
  ctx.globalAlpha = 1;
  if (kind === 'masonry' || kind === 'shingle') {
    const width = kind === 'masonry' ? 32 : 16,
      height = kind === 'masonry' ? 64 : 20;
    for (let y = 0; y < size; y += height) {
      for (let x = (-((y / height) % 2) * width) / 2; x < size; x += width) {
        ctx.fillStyle = 'rgba(25,18,14,' + rand() * 0.32 + ')';
        ctx.fillRect(x, y, width, height);
        ctx.strokeStyle = '#1d172180';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, width, height);
        ctx.fillStyle = '#fff6d354';
        ctx.fillRect(x, y + 2, width, 2);
      }
    }
  } else if (kind === 'timber') {
    for (let i = 0; i < 1600; i++) {
      ctx.fillStyle = i % 3 ? '#28161330' : '#ffe9aa44';
      ctx.fillRect(rand() * size, rand() * size, rand() * 185, 1 + rand() * 2);
    }
    for (let y = 0; y < size; y += 64) {
      ctx.fillStyle = '#251d1c';
      ctx.fillRect(0, y, size, 5);
      ctx.fillStyle = '#fdf2cf';
      ctx.fillRect(0, y + 5, size, 2);
    }
  }
  const tex = new T.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.anisotropy = 1;
  return tex;
}

export function lantern() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d')!,
    gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [offset, color] of [
    [0, '#fffef1'],
    [0.06, '#fff8c5'],
    [0.16, '#ffbb55b0'],
    [0.42, '#ff800042'],
    [1, '#ff600000'],
  ] as const)
    gradient.addColorStop(offset, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  return (parent: T.Object3D, x: number, y: number, z: number, size: number) => {
    const sprite = new T.Sprite(
      new T.SpriteMaterial({ map, transparent: true, depthWrite: false, blending: T.AdditiveBlending }),
    );
    sprite.position.set(x, y, z);
    sprite.scale.setScalar(size);
    parent.add(sprite);
    return sprite;
  };
}

// A single draw call per stand of firs. Uneven branch tips break up the skyline.
export function forest(p: T.Group, cold: boolean, offset: number) {
  const vertices: number[] = [],
    colors: number[] = [];
  const color = new T.Color();
  for (let i = 0; i < 58; i++) {
    const a = i * 2.4 + offset,
      r = 3.6 + 1.3 * Math.sin(i * 2.77);
    const x = r * Math.cos(a),
      z = r * Math.sin(a);
    if (z > 0 && Math.abs(x) < 2.45) continue;
    const h = (1.6 + Math.sin(i * 4.74) * 0.96) * (z < 0 ? 1.55 : 0.88);
    for (let j = 0; j < 9; j++) {
      const y = 1.58 + j * h * 0.093,
        width = (1 - j * 0.088) * h * 0.205;
      for (let k = 0; k < 10; k++) {
        for (const b of [k, k + 1, -1]) {
          const tip = b === -1,
            theta = b * 0.6283 + j * 1.68;
          const radius = tip ? 0 : width * (0.84 + 0.2 * Math.cos(theta * 4 + i));
          vertices.push(
            x + radius * Math.cos(theta),
            y + (tip ? h * 0.35 : Math.sin(theta * 3) * 0.058),
            z + radius * Math.sin(theta),
          );
          color
            .set(cold && j > 5 ? 0xc4e5ef : i % 2 ? 0x326457 : 0x254744)
            .multiplyScalar((0.43 + j * 0.116) * (tip ? 1.35 : 0.7 + 0.3 * Math.sin(theta)));
          colors.push(color.r, color.g, color.b);
        }
      }
    }
  }
  const geom = new T.BufferGeometry();
  geom.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  geom.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geom.computeVertexNormals();
  p.add(new T.Mesh(geom, new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide })));
}

// Eroded ridgelines recede into the sea haze on successive depth planes.
export function headlands(parent: T.Group) {
  const ridges = new T.Group();
  const rock = surface('slate');
  rock.repeat.set(11, 1);
  parent.add(ridges);
  for (let j = 0; j < 3; j++) {
    const mesh = new T.PlaneGeometry(225, 1, 360, 14);
    const p = mesh.attributes.position;
    const colors = [];
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        v = p.getY(i) + 0.5,
        t = x + j * 27;
      const ridge =
        0.49 +
        0.26 * Math.sin(t * 0.142) +
        0.16 * Math.cos(t * 0.36) +
        0.047 * Math.sin(t * 1.4) +
        0.041 * Math.cos(t * 3.91);
      const height = (0.5 + Math.min(1, Math.abs(x + 6) * 0.039) ** 2 * (8 + 3.5 * j)) * ridge;
      const z = Math.sin(t * 0.51 + v) * 1.64 + 0.5 * Math.cos(t * 1.12 - v) + 0.19 * Math.sin(3 * t + v * 5);
      p.setXYZ(i, x, v * (height + 1) - 1, z + (1 - v) ** 2 * 8);
      const shade = new T.Color([0x233f53, 0x42627b, 0x66849f][j])
        .lerp(new T.Color(0x94bad2), 0.39 * (1 - v) ** 3)
        .multiplyScalar(0.95 + z * 0.078);
      colors.push(shade.r, shade.g, shade.b);
    }
    mesh.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
    mesh.computeVertexNormals();
    const m = new T.Mesh(
      mesh,
      new T.MeshLambertMaterial({ map: rock, vertexColors: true, side: T.DoubleSide }),
    );
    m.position.z = -68 - j * 15;
    ridges.add(m);
  }
  return ridges;
}
