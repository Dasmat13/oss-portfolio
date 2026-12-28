import { CanvasTexture, SRGBColorSpace } from 'three';
import { stack } from './stack';
import { stations } from './stations';
import artwork from './art/panels.webp';

const atlas = new Image();
atlas.src = artwork;

export function screenTexture(index: number) {
  const station = stations[index];
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  const { color } = station;
  const images = station.logos.map((n) => {
    const image = new Image();
    image.src = stack[n].src;
    return image;
  });
  function paint() {
    if (atlas.naturalWidth) {
      const w = atlas.naturalWidth / 2,
        h = atlas.naturalHeight / 4;
      ctx.drawImage(atlas, (index % 2) * w + 3, Math.floor(index / 2) * h + 3, w - 6, h - 6, 0, 0, 1024, 512);
    }
    const shade = ctx.createLinearGradient(0, 0, 830, 0);
    shade.addColorStop(0, '#030910fa');
    shade.addColorStop(0.58, '#030910ca');
    shade.addColorStop(1, '#02040a00');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, 1024, 512);
    ctx.fillStyle = color;
    for (let i = 0; i < 5; i++) ctx.fillRect(48 + i * 10, 52, 5, 21);
    ctx.font = '600 28px "Chakra Petch",sans-serif';
    ctx.fillText('STATION   /   0' + (index + 1), 121, 73);
    const title = index === 0 ? station.stat : station.name;
    let size = 106;
    do {
      ctx.font = '750 ' + size-- + 'px "Inter Variable",sans-serif';
    } while (ctx.measureText(title).width > 645);
    ctx.fillStyle = '#fff';
    ctx.fillText(title, 42, 207);
    ctx.fillStyle = color;
    ctx.font = '600 38px "Chakra Petch",sans-serif';
    ctx.fillText(index === 0 ? 'Go  /  Kubernetes' : station.stat, 49, 272);
    images.forEach((img, i) => {
      const x = 48 + i * 90;
      ctx.fillStyle = '#eef6ff';
      ctx.beginPath();
      ctx.roundRect(x, 310, 67, 67, 14);
      ctx.fill();
      if (img.naturalWidth) ctx.drawImage(img, x + 9, 319, 49, 49);
    });
    ctx.fillStyle = '#f7faff';
    ctx.font = '600 25px "Chakra Petch",sans-serif';
    ctx.fillText('ACCESS   //   ' + station.name.toUpperCase(), 48, 459);
    ctx.fillStyle = color;
    ctx.fillRect(0, 505, 405, 7);
    texture.needsUpdate = true;
  }
  paint();
  Promise.allSettled([
    atlas.decode(),
    ...images.map((img) => img.decode()),
    document.fonts.load('750 80px "Inter Variable"'),
    document.fonts.load('600 32px "Chakra Petch"')
  ]).then(paint);
  return texture;
}
