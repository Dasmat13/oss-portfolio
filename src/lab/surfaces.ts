import * as T from 'three';

// Canvas maps are generated once, in local object coordinates.
export function surface(w: number, h: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  paint(canvas.getContext('2d')!);
  const map = new T.CanvasTexture(canvas);
  map.anisotropy = 8;
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

export function textile(color: string) {
  const map = surface(512, 512, (c) => {
    c.fillStyle = color;
    c.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 4)
      for (let x = 0; x < 512; x += 4) {
        c.fillStyle = 'rgba(255,255,255,' + Math.random() * 0.22 + ')';
        c.fillRect(x + (y % 8 ? 2 : 0), y, 2, 3);
        c.fillStyle = '#00000032';
        c.fillRect(x, y + 3, 4, 1);
      }
  });
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(4, 2);
  return new T.MeshPhongMaterial({ map, shininess: 4, specular: 0x08070a });
}

export function keyLabels() {
  return surface(2048, 768, (c) => {
    const rows = [
      'esc 1 2 3 4 5 6 7 8 9 0 - = del ↤ home',
      'tab Q W E R T Y U I O P [ ] | ↑ end',
      'caps A S D F G H J K L ; : ↵ ↵ ← →',
      'shift Z X C V B N M , . / alt fn ◇ ↓ pg',
      'ctrl fn ⊞ alt        alt ctrl ← ↓ →',
    ];
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    rows.forEach((row, j) =>
      row.split(' ').forEach((key, i) => {
        c.fillStyle = i < 2 || i > 13 ? '#fff' : '#11213a';
        c.font = 'bold ' + (key.length > 1 ? 29 : 48) + 'px monospace';
        c.fillText(key, 64 + i * 128, 76 + j * 153.6);
      })
    );
  });
}

export function condensation() {
  return surface(2048, 768, (c) => {
    for (let i = 0; i < 4400; i++) {
      const x = Math.random() * 2048,
        y = Math.random() * 768,
        r = 0.5 + Math.random() ** 4 * 3.2;
      c.save();
      c.translate(x, y);
      c.scale(1, 1 + Math.random() * 0.5);
      const g = c.createLinearGradient(0, -r, 0, r);
      g.addColorStop(0, '#020717c4');
      g.addColorStop(0.6, '#22386516');
      g.addColorStop(1, '#e1eaffca');
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, r, 0, Math.PI * 2);
      c.fill();
      if (r > 3.5) {
        c.fillStyle = '#bacbf71a';
        c.fillRect(-0.7, 0, 1.4, -Math.random() * 68);
      }
      c.restore();
    }
  });
}

export function note() {
  return surface(512, 512, (c) => {
    c.fillStyle = '#ffd67b';
    c.fillRect(0, 0, 512, 512);
    c.fillStyle = '#daa845';
    c.fillRect(0, 0, 512, 74);
    c.rotate(-0.045);
    c.fillStyle = '#262139';
    c.font = 'italic bold 62px Georgia';
    c.fillText('Review PR', 46, 196);
    c.fillText('#13802', 52, 276);
    c.fillText('go test ./...', 52, 427);
    c.fillRect(43, 304, 333, 5);
  });
}
export function fanMesh() {
  const map = surface(256, 256, (c) => {
    c.fillStyle = '#090d18';
    c.fillRect(0, 0, 256, 256);
    c.globalCompositeOperation = 'destination-out';
    for (let y = 0; y < 256; y += 8)
      for (let x = 0; x < 256; x += 8) {
        c.beginPath();
        c.arc(x + (y % 16 ? 2 : 6), y + 4, 3.3, 0, Math.PI * 2);
        c.fill();
      }
  });
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(3, 6);
  return new T.MeshBasicMaterial({ map, transparent: true, opacity: 0.63, depthWrite: false });
}
